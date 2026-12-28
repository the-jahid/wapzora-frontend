// Refreshes the rates behind /tools/whatsapp-api-pricing-calculator.
//
//   node scripts/update-whatsapp-rates.mjs
//
// Reads Meta's WhatsApp pricing page, downloads every rate card it links (the
// current one and any announced one, in all currencies) and rewrites
// src/components/free-tools/whatsappRates.json. Meta changes rates on 1 January,
// 1 April, 1 July or 1 October, with a month's notice, so run it in the month
// before each of those dates. It stops without writing if anything looks wrong.

import { writeFile } from "node:fs/promises";
import { get as httpsGet } from "node:https";
import { inflateRawSync } from "node:zlib";

const PAGE = "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing";
const OUT = new URL("../src/components/free-tools/whatsappRates.json", import.meta.url);
const HEADERS = {
  "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0 Safari/537.36",
};

// ---------- Reading .xlsx (Meta serves these as ".csv" too) ----------

function unzip(buffer) {
  let end = buffer.length - 22;
  while (end >= 0 && buffer.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) throw new Error("not a spreadsheet");
  let at = buffer.readUInt32LE(end + 16);
  const files = {};
  for (let i = buffer.readUInt16LE(end + 10); i > 0; i--) {
    const nameLength = buffer.readUInt16LE(at + 28);
    const name = buffer.toString("utf8", at + 46, at + 46 + nameLength);
    const local = buffer.readUInt32LE(at + 42);
    const start = local + 30 + buffer.readUInt16LE(local + 26) + buffer.readUInt16LE(local + 28);
    const data = buffer.subarray(start, start + buffer.readUInt32LE(at + 20));
    files[name] = (buffer.readUInt16LE(at + 10) ? inflateRawSync(data) : data).toString("utf8");
    at += 46 + nameLength + buffer.readUInt16LE(at + 30) + buffer.readUInt16LE(at + 32);
  }
  return files;
}

const unescapeXml = (text) =>
  text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_match, code) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, "&");

const columnOf = (ref) => [...ref.match(/[A-Z]+/)[0]].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;

/** Every sheet of a workbook as { name, rows }, with cells as strings. */
function readSheets(buffer) {
  const files = unzip(buffer);
  const shared = [...(files["xl/sharedStrings.xml"] ?? "").matchAll(/<si>([\s\S]*?)<\/si>/g)].map((item) =>
    unescapeXml([...item[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join("")),
  );
  const targets = Object.fromEntries(
    [...files["xl/_rels/workbook.xml.rels"].matchAll(/<Relationship\b[^>]*>/g)].map(([tag]) => [
      tag.match(/Id="([^"]+)"/)[1],
      tag.match(/Target="([^"]+)"/)[1].replace(/^\/?(?:xl\/)?/, "xl/"),
    ]),
  );
  return [...files["xl/workbook.xml"].matchAll(/<sheet [^>]*>/g)].map(([tag]) => ({
    name: tag.match(/name="([^"]+)"/)[1],
    rows: [...files[targets[tag.match(/r:id="([^"]+)"/)[1]]].matchAll(/<row [^>]*?(?:\/>|>([\s\S]*?)<\/row>)/g)].map((row) => {
      const cells = [];
      for (const cell of (row[1] ?? "").matchAll(/<c ([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const value = cell[2]?.match(/<v>([\s\S]*?)<\/v>/)?.[1];
        const inline = cell[2]?.match(/<t[^>]*>([\s\S]*?)<\/t>/)?.[1];
        const isShared = /t="s"/.test(cell[1]);
        cells[columnOf(cell[1].match(/r="([^"]+)"/)[1])] =
          value === undefined ? unescapeXml(inline ?? "") : isShared ? shared[Number(value)] : unescapeXml(value);
      }
      return Array.from(cells, (cell) => cell ?? "");
    }),
  }));
}

// ---------- Reading the page ----------

// Not fetch(): it adds a Sec-Fetch-Mode header that makes Meta's site answer 400.
function download(url) {
  return new Promise((resolve, reject) => {
    const request = httpsGet(url, { headers: HEADERS }, (response) => {
      const { statusCode, headers } = response;
      if (statusCode >= 300 && statusCode < 400 && headers.location) {
        response.resume();
        resolve(download(new URL(headers.location, url).href));
        return;
      }
      const chunks = [];
      response.on("data", (chunk) => chunks.push(chunk));
      response.on("error", reject);
      response.on("end", () => (statusCode === 200 ? resolve(Buffer.concat(chunks)) : reject(new Error(`HTTP ${statusCode}`))));
    });
    request.setTimeout(60_000, () => request.destroy(new Error("timed out")));
    request.on("error", reject);
  });
}

async function get(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await download(url);
    } catch (error) {
      if (attempt === 3) throw new Error(`${url.slice(0, 90)}: ${error.message}`);
    }
  }
}

// The page embeds its content as JSON inside JSON, so slashes and quotes arrive escaped.
const page = (await get(PAGE)).toString("utf8").replace(/\\+u0026/gi, "&").replace(/&amp;/g, "&").replace(/\\+\//g, "/");

const links = new Map(); // One entry per file: the same card is linked more than once.
for (const [url] of page.matchAll(/https:\/\/[^"\\\s]+?\.(?:csv|xlsx)\?[^"\\\s]+/g)) {
  const file = url.match(/\/([^/?]+)\?/)[1];
  if (!links.has(file)) links.set(file, url);
}
if (!links.size) throw new Error("No rate cards linked on the pricing page. Has its layout changed?");
console.log(`${links.size} files linked`);

// "Portugal (PT) - 351" under "Rest of Western Europe – 9 markets", or a market of its own.
const countries = [];
let region = null;
for (const [, text] of page.matchAll(/children\\*":\[\\*"([^"\\]+(?:\\+u[0-9a-f]{4}[^"\\]*)*)\\*"\]/gi)) {
  const label = text.replace(/\\+u([0-9a-f]{4})/gi, (_match, hex) => String.fromCharCode(parseInt(hex, 16))).trim();
  const group = label.match(/^((?:Rest of .+?|North America|Other)) [–-] \d+ markets?$/);
  if (group) region = group[1];
  const country = label.match(/^(.+?) \(([A-Z]{2})\) [–-] [\d (),]+$/);
  if (country && !countries.some(([, iso]) => iso === country[2])) countries.push([country[1], country[2], region]);
}

// ---------- Reading the cards ----------

const sheets = [];
const queue = [...links.values()];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let url = queue.shift(); url; url = queue.shift()) sheets.push(...readSheets(await get(url)));
  }),
);

const cards = new Map(); // effective date -> { currency -> rows }
const tiers = new Map(); // market -> { utility: [...], authentication: [...] }
let markets = null;

for (const { rows } of sheets) {
  const title = rows[0]?.[0]?.match(/in ([A-Z]{3}) on the WhatsApp Business Platform, effective ([A-Z][a-z]+ \d+, \d{4})/);
  if (!title) continue;
  const [, currency, date] = title;
  const effective = new Date(`${date} UTC`).toISOString().slice(0, 10);
  const header = rows.findIndex((row) => row[0] === "Market");

  if (header >= 0) {
    const columns = ["Marketing", "Utility", "Authentication", "Service"].map((name) => rows[header].indexOf(name));
    if (columns.includes(-1)) throw new Error(`${currency} ${effective}: a rate column is missing`);
    const body = rows.slice(header + 1).filter((row) => row[1] === currency);
    const names = body.map((row) => row[0]);
    markets ??= names;
    if (names.join() !== markets.join()) throw new Error(`${currency} ${effective}: different markets`);
    const rates = body.map((row) => columns.map((column) => Number(Number(row[column]).toFixed(6))));
    if (rates.flat().some((rate) => !(rate > 0))) throw new Error(`${currency} ${effective}: a rate is missing`);
    if (!cards.has(effective)) cards.set(effective, {});
    cards.get(effective)[currency] = rates;
    continue;
  }

  // Volume tiers: six rows a market, the last one open-ended. The thresholds are the same on every card.
  let market = "";
  const found = new Map();
  for (const row of rows) {
    if (row[0] && row[1] === currency) market = row[0];
    if (row[1] !== currency || !market) continue;
    if (!found.has(market)) found.set(market, { utility: [], authentication: [] });
    if (Number(row[3])) found.get(market).utility.push(Number(row[3]));
    if (Number(row[8])) found.get(market).authentication.push(Number(row[8]));
  }
  for (const [name, value] of found) {
    if (value.utility.length !== 5 || value.authentication.length !== 5) throw new Error(`${name}: expected 6 volume tiers`);
    if (tiers.has(name) && JSON.stringify(tiers.get(name)) !== JSON.stringify(value)) throw new Error(`${name}: tiers differ by currency`);
    tiers.set(name, value);
  }
}

// Countries that aren't in a "Rest of" group are markets of their own.
const table = countries
  .map(([name, iso, group]) => [name, iso, markets.indexOf(name) >= 0 ? markets.indexOf(name) : markets.indexOf(group)])
  .sort((a, b) => a[0].localeCompare(b[0], "en"));
const lost = table.filter(([, , index]) => index < 0);
if (lost.length) throw new Error(`No market for ${lost.map(([name]) => name).join(", ")}`);
if (table.length < 100) throw new Error(`Only ${table.length} countries found. Has the page's country list changed?`);
const missing = markets.filter((name) => name !== "Other" && !table.some(([, , index]) => markets[index] === name));
if (missing.length) throw new Error(`No country for ${missing.join(", ")}`);
if (markets.some((name) => !tiers.has(name))) throw new Error("Volume tiers are missing for a market");

const today = new Date().toISOString().slice(0, 10);
const output = {
  source: PAGE,
  checked: today,
  markets,
  countries: table,
  tiers: markets.map((name) => [tiers.get(name).utility, tiers.get(name).authentication]),
  cards: [...cards]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([effective, rates]) => ({
      effective,
      rates: Object.fromEntries(Object.entries(rates).sort(([a], [b]) => a.localeCompare(b))),
    })),
};
await writeFile(OUT, `${JSON.stringify(output)}\n`);
console.log(
  `${markets.length} markets, ${table.length} countries, cards: ${output.cards
    .map((card) => `${card.effective} (${Object.keys(card.rates).length} currencies)`)
    .join(", ")}`,
);
