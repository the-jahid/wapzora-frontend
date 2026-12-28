import type { Tool } from "./types";

export const whatsappTextFormatter: Tool = {
  slug: "whatsapp-text-formatter",
  name: "WhatsApp text formatter",
  title: "WhatsApp text formatter",
  seoTitle: "WhatsApp Text Formatter: Bold, Italic, Lists",
  description:
    "Make WhatsApp text bold, italic, struck through or monospaced, add lists and quotes, and preview the message. Includes 13 fancy fonts. Free.",
  intro: "Make text bold, italic or struck through, add lists and quotes, and see the message before you send it.",
  group: "Messages",
  keywords: ["whatsapp text formatter", "whatsapp bold text generator", "whatsapp message formatter", "whatsapp font generator"],
  updated: "2026-12-28",
  steps: [
    "Type or paste your message.",
    "Select some words and click a format. For lists and quotes, select the lines.",
    "Check the preview, then copy the message or open it in WhatsApp.",
  ],
  body: [
    { type: "h2", id: "symbols", text: "WhatsApp formatting symbols" },
    {
      type: "table",
      caption: "What to type for each WhatsApp format",
      head: ["Format", "Type this", "Good for"],
      rows: [
        ["Bold", "*text*", "Prices, dates, order numbers"],
        ["Italic", "_text_", "Notes and small print"],
        ["Strikethrough", "~text~", "Old prices"],
        ["Monospace", "```text```", "Codes and tables"],
        ["Inline code", "`text`", "Coupon codes and references"],
        ["Bulleted list", "- text", "Items without an order"],
        ["Numbered list", "1. text", "Steps and choices"],
        ["Quote", "> text", "Conditions, or repeating a question"],
      ],
    },
    { type: "h2", id: "not-working", text: "Why isn't my formatting working?" },
    {
      type: "ul",
      items: [
        "**There's a space inside the symbol.** *text* works, and * text * doesn't.",
        "**The symbol touches another letter.** Leave a space or punctuation mark outside it.",
        "**The bold runs over two lines.** Add the symbols to each line. This tool does it for you.",
        "**A list needs a space.** Write “- item”, not “-item”.",
      ],
    },
    { type: "h2", id: "fancy-fonts", text: "Can you change the font in WhatsApp?" },
    {
      type: "p",
      text: "WhatsApp has no font setting beyond these formats. The **Fancy fonts** tab swaps your letters for look-alike Unicode symbols, which show up on most phones. Screen readers may skip them and search can't find them, so keep them for a name or a short heading.",
    },
  ],
  faqs: [
    {
      question: "How do I make text bold in WhatsApp?",
      answer: "Put a star on each side with no space inside, like *this*. You can also select the text in WhatsApp and choose Bold from the menu.",
    },
    {
      question: "Can I use bold and italic together?",
      answer: "Yes. Put one set of symbols inside the other, like *_this_*. The preview shows how it will look.",
    },
    {
      question: "Does the formatting work on every phone?",
      answer: "Yes, on iPhone, Android, WhatsApp Web and the desktop apps. The formats are part of WhatsApp, so the other person doesn't need anything.",
    },
    {
      question: "Do you save my messages?",
      answer: "No. The formatter runs in your browser, and the text is gone when you close the page.",
    },
  ],
  sources: [{ title: "How to format your messages", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/539178204879377" }],
  related: ["ai-whatsapp-template-generator", "whatsapp-auto-reply-generator", "whatsapp-quote-generator"],
  guides: ["whatsapp-auto-reply", "whatsapp-follow-up-messages"],
};
