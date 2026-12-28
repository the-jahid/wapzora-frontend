import data from "./whatsappRates.json";

// The arithmetic behind the WhatsApp API pricing calculator, on Meta's own rate
// cards. scripts/update-whatsapp-rates.mjs writes whatsappRates.json.

export type Category = "marketing" | "utility" | "authentication" | "service";
export const categories: Category[] = ["marketing", "utility", "authentication", "service"];

/** Service messages each phone number sends free every month, since 1 October 2026. */
export const FREE_SERVICE_MESSAGES = 1000;

type Rates = Record<string, number[][]>;
export type Card = { effective: string; rates: Rates };

export const cards = data.cards as unknown as Card[];
export const ratesChecked = data.checked;
export const billingCurrencies = Object.keys(cards[0].rates);

const markets = data.markets;
const tiers = data.tiers as number[][][];
const countries = data.countries as [name: string, iso: string, market: number][];

export const OTHER = "other";

export const countryOptions = [
  ...countries.map(([label, value]) => ({ value, label })),
  { value: OTHER, label: "Any other country" },
];

function marketOf(iso: string) {
  return countries.find((country) => country[1] === iso)?.[2] ?? markets.indexOf("Other");
}

/** The group Meta prices a country in, when it isn't a market of its own. */
export function marketName(iso: string) {
  const name = markets[marketOf(iso)];
  return name === countries.find((country) => country[1] === iso)?.[0] ? "" : name;
}

const euro = new Set(["AT", "BE", "BG", "DE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LV", "NL", "PT", "SI", "SK"]);
const local: Record<string, string> = {
  AE: "AED", AR: "ARS", AU: "AUD", BR: "BRL", CL: "CLP", CO: "COP", GB: "GBP", ID: "IDR", IN: "INR", MX: "MXN", MY: "MYR", PE: "PEN", SA: "SAR", SG: "SGD",
};

/** The currency a business in this country most likely pays Meta in. */
export function currencyFor(iso: string) {
  const currency = euro.has(iso) ? "EUR" : (local[iso] ?? "USD");
  return billingCurrencies.includes(currency) ? currency : "USD";
}

/** The card in force on a day: the latest that has started. */
export function cardOn(day: string) {
  return cards.findLast((card) => card.effective <= day) ?? cards[0];
}

export type Line = {
  category: Category;
  sent: number;
  free: number;
  /** The list rate. Past the first volume tier, `cost` uses lower ones. */
  rate: number;
  cost: number;
  tiered: boolean;
};

export function estimate(card: Card, currency: string, iso: string, sent: Record<Category, number>, numbers: number): { lines: Line[]; total: number } {
  const market = marketOf(iso);
  const rates = card.rates[currency][market];
  // Meta publishes four decimals, two for the rupiah.
  const unit = currency === "IDR" ? 100 : 10_000;

  const lines = categories.map((category, index): Line => {
    const rate = rates[index];
    const free = category === "service" ? Math.min(sent.service, FREE_SERVICE_MESSAGES * numbers) : 0;
    const billed = sent[category] - free;
    if (category !== "utility" && category !== "authentication") {
      return { category, sent: sent[category], free, rate, cost: billed * rate, tiered: false };
    }
    // Volume tiers: the messages inside each tier cost 5% less than the tier before, down to 25% off.
    const ends = [...tiers[market][category === "utility" ? 0 : 1], Infinity];
    let cost = 0;
    let from = 0;
    ends.forEach((end, tier) => {
      const inside = Math.max(0, Math.min(billed, end) - from);
      cost += (inside * Math.round(rate * (1 - tier * 0.05) * unit)) / unit;
      from = end;
    });
    return { category, sent: sent[category], free, rate, cost, tiered: billed > ends[0] };
  });
  return { lines, total: lines.reduce((sum, line) => sum + line.cost, 0) };
}
