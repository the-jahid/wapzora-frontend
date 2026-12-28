import type { Post } from "./types";

export const whatsappAutoReply: Post = {
  slug: "whatsapp-auto-reply",
  title: "WhatsApp auto reply: how to set an auto message for your business (+25 samples)",
  seoTitle: "WhatsApp Auto Message & Auto Reply: 25 Samples",
  description:
    "How to set an auto message on WhatsApp in the free Business app: greeting messages, away messages and quick replies, plus 25 auto reply samples to copy.",
  section: "Automation",
  keywords: [
    "whatsapp auto reply",
    "how to set auto reply on whatsapp business",
    "whatsapp business auto reply message",
    "whatsapp auto reply message sample for business",
    "whatsapp away message",
    "whatsapp greeting message",
    "whatsapp ai auto reply",
    "auto message whatsapp",
    "auto message in whatsapp",
    "whatsapp auto message sample",
    "how to set auto message on whatsapp business",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Autoresponder", sameAs: "https://en.wikipedia.org/wiki/Autoresponder" },
  ],
  published: "2026-12-16",
  updated: "2026-12-28",
  answer:
    "To set up auto reply on WhatsApp, use the free WhatsApp Business app. Open the **Tools** tab, tap **Away message** or **Greeting message**, turn on the switch, write your message, choose who receives it and tap **Save**. The regular WhatsApp app doesn't have built-in auto replies. To answer customers' actual questions automatically, connect an AI agent.",
  takeaways: [
    "The WhatsApp Business app has three free auto-reply tools: greeting messages, away messages and quick replies.",
    "Greeting messages go to people who message you for the first time, or after 14 days without a chat.",
    "Away messages can send always, on a custom schedule or outside your business hours. Your phone needs an internet connection to send them.",
    "You can save up to 50 quick replies and send one by typing / in a chat.",
    "Preset messages send the same text to everyone. An AI agent, such as Meta Business Agent or Wapzora, answers each question from your business information.",
  ],
  body: [
    { type: "h2", id: "types", text: "The 3 types of WhatsApp auto reply" },
    {
      type: "p",
      text: "The WhatsApp Business app gives you three ways to automate replies, and each one solves a different problem. Most businesses use all three, then add AI once the same questions keep coming in.",
    },
    {
      type: "table",
      caption: "WhatsApp Business auto-reply tools compared",
      head: ["Tool", "When it sends", "Best for", "Limit"],
      rows: [
        [
          "Greeting message",
          "Automatically, on a customer's first message or after 14 days without a chat",
          "Welcoming new customers",
          "One fixed message for everyone",
        ],
        [
          "Away message",
          "Automatically: always, on a custom schedule or outside business hours",
          "Telling customers when you'll reply",
          "Doesn't answer the question",
        ],
        [
          "Quick replies",
          "When you type / in a chat and pick one",
          "Answering common questions fast",
          "You still send each one yourself; up to 50",
        ],
        [
          "AI auto reply",
          "Automatically, to every message, at any hour",
          "Answering questions, taking orders and following up",
          "Needs your business information and rules",
        ],
      ],
    },

    { type: "h2", id: "auto-message", text: "How to set an auto message on WhatsApp" },
    {
      type: "p",
      text: "An auto message is any text WhatsApp sends for you. Which tool you need depends on when you want it to go out, so start from the moment, not the menu:",
    },
    {
      type: "table",
      caption: "Which WhatsApp auto message to use",
      head: ["When you want to reply", "Use", "Example"],
      rows: [
        [
          "Someone writes for the first time",
          "Greeting message",
          "“Hi, thanks for messaging [Business name]! What are you looking for today?”",
        ],
        [
          "You're closed, busy or on holiday",
          "Away message",
          "“We're closed until [time] tomorrow. Leave your question and we'll reply then.”",
        ],
        [
          "The same question comes up all day",
          "Quick reply, sent with /",
          "“We deliver to [areas] for [fee]. Orders before [time] arrive the same day.”",
        ],
        [
          "You want every question answered, day and night",
          "AI auto reply",
          "Answers from your own prices, stock and policies",
        ],
      ],
    },
    {
      type: "p",
      text: "All four need the WhatsApp Business app or a tool linked to your number. The regular WhatsApp app has no built-in auto message. The next sections show the steps for each one, and the [25 samples](#message-samples) further down are ready to copy.",
    },

    { type: "h2", id: "greeting-message", text: "How to set up a greeting message on WhatsApp Business" },
    {
      type: "p",
      text: "A greeting message is your business's first impression on WhatsApp. WhatsApp sends it automatically when a customer messages you for the first time, or when they message you after 14 days without a chat.",
    },
    {
      type: "ol",
      items: [
        "Open the WhatsApp Business app and go to the **Tools** tab.",
        "Tap **Greeting message** and turn on **Send greeting message**.",
        "Tap the message to edit it, then tap **OK**.",
        "Tap **Recipients** and choose **Everyone**, **Everyone not in address book**, **Everyone except…** or **Only send to…**.",
        "Tap **Save**.",
      ],
    },
    {
      type: "p",
      text: "Choose **Everyone not in address book** to greet only new customers. Regular customers you've saved as contacts won't get the welcome text again.",
    },
    {
      type: "note",
      title: "Using Meta Business Agent?",
      text: "WhatsApp turns off greeting messages while Meta Business Agent is connected. To use greeting messages again, you need to delete Meta Business Agent.",
    },

    { type: "h2", id: "away-message", text: "How to set up an away message on WhatsApp Business" },
    {
      type: "p",
      text: "An away message tells customers you're not available and when they'll hear back. For small teams it's the most useful auto reply, because it sets expectations at night, on weekends and during holidays.",
    },
    {
      type: "ol",
      items: [
        "Open the **Tools** tab and tap **Away message**.",
        "Turn on **Send away message**.",
        "Tap the message to edit it, then tap **OK**.",
        "Tap **Schedule** and choose **Always send**, **Custom schedule** or **Outside of business hours**.",
        "Tap **Recipients**, choose who should get it, then tap **Save**.",
      ],
    },
    {
      type: "p",
      text: "**Outside of business hours** only appears after you add your opening hours to your business profile. Your phone also needs an internet connection for WhatsApp to send away messages, so they won't go out while your phone is off.",
    },

    { type: "h2", id: "quick-replies", text: "How to create quick replies for common questions" },
    {
      type: "p",
      text: "Quick replies aren't automatic, but they save the most typing. You save answers to frequent questions once, then send them with a shortcut.",
    },
    {
      type: "ol",
      items: [
        "Open the **Tools** tab and tap **Quick replies**.",
        "Tap the plus icon, write your message and set a shortcut, such as /hours.",
        "Tap **Save**.",
        "In any chat, type **/** to see your quick replies, pick one, edit it if needed and send it.",
      ],
    },
    {
      type: "p",
      text: "You can save up to 50 quick replies, and they can include images and videos. WhatsApp doesn't support media in quick replies on WhatsApp Web or Desktop.",
    },

    { type: "h2", id: "message-samples", text: "25 WhatsApp auto reply message samples for business" },
    {
      type: "p",
      text: "Copy these samples into the WhatsApp Business app and replace the text in [brackets]. Keep greeting messages short, and always include a reply time in away messages.",
    },
    { type: "h3", text: "Greeting messages" },
    {
      type: "templates",
      items: [
        {
          label: "Friendly welcome",
          text: "Hi! 👋 Thanks for messaging [Business name]. Tell us what you're looking for and we'll help you choose.",
        },
        {
          label: "Shop with a catalog",
          text: "Welcome to [Business name]! Browse our catalog right here in WhatsApp, or send a product name and we'll share the price and availability.",
        },
        {
          label: "Service business",
          text: "Hi, thanks for contacting [Business name]. To book, send the service you need and your preferred date and time.",
        },
        {
          label: "Restaurant",
          text: "Hello from [Restaurant name]! Send your order or ask for today's menu. We deliver to [areas] from [time] to [time].",
        },
        {
          label: "Professional",
          text: "Thank you for contacting [Business name]. Please describe your request, and a member of our team will reply shortly.",
        },
        {
          label: "Two languages",
          text: "Hi! Thanks for messaging [Business name]. We reply in English and [language]. How can we help?",
        },
      ],
    },
    { type: "h3", text: "Away messages" },
    {
      type: "templates",
      items: [
        {
          label: "After hours",
          text: "Thanks for your message! We're closed right now. Our hours are [days, hours], and we'll reply when we open at [time].",
        },
        {
          label: "Weekend",
          text: "Hi! We're away for the weekend and back on Monday at [time]. Leave your question here and we'll answer it first thing.",
        },
        {
          label: "Busy right now",
          text: "Thanks for reaching out. We're helping other customers at the moment and will reply within [time].",
        },
        {
          label: "Short break",
          text: "We're on a short break and back at [time]. Send your question and we'll reply then.",
        },
        {
          label: "Holiday",
          text: "Happy holidays from [Business name]! We're closed from [date] to [date]. Orders placed now will ship on [date].",
        },
        {
          label: "Away with an alternative",
          text: "We're away until [date]. For urgent orders, call [phone number] or visit [website].",
        },
      ],
    },
    { type: "h3", text: "Quick replies" },
    {
      type: "templates",
      items: [
        { label: "/hours", text: "We're open [days] from [time] to [time]." },
        { label: "/location", text: "You'll find us at [address]. Here's the map: [map link]." },
        {
          label: "/delivery",
          text: "We deliver to [areas] within [time frame]. Delivery costs [price], and it's free on orders over [amount].",
        },
        {
          label: "/payment",
          text: "You can pay by [payment methods]. We'll send the payment details once you confirm your order.",
        },
        {
          label: "/prices",
          text: "Here's our price list: [link or prices]. Tell me which item you like and I'll check availability.",
        },
        {
          label: "/order",
          text: "To place an order, send the item name, the quantity and whether you'd like pickup or delivery.",
        },
        {
          label: "/stock",
          text: "Let me check that for you. Which size and color would you like?",
        },
        {
          label: "/returns",
          text: "You can return unused items within [number] days. Send your order number and we'll guide you through it.",
        },
      ],
    },
    { type: "h3", text: "Order and after-sale messages" },
    {
      type: "templates",
      items: [
        {
          label: "Order received",
          text: "Thanks, [Name]! We've received your order for [item]. We'll confirm the total and the [pickup/delivery] time shortly.",
        },
        {
          label: "Ready for pickup",
          text: "Good news, [Name]! Your order is ready for pickup at [address]. We're open until [time].",
        },
        {
          label: "Payment reminder",
          text: "Hi [Name], a quick reminder that [amount] for order [number] is due on [date]. You can pay by [method]. Thank you!",
        },
        {
          label: "Thank you",
          text: "Thanks for shopping with [Business name]! If you need anything, just reply to this chat.",
        },
        {
          label: "Review request",
          text: "Hi [Name], we hope you're enjoying your [item]. Could you leave us a quick review? [review link] It really helps.",
        },
      ],
    },

    { type: "h2", id: "limits", text: "Why preset auto replies aren't enough" },
    {
      type: "p",
      text: "Greeting and away messages tell customers you received their message. They don't answer it. A customer who asks “Do you have this in size M?” at 11 PM still waits until morning, and some will buy from a shop that replied first.",
    },
    {
      type: "p",
      text: "Customers expect quick answers. In a [HubSpot survey of 100 U.S. consumers](https://blog.hubspot.com/service/live-chat-consumer-behavior), 66% said they expect a response from customer service within five minutes.",
    },
    {
      type: "ul",
      items: [
        "**Same text for everyone.** A preset message can't respond to what the customer actually asked.",
        "**Once every 14 days.** A returning customer who messages you every week won't see your greeting again.",
        "**Your phone has to be online.** Away messages need an internet connection on your phone.",
        "**No orders, no follow-ups.** You still collect order details and chase customers who went quiet by hand.",
      ],
    },

    { type: "h2", id: "ai-auto-reply", text: "How to set up AI auto replies on WhatsApp" },
    {
      type: "p",
      text: "An AI auto reply reads each message and writes a specific answer from information you provide: your catalog, prices, hours and policies. There are two ways to add one to a WhatsApp Business number without code.",
    },
    { type: "h3", text: "Option 1: Meta Business Agent" },
    {
      type: "p",
      text: "Meta Business Agent is Meta's own AI for the WhatsApp Business app. It answers questions about your hours, products, prices, payment and shipping, and it stops replying when you answer a customer yourself. Where it's available, you'll find it under **Tools** > **AI agent**. Meta offers it to select businesses in limited countries, with a free monthly allowance and paid Meta One plans for more responses.",
    },
    {
      type: "p",
      text: "Before you turn it on, know the trade-offs: WhatsApp disables greeting messages while it's connected, it can interfere with broadcast lists and away messages, and turning it on disconnects your linked devices.",
    },
    { type: "h3", text: "Option 2: An AI agent like Wapzora" },
    {
      type: "p",
      text: "[Wapzora](/) is a free WhatsApp AI chatbot for sales and customer support. It answers from your catalog and policies, takes orders in chat and follows up with customers, using your existing WhatsApp number. Setup takes three steps:",
    },
    {
      type: "ol",
      items: [
        "**Add your business details.** Create a knowledge base and upload your catalog, price list, FAQs or return policy. Wapzora reads PDF, Word (.docx), CSV, TXT and Markdown files, or you can paste text.",
        "**Set up your agent.** In **Chat Agents**, write how the agent should reply in the **System prompt** and connect your knowledge base. Under **Human Intervention**, describe when a person should step in.",
        "**Connect WhatsApp.** In **Phone Numbers**, add your number, then open **Linked devices** in WhatsApp on your phone and scan the QR code, or link with a pairing code. Then assign the number to your agent.",
      ],
    },
    {
      type: "p",
      text: "Wapzora connects as a linked device, so it keeps replying while your phone is offline. WhatsApp logs out linked devices if your phone goes unused for more than 14 days, so open WhatsApp on your phone at least every two weeks.",
    },
    {
      type: "p",
      text: "You can [try the interactive demo](/#demo) without signing up, or read our step-by-step guide to [creating a WhatsApp chatbot](/blog/how-to-create-a-whatsapp-chatbot).",
    },

    { type: "h2", id: "best-practices", text: "Best practices for WhatsApp auto replies" },
    {
      type: "ul",
      items: [
        "**Put a reply time in every away message.** “We'll reply by 9 AM” is more reassuring than “We'll get back to you soon.”",
        "**Keep greetings to two or three lines.** Customers want an answer, not an introduction.",
        "**Give a next step.** Ask for the product name, order number or preferred time, so your reply can be useful.",
        "**Update your hours before holidays.** An away message with last year's dates looks careless.",
        "**Make it easy to reach a person.** Tell customers how to get human help, and pause automation when someone is upset.",
        "**Review real chats every week.** Turn the questions you answer most into quick replies or knowledge base entries.",
      ],
    },
  ],
  faqs: [
    {
      question: "Can I set an auto reply on regular WhatsApp?",
      answer:
        "Not with built-in tools. Greeting messages, away messages and quick replies are features of the free WhatsApp Business app. You can switch your number to WhatsApp Business on the same phone and keep your chat history, or connect an AI agent such as Wapzora to the number you already use.",
    },
    {
      question: "Why is my WhatsApp away message not working?",
      answer:
        "Check four things: **Send away message** is on, the schedule covers the current time, the customer is included in **Recipients**, and your phone is connected to the internet. Meta Business Agent can also interfere with away messages while it's on.",
    },
    {
      question: "How do I turn off auto reply on WhatsApp Business?",
      answer:
        "Open the **Tools** tab, tap **Away message** or **Greeting message** and turn off **Send away message** or **Send greeting message**.",
    },
    {
      question: "Does WhatsApp auto reply work when my phone is off?",
      answer:
        "Greeting and away messages need your phone to be connected to the internet. An AI agent connected as a linked device, like Wapzora, keeps replying while your phone is off, as long as you use WhatsApp on your phone at least once every 14 days.",
    },
    {
      question: "Can a WhatsApp auto reply answer customer questions?",
      answer:
        "Preset auto replies send the same text to everyone. To answer questions about prices, stock or delivery, use an AI agent that reads your business information, such as Meta Business Agent or Wapzora.",
    },
    {
      question: "Can I use Meta Business Agent and Wapzora on the same number?",
      answer:
        "No. WhatsApp disconnects linked devices when you turn on Meta Business Agent, and Wapzora connects as a linked device. Choose one AI agent for each number.",
    },
    {
      question: "What's the difference between an auto message and an auto reply on WhatsApp?",
      answer:
        "People use both names for the same thing: a message WhatsApp sends without you typing it. In the WhatsApp Business app, the features are called greeting message and away message. Both are triggered by a customer's message, so they're replies rather than messages you send to a list.",
    },
    {
      question: "What is a good auto reply message for WhatsApp Business?",
      answer:
        "A good one says who you are, when a person will reply and what the customer should send in the meantime. For example: “Thanks for messaging [Business name]! We reply from [time] to [time]. Tell us which product you need and your area, and we'll answer as soon as we're back.”",
    },
  ],
  sources: [
    {
      title: "How to use greeting messages",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/501866148528310",
    },
    {
      title: "How to use away messages",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/2565868990219715",
    },
    {
      title: "How to use quick replies",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/1791149784551042",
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
    {
      title: "Live chat consumer behavior survey",
      publisher: "HubSpot",
      url: "https://blog.hubspot.com/service/live-chat-consumer-behavior",
    },
  ],
  related: [
    "how-to-create-a-whatsapp-chatbot",
    "whatsapp-follow-up-messages",
    "how-to-take-orders-on-whatsapp",
    "chatgpt-whatsapp-business",
    "whatsapp-chatbot-for-hotels",
    "whatsapp-chatbot-for-education",
  ],
};
