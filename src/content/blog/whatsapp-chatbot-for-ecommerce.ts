import type { Post } from "./types";

export const whatsappChatbotForEcommerce: Post = {
  slug: "whatsapp-chatbot-for-ecommerce",
  title: "WhatsApp chatbot for ecommerce: answer product questions, take orders and recover lost sales",
  seoTitle: "WhatsApp Chatbot for Ecommerce (Free, No Code)",
  description:
    "A free WhatsApp chatbot for ecommerce answers product and shipping questions, takes orders and recovers sales. Plus how to sell on WhatsApp Business free.",
  section: "Ecommerce",
  keywords: [
    "whatsapp chatbot for ecommerce",
    "whatsapp automation for ecommerce",
    "whatsapp ai agent for ecommerce",
    "whatsapp bot for ecommerce",
    "whatsapp for ecommerce business",
    "whatsapp chatbot for online store",
    "whatsapp integration for ecommerce",
    "whatsapp order status chatbot",
    "how to sell on whatsapp business",
    "how to sell on whatsapp for free",
    "ecommerce chatbot examples",
    "whatsapp business e commerce",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
    { name: "E-commerce", sameAs: "https://en.wikipedia.org/wiki/E-commerce" },
  ],
  published: "2026-12-16",
  updated: "2026-12-28",
  answer:
    "A WhatsApp chatbot for ecommerce answers shoppers' questions about products, sizes, stock, shipping and returns, takes orders in the chat and follows up with people who asked but didn't buy. Wapzora is a free, no-code option: upload your product catalog, link your store's WhatsApp number, and the AI agent starts answering in about a minute.",
  takeaways: [
    "Most online carts never become orders: Baymard Institute's average of 50 studies puts cart abandonment at 70.22%. A quick answer on WhatsApp can clear up the doubt that stops a sale.",
    "Upload your catalog as a CSV file with names, prices, sizes, colors, stock and links, so the chatbot answers from facts.",
    "The chatbot can take orders in the chat and save them to a dashboard, which matters now that WhatsApp has removed order tools from the Business app.",
    "If your store has an API, an API Request tool lets the chatbot look up an order, so “where is my order?” gets an instant answer.",
    "Wapzora is free and needs no code. It runs on the WhatsApp number your shoppers already message.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is a WhatsApp chatbot for ecommerce?" },
    {
      type: "p",
      text: "A WhatsApp chatbot for ecommerce is an AI assistant on your online store's WhatsApp number. It works like a sales assistant in a shop: it helps shoppers find the right product, answers questions about sizes, colors, stock, delivery and returns, takes the order and handles questions after the sale.",
    },
    {
      type: "p",
      text: "For many small online brands, especially those that sell through Instagram, Facebook or their own website, WhatsApp is where the sale actually happens. Shoppers send a screenshot, ask “is this available in M?” and expect an answer within minutes.",
    },
    {
      type: "p",
      text: "Sell mainly from a physical shop? Our [guide for retail stores](/blog/whatsapp-chatbot-for-retail-stores) covers stock questions, holds for pickup and local delivery. Moving freight for other businesses? See the [logistics guide](/blog/whatsapp-chatbot-for-logistics).",
    },

    { type: "h2", id: "why", text: "Why online stores add a chatbot to WhatsApp" },
    {
      type: "p",
      text: "Most carts are abandoned. [Baymard Institute](https://baymard.com/blog/cart-abandonment-rate) puts the average documented cart abandonment rate at 70.22%, based on 50 studies. Shoppers often hesitate over a question: will it fit, when will it arrive, can I return it? On WhatsApp, a chatbot can answer while the shopper is still deciding.",
    },
    {
      type: "ul",
      items: [
        "**Faster answers.** Product questions get a reply in seconds, at any hour.",
        "**More orders from conversations.** The chatbot takes the order in the chat instead of sending the shopper back to a checkout page.",
        "**Fewer “where is my order?” messages for your team.** The chatbot answers delivery questions from your policies, or from your store's order data through an API.",
        "**Better follow-up.** People who asked but didn't buy get a personal message, not a generic blast.",
      ],
    },

    { type: "h2", id: "what-it-does", text: "What can an ecommerce WhatsApp chatbot do?" },
    {
      type: "table",
      caption: "Ecommerce tasks a WhatsApp chatbot can handle",
      head: ["Task", "What the chatbot does", "Wapzora feature"],
      rows: [
        ["Product questions", "Answers about materials, sizes, colors, prices and stock from your catalog", "Knowledge Base"],
        ["Product photos", "Sends product photos and size charts when asked", "Images & Files"],
        ["Screenshots", "Recognizes a product from a screenshot of Instagram or your site", "Read photos"],
        ["Take orders", "Collects product, size, color, quantity, address and payment method, then confirms", "Take Order"],
        ["Order status", "Looks up an order in your store's system", "Tools (API Request)"],
        ["Store pages", "Reads your website for details that aren't in the catalog", "Web Search"],
        ["Recover lost sales", "Drafts personal follow-ups for shoppers who asked but didn't buy", "Follow-ups"],
        ["Returns and complaints", "Calls a person and alerts your team on WhatsApp", "Human Intervention"],
      ],
    },

    { type: "h2", id: "catalog", text: "How to prepare your product catalog" },
    {
      type: "p",
      text: "Export your products as a CSV file from your store or spreadsheet. Each row should be one product or variant, with these columns:",
    },
    {
      type: "ul",
      items: [
        "Product name and a short description",
        "Price, and the sale price if there is one",
        "Sizes, colors and other variants",
        "Stock status: in stock, low stock or sold out",
        "Materials, dimensions or size-chart notes",
        "The product page link",
      ],
    },
    {
      type: "p",
      text: "Add separate documents for shipping times and fees, payment methods, and your return and exchange policy. They answer most questions that aren't about a specific product. Re-upload the catalog when prices or stock change, or turn on **Web Search** so the agent can also read your product pages.",
    },
    {
      type: "note",
      title: "Check what you can sell through WhatsApp",
      text: "WhatsApp's commerce rules restrict some products, including alcohol, weapons, medicines and supplements. Businesses that sell them alongside other products can still message customers, but they [can't list them in catalogs or use commerce features for them](https://faq.whatsapp.com/933578044281252).",
    },

    { type: "h2", id: "orders", text: "How to take orders in the chat" },
    {
      type: "p",
      text: "Shoppers can still browse your WhatsApp catalog and send a cart. But WhatsApp [removed order tools from the Business app](https://faq.whatsapp.com/945451233102323) between November 15 and December 28, 2026, including the **Orders** tab and the built-in actions for accepting carts and updating order status. You now confirm and track orders yourself.",
    },
    {
      type: "p",
      text: "An AI chatbot fills that gap. In Wapzora, the **Take Order** skill collects the details, repeats the order with the total, saves it under **Orders** once the shopper confirms and sends you a WhatsApp alert. Our [guide to taking orders on WhatsApp](/blog/how-to-take-orders-on-whatsapp) covers checklists, order statuses and payment in detail.",
    },

    { type: "h2", id: "setup", text: "How to set up a free WhatsApp chatbot for your online store" },
    {
      type: "p",
      text: "[Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. It links to the number your shoppers already message, so there's no API application and no new number. Creating your agent and linking the number takes about a minute.",
    },
    {
      type: "ol",
      items: [
        "**Upload your catalog and policies.** Open **Knowledge Base**, create a knowledge base and upload your product CSV, your shipping and returns policies and your FAQs.",
        "**Create the agent.** Open **Chat Agents**, create an agent, connect the knowledge base and paste the system prompt below.",
        "**Turn on Take Order.** Write your **Order instructions**, turn on **Enable order taking** and add a number under **Order alerts on WhatsApp**.",
        "**Turn on Read photos and Images & Files,** so the agent recognizes screenshots and can send product photos.",
        "**Set the handoff.** Under **Human Intervention**, add triggers such as returns, damaged items and upset customers, plus a number for alerts.",
        "**Link your number.** Open **Phone Numbers**, add your number, scan the QR code from **Linked devices** in WhatsApp and assign the number to the agent.",
      ],
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for an online store",
          text: "You are the WhatsApp shopping assistant for [Store name], an online store that sells [products]. Help shoppers find products, choose sizes and colors, and place orders. Answer only from the catalog and policies in the knowledge base, and share the product link when you mention a product. If a shopper sends a screenshot, identify the product and confirm its price and stock. Suggest one matching item when it helps, never more than two. Never promise delivery dates, discounts or stock that the knowledge base doesn't confirm. For returns, damaged items or payment problems, call a person. Keep replies short and reply in the shopper's language.",
        },
        {
          label: "Order instructions for an online store",
          text: "Before saving an order, confirm the product, size, color and quantity against the catalog. Collect the shopper's full name, delivery address with postal code, phone number and payment method: [payment methods]. Add shipping of [shipping fee], or free shipping over [amount]. Repeat the full order with the total and ask the shopper to reply YES. Never ask for card numbers in the chat: send payment details only after the order is confirmed.",
        },
      ],
    },
    {
      type: "p",
      text: "To answer order-status questions automatically, create an **API Request** tool under **Tools** that calls your store's order API with the order number, and select it in your agent. Without it, the agent answers from your shipping policy and calls a person about specific orders. Want to see a store conversation first? Try the [interactive demo](/#demo).",
    },

    { type: "h2", id: "follow-ups", text: "How to recover lost sales with personal follow-ups" },
    {
      type: "p",
      text: "The shopper who asked about a jacket yesterday and went quiet is your warmest lead. **Follow-ups** in Wapzora reads recent chats and drafts a message that mentions what each shopper actually asked about. You preview the drafts, then send them yourself or let Wapzora send them on a schedule.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Follow-up rules for an online store",
          text: "Follow up with shoppers who asked about a product, size or price but didn't order, once 24 hours have passed since our last reply. Mention the product they asked about and answer any question that was left open. If the item is low in stock, say so honestly. Don't offer discounts. Don't follow up with shoppers who ordered, complained or said no.",
        },
      ],
    },
    {
      type: "p",
      text: "Follow up only with people who messaged you, and stop when someone asks. WhatsApp has [tested a limit on messages that get no reply](https://techcrunch.com/2025/10/17/whatsapp-will-curb-the-number-of-messages-people-and-businesses-can-send-without-a-response/), so one helpful message beats three reminders.",
    },

    { type: "h2", id: "sell-on-whatsapp", text: "How to sell on WhatsApp Business for free, in 6 steps" },
    {
      type: "p",
      text: "You can start selling before you have a website, and a chatbot is the last step, not the first. This order works for a new shop:",
    },
    {
      type: "ol",
      items: [
        "**Set up the free WhatsApp Business app.** Fill in your description, hours, address and return policy, because buyers check whether you're real.",
        "**Add 10 to 20 products to the catalog,** with one clear photo, the price and the sizes or options in stock.",
        "**Give people a way in.** Add your WhatsApp link to your Instagram bio, your packaging and your website.",
        "**Post to your status with a price.** “New in: linen shirt, [price], sizes S to XL. Reply to reserve” sells better than a photo alone.",
        "**Confirm every order in writing.** Repeat the items, address, total and delivery day before you take payment. Our guide to [taking orders on WhatsApp](/blog/how-to-take-orders-on-whatsapp) has the message.",
        "**Add the chatbot when questions repeat.** Once you type the same size and shipping answers every day, let the AI answer them.",
      ],
    },
    { type: "h3", text: "Ecommerce chatbot examples" },
    {
      type: "table",
      caption: "What an ecommerce chatbot says on WhatsApp",
      head: ["The shopper writes", "The chatbot replies"],
      rows: [
        [
          "“Does this run small?”",
          "“It's a slim fit. If you're between sizes, most people take the larger one. What size do you usually wear?”",
        ],
        [
          "“How long to get it to [city]?”",
          "“Delivery to [city] takes [number] days and costs [fee]. Would you like me to note your order?”",
        ],
        [
          "A screenshot from your Instagram",
          "“That's the [product], [price]. We have it in black and sand. Which one would you like?”",
        ],
        [
          "“It arrived broken”",
          "“I'm sorry. Could you send a photo? I'm passing this to our team now so they can fix it.”",
        ],
      ],
    },

    { type: "h2", id: "templates", text: "WhatsApp message templates for online stores" },
    {
      type: "p",
      text: "Use these in the WhatsApp Business app, or give them to your chatbot as examples of your tone. Replace the text in [brackets].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Greeting message",
          text: "Hi, welcome to [Store name]! Send me a product name or a screenshot and I'll check sizes, colors and stock for you. You can also order right here in the chat.",
        },
        {
          label: "Size help",
          text: "Our [product] fits [true to size, small or large]. Tell me your usual size or your [chest or waist] measurement, and I'll suggest the best fit.",
        },
        {
          label: "Back in stock (for shoppers who asked)",
          text: "Good news, [Name]! The [product] in [size or color] you asked about is back in stock. Would you like me to reserve one for you?",
        },
        {
          label: "Order confirmed",
          text: "Thanks, [Name]! Order #[number] is confirmed: [items], total [amount]. We'll ship it within [time frame] and send your tracking link here.",
        },
        {
          label: "Order shipped",
          text: "Your order #[number] is on its way! Track it here: [tracking link]. Expected delivery: [date range].",
        },
        {
          label: "Return request",
          text: "Sorry the [product] didn't work out. You can return it within [days] days of delivery. I've asked our team to send you the return steps here.",
        },
        {
          label: "Follow-up after a question",
          text: "Hi [Name], you were looking at the [product] yesterday. Any questions about the size or delivery? I'm happy to help you finish your order here.",
        },
      ],
    },

    { type: "h2", id: "compare", text: "Ecommerce WhatsApp chatbot options compared" },
    {
      type: "table",
      caption: "Ways to automate an online store's WhatsApp",
      head: ["Option", "Cost", "Setup", "Good for", "Watch out for"],
      rows: [
        [
          "WhatsApp Business app tools",
          "Free",
          "Minutes",
          "Catalog, carts, quick replies and labels",
          "Fixed replies only; order tools have left the app",
        ],
        [
          "Meta Business Agent",
          "Free monthly allowance, then paid plans",
          "Minutes, where available",
          "Answering product questions inside Meta's app",
          "Select businesses in limited countries; disconnects linked devices",
        ],
        [
          "Ecommerce platform on the WhatsApp API",
          "Subscription plus Meta's per-message fees",
          "Days to weeks",
          "High-volume stores sending order updates and campaigns to opted-in lists",
          "Since October 1, 2026, Meta charges for every service message",
        ],
        [
          "Wapzora",
          "Free",
          "About a minute",
          "Small and growing stores that sell through chat",
          "Open WhatsApp on your phone every 14 days; not for bulk campaigns",
        ],
      ],
    },
    {
      type: "p",
      text: "On the WhatsApp Business Platform, Meta has [charged for every service message since October 1, 2026](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/), on top of the provider's subscription. Wapzora connects through Linked devices and isn't part of Meta's Business Platform. For automated shipping updates to every customer or campaigns to large opted-in lists, use a WhatsApp Business Platform provider.",
    },

    { type: "h2", id: "measure", text: "Metrics to track" },
    {
      type: "ul",
      items: [
        "**Chat-to-order rate:** orders under **Orders** divided by the number of product conversations.",
        "**First response time** for new shoppers.",
        "**Handoff rate:** how often the agent calls a person, and why.",
        "**Recovered sales:** orders from shoppers who received a follow-up.",
      ],
    },
    {
      type: "p",
      text: "Our [time savings calculator](/#calculator) estimates how many hours a chatbot could save your team each month.",
    },

    { type: "h2", id: "mistakes", text: "Mistakes online stores make with WhatsApp chatbots" },
    {
      type: "ul",
      items: [
        "**Stale stock data.** If the chatbot sells a size you don't have, you lose the sale and the customer. Update stock daily.",
        "**Invented discounts.** Tell the chatbot never to offer discounts, and send bargaining to a person.",
        "**Card details in chat.** Never ask shoppers to type card numbers on WhatsApp. Send a payment link or your payment details after the order is confirmed.",
        "**Messaging your whole customer list.** Promotions to people who didn't opt in break the [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) and get your number blocked or reported.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the best WhatsApp chatbot for ecommerce?",
      answer:
        "The best fit depends on your size. Small and growing stores that sell through chat can use Wapzora for free: it answers product questions from your catalog, takes orders and follows up, on your existing number. Large stores that send automated order notifications and campaigns to big opted-in lists usually need an ecommerce platform on the WhatsApp Business Platform (API), with a subscription and Meta's per-message fees.",
    },
    {
      question: "Can a WhatsApp chatbot connect to my online store?",
      answer:
        "Yes, in two ways. Upload a product export as a CSV file so the chatbot answers from your catalog, and turn on **Web Search** so it can read your product pages. For live data such as order status, connect your store's API with an **API Request** tool.",
    },
    {
      question: "Can a WhatsApp chatbot recover abandoned carts?",
      answer:
        "A chatbot can follow up with shoppers who asked about a product on WhatsApp but didn't order, using what they discussed. Messaging shoppers who abandoned a checkout on your website requires their opt-in to WhatsApp messages and, usually, the WhatsApp Business Platform (API) with approved templates.",
    },
    {
      question: "Can the chatbot answer “where is my order?”",
      answer:
        "Yes. Without an integration, it answers from your shipping policy and calls a person about specific orders. With an API Request tool connected to your store's order system, it looks up the order number and replies with the current status.",
    },
    {
      question: "Is there a free WhatsApp chatbot for online stores?",
      answer:
        "Yes. Wapzora is free and needs no code. You can create an agent, upload your catalog and link your WhatsApp number in about a minute. The WhatsApp Business app's catalog, quick replies and away messages are also free, but they can't answer questions on their own.",
    },
    {
      question: "Can I keep using WhatsApp on my phone?",
      answer:
        "Yes. Wapzora connects as a linked device, like WhatsApp Web, so you keep your number, your chats and the app on your phone. You can reply to any chat yourself and pause the AI in a chat when you take over.",
    },
    {
      question: "How can I sell on WhatsApp for free?",
      answer:
        "Use the free WhatsApp Business app with a catalog, share your chat link where customers already see you, and confirm each order and payment in the chat. Add Wapzora, which is also free, when you want AI to answer questions and save orders for you.",
    },
    {
      question: "Do I need a website to sell on WhatsApp?",
      answer:
        "No. A catalog, clear prices, a delivery policy and a trusted payment method are enough to start. A website helps later, when you want card checkout and people finding you on Google.",
    },
  ],
  sources: [
    {
      title: "Cart Abandonment Rate: 50 Statistics",
      publisher: "Baymard Institute",
      url: "https://baymard.com/blog/cart-abandonment-rate",
    },
    {
      title: "About order tools changes on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/945451233102323",
    },
    {
      title: "How to comply with the WhatsApp Business Messaging and Commerce policies",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/933578044281252",
    },
    {
      title: "Upcoming pricing updates for Meta Business Agent, service and utility messages",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/",
    },
    {
      title: "WhatsApp will curb the number of messages people and businesses can send without a response",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/2025/10/17/whatsapp-will-curb-the-number-of-messages-people-and-businesses-can-send-without-a-response/",
    },
    {
      title: "WhatsApp Business Messaging Policy",
      publisher: "WhatsApp",
      url: "https://whatsappbusiness.com/policy/",
    },
  ],
  related: [
    "how-to-take-orders-on-whatsapp",
    "whatsapp-follow-up-messages",
    "whatsapp-chatbot-for-restaurants",
    "whatsapp-chatbot-for-retail-stores",
    "whatsapp-chatbot-for-boutiques",
    "whatsapp-chatbot-for-logistics",
  ],
};
