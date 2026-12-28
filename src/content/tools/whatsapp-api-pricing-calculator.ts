import rates from "@/components/free-tools/whatsappRates.json";
import type { Tool } from "./types";

const card = rates.cards[rates.cards.length - 1];
const date = (day: string) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const dollars = (value: number) => `$${value.toFixed(4)}`;

// The table follows whatsappRates.json, so refreshing the rates refreshes it too.
const shown: [label: string, market: string][] = [
  ["United States and Canada", "North America"],
  ["India", "India"],
  ["Brazil", "Brazil"],
  ["Mexico", "Mexico"],
  ["Indonesia", "Indonesia"],
  ["United Kingdom", "United Kingdom"],
  ["Italy", "Italy"],
  ["Spain", "Spain"],
  ["Germany", "Germany"],
  ["Nigeria", "Nigeria"],
];
const rows = shown.map(([label, market]) => {
  const [marketing, utility, , service] = card.rates.USD[rates.markets.indexOf(market)];
  return [label, dollars(marketing), dollars(utility), dollars(service)];
});

export const whatsappApiPricingCalculator: Tool = {
  slug: "whatsapp-api-pricing-calculator",
  name: "WhatsApp API pricing calculator",
  title: "WhatsApp API pricing calculator",
  seoTitle: "WhatsApp API Pricing Calculator by Country",
  description:
    "Work out what the WhatsApp Business API costs per month in your country, with Meta's own rates for marketing, utility, login and service messages.",
  intro: "Work out your monthly cost with Meta's own rates for your country, in 16 currencies.",
  group: "Insights",
  keywords: ["whatsapp api pricing calculator", "whatsapp business api cost", "whatsapp api price per message", "whatsapp conversation pricing"],
  updated: rates.checked > "2026-12-28" ? rates.checked : "2026-12-28",
  steps: [
    "Choose the country your customers are in. Meta charges by the customer's number, not yours.",
    "Enter how many messages of each kind you send a month.",
    "Add your provider's fee and markup, if you use one.",
    "Read your monthly cost and what each kind of message adds.",
  ],
  body: [
    { type: "h2", id: "price-per-message", text: "How much does a WhatsApp API message cost?" },
    {
      type: "table",
      caption: `Meta's price per delivered message in US dollars, from ${date(card.effective)}`,
      head: ["Customer's country", "Marketing", "Utility and login codes", "Replies to customers"],
      rows,
    },
    { type: "p", text: `The calculator covers every country and currency on Meta's rate card. We last checked it on ${date(rates.checked)}.` },
    { type: "h2", id: "what-you-pay-for", text: "What do you pay for, and what's free?" },
    {
      type: "ul",
      items: [
        "**Marketing, utility and authentication templates** are charged per delivered message.",
        "**Replies to customers** (service messages) have been charged since October 1, 2026. The first 1,000 a month on each phone number are free.",
        "**Messages after a click-to-WhatsApp ad** are free while the free entry point window is open.",
        "**High volumes** of utility and authentication messages get 5% to 25% off, in steps. Marketing and service messages don't.",
        "**Your provider** may add a monthly fee, a markup on each message, or both. Meta doesn't set these.",
      ],
    },
    { type: "h2", id: "without-the-api", text: "Do you need the API at all?" },
    {
      type: "table",
      caption: "Ways to use WhatsApp for business, and what Meta charges",
      head: ["", "WhatsApp Business app", "Wapzora on your own number", "WhatsApp Business Platform (API)"],
      rows: [
        ["Meta's charge per message", "None", "None", "Yes, as above"],
        ["Best for", "One person answering", "AI replies, orders and follow-ups for a small business", "Large campaigns, login codes, many agents"],
        ["Setup", "Install the app", "Scan a QR code", "Business verification and a developer or provider"],
      ],
    },
    {
      type: "p",
      text: "[Wapzora](/) is free and connects through Linked devices, the way WhatsApp Web does, so there's no per-message bill. It's made for answering customers who write to you. For bulk campaigns or one-time passwords, use the API.",
    },
  ],
  faqs: [
    {
      question: "Is the WhatsApp Business API free?",
      answer:
        "Access is free, but most messages aren't. Meta charges for each delivered template, and for replies to customers after the first 1,000 a month on each number. Providers may charge on top.",
    },
    {
      question: "Whose country sets the price: mine or the customer's?",
      answer: "The customer's. Meta uses the country code of the number that receives the message. If you write to several countries, work out each one and add them up.",
    },
    {
      question: "Are replies within 24 hours still free?",
      answer:
        "Not all of them. Since October 1, 2026, Meta charges for service messages and for utility templates sent inside the customer service window. Each number gets 1,000 free service messages a month.",
    },
    {
      question: "Which currency will Meta bill me in?",
      answer:
        "The one you chose when you created your account. Meta bills in 16 currencies, each with its own rate card. Businesses based in India must move to rupees by December 31, 2026, and Meta says it will stop delivering messages from their other accounts from January 1, 2027.",
    },
    {
      question: "How exact is this estimate?",
      answer:
        "The message charges use Meta's published rates. It leaves out tax, the higher international rate for login codes in some countries, and Meta Business Agent, which is billed separately.",
    },
  ],
  sources: [
    { title: "Pricing on the WhatsApp Business Platform", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
    { title: "Pricing updates for service and utility messages", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/" },
  ],
  related: ["ai-whatsapp-template-generator", "whatsapp-chat-analyzer", "whatsapp-link-generator"],
  guides: ["how-to-create-a-whatsapp-chatbot", "chatgpt-whatsapp-business"],
};
