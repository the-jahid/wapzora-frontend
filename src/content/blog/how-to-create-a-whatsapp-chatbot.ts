import type { Post } from "./types";

export const howToCreateAWhatsappChatbot: Post = {
  slug: "how-to-create-a-whatsapp-chatbot",
  title: "How to create a WhatsApp chatbot for free (no code)",
  seoTitle: "How to Create a WhatsApp Chatbot Free (No Code)",
  description:
    "How to create a WhatsApp chatbot for free, without code or Python: compare 4 free options, then build an AI chatbot for your business number step by step.",
  section: "Chatbots",
  keywords: [
    "how to create a whatsapp chatbot",
    "how to make a whatsapp chatbot for free",
    "whatsapp chatbot without api",
    "whatsapp chatbot no code",
    "how to create a whatsapp chatbot for business",
    "how does a whatsapp chatbot work",
    "whatsapp ai chatbot",
    "how to create a whatsapp chatbot for free",
    "how to create whatsapp bot",
    "whatsapp bot free",
    "whatsapp ai chatbot price",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
  ],
  published: "2026-12-16",
  updated: "2026-12-28",
  answer:
    "To create a WhatsApp chatbot without code, pick how it connects to WhatsApp, give it your business information, write its instructions, connect your number and test it with real questions. Small businesses can use Meta Business Agent where it's available, a WhatsApp Business Platform (API) provider, or a tool like Wapzora that links to the number they already use.",
  takeaways: [
    "A WhatsApp chatbot replies to messages on a business's number automatically. AI chatbots understand free-form questions; rule-based bots follow menus and keywords.",
    "There are four ways to build one: the WhatsApp Business app's built-in tools, Meta Business Agent, the WhatsApp Business Platform (API) or a linked-device AI agent.",
    "What matters most is the information you give the chatbot: catalog, prices, hours and policies. Without them, it guesses.",
    "Every chatbot needs a clear way to hand customers to a person.",
    "Meta's 2026 terms bar general-purpose AI assistants from the WhatsApp Business Platform, but businesses can still use AI to serve their own customers.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is a WhatsApp chatbot?" },
    {
      type: "p",
      text: "A WhatsApp chatbot is software that replies to messages on a business's WhatsApp number automatically. It can answer questions, recommend products, take orders and pass conversations to a person. There are two kinds:",
    },
    {
      type: "ul",
      items: [
        "**Rule-based chatbots** follow a script. They show menus, react to keywords and send preset answers. They're predictable, but they break as soon as a customer asks something the script doesn't cover.",
        "**AI chatbots** use a large language model to understand free-form messages, including typos, mixed languages and voice notes. They answer from the business information you provide. Many are now called AI agents, because they can also take actions such as saving an order.",
      ],
    },
    {
      type: "p",
      text: "For most small businesses, an AI chatbot is the better fit. Customers on WhatsApp write the way they talk to a friend, not in menu numbers.",
    },

    { type: "h2", id: "ways-to-build", text: "4 ways to create a WhatsApp chatbot" },
    {
      type: "p",
      text: "How your chatbot connects to WhatsApp decides what it costs, how long setup takes and whether you can keep using your number in the WhatsApp app.",
    },
    {
      type: "table",
      caption: "Ways to build a WhatsApp chatbot compared",
      head: ["Option", "How it connects", "Setup", "Good for", "Watch out for"],
      rows: [
        [
          "WhatsApp Business app tools",
          "Built into the free app",
          "Minutes",
          "Greetings, away messages and saved replies",
          "Fixed text only; it can't answer questions",
        ],
        [
          "Meta Business Agent",
          "Built into the WhatsApp Business app",
          "Minutes, where available",
          "Answering common questions inside Meta's app",
          "Select businesses in limited countries; turns off greeting messages and disconnects linked devices",
        ],
        [
          "WhatsApp Business Platform (API)",
          "Meta's API, usually through a provider",
          "Days to weeks",
          "Larger teams and messages to big opted-in lists",
          "Per-message fees; templates required after 24 hours",
        ],
        [
          "Linked-device AI agent, such as Wapzora",
          "Links your number the way WhatsApp Web does",
          "About a minute",
          "Small businesses that want AI on their current number",
          "Use WhatsApp on your phone every 14 days; not for bulk marketing",
        ],
      ],
    },
    { type: "h3", text: "1. WhatsApp Business app tools" },
    {
      type: "p",
      text: "Greeting messages, away messages and quick replies are free, but they send fixed text. Treat them as a fallback rather than a chatbot. Our guide to [WhatsApp auto replies](/blog/whatsapp-auto-reply) shows how to set them up.",
    },
    { type: "h3", text: "2. Meta Business Agent" },
    {
      type: "p",
      text: "Meta's own AI agent lives in the WhatsApp Business app under **Tools** > **AI agent**. It answers common questions about your business and stops when you reply yourself. Meta offers it to select businesses in limited countries, with a free monthly allowance and paid Meta One plans for more responses. Turning it on disables greeting messages and disconnects linked devices.",
    },
    { type: "h3", text: "3. WhatsApp Business Platform (API)" },
    {
      type: "p",
      text: "The Business Platform is Meta's API for companies that need scale. You usually sign up through a Business Solution Provider, then build flows in its chatbot builder. Meta charges per message, and since October 1, 2026 that includes service messages: replies sent within 24 hours of a customer's message. Outside that 24-hour window, you can only send approved message templates.",
    },
    {
      type: "p",
      text: "Since January 15, 2026, Meta's terms bar AI companies from offering general-purpose assistants, such as ChatGPT, on the platform, except where Meta is legally required to allow them. Meta told TechCrunch the change doesn't affect businesses that use AI to serve their customers.",
    },
    { type: "h3", text: "4. Linked-device AI agents" },
    {
      type: "p",
      text: "Tools like Wapzora connect to your existing WhatsApp or WhatsApp Business number through **Linked devices**, the same feature WhatsApp Web uses. You keep using WhatsApp on your phone, and there's no API application or template approval. WhatsApp allows up to four linked devices per account and logs them out if your phone goes unused for more than 14 days.",
    },
    {
      type: "p",
      text: "Linked-device tools aren't part of Meta's Business Platform. Use them for conversations with customers who message you, not to send bulk marketing.",
    },
    {
      type: "note",
      title: "If you're a developer",
      text: "You can also code a chatbot with the WhatsApp Cloud API, a webhook server and a language model API. Plan for hosting, message templates, error handling and keeping the bot's knowledge up to date.",
    },

    { type: "h2", id: "free", text: "How to make a WhatsApp chatbot for free" },
    {
      type: "p",
      text: "“Free” means different things from one tool to the next. Some are free but only send fixed text, some are free up to a limit, and some are free to download but cost you a server and your evenings. Here's what each free route gives you:",
    },
    {
      type: "table",
      caption: "Free ways to create a WhatsApp bot",
      head: ["Free route", "What you get", "What it still costs you"],
      rows: [
        [
          "WhatsApp Business app tools",
          "Greeting messages, away messages and quick replies",
          "Your time: a person still answers every real question",
        ],
        [
          "Meta Business Agent",
          "AI answers inside the WhatsApp Business app, where it's available",
          "Paid plans once you pass the free monthly allowance",
        ],
        [
          "Your own bot in Python or n8n",
          "Full control over every reply",
          "Coding, a server that stays online, AI usage and Meta's message fees on the API",
        ],
        [
          "Wapzora",
          "An AI chatbot on your current number, with order taking and follow-ups",
          "Nothing: it's fully free and needs no code",
        ],
      ],
    },
    {
      type: "p",
      text: "You don't need Python, GitHub projects or a paid ChatGPT plan to get a working bot. Code makes sense when you want a custom workflow and have a developer to look after it. If you want customers to get answers from your price list tonight, use a no-code tool and spend the time on your business information instead.",
    },

    { type: "h2", id: "step-by-step", text: "How to create a WhatsApp AI chatbot, step by step" },
    {
      type: "p",
      text: "This walkthrough uses Wapzora, but the same steps apply to any AI chatbot builder: give it knowledge, give it rules, connect it and test it.",
    },
    { type: "h3", text: "Step 1: Collect your business information" },
    {
      type: "p",
      text: "List the questions customers ask most. Your chat history is the best source. Then gather the documents that answer them:",
    },
    {
      type: "ul",
      items: [
        "Your product or service catalog, with prices, sizes and options",
        "Opening hours, location and delivery areas",
        "Payment methods, delivery times and fees",
        "Return, refund and cancellation policies",
        "Booking rules, allergy information and anything else customers often ask about",
      ],
    },
    { type: "h3", text: "Step 2: Create a knowledge base" },
    {
      type: "p",
      text: "In Wapzora, open **Knowledge Base**, select **New knowledge base**, then upload files or add text. Wapzora reads PDF, Word (.docx), CSV, TXT, Markdown and HTML files. A spreadsheet export of your catalog works well, because each row is a clear product record.",
    },
    {
      type: "p",
      text: "You can also turn on **Web Search** in your agent's settings. The agent then reads your website when a customer asks about something on it.",
    },
    { type: "h3", text: "Step 3: Create your agent and write its instructions" },
    {
      type: "p",
      text: "Open **Chat Agents**, create an agent and connect your knowledge base. Then write the **System prompt**: who the agent is, what it helps with and what it must never do. Here's a starter prompt to adapt:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Starter system prompt",
          text: "You are the WhatsApp assistant for [Business name], a [type of business] in [city]. Help customers find products, check prices and place orders. Answer only from the knowledge base and our website. If you don't know something, say so and offer to ask a teammate. Keep replies short and friendly, and reply in the customer's language. Never promise discounts, delivery dates or stock that you haven't confirmed.",
        },
      ],
    },
    {
      type: "p",
      text: "For prompts written for your industry, see our guides for [restaurants](/blog/whatsapp-chatbot-for-restaurants), [hotels](/blog/whatsapp-chatbot-for-hotels), [retail stores](/blog/whatsapp-chatbot-for-retail-stores), [ecommerce](/blog/whatsapp-chatbot-for-ecommerce), [real estate](/blog/whatsapp-chatbot-for-real-estate), [car dealerships](/blog/whatsapp-chatbot-for-car-dealerships), [insurance agents](/blog/whatsapp-chatbot-for-insurance-agents), [gyms](/blog/whatsapp-chatbot-for-gyms), [travel agencies](/blog/whatsapp-chatbot-for-travel-agency), [education](/blog/whatsapp-chatbot-for-education), [law firms](/blog/whatsapp-chatbot-for-law-firms), [property management](/blog/whatsapp-chatbot-for-property-management), [vacation rentals](/blog/whatsapp-chatbot-for-vacation-rentals), [contractors](/blog/whatsapp-chatbot-for-contractors) and [logistics](/blog/whatsapp-chatbot-for-logistics).",
    },
    { type: "h3", text: "Step 4: Set your rules and the human handoff" },
    {
      type: "p",
      text: "Under **Human Intervention**, describe when a person should step in, for example: “The customer is angry, asks for a refund, or wants to talk to a person.” Add a WhatsApp number to get an alert, and choose whether the AI turns off for that customer after it calls a person. Under **Agent Rules**, you can keep replies short and let customers turn the AI off by asking.",
    },
    { type: "h3", text: "Step 5: Turn on the skills you need" },
    {
      type: "ul",
      items: [
        "**Take Order** collects the item, quantity and delivery details, then saves the order to your dashboard. See [how to take orders on WhatsApp](/blog/how-to-take-orders-on-whatsapp).",
        "**Read photos** and **Reply to voice messages** let the agent understand pictures and voice notes and answer in text.",
        "**Images & Files** lets the agent send your menu, brochure or product photos when customers ask for them.",
        "**Tools** connect the agent to your own systems through an API request, for example to look up an order status.",
      ],
    },
    { type: "h3", text: "Step 6: Connect your WhatsApp number" },
    {
      type: "p",
      text: "Open **Phone Numbers**, select **New number** and enter your number with its country code. On your phone, open WhatsApp, tap **Linked devices** (in the ⋮ menu on Android or in **Settings** on iPhone), tap **Link a device** and scan the QR code. To use a pairing code instead, tap **Link with phone number instead** and enter the code Wapzora shows. Finally, assign the number to your agent in **Chat Agents**.",
    },
    { type: "h3", text: "Step 7: Test before your customers do" },
    {
      type: "p",
      text: "Ask your chatbot ten real questions from your chat history, including awkward ones: a product you don't sell, a discount request, a complaint. Read every answer in **Conversations**. When an answer is wrong, fix the knowledge base or the prompt, not just the reply.",
    },

    { type: "h2", id: "good-chatbot", text: "What makes a WhatsApp chatbot good?" },
    {
      type: "ul",
      items: [
        "**It answers from facts.** Prices, stock and policies come from your documents, not from the model's guesses.",
        "**It says when it doesn't know.** A chatbot that admits a gap and calls a teammate keeps the customer's trust.",
        "**It sounds like a person on WhatsApp.** Short messages, plain words, no walls of text.",
        "**It finishes the job.** It takes the order, books the time or collects the details, instead of sending people to a website.",
        "**It hands off cleanly.** A person can take over a chat at any time, and the bot stays quiet while they do.",
      ],
    },

    { type: "h2", id: "mistakes", text: "Common mistakes to avoid" },
    {
      type: "ul",
      items: [
        "**Launching without a knowledge base.** The bot will improvise prices and policies.",
        "**Writing a prompt like a contract.** Ten clear rules work better than three pages of instructions.",
        "**Hiding the human option.** Customers who can't reach a person leave, or complain in public.",
        "**Messaging people who never asked.** The [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) only lets you contact people who gave you their number and agreed to hear from you, and people can block or report your business.",
        "**Setting it and forgetting it.** Read a sample of conversations every week and update the knowledge base.",
      ],
    },
  ],
  faqs: [
    {
      question: "Can I create a WhatsApp chatbot without the API?",
      answer:
        "Yes. Meta Business Agent runs inside the WhatsApp Business app, and linked-device tools like Wapzora connect through **Linked devices**, the same way WhatsApp Web does. You need the WhatsApp Business Platform (API) for message templates and for messaging large opted-in lists.",
    },
    {
      question: "Can I make a WhatsApp chatbot for free?",
      answer:
        "Yes. Wapzora is fully free: you can create an AI agent, add your business information and link your WhatsApp number in about a minute, without code. The WhatsApp Business app's automated messages are also free, and Meta Business Agent includes a free monthly allowance where it's available. Most other chatbot platforms charge a subscription, and the WhatsApp Business Platform adds Meta's per-message fees.",
    },
    {
      question: "Can I keep my existing WhatsApp number?",
      answer:
        "With Meta Business Agent and linked-device tools, yes: you keep your number and your chats. Moving a number to the WhatsApp Business Platform usually means it stops working in the regular app, unless your provider supports Meta's coexistence option.",
    },
    {
      question: "How long does it take to create a WhatsApp chatbot?",
      answer:
        "A no-code AI chatbot can be live the same day if your catalog and policies are already written down. Most of the time goes into collecting that information and testing real questions. API-based chatbots take longer because of account verification and provider setup.",
    },
    {
      question: "Can a WhatsApp chatbot understand voice notes and photos?",
      answer:
        "AI chatbots can. In Wapzora, turn on **Reply to voice messages** and the agent transcribes voice notes and replies in text. Turn on **Read photos** to let it understand pictures, such as a screenshot of a product.",
    },
    {
      question: "Are AI chatbots allowed on WhatsApp?",
      answer:
        "Yes, for businesses serving their own customers. Meta's 2026 terms bar AI companies from offering general-purpose assistants like ChatGPT on the WhatsApp Business Platform, except where Meta is legally required to allow them. Whatever tool you use, follow the WhatsApp Business Messaging Policy: only message people who opted in, and respect anyone who asks you to stop.",
    },
    {
      question: "How does a WhatsApp chatbot work?",
      answer:
        "A customer writes to your number, and the chatbot reads the message, finds the answer in the information you gave it and replies in the same chat. A rule-based bot matches keywords or menu numbers. An AI chatbot understands the question itself, so “how much is the blue one?” works as well as a menu choice.",
    },
    {
      question: "Do I need Python to create a WhatsApp bot?",
      answer:
        "No. Python is one way to build a bot on the WhatsApp API, and you'd also host and maintain it. No-code tools such as Wapzora let you upload your business information, write instructions in plain language and link your number, with no programming.",
    },
    {
      question: "How much does a WhatsApp AI chatbot cost?",
      answer:
        "It depends on the route. API providers usually charge a subscription plus Meta's per-message fees, and Meta Business Agent has a free monthly allowance with paid plans above it. Wapzora is free.",
    },
  ],
  sources: [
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
      title: "WhatsApp Business Messaging Policy",
      publisher: "WhatsApp",
      url: "https://whatsappbusiness.com/policy/",
    },
    {
      title: "New pricing policy for AI Providers leveraging the WhatsApp Business Platform",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers/",
    },
    {
      title: "WhatsApp changes its terms to bar general-purpose chatbots from its platform",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/",
    },
  ],
  related: [
    "whatsapp-auto-reply",
    "chatgpt-whatsapp-business",
    "how-to-take-orders-on-whatsapp",
    "whatsapp-chatbot-for-restaurants",
    "whatsapp-chatbot-for-ecommerce",
    "whatsapp-chatbot-for-real-estate",
  ],
};
