import type { Tool } from "./types";

export const whatsappChatAnalyzer: Tool = {
  slug: "whatsapp-chat-analyzer",
  name: "WhatsApp chat analyzer for business",
  title: "WhatsApp chat analyzer for business",
  seoTitle: "WhatsApp Chat Analyzer for Business",
  description:
    "See what customers ask most, how fast you reply and which messages got no answer. Free, and your chats never leave your device.",
  intro: "See what customers ask most, how fast you reply and who never got an answer. Your chats stay on your device.",
  group: "Insights",
  keywords: ["whatsapp chat analyzer", "whatsapp chat analyzer for business", "whatsapp response time", "whatsapp business analytics"],
  updated: "2026-12-28",
  steps: [
    "Export one or more customer chats from WhatsApp, without media.",
    "Drop the files here. They're read on your device and never uploaded.",
    "Check that the right name is marked as your business, and set your opening hours.",
    "Open each topic to see real questions and a tip.",
  ],
  body: [
    { type: "h2", id: "what-it-shows", text: "What does the report show?" },
    {
      type: "table",
      caption: "How to read your chat report",
      head: ["Number", "How it's counted", "What to do with it"],
      rows: [
        ["Typical first reply", "The middle value of all waits, from the customer's first message to your answer", "Compare it with your opening-hours figure to see what nights cost you"],
        ["No reply", "Nothing from you within three days. A closing “thanks” doesn't count", "Write to the recent ones today"],
        ["Sent while you're closed", "Customer messages outside the hours you set", "If it's high, set an away message"],
        ["What customers ask about", "Questions grouped by topic, in English, Portuguese, Spanish, Italian and Hinglish", "Write one good answer for each of the top three"],
      ],
    },
    { type: "h2", id: "use-the-results", text: "How to use the results" },
    {
      type: "ol",
      items: [
        "**Answer the top three questions once.** Save them as quick replies in WhatsApp Business.",
        "**Cover the hours you miss.** The [auto-reply generator](/tools/whatsapp-auto-reply-generator) writes an away message for them.",
        "**Give the list to an AI agent.** Click **Copy the questions**, add your answers, and paste them into a Wapzora knowledge base. [Wapzora](/) is free and answers customers day and night from what you give it.",
      ],
    },
    { type: "h2", id: "privacy", text: "Is it safe to analyze customer chats here?" },
    {
      type: "p",
      text: "The file is opened by your own browser. The page has no upload, and nothing from the chat is saved when you close it. The exported file itself is still on your phone or computer, so delete it when you're done.",
    },
  ],
  faqs: [
    {
      question: "How do I export a WhatsApp chat?",
      answer:
        "On iPhone, open the chat, tap the name at the top and choose **Export chat**. On Android, open the chat, tap the three dots, then **More** and **Export chat**. Choose **Without media**.",
    },
    {
      question: "Can I analyze all my chats at once?",
      answer: "WhatsApp exports one chat at a time, but you can drop up to 50 files here together. Ten to twenty recent customers are enough to see a pattern.",
    },
    {
      question: "Does it work with WhatsApp Business?",
      answer: "Yes. Chats exported from WhatsApp and WhatsApp Business have the same format.",
    },
    {
      question: "How exact are the topics?",
      answer:
        "The tool matches words, not meaning, so treat the counts as a guide. Open a topic to check the examples. A message can count under two topics, such as price and delivery.",
    },
    {
      question: "Why are some messages missing?",
      answer: "WhatsApp leaves view-once messages out of an export, and very long chats may be cut to the most recent messages.",
    },
  ],
  sources: [{ title: "How to export your chat history", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/1180414079177245" }],
  related: ["whatsapp-auto-reply-generator", "ai-whatsapp-template-generator", "whatsapp-payment-reminder-generator"],
  guides: ["whatsapp-auto-reply", "how-to-create-a-whatsapp-chatbot"],
};
