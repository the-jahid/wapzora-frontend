import type { Tool } from "./types";

export const whatsappQuoteGenerator: Tool = {
  slug: "whatsapp-quote-generator",
  name: "WhatsApp quote generator",
  title: "WhatsApp quote generator",
  seoTitle: "WhatsApp Quote Generator: Message and PDF",
  description:
    "Turn your items and prices into a clear quote to send on WhatsApp or save as a PDF. Adds discounts, tax, delivery and deposit. Free, no sign-up.",
  intro: "Add your items and prices to get a clear quote, as a WhatsApp message or a PDF.",
  group: "Sales",
  keywords: ["whatsapp quote generator", "quotation format for whatsapp", "free quote generator", "send quotation on whatsapp"],
  updated: "2026-12-28",
  steps: [
    "Add your business name, the customer and your currency.",
    "List each item with its quantity and price.",
    "Add a discount, delivery, tax or deposit if you need them. The totals update as you type.",
    "Copy the quote, open it in WhatsApp, or save it as a PDF.",
  ],
  body: [
    { type: "h2", id: "what-to-include", text: "What should a quote include?" },
    {
      type: "ul",
      items: [
        "**Every item with its own price.** One lump sum invites the question “what's in it?”",
        "**The total, with tax and delivery.** Surprises at the end lose sales.",
        "**An end date.** It protects you when your costs change, and gives the customer a reason to decide.",
        "**What's not included.** Write it in the notes: extra changes, installation, materials.",
        "**The next step.** This quote ends by asking the customer to reply YES, so you have a clear answer in writing.",
      ],
    },
    { type: "h2", id: "message-or-pdf", text: "Message or PDF: which should you send?" },
    {
      type: "table",
      caption: "Sending a quote on WhatsApp",
      head: ["", "Message", "PDF"],
      rows: [
        ["Best for", "Small jobs and quick answers", "Bigger jobs, companies and anyone who needs approval"],
        ["The customer can", "Read it at once and reply", "Print it and forward it"],
        ["To send it", "Copy it, or tap **Open in WhatsApp**", "Save it, then attach it as a document"],
      ],
    },
    {
      type: "p",
      text: "For a bigger job, send both: the PDF, then a short message with the total and the end date. If you don't hear back, the [follow-up generator](/tools/whatsapp-payment-reminder-generator) has messages for a quote that went quiet.",
    },
  ],
  faqs: [
    {
      question: "Is a quote the same as an invoice?",
      answer:
        "No. A quote offers a price before the work starts. An invoice asks for payment afterwards, and many countries set rules for what it must contain. This tool makes quotes, not tax invoices.",
    },
    {
      question: "How is the tax worked out?",
      answer: "On the items after the discount, plus delivery. If your prices already include tax, leave the field empty. Rules differ by country, so check yours.",
    },
    {
      question: "How do I save the quote as a PDF?",
      answer: "Click **Print or save as PDF**, then choose **Save as PDF** as the printer. On a phone, use the share button in the print preview.",
    },
    {
      question: "Do you keep my prices or customers?",
      answer: "No. The quote is made in your browser and disappears when you close the page. Save the PDF if you need a copy.",
    },
  ],
  related: ["whatsapp-payment-reminder-generator", "whatsapp-menu-maker", "whatsapp-text-formatter"],
  guides: ["how-to-take-orders-on-whatsapp", "whatsapp-follow-up-messages"],
};
