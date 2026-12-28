import type { Tool } from "./types";

export const whatsappMenuMaker: Tool = {
  slug: "whatsapp-menu-maker",
  name: "WhatsApp menu and storefront maker",
  title: "WhatsApp menu maker with QR code",
  seoTitle: "WhatsApp Menu Maker With QR Code, Free",
  description:
    "Make a menu or mini storefront with a link and QR code. Customers choose items and send the order to your WhatsApp. Free, no sign-up, no commission.",
  intro: "Make a mini storefront with a link and QR code. Customers pick what they want and the order arrives in your WhatsApp.",
  group: "Sales",
  keywords: ["whatsapp menu maker", "whatsapp menu with qr code", "whatsapp storefront", "digital menu whatsapp order", "whatsapp catalog link"],
  updated: "2026-12-28",
  steps: [
    "Add your shop name and WhatsApp number.",
    "Type your items, or paste a price list with one item a line.",
    "Copy the link and put it in your profile, greeting message and social pages.",
    "Print the QR code for tables, bags or the shop window.",
  ],
  body: [
    { type: "h2", id: "how-orders-arrive", text: "How do orders arrive?" },
    {
      type: "p",
      text: "The customer opens the link, taps + on each item and presses **Send order on WhatsApp**. WhatsApp opens with the whole order written out: items, quantities, total, name and notes. They press send, and it lands in your chat like any other message. There's no app to install, no account and no commission.",
    },
    {
      type: "templates",
      items: [
        {
          label: "What you receive",
          text: "Hi! I'd like to order:\n\n- 4 × Butter croissant: $14.00\n- 1 × Carrot cake: $32.00\n\n*Total: $46.00*\n\nName: Maria\nNotes: Pickup on Friday at 5 pm",
        },
      ],
    },
    { type: "h2", id: "good-to-know", text: "What to know before you print the QR code" },
    {
      type: "ul",
      items: [
        "**The menu lives inside the link.** If you change a price, you get a new link and a new QR code. The old one keeps showing the old menu.",
        "**Longer menus make denser codes.** Up to about 20 items with short descriptions scan easily. For a long menu, share the link, or print the code larger.",
        "**There are no photos.** They don't fit in a link. Use the catalog in WhatsApp Business for pictures.",
        "**Orders aren't paid or confirmed.** The customer sends a request. You reply with the final total and how to pay.",
      ],
    },
    { type: "h2", id: "menu-or-catalog", text: "Menu link or WhatsApp catalog?" },
    {
      type: "table",
      caption: "This menu compared with the catalog in WhatsApp Business",
      head: ["", "This menu", "WhatsApp catalog"],
      rows: [
        ["Works on", "Any phone browser, from a link or QR code", "Inside WhatsApp"],
        ["Photos", "No", "Yes"],
        ["Changing a price", "Makes a new link", "Updates in place"],
        ["Best for", "Tables, flyers, short price lists", "Shops with many products"],
      ],
    },
    {
      type: "p",
      text: "Many shops use both. The [guide to taking orders](/blog/how-to-take-orders-on-whatsapp) covers catalogs, confirmations and tracking. When orders come in faster than you can answer, [Wapzora](/) can confirm the details in the chat and save each order for you, free.",
    },
  ],
  faqs: [
    {
      question: "Is the menu really free?",
      answer: "Yes. There's no charge, no account and no commission on orders. The page carries a small line that says it was made with Wapzora.",
    },
    {
      question: "How do I change my menu later?",
      answer: "Click **Edit an earlier menu**, paste your link and make the change. You get a new link and QR code to share. On the same device, your last draft also opens by itself.",
    },
    {
      question: "Does the link expire?",
      answer: "No. The menu is part of the link, so there's nothing on our side to run out. Keep a copy of the link: we can't recover it for you.",
    },
    {
      question: "Can other people see my menu?",
      answer: "Anyone with the link can, including your WhatsApp number. The page isn't listed in search engines.",
    },
    {
      question: "Can I use it for something other than food?",
      answer: "Yes. It works for any price list: clothing, flowers, cleaning, repairs or beauty treatments. Leave a price empty to show “Ask for the price”.",
    },
  ],
  related: ["whatsapp-link-generator", "whatsapp-quote-generator", "whatsapp-button-generator"],
  guides: ["how-to-take-orders-on-whatsapp", "whatsapp-chatbot-for-restaurants"],
};
