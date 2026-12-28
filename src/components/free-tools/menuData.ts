import { messageLanguages, type MessageLanguage } from "./messageLanguage";

// A shared menu lives in its own link: /menu#<phone>.<data>. Nothing is saved
// on a server, so the link is the menu. The part after "#" never reaches the
// server either. The phone number stays readable outside the packed data, so a
// phone that can't unpack it still offers a chat with the shop.
//
// Anyone can write such a link, so decodeMenu() checks every field, and a menu
// holds plain text only: no links, images or HTML.

export type MenuItem = { name: string; /** In the currency's smallest unit; null = ask for the price. */ price: number | null; about: string };
export type MenuSection = { title: string; items: MenuItem[] };
export type Menu = {
  phone: string;
  name: string;
  note: string;
  currency: string;
  language: MessageLanguage;
  color: number;
  sections: MenuSection[];
};

/** Dark enough for white text (at least 4.5:1). */
export const menuColors = [
  { name: "Green", value: "#057958" },
  { name: "Black", value: "#0d151b" },
  { name: "Red", value: "#b3261e" },
  { name: "Orange", value: "#a94a06" },
  { name: "Blue", value: "#1d4ed8" },
  { name: "Purple", value: "#6d28d9" },
];

export const MENU_LIMITS = { name: 60, note: 160, title: 40, item: 80, about: 140, sections: 20, items: 150 };
const MAX_BYTES = 120_000;
const VERSION = 1;

type Packed = [number, string, string, string, number, string, [string, [string, number | null, string?][]][]];

function toBase64Url(bytes: Uint8Array) {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(text: string) {
  const raw = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (character) => character.charCodeAt(0));
}

/** Runs bytes through a stream, giving up past MAX_BYTES so a tiny link can't unpack into a huge page. */
async function through(bytes: Uint8Array<ArrayBuffer>, stream: CompressionStream | DecompressionStream) {
  const reader = new Blob([bytes]).stream().pipeThrough(stream).getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_BYTES) {
      void reader.cancel();
      throw new Error("too big");
    }
    chunks.push(value);
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) {
    all.set(chunk, at);
    at += chunk.length;
  }
  return all;
}

/** The part of the link after "#". */
export async function encodeMenu(menu: Menu) {
  const packed: Packed = [
    VERSION,
    menu.name,
    menu.currency,
    menu.language,
    menu.color,
    menu.note,
    menu.sections.map((section) => [
      section.title,
      section.items.map((item) => (item.about ? [item.name, item.price, item.about] : [item.name, item.price])),
    ]),
  ];
  const bytes = new TextEncoder().encode(JSON.stringify(packed)) as Uint8Array<ArrayBuffer>;
  return `${menu.phone}.${toBase64Url(await through(bytes, new CompressionStream("deflate-raw")))}`;
}

const text = (value: unknown, limit: number) => (typeof value === "string" ? value.slice(0, limit) : "");

/** The shop's number, readable even when the rest of the link isn't. */
export function menuPhone(hash: string) {
  return /^(\d{7,15})\./.exec(hash)?.[1] ?? "";
}

/** Reads a menu back, or null when the link is damaged. */
export async function decodeMenu(hash: string): Promise<Menu | null> {
  const phone = menuPhone(hash);
  if (!phone || hash.length > MAX_BYTES) return null;
  try {
    const bytes = await through(fromBase64Url(hash.slice(phone.length + 1)), new DecompressionStream("deflate-raw"));
    const packed: unknown = JSON.parse(new TextDecoder().decode(bytes));
    if (!Array.isArray(packed) || packed[0] !== VERSION || !Array.isArray(packed[6])) return null;
    const [, name, currency, language, color, note, sections] = packed as unknown[];
    let left = MENU_LIMITS.items;
    const read: MenuSection[] = (sections as unknown[]).slice(0, MENU_LIMITS.sections).flatMap((section) => {
      if (!Array.isArray(section) || !Array.isArray(section[1])) return [];
      const items = (section[1] as unknown[]).slice(0, left).flatMap((item): MenuItem[] => {
        if (!Array.isArray(item) || !text(item[0], 1)) return [];
        const price = item[1];
        return [
          {
            name: text(item[0], MENU_LIMITS.item),
            price: typeof price === "number" && Number.isSafeInteger(price) && price >= 0 ? price : null,
            about: text(item[2], MENU_LIMITS.about),
          },
        ];
      });
      left -= items.length;
      return items.length ? [{ title: text(section[0], MENU_LIMITS.title), items }] : [];
    });
    if (!text(name, 1) || !read.length) return null;
    return {
      phone,
      name: text(name, MENU_LIMITS.name),
      note: text(note, MENU_LIMITS.note),
      currency: typeof currency === "string" && /^[A-Z]{3}$/.test(currency) ? currency : "USD",
      language: messageLanguages.find((item) => item.value === language)?.value ?? "en",
      color: typeof color === "number" && menuColors[color] ? color : 0,
      sections: read,
    };
  } catch {
    return null;
  }
}

/**
 * Reads a pasted list, one item a line: "Margherita - 9.50 - tomato, basil".
 * A line without a price starts a new section, as does one that starts with "#".
 */
export function parseMenuText(raw: string): { title: string; items: { name: string; price: string; about: string }[] }[] {
  const sections: { title: string; items: { name: string; price: string; about: string }[] }[] = [];
  for (const line of raw.split(/\r?\n/)) {
    const value = line.replace(/^\s*[-•*]\s+/, "").trim();
    if (!value) continue;
    // Name, a separator (dash, colon, tab, dots or spaces), a price with an optional currency sign, then a description.
    const item = value.startsWith("#")
      ? null
      : /^(.+?)\s*(?:\s[-–—:|]\s|:|\t|\.{2,}|\s)\s*((?:[A-Z]{1,3}\$?|[$€£₹¥])?\s?\d[\d.,]*\s?(?:[A-Z]{3}|[$€£₹¥])?)(?:\s*[-–—:|,]\s*(.+))?$/.exec(value);
    if (item) {
      if (!sections.length) sections.push({ title: "", items: [] });
      sections[sections.length - 1].items.push({ name: item[1].trim(), price: item[2].replace(/[^\d.,]/g, ""), about: item[3]?.trim() ?? "" });
    } else {
      sections.push({ title: value.replace(/^#+\s*/, "").replace(/:$/, ""), items: [] });
    }
  }
  return sections.filter((section) => section.items.length > 0);
}
