// Reads WhatsApp "Export chat" files. Everything runs in the browser; the chat
// never leaves the visitor's device.
//
// Export formats seen in the wild (the separators and order follow the phone's
// locale, so all of them vary):
//   Android: 12/31/26, 9:15 PM - Ana: text        31.12.26, 21:15 - Ana: text
//   iPhone:  [31/12/2026, 21:15:42] Ana: text      [12/31/26, 9:15:42 PM] Ana: text
// Lines without a date continue the message above. Lines with a date but no
// "Name: " are system notices ("Ana added Ben") and are skipped.

export type Message = {
  at: number;
  author: string;
  text: string;
  /** iPhone files WhatsApp's own notes ("Messages are end-to-end encrypted", "image omitted") under the contact's name. */
  notice?: boolean;
};

const LINE =
  /^\[?(\d{1,4})[/.-](\d{1,2})[/.-](\d{1,4})(?:,|\s+(?:à|às|a las|om|um))?\s+(\d{1,2})[:.](\d{2})(?:[:.](\d{2}))?\s*([ap]\.?\s?m\.?)?\]?\s*(?:[-–]\s+)?(.*)$/i;

type Row = { a: number; b: number; c: number; hour: number; minute: number; second: number; half: string; rest: string; notice: boolean };

/** Drops the invisible direction marks iPhone adds, and turns no-break spaces into plain ones. */
const clean = (line: string) => line.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "").replace(/[\u00a0\u202f]/g, " ");

/** Which of the three date numbers are day, month and year. */
function dateOrder(rows: Row[]): "dmy" | "mdy" | "ymd" {
  if (rows.some((row) => row.a > 31)) return "ymd";
  if (rows.some((row) => row.a > 12)) return "dmy";
  if (rows.some((row) => row.b > 12)) return "mdy";
  // Nothing in the file decides it: US phones, on a 12-hour clock, put the month first.
  return rows.some((row) => row.half) ? "mdy" : "dmy";
}

export function parseChat(content: string): Message[] {
  const rows: Row[] = [];
  for (const raw of content.split(/\r?\n/)) {
    const line = clean(raw);
    const match = LINE.exec(line);
    if (match) {
      rows.push({
        a: Number(match[1]),
        b: Number(match[2]),
        c: Number(match[3]),
        hour: Number(match[4]),
        minute: Number(match[5]),
        second: Number(match[6] ?? 0),
        half: (match[7] ?? "").replace(/[.\s]/g, "").toLowerCase(),
        rest: match[8],
        // The mark iPhone puts in front of its own notes, right after "Name: ".
        notice: /^[^:]*(?::\d{2})*[^:]*: \u200e/.test(raw.replace(/^\u200e/, "")),
      });
    } else if (rows.length) {
      rows[rows.length - 1].rest += `\n${line}`;
    }
  }

  const order = dateOrder(rows);
  const messages: Message[] = [];
  for (const row of rows) {
    const colon = row.rest.indexOf(": ");
    // A notice has no "Name: ", and a name is never this long.
    if (colon <= 0 || colon > 60) continue;
    const [day, month, year] = order === "dmy" ? [row.a, row.b, row.c] : order === "mdy" ? [row.b, row.a, row.c] : [row.c, row.b, row.a];
    if (month < 1 || month > 12 || day < 1 || day > 31) continue;
    const hour = row.half === "pm" && row.hour < 12 ? row.hour + 12 : row.half === "am" && row.hour === 12 ? 0 : row.hour;
    const at = new Date(year < 100 ? 2000 + year : year, month - 1, day, hour, row.minute, row.second).getTime();
    if (Number.isNaN(at)) continue;
    messages.push({ at, author: row.rest.slice(0, colon).trim(), text: row.rest.slice(colon + 2).trim(), ...(row.notice ? { notice: true } : {}) });
  }
  return messages;
}

const MAX_UNPACKED = 200 * 1024 * 1024;

/** Reads the chat text out of an iPhone export .zip (or any zip holding one .txt). */
export async function textFromZip(buffer: ArrayBuffer): Promise<string> {
  const view = new DataView(buffer);
  // End of central directory: the last 0x06054b50 within the final 64 KB.
  let end = -1;
  for (let i = buffer.byteLength - 22; i >= Math.max(0, buffer.byteLength - 65_557); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new Error("is damaged or isn't a .zip file.");
  let at = view.getUint32(end + 16, true);
  const files: { name: string; method: number; size: number; full: number; offset: number }[] = [];
  for (let i = view.getUint16(end + 10, true); i > 0 && view.getUint32(at, true) === 0x02014b50; i--) {
    const nameLength = view.getUint16(at + 28, true);
    files.push({
      name: new TextDecoder().decode(new Uint8Array(buffer, at + 46, nameLength)),
      method: view.getUint16(at + 10, true),
      size: view.getUint32(at + 20, true),
      full: view.getUint32(at + 24, true),
      offset: view.getUint32(at + 42, true),
    });
    at += 46 + nameLength + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
  }
  const texts = files.filter((file) => /\.txt$/i.test(file.name) && !file.name.startsWith("__MACOSX"));
  const file = texts.find((item) => /_chat\.txt$/i.test(item.name)) ?? texts[0];
  if (!file) throw new Error("has no chat inside.");
  if (file.full > MAX_UNPACKED) throw new Error("is too big to read here.");
  const start = file.offset + 30 + view.getUint16(file.offset + 26, true) + view.getUint16(file.offset + 28, true);
  const data = new Uint8Array(buffer, start, file.size);
  if (file.method === 0) return new TextDecoder().decode(data);
  if (file.method !== 8) throw new Error("can't be unpacked here. Unzip it and choose the .txt file.");
  return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
}
