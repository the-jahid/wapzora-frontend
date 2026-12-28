import type { Tool } from "./types";

export const aiWhatsappTemplateGenerator: Tool = {
  slug: "ai-whatsapp-template-generator",
  name: "AI WhatsApp template generator",
  title: "AI WhatsApp message template generator",
  seoTitle: "AI WhatsApp Message Template Generator",
  description:
    "Let AI write your WhatsApp offers, order updates, reminders and replies, as messages or API templates with variables. Free, no sign-up, 16 languages.",
  intro: "Say what you do, and AI writes three versions of your offer, reminder or update, as a message or an API template.",
  group: "Messages",
  keywords: ["ai whatsapp message generator", "whatsapp template generator", "whatsapp message template generator", "ai whatsapp template"],
  updated: "2026-12-28",
  steps: [
    "Choose the kind of message.",
    "Say what your business does, and add the details that matter: price, date, conditions.",
    "Pick a tone and a language, then click **Write 3 versions**.",
    "Copy one as a **WhatsApp message**, or switch to **API template** to get numbered variables.",
  ],
  body: [
    { type: "h2", id: "api-templates", text: "When do you need an API template?" },
    {
      type: "p",
      text: "Only when you use the WhatsApp Business Platform (the API) and want to write first. Meta has to approve the template before you can send it. In the WhatsApp and WhatsApp Business apps you can send any of these messages as they are.",
    },
    {
      type: "table",
      caption: "How Meta files common WhatsApp templates",
      head: ["Message", "Usual category"],
      rows: [
        ["Offer, news, abandoned cart", "Marketing"],
        ["Order confirmation, delivery update", "Utility"],
        ["Payment or appointment reminder", "Utility"],
        ["Review request about one specific order", "Utility"],
        ["General survey or review request", "Marketing"],
        ["One-time password", "Authentication, with Meta's own fixed text"],
      ],
    },
    { type: "p", text: "The category sets the price. The [API pricing calculator](/tools/whatsapp-api-pricing-calculator) shows what each one costs in your country." },
    { type: "h2", id: "approval", text: "How to get a template approved" },
    {
      type: "ul",
      items: [
        "**Don't start or end with a variable.** Meta rejects templates that do. This tool warns you.",
        "**Keep the body under 1,024 characters.** A header or footer can have 60.",
        "**Send a sample for every variable,** so the reviewer sees a real message.",
        "**Keep offers out of utility templates.** One line about a discount makes the whole template marketing.",
      ],
    },
    { type: "h2", id: "better-results", text: "How to get better results from the AI" },
    {
      type: "p",
      text: "Give it facts, not adjectives. “20% off all pizzas on Tuesdays until January 31, pickup only” gives you something to send. “Great offer” gives you filler. The AI is told not to invent prices, dates or links, so anything you leave out comes back in [brackets].",
    },
  ],
  faqs: [
    {
      question: "Is the AI template generator free?",
      answer: "Yes, with no account. To keep it free for everyone, each visitor can use it 20 times an hour.",
    },
    {
      question: "What happens to the text I type?",
      answer:
        "It's sent to our server and to our AI provider, OpenAI, to write the messages. We don't save it. Leave out customers' names, numbers and other personal details.",
    },
    {
      question: "Will Meta approve these templates?",
      answer: "Nobody can promise that. The tool checks the length and where the variables sit. Meta also looks at the category, the wording and your account.",
    },
    {
      question: "Can the AI reply to customers too?",
      answer: "Not in this tool, which only writes text for you to copy. [Wapzora](/) does: it's a free, no-code AI chatbot maker that answers customers on your WhatsApp number.",
    },
  ],
  sources: [
    { title: "Template categorization", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization" },
    { title: "Template components", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/components" },
    { title: "Template review", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review/" },
  ],
  related: ["whatsapp-api-pricing-calculator", "whatsapp-auto-reply-generator", "whatsapp-text-formatter"],
  guides: ["whatsapp-follow-up-messages", "chatgpt-whatsapp-business"],
};
