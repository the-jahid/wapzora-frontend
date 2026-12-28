import type { Tool } from "./types";

export const whatsappAutoReplyGenerator: Tool = {
  slug: "whatsapp-auto-reply-generator",
  name: "WhatsApp auto-reply generator",
  title: "WhatsApp auto-reply generator",
  seoTitle: "WhatsApp Auto-Reply & Away Message Generator",
  description:
    "Write WhatsApp greeting, away, busy and holiday messages for your business. Free, no sign-up, in English, Portuguese, Spanish and Italian.",
  intro: "Get greeting, away, busy and holiday messages for your business, ready to paste into WhatsApp Business.",
  group: "Messages",
  keywords: ["whatsapp auto reply generator", "whatsapp away message generator", "whatsapp greeting message generator", "whatsapp business auto reply message"],
  updated: "2026-12-28",
  steps: [
    "Choose **Greeting**, **Away**, **Busy** or **Holiday**.",
    "Add your business name, type of business and opening hours.",
    "Copy the version you like. Fill in anything left in [brackets].",
    "In WhatsApp Business, open **Tools**, choose **Greeting message** or **Away message**, paste the text and save.",
  ],
  body: [
    { type: "h2", id: "which-message", text: "Which auto-reply should you use?" },
    {
      type: "table",
      caption: "WhatsApp Business auto-replies and when they go out",
      head: ["Message", "When WhatsApp sends it", "What it should say"],
      rows: [
        ["Greeting", "On a customer's first message, or after 14 days without a chat", "Who you are and what to send you"],
        ["Away", "While you're closed, on the schedule you set", "When you open and what to leave you"],
        ["Busy", "Always, until you turn it off", "How long the wait is"],
        ["Holiday", "Between the dates you choose", "The day you're back"],
      ],
    },
    { type: "h2", id: "good-auto-reply", text: "What makes a good auto-reply?" },
    {
      type: "ul",
      items: [
        "**It asks for something.** “Send us your order and address” saves a round of messages. “We'll be in touch” doesn't.",
        "**It gives a time.** A customer who knows you open at 9 waits. One who doesn't writes to the next shop.",
        "**It's short.** Two or three lines fit on a phone screen without scrolling.",
        "**It's true.** Only promise a reply time you keep.",
      ],
    },
    { type: "h2", id: "limits", text: "What an auto-reply can't do" },
    {
      type: "p",
      text: "A greeting or away message sends everyone the same text. It can't tell a customer whether the blue dress comes in medium. For that you need a person or an AI agent: [Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp that answers from your own prices and policies. The [auto-reply guide](/blog/whatsapp-auto-reply) compares every option.",
    },
  ],
  faqs: [
    {
      question: "Is this auto-reply generator free?",
      answer: "Yes. It's free, needs no account and has no limit. What you type stays in your browser.",
    },
    {
      question: "Can I use these messages in the regular WhatsApp app?",
      answer: "The regular app has no automatic replies. You need WhatsApp Business, which is also free. You can still copy the text and send it by hand.",
    },
    {
      question: "What's the difference between a greeting and an away message?",
      answer:
        "A greeting welcomes someone who writes for the first time, or after 14 days without a chat. An away message goes out while you're closed or busy, on the schedule you choose.",
    },
    {
      question: "Why isn't my away message sending?",
      answer:
        "Check that it's turned on, that the schedule covers the current time, and that the customer is in the recipients you chose. Your phone also needs an internet connection.",
    },
  ],
  sources: [
    { title: "How to use greeting messages", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/501866148528310" },
    { title: "How to use away messages", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/2565868990219715" },
  ],
  related: ["ai-whatsapp-template-generator", "whatsapp-payment-reminder-generator", "whatsapp-text-formatter"],
  guides: ["whatsapp-auto-reply", "how-to-create-a-whatsapp-chatbot"],
};
