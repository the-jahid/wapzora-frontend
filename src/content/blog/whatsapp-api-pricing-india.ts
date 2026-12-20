import type { Post } from "./types";

export const whatsappApiPricingIndia: Post = {
  slug: "whatsapp-api-pricing-india",
  lang: "en-IN",
  title: "WhatsApp API pricing in India: 2027 rates in rupees, sample bills and free options",
  seoTitle: "WhatsApp API Pricing in India: 2027 Rates in ₹",
  description:
    "WhatsApp API pricing in India for 2027: ₹0.8631 per marketing message, ₹0.115 for utility and service, GST, provider plans, sample bills and free options.",
  section: "Pricing",
  keywords: [
    "whatsapp api pricing india",
    "whatsapp business api pricing india",
    "whatsapp api pricing in india",
    "is whatsapp api free",
    "whatsapp chatbot price in india",
    "cheapest whatsapp api india",
    "whatsapp api free",
    "whatsapp business api price",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Meta Platforms", sameAs: "https://en.wikipedia.org/wiki/Meta_Platforms" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
    { name: "Goods and Services Tax (India)", sameAs: "https://en.wikipedia.org/wiki/Goods_and_Services_Tax_(India)" },
  ],
  published: "2026-12-20",
  updated: "2026-12-20",
  answer:
    "In India, Meta charges ₹0.8631 for each marketing message on the WhatsApp Business API, and ₹0.115 for each utility, authentication or service message, plus 18% GST. The first 1,000 service messages per number each month are free. These rupee rates stay the same from 1 January 2027. Most businesses also pay a provider, often ₹1,500 to ₹3,200 a month. If you only reply to customers, you may not need the API at all.",
  takeaways: [
    "Meta's rupee rate card lists India at ₹0.8631 for marketing and ₹0.115 for utility, authentication and service messages. The 1 January 2027 card keeps the same figures.",
    "Replies are no longer fully free. Since 1 October 2026, each number gets 1,000 free service messages a month, then pays per message.",
    "Deadline: eligible Indian businesses must move every API account to rupee billing by 31 December 2026. Meta says it will stop delivering messages from non-INR accounts from 1 January 2027.",
    "The WhatsApp Business app stays free and isn't part of this pricing.",
    "Wapzora is a free, no-code AI chatbot maker for WhatsApp that works without the API. It suits replies and orders, not bulk campaigns.",
  ],
  body: [
    { type: "h2", id: "rates", text: "WhatsApp API rates in India, in rupees" },
    {
      type: "table",
      caption: "Meta's rates per delivered message to Indian numbers, before GST",
      head: ["Message type", "Example", "Rate from 1 Oct 2026", "Rate from 1 Jan 2027"],
      rows: [
        ["Marketing", "Diwali offer, new collection, abandoned cart", "₹0.8631", "₹0.8631"],
        ["Utility", "Order confirmed, payment receipt, delivery update", "₹0.115", "₹0.115"],
        ["Authentication", "OTP for login", "₹0.115", "₹0.115"],
        ["Service", "Your reply to a customer's question", "1,000 free a month, then ₹0.115", "1,000 free a month, then ₹0.115"],
        ["Authentication-international", "OTPs from eligible overseas businesses", "₹2.4971", "₹2.4971"],
      ],
    },
    {
      type: "p",
      text: "Source: the INR rate cards on [Meta's pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), read on 20 December 2026. Meta charges by the customer's country, not yours, so a message to a customer in Dubai costs more. Meta also says rupee rates to all other countries go up on 1 January 2027, which matters if you sell to NRIs.",
    },
    {
      type: "p",
      text: "GST is extra: [18% on these charges](https://whautomate.com/whatsapp-business-api-pricing-india). A marketing message therefore costs about ₹1.02, and a utility or service message about ₹0.136.",
    },

    { type: "h2", id: "inr-deadline", text: "The 31 December 2026 rupee billing deadline" },
    {
      type: "p",
      text: "This is the urgent part if you already use the API. Meta moved Indian billing to rupees during 2026. Its pricing page says eligible customers must migrate all their messaging accounts to INR by 31 December 2026, because from 1 January 2027 it “will no longer deliver the messages” of their non-INR accounts. Eligible means solution providers and directly integrated businesses whose Sold-To country in Meta's Billing Hub is India.",
    },
    {
      type: "ul",
      items: [
        "**You pay through a provider** (AiSensy, Interakt, Wati and similar): ask them in writing whether your account is already on INR.",
        "**You connect directly to Meta:** check the currency of every WhatsApp account in your business portfolio, including old test numbers.",
        "**You use the WhatsApp Business app or Wapzora:** nothing to do. Neither is billed through the API.",
      ],
    },

    { type: "h2", id: "what-changed", text: "What changed on 1 October 2026" },
    {
      type: "p",
      text: "Until September 2026, answering a customer within 24 hours cost nothing on the API. That ended on 1 October. [Business Standard reported](https://www.business-standard.com/world-news/whatsapp-business-pricing-changes-from-today-what-indian-firms-should-know-126100100165_1.html) that every reply beyond 1,000 a month per number now costs ₹0.115, whether a person or a third-party AI system writes it. Utility messages sent inside the 24-hour window, free since July 2025, are charged too.",
    },
    {
      type: "p",
      text: "Three things are still free: messages customers send you, the 1,000 monthly service messages, and messages inside a free entry point window, which opens when someone contacts you from a Click to WhatsApp ad and can last up to 7 days.",
    },

    { type: "h2", id: "real-bills", text: "What a small business actually pays: three sample bills" },
    {
      type: "table",
      caption: "Meta charges for one month, one number, all customers in India",
      head: ["Business", "Messages in a month", "Meta charges", "With 18% GST"],
      rows: [
        ["Local shop that only replies", "3,000 service", "₹230", "₹271"],
        ["Boutique with small campaigns", "2,000 marketing, 500 utility, 4,000 service", "₹2,129", "₹2,512"],
        ["Coaching institute in admission season", "10,000 marketing, 5,000 utility, 8,000 service", "₹10,011", "₹11,813"],
      ],
    },
    {
      type: "p",
      text: "How we worked it out: the first 1,000 service messages are deducted, the rest are multiplied by the rates above, and GST is added at the end. Your provider's monthly plan and any markup come on top.",
    },

    { type: "h2", id: "provider-plans", text: "WhatsApp API providers in India: plans and markups" },
    {
      type: "p",
      text: "You can connect to Meta directly if you have a developer. Most small businesses use a provider for the inbox, templates and chatbot builder, and that's often the bigger part of the bill.",
    },
    {
      type: "table",
      caption: "Published prices, before GST",
      head: ["Provider", "Monthly plan", "Marketing message", "Utility or service message"],
      rows: [
        ["Meta directly", "No plan; you build the software", "₹0.8631", "₹0.115"],
        ["AiSensy", "Free plan, then from ₹1,500", "₹1.09", "₹0.145"],
        ["Wati", "From ₹2,699, billed quarterly", "Charged separately", "Charged separately"],
      ],
    },
    {
      type: "p",
      text: "Plan prices come from [eChai's comparison, dated 10 November 2026](https://echai.ventures/explore/compare/aisensy-vs-wati), and AiSensy's message rates from [its own pricing page](https://aisensy.com/pricing). AiSensy's rates work out about 26% above Meta's. AiSensy also sells its chatbot builder and AI agent as paid add-ons. Prices change often, so confirm before you pay.",
    },
    { type: "h3", text: "Questions to ask before you sign up" },
    {
      type: "ul",
      items: [
        "What do you charge per marketing, utility and service message, and is that Meta's rate or marked up?",
        "Is GST included in the prices you quoted?",
        "Are the chatbot, AI replies and extra team members part of the plan?",
        "Do unused message credits expire?",
        "Can I move my number to another provider, and how long does it take?",
      ],
    },

    { type: "h2", id: "is-it-free", text: "Is the WhatsApp API free?" },
    {
      type: "p",
      text: "No, but a very small business can run it for close to nothing. Meta charges no monthly fee for access. If you send no campaigns and stay under 1,000 replies a month, Meta's bill can be zero. You still need software to send and read the messages, and that's where most “free WhatsApp API” offers earn their money.",
    },
    {
      type: "table",
      caption: "Free and paid ways to use WhatsApp for business in India",
      head: ["Option", "Cost", "Good for", "Limits"],
      rows: [
        ["WhatsApp Business app", "Free", "One owner, catalogue, greeting and away messages", "Fixed replies only"],
        [
          "Meta's Business AI in the app",
          "Check the terms in your app",
          "Answering common questions from your profile and catalogue",
          "Eligible businesses only; turning it on disconnects linked devices",
        ],
        ["Wapzora", "Free", "AI replies, orders and follow-ups on your current number", "Not for bulk campaigns or OTPs"],
        ["WhatsApp API with a provider", "Per message, plus a plan", "Campaigns, OTPs, large teams", "Templates need approval; costs grow with volume"],
      ],
    },
    {
      type: "p",
      text: "Meta [launched Business AI for small businesses in India](https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/) in May 2026. It works in all native Indian languages for businesses that meet its criteria. WhatsApp's help page says turning it on [disconnects any linked devices](https://faq.whatsapp.com/291930066973116), which includes WhatsApp Web and Wapzora.",
    },

    { type: "h2", id: "do-you-need-it", text: "Do you need the API? A quick test" },
    {
      type: "p",
      text: "You need the API if any of these is true:",
    },
    {
      type: "ul",
      items: [
        "You send offers or updates to thousands of opted-in customers.",
        "Your app or website sends OTPs or automatic order updates.",
        "Ten or more people answer from the same number.",
        "You must connect WhatsApp to a CRM or ERP with approved templates.",
      ],
    },
    {
      type: "p",
      text: "You probably don't if customers message you first and you mostly answer questions about price, timing, stock and delivery. That describes most shops, tutors, home sellers and service providers. A chatbot on your existing number does the job without per-message charges.",
    },

    { type: "h2", id: "chatbot-price", text: "WhatsApp chatbot price in India, and how to start free" },
    {
      type: "p",
      text: "An API chatbot costs the provider's plan, sometimes a chatbot add-on, and the per-message rates above. [Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. It connects through **Linked devices**, the same way WhatsApp Web does, so there's no API application, no template approval and no per-message fee. Setup takes about a minute:",
    },
    {
      type: "ol",
      items: [
        "Upload your price list, timings and FAQs under **Knowledge Base**, as PDF, Word, CSV or text.",
        "Create an agent under **Chat Agents** and tell it how to reply.",
        "Scan the QR code under **Phone Numbers** with the WhatsApp you already use.",
        "Test it with real questions, in English and Hindi, before you share the number.",
      ],
    },
    {
      type: "note",
      title: "Know the trade-off",
      text: "Wapzora isn't part of Meta's WhatsApp Business Platform. WhatsApp can restrict any number that sends unwanted or bulk messages, so use it to answer people who contact you, not to blast offers. Open WhatsApp on your phone at least once every [14 days](https://faq.whatsapp.com/647349420360876), or linked devices are logged out.",
    },
    {
      type: "p",
      text: "Our guide to [creating a WhatsApp chatbot](/blog/how-to-create-a-whatsapp-chatbot) compares four ways to build one, step by step.",
    },

    { type: "h2", id: "reduce-costs", text: "How to lower your WhatsApp API bill" },
    {
      type: "ul",
      items: [
        "**Put everything in one reply.** Five short messages now count as five service messages.",
        "**Send campaigns to people who buy.** At ₹0.8631 each, 10,000 messages to a cold list cost ₹8,631 before GST.",
        "**Use utility templates correctly.** An order update costs ₹0.115. Add an offer to it and Meta can treat it as marketing at more than seven times the price.",
        "**Use Click to WhatsApp ads for launches.** Chats that start there open a free window of up to 7 days.",
        "**Compare the markup, not just the plan.** On 10,000 marketing messages, ₹1.09 instead of ₹0.8631 is ₹2,269 extra.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the price of the WhatsApp API in India?",
      answer:
        "Meta charges ₹0.8631 per marketing message and ₹0.115 per utility, authentication or service message to Indian numbers, plus 18% GST. The first 1,000 service messages per number each month are free. Provider plans are extra, for example from ₹1,500 a month at AiSensy.",
    },
    {
      question: "Is the WhatsApp API free to use?",
      answer:
        "Access is free, messages aren't. Each number gets 1,000 free service messages a month, and messages from customers cost nothing. Marketing, utility and authentication messages are charged from the first one. The WhatsApp Business app and Wapzora are free and don't use the API.",
    },
    {
      question: "Which is the cheapest WhatsApp API provider in India?",
      answer:
        "Connecting directly to Meta has the lowest message rate, but you need your own software. Among providers, add the plan, the markup per message and paid add-ons for your real volume. If you only need replies, a tool that doesn't use the API, such as Wapzora, costs nothing.",
    },
    {
      question: "Will WhatsApp API prices go up in India in 2027?",
      answer:
        "Not on 1 January 2027. Meta's INR card for that date keeps India at ₹0.8631 and ₹0.115. Rupee rates for messages to other countries rise. Meta can change rates on the first day of a quarter, so check again before April.",
    },
    {
      question: "How much does a WhatsApp chatbot cost in India?",
      answer:
        "From zero to several thousand rupees a month. Wapzora is fully free. An API chatbot needs a provider plan, often a chatbot or AI add-on, and per-message charges, which now include replies after the first 1,000 each month.",
    },
    {
      question: "What happens if my WhatsApp API account isn't in INR by 31 December 2026?",
      answer:
        "Meta says that from 1 January 2027 it will no longer deliver messages from non-INR accounts of eligible Indian customers. Ask your provider to confirm your billing currency now. The app version of WhatsApp isn't affected.",
    },
  ],
  sources: [
    {
      title: "Pricing on the WhatsApp Business Platform, with INR rate cards for October 2026 and January 2027",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
    },
    {
      title: "WhatsApp Business pricing changes from today: what Indian firms should know",
      publisher: "Business Standard",
      url: "https://www.business-standard.com/world-news/whatsapp-business-pricing-changes-from-today-what-indian-firms-should-know-126100100165_1.html",
    },
    {
      title: "WhatsApp Business API pricing in India (2026), including GST",
      publisher: "Whautomate",
      url: "https://whautomate.com/whatsapp-business-api-pricing-india",
    },
    { title: "AiSensy pricing", publisher: "AiSensy", url: "https://aisensy.com/pricing" },
    {
      title: "AiSensy vs Wati",
      publisher: "eChai Ventures",
      url: "https://echai.ventures/explore/compare/aisensy-vs-wati",
    },
    {
      title: "Introducing Business AI on WhatsApp for small businesses in India",
      publisher: "Meta",
      url: "https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/",
    },
    {
      title: "About using Meta Business Agent to chat with customers",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/291930066973116",
    },
    {
      title: "About linked devices on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/647349420360876",
    },
  ],
  related: ["how-to-create-a-whatsapp-chatbot", "greeting-message-for-customers", "how-to-sell-sarees-on-whatsapp"],
};
