import type { Tool } from "./types";

export const whatsappPaymentReminderGenerator: Tool = {
  slug: "whatsapp-payment-reminder-generator",
  name: "Payment reminder and follow-up generator",
  title: "WhatsApp payment reminder and follow-up generator",
  seoTitle: "WhatsApp Payment Reminder Message Generator",
  description:
    "Write polite WhatsApp payment reminders and customer follow-ups, with the dates to send them. Free, no sign-up, in four languages.",
  intro: "Get a full set of polite reminders or follow-ups, with the day to send each one.",
  group: "Messages",
  keywords: ["whatsapp payment reminder message", "payment reminder message generator", "whatsapp follow up message generator", "polite payment reminder whatsapp"],
  updated: "2026-12-28",
  steps: [
    "Choose **Payment reminder** or **Follow-up**.",
    "Add the customer, the amount and the due date, or what they asked about.",
    "Send the message marked **Send this one now**. Come back for the next one on its date.",
    "Stop as soon as the customer pays or replies.",
  ],
  body: [
    { type: "h2", id: "when-to-send", text: "When should you send a payment reminder?" },
    {
      type: "table",
      caption: "A payment reminder schedule that stays polite",
      head: ["When", "What it does"],
      rows: [
        ["3 days before", "Gives the customer time to arrange the payment"],
        ["On the due date", "Catches people who meant to pay and forgot"],
        ["3 days late", "Assumes a mistake, and asks for the receipt if it's paid"],
        ["7 days late", "Offers a new date, which often gets an answer"],
        ["14 days late", "Sets a last date and says you'll call"],
      ],
    },
    { type: "h2", id: "how-to-ask", text: "How do you ask for payment politely on WhatsApp?" },
    {
      type: "ul",
      items: [
        "**Name the amount, the date and how to pay.** The customer shouldn't have to look anything up.",
        "**Leave room for a mistake.** “Already paid? Send us the receipt” avoids an awkward argument.",
        "**Write to the customer only.** Never mention a debt in a group, a status or a message to family or work.",
        "**Send it in working hours.** A message at 11 pm feels like pressure.",
      ],
    },
    {
      type: "note",
      title: "Check your local rules",
      text: "Many countries limit how and when a business can ask a consumer for a debt. If a payment is disputed or badly overdue, get local advice before you write again.",
    },
    { type: "h2", id: "follow-ups", text: "How many follow-ups are too many?" },
    {
      type: "p",
      text: "Three is a good limit: after 1, 3 and 7 days. Each one should add something, such as a photo, a new option or an easy way to say no. People can block a number that keeps writing. The [follow-up guide](/blog/whatsapp-follow-up-messages) has more templates and timing.",
    },
    {
      type: "p",
      text: "Rather not keep track by hand? [Wapzora](/) is a free AI chatbot maker for WhatsApp that finds customers who went quiet and drafts a follow-up from the chat. You can approve each one before it goes out.",
    },
  ],
  faqs: [
    {
      question: "Are the customer's details saved?",
      answer: "No. Names, numbers and amounts stay in your browser. They're only sent when you open the message in WhatsApp.",
    },
    {
      question: "Can this tool send the reminders for me?",
      answer: "It writes them and opens the right chat with the text ready. You press send, so you can always check the message first.",
    },
    {
      question: "Can I add a payment link, Pix key or UPI ID?",
      answer: "Yes. Paste it under **How to pay** and it goes into all five reminders. Check it once: a wrong key sends the money to someone else.",
    },
    {
      question: "Which languages can it write in?",
      answer: "English, Brazilian Portuguese, Spanish and Italian. Dates are written the way each language writes them.",
    },
  ],
  related: ["whatsapp-quote-generator", "whatsapp-auto-reply-generator", "ai-whatsapp-template-generator"],
  guides: ["whatsapp-follow-up-messages", "how-to-take-orders-on-whatsapp"],
};
