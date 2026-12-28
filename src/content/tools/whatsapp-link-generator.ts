import type { Tool } from "./types";

export const whatsappLinkGenerator: Tool = {
  slug: "whatsapp-link-generator",
  name: "WhatsApp link and QR code generator",
  title: "WhatsApp link and QR code generator",
  seoTitle: "WhatsApp Link and QR Code Generator",
  description:
    "Make a wa.me link with a ready-written message, and a QR code with your color and logo. Free PNG and SVG downloads, no sign-up, never expires.",
  intro: "Make a chat link with a ready-written message, and a QR code in your color with your logo.",
  group: "Links",
  keywords: ["whatsapp link generator", "whatsapp qr code generator", "wa.me link generator", "whatsapp click to chat link"],
  updated: "2026-12-28",
  steps: [
    "Type your WhatsApp number with its country code. The tool shows which country it belongs to.",
    "Add a first message, so customers only have to press send.",
    "Copy the link, or set the color, shape and logo of the QR code.",
    "Scan the code with your phone, then download it as PNG or SVG.",
  ],
  body: [
    { type: "h2", id: "write-it-yourself", text: "How a WhatsApp link works" },
    {
      type: "table",
      caption: "WhatsApp link formats",
      head: ["You want", "Link"],
      rows: [
        ["A chat with your number", "https://wa.me/15550100200"],
        ["A chat with a message ready", "https://wa.me/15550100200?text=Hi%21"],
        ["A message the person sends to anyone", "https://wa.me/?text=Hi%21"],
      ],
    },
    { type: "p", text: "Write the number in full international form: country code first, with no plus sign, zeros in front, spaces or dashes." },
    { type: "h2", id: "where-to-use", text: "Where to put your link and QR code" },
    {
      type: "ul",
      items: [
        "**Link:** Instagram and TikTok bios, your Google Business Profile, email signatures and ads.",
        "**QR code:** shop windows, packaging, receipts, business cards and tables.",
        "**A different first message for each place.** “Hi, I saw your flyer” tells you where the customer came from.",
      ],
    },
    { type: "h2", id: "print", text: "How to print a QR code that scans" },
    {
      type: "ul",
      items: [
        "Print it at least 2 cm (0.8 in) wide on a card, and larger where people stand further away.",
        "Use a dark code on a light background, and leave the white border.",
        "Keep the first message short. More text makes a denser code.",
        "Use the SVG for print. It stays sharp at any size.",
      ],
    },
  ],
  faqs: [
    {
      question: "Does the WhatsApp link or QR code expire?",
      answer: "No. It's a direct link to WhatsApp and doesn't pass through us. It works as long as your number is on WhatsApp.",
    },
    {
      question: "Why does my link say the phone number is invalid?",
      answer: "Usually the country code is missing, or there's a zero in front of the local number. Type it here with the country code, and check that the right country appears.",
    },
    {
      question: "Can I change the message after printing the QR code?",
      answer: "No. The message is part of the code. Make a new one, or leave the message out if you expect to change it.",
    },
    {
      question: "Can I see how many people used the link?",
      answer: "Not with a direct link. Use a different first message in each place, and count the chats that start with each one.",
    },
  ],
  sources: [{ title: "How to use click to chat", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/5913398998672934" }],
  related: ["whatsapp-button-generator", "whatsapp-menu-maker", "whatsapp-auto-reply-generator"],
  guides: ["how-to-create-a-whatsapp-chatbot", "how-to-take-orders-on-whatsapp"],
};
