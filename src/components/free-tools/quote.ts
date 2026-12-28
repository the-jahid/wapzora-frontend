import { localeOf, type MessageLanguage } from "./messageLanguage";
import { escapeHtml } from "./whatsapp";

// The arithmetic and wording of the quote generator. Amounts are whole numbers
// of the currency's smallest unit (cents), so totals never drift.

export type QuoteItem = { id: number; name: string; quantity: string; price: string };

export type QuoteInput = {
  language: MessageLanguage;
  currency: string;
  business: string;
  customer: string;
  number: string;
  items: QuoteItem[];
  discount: string;
  discountKind: "percent" | "amount";
  tax: string;
  delivery: string;
  deposit: string;
  /** Already written in the quote's language. */
  validUntil: string;
  notes: string;
};

export const currencies = [
  "USD", "EUR", "GBP", "BRL", "MXN", "INR", "AED", "ARS", "AUD", "BDT", "CAD", "CHF", "CLP", "COP", "EGP", "GHS",
  "IDR", "JPY", "KES", "MAD", "MYR", "NGN", "NZD", "PEN", "PHP", "PKR", "PLN", "SAR", "SGD", "THB", "TRY", "VND", "ZAR",
];

/**
 * Reads a number the way people type prices: "1,250.50", "1.250,50", "12,5" or
 * "1 250". A single separator followed by exactly three digits groups thousands.
 */
export function readNumber(raw: string): number {
  let value = raw.replace(/[^\d.,-]/g, "");
  const comma = value.lastIndexOf(",");
  const dot = value.lastIndexOf(".");
  if (comma >= 0 && dot >= 0) {
    value = comma > dot ? value.replace(/\./g, "").replace(",", ".") : value.replace(/,/g, "");
  } else {
    const separator = comma >= 0 ? "," : ".";
    const parts = value.split(separator);
    const grouped = parts.length > 1 && parts.slice(1).every((part) => part.length === 3) && !/^-?0?$/.test(parts[0]);
    value = grouped ? parts.join("") : parts.length > 2 ? "" : parts.join(".");
  }
  const number = value === "" ? 0 : Number(value);
  return Number.isFinite(number) ? number : 0;
}

export function moneyFormat(currency: string, language: MessageLanguage) {
  const format = new Intl.NumberFormat(localeOf(language), { style: "currency", currency });
  const digits = format.resolvedOptions().maximumFractionDigits ?? 2;
  const unit = 10 ** digits;
  return {
    unit,
    // WhatsApp wraps long lines, so no-break spaces only get in the way.
    text: (minor: number) => format.format(minor / unit).replace(/[\u00a0\u202f]/g, " "),
  };
}

export function quoteTotals(input: QuoteInput) {
  const { unit } = moneyFormat(input.currency, input.language);
  const positive = (raw: string) => Math.max(0, readNumber(raw));
  const lines = input.items
    .filter((item) => item.name.trim() || readNumber(item.price))
    .map((item) => {
      const quantity = item.quantity.trim() ? positive(item.quantity) : 1;
      const price = Math.round(positive(item.price) * unit);
      return { name: item.name.trim(), quantity, price, total: Math.round(price * quantity) };
    });
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  const discount = Math.min(
    subtotal,
    input.discountKind === "percent"
      ? Math.round((subtotal * Math.min(100, positive(input.discount))) / 100)
      : Math.round(positive(input.discount) * unit),
  );
  const delivery = Math.round(positive(input.delivery) * unit);
  const taxRate = positive(input.tax);
  const tax = Math.round(((subtotal - discount + delivery) * taxRate) / 100);
  const total = subtotal - discount + delivery + tax;
  const depositRate = Math.min(100, positive(input.deposit));
  return { lines, subtotal, discount, delivery, tax, taxRate, total, depositRate, deposit: Math.round((total * depositRate) / 100) };
}

const words = {
  en: {
    quote: "Quote", for: "For", from: "from", item: "Item", quantity: "Qty", price: "Price", amount: "Amount", subtotal: "Subtotal", discount: "Discount",
    delivery: "Delivery", tax: "Tax", total: "Total", deposit: "Deposit to start", valid: "Valid until", notes: "Notes",
    confirm: "Reply *YES* to confirm, or tell us what you'd like to change.", business: "[business name]", itemName: "[item]",
  },
  pt: {
    quote: "Orçamento", for: "Para", from: "de", item: "Item", quantity: "Qtd.", price: "Preço", amount: "Valor", subtotal: "Subtotal", discount: "Desconto",
    delivery: "Entrega", tax: "Impostos", total: "Total", deposit: "Entrada para começar", valid: "Válido até", notes: "Observações",
    confirm: "Responda *SIM* para confirmar ou diga o que gostaria de mudar.", business: "[nome da empresa]", itemName: "[item]",
  },
  es: {
    quote: "Cotización", for: "Para", from: "de", item: "Concepto", quantity: "Cant.", price: "Precio", amount: "Importe", subtotal: "Subtotal", discount: "Descuento",
    delivery: "Envío", tax: "IVA", total: "Total", deposit: "Anticipo para empezar", valid: "Válida hasta el", notes: "Notas",
    confirm: "Responde *SÍ* para confirmar o dinos qué te gustaría cambiar.", business: "[nombre del negocio]", itemName: "[concepto]",
  },
  it: {
    quote: "Preventivo", for: "Per", from: "di", item: "Voce", quantity: "Q.tà", price: "Prezzo", amount: "Importo", subtotal: "Subtotale", discount: "Sconto",
    delivery: "Consegna", tax: "IVA", total: "Totale", deposit: "Acconto per iniziare", valid: "Valido fino al", notes: "Note",
    confirm: "Rispondi *SÌ* per confermare o dicci cosa vorresti cambiare.", business: "[nome dell'attività]", itemName: "[voce]",
  },
} satisfies Record<MessageLanguage, Record<string, string>>;

const plainNumber = (value: number, language: MessageLanguage) =>
  new Intl.NumberFormat(localeOf(language), { maximumFractionDigits: 3 }).format(value);

/** Label and amount of every line under the items, in order. */
function summary(input: QuoteInput) {
  const text = words[input.language];
  const totals = quoteTotals(input);
  const money = moneyFormat(input.currency, input.language).text;
  const percent = input.discountKind === "percent" && readNumber(input.discount) ? ` (${plainNumber(readNumber(input.discount), input.language)}%)` : "";
  const extras: [string, string][] = [];
  if (totals.discount) extras.push([`${text.discount}${percent}`, `-${money(totals.discount)}`]);
  if (totals.delivery) extras.push([text.delivery, money(totals.delivery)]);
  if (totals.tax) extras.push([`${text.tax} (${plainNumber(totals.taxRate, input.language)}%)`, money(totals.tax)]);
  if (extras.length) extras.unshift([text.subtotal, money(totals.subtotal)]);
  return { text, totals, money, extras };
}

export function quoteMessage(input: QuoteInput) {
  const { text, totals, money, extras } = summary(input);
  const number = input.number.trim() ? ` ${input.number.trim()}` : "";
  const items = totals.lines.map((line) => {
    const name = line.name || text.itemName;
    return line.quantity === 1
      ? `- ${name}: ${money(line.total)}`
      : `- ${plainNumber(line.quantity, input.language)} × ${name} (${money(line.price)}): ${money(line.total)}`;
  });
  return [
    [`*${text.quote}${number} ${text.from} ${input.business.trim() || text.business}*`, input.customer.trim() && `${text.for}: ${input.customer.trim()}`]
      .filter(Boolean)
      .join("\n"),
    items.join("\n") || `- ${text.itemName}`,
    [...extras.map(([label, value]) => `${label}: ${value}`), `*${text.total}: ${money(totals.total)}*`].join("\n"),
    [
      totals.deposit && `${text.deposit} (${plainNumber(totals.depositRate, input.language)}%): ${money(totals.deposit)}`,
      input.validUntil && `${text.valid} ${input.validUntil}`,
    ]
      .filter(Boolean)
      .join("\n"),
    input.notes.trim(),
    text.confirm,
  ]
    .filter(Boolean)
    .join("\n\n");
}

/** The same quote as a page to print or save as a PDF. */
export function quotePage(input: QuoteInput, date: string) {
  const { text, totals, money, extras } = summary(input);
  const e = escapeHtml;
  const title = `${text.quote}${input.number.trim() ? ` ${input.number.trim()}` : ""}`;
  const rows = totals.lines
    .map(
      (line) =>
        `<tr><td>${e(line.name || text.itemName)}</td><td>${e(plainNumber(line.quantity, input.language))}</td><td>${e(money(line.price))}</td><td>${e(money(line.total))}</td></tr>`,
    )
    .join("");
  const sums = extras.map(([label, value]) => `<div><span>${e(label)}</span><span>${e(value)}</span></div>`).join("");
  return `<!doctype html><html lang="${localeOf(input.language)}"><head><meta charset="utf-8"><title>${e(title)} - ${e(input.business.trim() || text.business)}</title><style>
@page{margin:18mm}
body{margin:0;color:#0d151b;font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
header{display:flex;justify-content:space-between;gap:24px;padding-bottom:22px;border-bottom:2px solid #0d151b}
h1{margin:0;font-size:28px;letter-spacing:-.03em}
header p{margin:3px 0 0;color:#526169}
.right{text-align:right}
table{width:100%;margin-top:26px;border-collapse:collapse}
th{padding:8px 0;border-bottom:1px solid #c5d0d4;font-size:13px;text-align:left;color:#526169}
td{padding:11px 0;border-bottom:1px solid #e5e9eb;vertical-align:top}
:is(th,td)+:is(th,td){padding-left:14px;text-align:right;white-space:nowrap}
.sums{width:300px;margin:18px 0 0 auto;break-inside:avoid}
.sums div{display:flex;justify-content:space-between;padding:4px 0}
.sums .total{margin-top:6px;padding-top:10px;border-top:2px solid #0d151b;font-size:20px;font-weight:650}
.more{margin-top:32px;white-space:pre-line;break-inside:avoid}
</style></head><body><header><div><h1>${e(input.business.trim() || text.business)}</h1>${input.customer.trim() ? `<p>${text.for}: ${e(input.customer.trim())}</p>` : ""}</div><div class="right"><strong>${e(title)}</strong><p>${e(date)}</p></div></header>
<table><thead><tr><th>${text.item}</th><th>${text.quantity}</th><th>${text.price}</th><th>${text.amount}</th></tr></thead><tbody>${rows}</tbody></table>
<div class="sums">${sums}<div class="total"><span>${text.total}</span><span>${e(money(totals.total))}</span></div>${totals.deposit ? `<div><span>${text.deposit} (${e(plainNumber(totals.depositRate, input.language))}%)</span><span>${e(money(totals.deposit))}</span></div>` : ""}</div>
${input.validUntil || input.notes.trim() ? `<div class="more">${input.validUntil ? `<strong>${text.valid} ${e(input.validUntil)}</strong>\n` : ""}${e(input.notes.trim())}</div>` : ""}</body></html>`;
}
