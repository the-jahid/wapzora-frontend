import type { Tool } from "./types";

export const whatsappButtonGenerator: Tool = {
  slug: "whatsapp-button-generator",
  name: "WhatsApp button generator",
  title: "WhatsApp chat button for your website",
  seoTitle: "WhatsApp Button Generator for Websites",
  description:
    "Design a WhatsApp chat button, preview it and paste the code into your website. Works with WordPress, Shopify, Wix and plain HTML. Free, no sign-up.",
  intro: "Design a floating chat button, see it live and paste one block of code into your site.",
  group: "Links",
  keywords: ["whatsapp button generator", "whatsapp chat button for website", "whatsapp widget for website", "add whatsapp to website"],
  updated: "2026-12-28",
  steps: [
    "Type your WhatsApp number and a first message.",
    "Pick the style, color and position. The preview changes as you go.",
    "Click **Copy code**.",
    "Paste it just before the closing body tag, or into your site builder's custom code box.",
  ],
  body: [
    { type: "h2", id: "where-to-paste", text: "Where to paste the code" },
    {
      type: "table",
      caption: "Adding the WhatsApp button to common site builders",
      head: ["Site", "Where the code goes"],
      rows: [
        ["WordPress", "A header and footer code plugin, in the footer box"],
        ["Shopify", "**Online Store**, **Themes**, **Edit code**, then theme.liquid, just before the closing body tag"],
        ["Wix", "**Settings**, **Custom Code**, placed at the end of the body (needs a site with its own domain)"],
        ["Squarespace", "**Code Injection**, in the footer box (depends on your plan)"],
        ["Your own HTML", "Just before the closing body tag on every page"],
      ],
    },
    { type: "p", text: "Menus change, so search your site builder's help for “custom code” if you don't see these names." },
    { type: "h2", id: "better-button", text: "How to get more chats from the button" },
    {
      type: "ul",
      items: [
        "**Say what happens.** “Ask about sizes” gets more taps than “Contact us”.",
        "**Write the first message for them.** “Hi, I'm on your website and have a question” is one tap to send.",
        "**Only promise what you do.** If you reply from 9 to 6, put that under your name.",
        "**Keep it clear of other buttons.** Move it left if a cookie notice or cart sits on the right.",
      ],
    },
    {
      type: "p",
      text: "A button brings more messages, at all hours. [Wapzora](/) is a free AI chatbot maker for WhatsApp that answers them from your own prices and policies, on the number you already use.",
    },
  ],
  faqs: [
    {
      question: "Will the button slow down my site?",
      answer: "No. It's a few kilobytes of HTML and CSS, with no tracking and nothing loaded from another site.",
    },
    {
      question: "Do I need WhatsApp Business or the API?",
      answer: "No. The button opens a normal chat link, which works with any WhatsApp number.",
    },
    {
      question: "Can I remove the Wapzora link?",
      answer: "Yes. Turn off the last option in the welcome box settings. The button works the same.",
    },
    {
      question: "What happens on a computer?",
      answer: "The link opens the WhatsApp desktop app or WhatsApp Web. Visitors without either see a page that offers a download.",
    },
  ],
  sources: [{ title: "How to use click to chat", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/5913398998672934" }],
  related: ["whatsapp-link-generator", "whatsapp-menu-maker", "whatsapp-auto-reply-generator"],
  guides: ["how-to-create-a-whatsapp-chatbot", "whatsapp-chatbot-for-ecommerce"],
};
