import type { Post } from "./types";

export const whatsappBusinessAppVsApi: Post = {
  slug: "whatsapp-business-app-vs-api",
  title: "WhatsApp Business app vs API: most small businesses don't need the API",
  seoTitle: "WhatsApp Business App vs API: Which One to Use",
  description:
    "WhatsApp Business app vs API in plain words: what each costs, what you give up, how to use both on one number, and a five-question test to choose.",
  section: "Decision guide",
  keywords: [
    "whatsapp business app vs api",
    "whatsapp business api vs whatsapp business",
    "difference between whatsapp business app and whatsapp business api",
    "whatsapp business app vs whatsapp business platform",
    "whatsapp business api free or paid",
    "whatsapp coexistence",
  ],
  about: [
    { name: "WhatsApp Business", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "API", sameAs: "https://en.wikipedia.org/wiki/API" },
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  answer:
    "Use the WhatsApp Business app if one or two people answer customers who write to you. It's free. Use the API, officially the WhatsApp Business Platform, if you send campaigns or login codes, need many people in one inbox, or must connect WhatsApp to other software. It needs setup and Meta charges for messages. If you only want automatic AI replies, you can add them to the app without the API.",
  takeaways: [
    "The app is a phone app. The API has no screen of its own: you need software on top of it, built or rented.",
    "App messages are free. On the API, Meta charges for templates, and for replies after the first 1,000 a month.",
    "One number can now use both, through a feature called coexistence, but you lose broadcast lists and some linked devices.",
    "Wanting a chatbot is no longer a reason to move to the API. Wanting to message thousands of people is.",
  ],
  body: [
    { type: "h2", id: "difference", text: "The difference, without the jargon" },
    {
      type: "p",
      text: "The **WhatsApp Business app** is the green icon on your phone. You open it and type.",
    },
    {
      type: "p",
      text: "The **WhatsApp Business API** is a connection that lets other software send and receive messages for you. There's nothing to open. If you got API access this afternoon, you'd still need an inbox, a chatbot builder or a developer before you could say hello to anyone. Meta calls it the WhatsApp Business Platform. “Cloud API” is the version Meta hosts, which is the one you'd use today.",
    },
    {
      type: "p",
      text: "Asking which is better is like asking whether a van is better than a delivery contract. It depends on how much you're moving.",
    },
    {
      type: "table",
      caption: "WhatsApp Business app vs WhatsApp Business API",
      head: ["", "Business app", "Business API"],
      rows: [
        ["Price", "Free", "Meta charges per message, and most software adds a subscription"],
        ["Start time", "Minutes", "Hours to weeks, depending on your provider and checks"],
        ["Who answers", "You, on a phone and up to four linked devices", "Any number of people, if your software allows it"],
        ["Writing first to a customer", "Type a message", "Use a template that Meta has approved"],
        ["Replying", "Any time", "Freely for 24 hours after their last message, then by template"],
        ["Large campaigns", "Not suitable", "Yes, to people who opted in"],
        ["AI replies", "Yes, with Meta's agent or a linked tool", "Yes, through your software"],
        ["Links to your CRM or shop", "Limited", "Yes"],
      ],
    },

    { type: "h2", id: "test", text: "Take the five-question test" },
    {
      type: "p",
      text: "Count your yes answers.",
    },
    {
      type: "ol",
      items: [
        "Do you want to send the same message to more than a few hundred people at once, and have they agreed to get it?",
        "Do more than five people need to answer from the same number?",
        "Do you need to send login codes or automatic order updates from your own system?",
        "Must every chat be saved in a CRM such as HubSpot or Salesforce?",
        "Does your company require an integration that Meta officially supports?",
      ],
    },
    {
      type: "p",
      text: "**No yes answers:** stay on the app. The API would add cost and rules to a job you already do well.",
    },
    {
      type: "p",
      text: "**One:** look at coexistence, below, before you move everything. **Two or more:** you've outgrown the app. Go for the API and choose the software with care, because that's what your team will look at all day.",
    },
    {
      type: "p",
      text: "Notice what isn't in the test: “I want a chatbot.” That used to be the main reason small businesses moved to the API. It isn't one any more.",
    },

    { type: "h2", id: "both", text: "Can you use the app and the API on one number?" },
    {
      type: "p",
      text: "Yes. It's called coexistence. You keep chatting in the app while software handles other messages through the API. Messages you type in the app [stay free](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users/), and messages sent through the API are charged as usual.",
    },
    {
      type: "p",
      text: "Providers advertise it as the best of both. Mostly it is, but read this list first:",
    },
    {
      type: "ul",
      items: [
        "**Broadcast lists are switched off** in the app.",
        "**Disappearing messages, view-once media and live location** stop working in one-to-one chats.",
        "**Group chats don't sync** to the API software.",
        "**Your linked devices are disconnected** when you join. You can link most of them again, but not WhatsApp for Windows or a smartwatch with Wear OS.",
        "**You have to keep opening the app.** The provider 360dialog says [at least once every 13 days](https://docs.360dialog.com/partner/waba-management/whatsapp-coexistence).",
        "**Sending speed is fixed** at 20 messages a second, which is plenty for a small business.",
      ],
    },

    { type: "h2", id: "cost", text: "Is the WhatsApp Business API free or paid?" },
    {
      type: "p",
      text: "Getting access is free. Using it usually isn't. Meta charges for each marketing, utility and login message it delivers. Since October 1, 2026, it also charges for ordinary replies after [the first 1,000 a month on each number](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing).",
    },
    {
      type: "p",
      text: "To make that concrete, a business that sends 5,000 replies a month pays Meta $13.60 if its customers are in the US, and $88 if they're in the UK. The software subscription comes on top. The [full cost breakdown](/blog/whatsapp-chatbot-cost) covers five countries and three sizes.",
    },

    { type: "h2", id: "third-option", text: "The third option: keep the app and add AI" },
    {
      type: "p",
      text: "Look at why you're reading this. If the true reason is “I can't keep up with messages”, you don't have an API problem. You have an answering problem.",
    },
    {
      type: "p",
      text: "Two kinds of tool fix that while you stay on the app. Meta's own [AI agent](/blog/whatsapp-business-ai-agent) sits inside it, for businesses that have access. The other is a tool that joins as a linked device. That's how [Wapzora](/) works: scan a QR code, upload your prices and policies, and it answers customers on your current number. It can take orders, follow up with people who went quiet and tell you when a chat needs you. It's free, and because messages don't go through the API, Meta doesn't charge for them.",
    },
    {
      type: "table",
      caption: "Three ways to stop answering everything yourself",
      head: ["", "App + Wapzora", "App + Meta Business Agent", "API + chatbot platform"],
      rows: [
        ["Keep your number and app", "Yes", "Yes", "With coexistence"],
        ["Cost per reply", "None", "None, up to a limit Meta doesn't publish", "After 1,000 a month"],
        ["Saves orders to a list", "Yes", "Not described in WhatsApp's help pages", "On some platforms"],
        ["Bulk campaigns", "No", "No", "Yes"],
        ["Official Meta product or API", "No, it uses Linked devices", "Yes", "Yes"],
      ],
    },
    {
      type: "p",
      text: "Did you answer yes to question five? Then choose one of the two columns on the right. If not, [try Wapzora on your number](/dashboard/chat). It takes about a minute to set up, and if it isn't for you, remove it under **Linked devices** and nothing else changes.",
    },

    { type: "h2", id: "moving", text: "If you do move to the API, avoid these three mistakes" },
    {
      type: "ul",
      items: [
        "**Deleting your WhatsApp account too early.** Without coexistence, some providers ask you to delete the account on that number first, and your chats don't come with you. Export what you need, and ask about coexistence before you touch anything.",
        "**Moving your only number on a busy day.** Move in a quiet week, or start with a second number.",
        "**Choosing by monthly price.** Ask what one more user costs, what they charge per message above Meta's rate, and whether AI is included. Our look at [Wati and its alternatives](/blog/wati-alternatives) shows how far apart the answers are.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the difference between the WhatsApp Business app and the WhatsApp Business API?",
      answer:
        "The app is a free phone app for answering customers by hand. The API is a paid connection that lets other software send and receive WhatsApp messages, for teams, campaigns and automation. The API has no screen of its own.",
    },
    {
      question: "Is the WhatsApp Business API the same as the Cloud API?",
      answer:
        "Nearly. The WhatsApp Business Platform is Meta's whole offer for businesses, and the Cloud API is the version Meta hosts. When a provider sells you “the WhatsApp Business API” today, it means the Cloud API.",
    },
    {
      question: "Can I use a chatbot with the WhatsApp Business app, without the API?",
      answer:
        "Yes. You can use Meta Business Agent, if your app offers it, or a tool that connects through Linked devices, such as Wapzora, which is free. Greeting messages, away messages and quick replies are also built in, but they send fixed text.",
    },
    {
      question: "Will I lose my chats if I move from the app to the API?",
      answer:
        "With coexistence, up to six months of one-to-one chats can sync to the new software and your app keeps working. Without it, chat backups from the app usually can't be imported, so export important chats first.",
    },
    {
      question: "Do I need a Meta business verification to use the API?",
      answer:
        "It depends on what you send and how much. Your provider will tell you which checks apply. The WhatsApp Business app needs no business documents to start.",
    },
  ],
  sources: [
    {
      title: "Onboarding WhatsApp Business app users (coexistence)",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users/",
    },
    {
      title: "Pricing on the WhatsApp Business Platform",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
    },
    {
      title: "WhatsApp coexistence",
      publisher: "360dialog",
      url: "https://docs.360dialog.com/partner/waba-management/whatsapp-coexistence",
    },
    { title: "About linked devices", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/647349420360876" },
    {
      title: "About using Meta Business Agent to chat with customers",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/291930066973116",
    },
  ],
  related: [
    "whatsapp-chatbot-cost",
    "best-free-whatsapp-chatbot",
    "whatsapp-business-ai-agent",
    "wati-alternatives",
    "how-to-create-a-whatsapp-chatbot",
    "how-to-take-orders-on-whatsapp",
  ],
};
