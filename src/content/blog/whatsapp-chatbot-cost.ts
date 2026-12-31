import type { Post } from "./types";

export const whatsappChatbotCost: Post = {
  slug: "whatsapp-chatbot-cost",
  title: "How much does a WhatsApp chatbot cost? The real monthly bill",
  seoTitle: "WhatsApp Chatbot Cost: The Real Monthly Bill",
  description:
    "A WhatsApp chatbot costs $0 to several hundred dollars a month. See what 1,000, 5,000 and 20,000 replies cost in five countries, and how to pay less.",
  section: "Pricing",
  keywords: [
    "whatsapp chatbot cost",
    "how much does a whatsapp chatbot cost",
    "whatsapp chatbot pricing per month",
    "whatsapp ai agent price",
    "whatsapp service message cost",
    "whatsapp chatbot price in india",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  answer:
    "A WhatsApp chatbot costs from $0 to several hundred dollars a month. On Meta's official API you pay twice: a chatbot platform, often $30 to $220 a month, and Meta, which charges for each reply after the first 1,000 a month. A chatbot that links to your existing WhatsApp number avoids Meta's fees, and Wapzora has no platform fee either, so it costs $0.",
  takeaways: [
    "Your customer's country can matter more than your tool. After the free 1,000, a reply costs $0.0034 to a US number and $0.055 to a German one, 16 times as much.",
    "At 5,000 replies a month, Meta's fee is $13.60 for US customers, $88 for UK customers and $220 for German customers.",
    "Meta's own AI agent on the API is billed by usage: about 4 to 5 cents a message, or $200 to $250 for 5,000 replies.",
    "Below 1,000 replies a month, Meta's service fee is zero, so the platform subscription is your whole bill.",
  ],
  body: [
    { type: "h2", id: "two-bills", text: "Most price pages show you one bill. There are two." },
    {
      type: "p",
      text: "A chatbot company quotes $49 a month. You sign up. Then a second charge appears, for messages, and nobody on the sales page mentioned it.",
    },
    {
      type: "p",
      text: "That's how the official WhatsApp API works. **Bill one is the platform:** the chatbot builder, inbox and support. **Bill two is Meta:** a charge for messages delivered through its API. Some platforms add a margin to bill two, so ask for their rate per message as well as their monthly price.",
    },
    {
      type: "p",
      text: "Bill two grew in 2026. Replies inside a customer's 24-hour window used to be free. Since [October 1, 2026](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/), Meta charges for them after the first 1,000 a month on each number. A lot of articles about chatbot prices still use the old rule.",
    },

    { type: "h2", id: "meta-fee", text: "What Meta charges for chatbot replies, by country" },
    {
      type: "p",
      text: "We took Meta's rate card for January 1, 2027, removed the 1,000 free messages and did the sum. The country is the customer's, not yours.",
    },
    {
      type: "table",
      caption: "Meta's monthly fee for chatbot replies on the API, in US dollars",
      head: ["Customers in", "Price per reply", "1,000 replies", "5,000 replies", "20,000 replies"],
      rows: [
        ["India", "$0.0012", "$0", "$4.80", "$22.80"],
        ["US and Canada", "$0.0034", "$0", "$13.60", "$64.60"],
        ["Brazil", "$0.0068", "$0", "$27.20", "$129.20"],
        ["United Kingdom", "$0.0220", "$0", "$88.00", "$418.00"],
        ["Germany", "$0.0550", "$0", "$220.00", "$1,045.00"],
      ],
    },
    {
      type: "p",
      text: "A reply is one message your business sends. A chatbot that splits an answer into three bubbles sends three. That habit triples this bill, so tell your bot to answer in one message.",
    },
    {
      type: "p",
      text: "Marketing messages cost more: $0.025 each in the US and $0.1365 in Germany, with no free allowance. For other countries and message types, use our [WhatsApp API pricing calculator](/tools/whatsapp-api-pricing-calculator).",
    },

    { type: "h2", id: "worked-example", text: "The full bill for a shop that sends 5,000 replies a month" },
    {
      type: "p",
      text: "Take a store with US customers. It gets about 20 chats a day and sends eight replies in each, close to 5,000 a month. It wants an AI bot on its own number.",
    },
    {
      type: "table",
      caption: "Monthly cost of 5,000 AI replies to US customers, monthly billing unless noted",
      head: ["Option", "Platform", "Messages", "Total"],
      rows: [
        ["Wapzora, linked to your number", "$0", "$0", "$0"],
        ["Wati Growth", "$69", "$16.40 at Wati's reported rate", "$85.40"],
        ["respond.io Growth, billed yearly", "$159", "$13.60", "$172.60"],
        ["Meta Business Agent on the API", "Not included", "About $200 to $250, by usage", "$200 to $250, plus any platform"],
        ["Landbot Professional + WhatsApp", "$220", "$13.60", "$233.60"],
      ],
    },
    {
      type: "p",
      text: "The totals leave out tax, extra users and AI use beyond what each plan includes. Wati's prices are those [reported for the US on December 23, 2026](https://www.eesel.ai/blog/wati-pricing), and they vary by country. respond.io's price covers 1,000 active contacts. [Landbot](https://landbot.io/pricing) charges extra for AI chats after the first 500.",
    },
    {
      type: "p",
      text: "Paid tools aren't bad value. They include things this shop may need later: seats for a team, campaigns and links to a CRM. The mistake is paying for those before you need them, when the job today is answering “how much?” at 10 pm.",
    },

    { type: "h2", id: "four-routes", text: "Four routes, four kinds of cost" },
    { type: "h3", text: "Link a chatbot to the number you have: $0 with Wapzora" },
    {
      type: "p",
      text: "Wapzora connects through Linked devices, like WhatsApp Web. Messages don't travel through Meta's API, so there's no fee per message, and we don't charge for Wapzora. You pay with a little discipline: keep your phone in use so WhatsApp doesn't log out linked devices, and don't use it for mass marketing. It also isn't an official Meta product, so choose the API if your company requires one.",
    },
    { type: "h3", text: "Use Meta's agent in the WhatsApp Business app: $0, then from $14.99" },
    {
      type: "p",
      text: "Where it's offered, Meta Business Agent is free in the app until you reach a limit, and Meta doesn't say what the limit is. [Meta One business plans](https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/) add more, starting at $14.99, $49.99, $149 and $499 a month.",
    },
    { type: "h3", text: "Rent a platform on the API: often $30 to $220, plus Meta" },
    {
      type: "p",
      text: "This is the usual route for a team that shares an inbox and runs campaigns. Check whether AI costs extra. In India, for example, [AiSensy](https://aisensy.com/pricing) sells its AI agent as an add-on at ₹1,350 a month for 1,000 AI messages, and charges ₹0.145 for a reply that costs ₹0.115 on Meta's card.",
    },
    { type: "h3", text: "Build your own: cheap to start, expensive to own" },
    {
      type: "p",
      text: "You pay for a developer, a server, an AI model and Meta. The first version can be quick. The cost comes later, when the bot stops on a Saturday and one person knows how to fix it. Build when your process is unusual, not to save a subscription.",
    },

    { type: "h2", id: "worth-it", text: "Is a paid chatbot worth it? Do this sum" },
    {
      type: "p",
      text: "Divide the monthly cost by your profit on one sale. That's how many extra sales the bot must bring in to pay for itself.",
    },
    {
      type: "p",
      text: "With $20 profit an order, an $85 tool needs five extra orders a month. A $234 tool needs twelve. If you missed more than twelve buyers last month because nobody replied in time, even the expensive option makes sense. If you don't know how many you missed, scroll through last week's chats and count the ones that end with a customer's question.",
    },
    {
      type: "p",
      text: "Or remove the sum. [Set up Wapzora for free](/dashboard/chat), let it answer for two weeks, and read the chats. You'll learn what you need from a chatbot before you pay for one.",
    },

    { type: "h2", id: "ask-first", text: "Five questions to send a vendor before you pay" },
    {
      type: "templates",
      items: [
        {
          label: "Copy and send",
          text: "Hi, before I sign up:\n1. What do you charge per service message in [country], and how does that compare with Meta's rate?\n2. Is the AI agent included, and what happens when I use up the AI allowance?\n3. How many users are included, and what does one more cost?\n4. Can I keep using the WhatsApp Business app on this number?\n5. If I leave, how do I take my number and contacts with me?",
        },
      ],
    },
    {
      type: "p",
      text: "Clear answers to all five are a good sign. A link to a rate card isn't an answer to question one.",
    },
  ],
  faqs: [
    {
      question: "How much does a WhatsApp chatbot cost per month?",
      answer:
        "From $0 to several hundred dollars. Wapzora is free. Platforms on the official API often charge $30 to $220 a month for WhatsApp, and Meta charges for replies after the first 1,000 on each number. For 5,000 replies to US customers, Meta's part is $13.60.",
    },
    {
      question: "Are WhatsApp chatbot replies still free within 24 hours?",
      answer:
        "Only the first 1,000 a month on each number. Since October 1, 2026, Meta charges for further service messages on the WhatsApp Business Platform. Messages you send from the WhatsApp Business app are free.",
    },
    {
      question: "How much does a WhatsApp chatbot cost in India?",
      answer:
        "Wapzora is free in India too. On the API, Meta charges ₹0.115 for each reply after the first 1,000 a month, so 5,000 replies cost ₹460 before tax. Platform plans come on top, and some charge more per message than Meta does.",
    },
    {
      question: "How much does Meta Business Agent cost?",
      answer:
        "In the WhatsApp Business app it's free up to a limit that Meta doesn't publish, and Meta One business plans start at $14.99 a month. On the API it costs $2 per million tokens. Meta says a typical message uses 20,000 to 25,000 tokens, which is about 4 to 5 cents.",
    },
    {
      question: "Is Wapzora really free?",
      answer:
        "Yes. There are no paid plans, and you don't need a card to create an agent. It connects through WhatsApp's Linked devices instead of the API, so Meta doesn't charge per message either.",
    },
  ],
  sources: [
    {
      title: "Pricing on the WhatsApp Business Platform, with rate cards",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
    },
    {
      title: "Pricing for non-template messages",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/",
    },
    {
      title: "Introducing Meta One",
      publisher: "Meta",
      url: "https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/",
    },
    { title: "Wati pricing 2026: every plan and the per-message markup", publisher: "eesel AI", url: "https://www.eesel.ai/blog/wati-pricing" },
    { title: "Pricing", publisher: "respond.io", url: "https://respond.io/pricing" },
    { title: "Pricing", publisher: "Landbot", url: "https://landbot.io/pricing" },
    { title: "WhatsApp Business API pricing in India", publisher: "AiSensy", url: "https://aisensy.com/pricing" },
  ],
  related: [
    "best-free-whatsapp-chatbot",
    "whatsapp-business-app-vs-api",
    "wati-alternatives",
    "whatsapp-business-ai-agent",
    "how-to-create-a-whatsapp-chatbot",
    "how-to-take-orders-on-whatsapp",
  ],
};
