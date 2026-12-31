import type { Post } from "./types";

export const whatsappBusinessAiAgent: Post = {
  slug: "whatsapp-business-ai-agent",
  title: "WhatsApp Business AI agent: turn it on, turn it off, or replace it",
  seoTitle: "WhatsApp Business AI Agent: Turn It On or Off",
  description:
    "Turn the WhatsApp Business AI agent on or off, for one chat or all of them. Plus why it isn't showing, what it costs, what it disables and when to switch.",
  section: "How-to",
  keywords: [
    "whatsapp business ai agent",
    "whatsapp business ai agent turn off",
    "whatsapp business ai agent not showing",
    "meta business agent whatsapp",
    "meta business agent pricing",
    "whatsapp business ai agent free",
  ],
  about: [
    { name: "WhatsApp Business", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Meta Platforms", sameAs: "https://en.wikipedia.org/wiki/Meta_Platforms" },
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  answer:
    "To turn off the WhatsApp Business AI agent, open Tools > Meta Business Agent > Response settings on your phone. Tap “Delete your AI agent” on iPhone or “Disconnect AI” on Android, then choose “Pause AI replies” to stop it in new chats, or “Disconnect and delete my AI” to remove it. To turn it on, go to Tools > AI agent. If that isn't there, Meta hasn't opened it to your business yet.",
  takeaways: [
    "Pausing stops the agent in new chats. Deleting removes it, and you'd have to set it up again from the start.",
    "While the agent is connected, your greeting and away messages don't work. Turning it on also disconnects your linked devices.",
    "If you can't see the agent, your account isn't broken. Meta offers it to selected businesses in some countries.",
    "It's free in the app up to a limit Meta doesn't publish. Meta One business plans start at $14.99 a month.",
  ],
  body: [
    { type: "h2", id: "turn-off", text: "How to turn off the AI agent in WhatsApp Business" },
    {
      type: "p",
      text: "You need the phone with the WhatsApp Business app, because this [can't be done from WhatsApp Web](https://faq.whatsapp.com/1326310392254030). First decide which “off” you want.",
    },
    { type: "h3", text: "Off in one chat" },
    {
      type: "ol",
      items: [
        "Open the chat and tap the contact's name at the top.",
        "Tap **Include your AI**, then **Remove your AI**.",
      ],
    },
    {
      type: "p",
      text: "Good for family, suppliers and that one customer who only wants to talk to you. To undo it, follow the same steps and choose **Include your AI**. There's also a faster way: just reply. When you send a message yourself, the agent stops in that chat until you unmute it.",
    },
    { type: "h3", text: "Off for new chats, but keep the setup" },
    {
      type: "ol",
      items: [
        "Tap **Tools** > **Meta Business Agent** > **Response settings**.",
        "On iPhone, tap **Delete your AI agent**. On Android, tap **Disconnect AI**. The label sounds final, but the next screen gives you a choice.",
        "Tap **Pause AI replies**.",
      ],
    },
    {
      type: "p",
      text: "This stops the agent in new chats from then on. Check the chats it was already in, and take those over by replying.",
    },
    { type: "h3", text: "Off for good" },
    {
      type: "ol",
      items: [
        "Follow the first two steps above.",
        "Tap **Disconnect and delete my AI**.",
        "Fill in the short survey and tap **Submit**.",
      ],
    },
    {
      type: "p",
      text: "Deleting clears what you taught it. If you change your mind, you go through setup again. Before you delete it, copy any answers you wrote into a note.",
    },

    { type: "h2", id: "turn-on", text: "How to turn it on" },
    {
      type: "p",
      text: "In the app, tap **Tools** > **AI agent** and follow the instructions. Then choose who it answers under **AI replies**. WhatsApp gives you [four settings](https://faq.whatsapp.com/1153795669452207):",
    },
    {
      type: "table",
      caption: "AI replies settings, and when we'd use each",
      head: ["Setting", "Use it when"],
      rows: [
        ["All new 1-1 chats", "The number is only for business and you've tested the answers"],
        ["1-1 chats except with contacts", "Friends, family or regulars are saved in the same phone. This is the safest first choice"],
        ["1-1 chats from ads", "You run click-to-WhatsApp ads and want instant replies to those people only"],
        ["Paused for new chats but learning", "You want it to learn from your replies before it speaks"],
      ],
    },
    {
      type: "p",
      text: "One surprise: if you turn it on in the middle of an active chat, it stays silent unless that chat has been quiet for seven days. To start it sooner, use **Restart AI replies**.",
    },

    { type: "h2", id: "not-showing", text: "Why is the AI agent not showing in my WhatsApp Business?" },
    {
      type: "p",
      text: "In June 2026, news reports said Meta's agent was [available globally](https://techcrunch.com/2026/06/03/metas-ai-agent-for-whatsapp-business-is-now-available-globally/). WhatsApp's own help page is more careful: it's for select businesses, in limited countries. If it isn't under **Tools**, the reason is probably one of these:",
    },
    {
      type: "ul",
      items: [
        "**Your country or business hasn't been included yet.** WhatsApp has [a waitlist](https://whatsappbusiness.com/ai-subscribe/), with no date and no guarantee.",
        "**Your language isn't supported.** WhatsApp picks the language from your business phone number, so changing the phone's language won't help.",
        "**You're in the wrong app.** It's in WhatsApp Business, not the ordinary WhatsApp app.",
        "**Your app is out of date.** Update it, close it fully and look again.",
      ],
    },
    {
      type: "p",
      text: "Paying doesn't force the door open. WhatsApp says that subscribing to a plan that lists the agent [doesn't guarantee access](https://faq.whatsapp.com/2112106596314330) to it.",
    },

    { type: "h2", id: "side-effects", text: "What changes when you turn it on" },
    {
      type: "p",
      text: "Most people find these out afterwards:",
    },
    {
      type: "ul",
      items: [
        "**Greeting and away messages stop working** until you [delete the agent](https://faq.whatsapp.com/1060682242241308).",
        "**Linked devices are disconnected.** You can link most of them again after setup, but not WhatsApp for Windows, Android tablets or Wear OS watches. If your team answers from a Windows computer, this one matters.",
        "**Broadcast lists and disappearing messages** may be affected too.",
      ],
    },

    { type: "h2", id: "price", text: "What does Meta Business Agent cost?" },
    {
      type: "table",
      caption: "Meta Business Agent prices, December 2026",
      head: ["Where you use it", "Price"],
      rows: [
        ["WhatsApp Business app", "Free up to a limit that refreshes. Meta doesn't publish the number"],
        ["Meta One Essential", "From $14.99 a month, for more access to the agent"],
        ["Meta One Advanced, Expert and Max", "From $49.99, $149 and $499 a month"],
        ["WhatsApp Business Platform (API)", "$2 per million tokens, about 4 to 5 cents a message"],
      ],
    },
    {
      type: "p",
      text: "[Meta says](https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/) prices and availability vary by region, app and account. To see yours, open **Settings** > **Subscriptions** in WhatsApp Business.",
    },

    { type: "h2", id: "keep-or-replace", text: "Should you keep it or replace it?" },
    {
      type: "p",
      text: "Keep it if your questions are simple and it answers them well. It's built in, it's made by Meta, and there's nothing to connect.",
    },
    {
      type: "p",
      text: "Look for a replacement if any of these sound familiar: it isn't offered to you, you ran out of free replies, you want to write detailed rules for how it speaks, or you need orders saved in one place instead of buried in chats.",
    },
    {
      type: "p",
      text: "That's the gap we built [Wapzora](/) for. It's a free, no-code AI agent for the number you already use:",
    },
    {
      type: "table",
      caption: "Meta Business Agent vs Wapzora",
      head: ["", "Meta Business Agent", "Wapzora"],
      rows: [
        ["Who can use it", "Select businesses, in limited countries", "Anyone who can link a device to WhatsApp"],
        ["Price", "Free up to an unpublished limit, then from $14.99 a month", "Free, with no cap on replies"],
        ["Your own instructions", "Within Meta's settings", "A full system prompt that you write"],
        ["Orders", "Not described in WhatsApp's help pages", "Saved to an order dashboard, with a status"],
        ["Follow-ups with quiet customers", "Not described in WhatsApp's help pages", "Drafts you approve, or automatic"],
        ["How it connects", "Built into the app by Meta", "Linked devices, by QR code. Not a Meta product"],
      ],
    },
    {
      type: "p",
      text: "To switch, delete or pause Meta's agent first, so customers don't get two answers to one question. Then [create your Wapzora agent](/dashboard/chat), upload your price list and scan the QR code under **Linked devices**. Afterwards you can turn your greeting message back on, or leave the first hello to the agent.",
    },
    {
      type: "p",
      text: "Give either one the same first instruction:",
    },
    {
      type: "templates",
      items: [
        {
          label: "First instruction for any AI agent",
          text: "Answer only from the business information you have. If the answer isn't there, say you'll check with the team and stop. Never invent a price, discount, stock level or delivery date. If the customer is upset or asks for a refund, tell them a person will reply, and don't argue.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How do I turn off AI in WhatsApp Business?",
      answer:
        "Open Tools > Meta Business Agent > Response settings on your phone. Tap “Delete your AI agent” (iPhone) or “Disconnect AI” (Android), then “Pause AI replies” or “Disconnect and delete my AI”. For one chat only, tap the contact's name, then Include your AI > Remove your AI.",
    },
    {
      question: "Is the WhatsApp Business AI agent free?",
      answer:
        "In the app, yes, up to a limit that refreshes. Meta doesn't publish the limit. Meta One business plans, from $14.99 a month, include more. On the WhatsApp Business Platform, Meta charges $2 per million tokens, or about 4 to 5 cents a message.",
    },
    {
      question: "Is this the same as the Meta AI button in WhatsApp?",
      answer:
        "No. Meta AI is an assistant that you chat with yourself. Meta Business Agent answers your customers for your business. Turning one off doesn't turn off the other.",
    },
    {
      question: "Can customers tell that they're talking to AI?",
      answer:
        "They should. Tell them in the first message that an AI assistant is replying and that a person can step in. It's fair to customers, and some places, including the EU, have transparency rules for chatbots.",
    },
    {
      question: "What can I use if the AI agent isn't available in my country?",
      answer:
        "Use a tool that doesn't depend on Meta's rollout. Wapzora is free and connects to your existing number through Linked devices. If you need Meta's official API, choose a chatbot platform that supports it, and expect message fees after the first 1,000 replies a month.",
    },
  ],
  sources: [
    { title: "How to pause or delete Meta Business Agent", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/1326310392254030" },
    { title: "How to remove Meta Business Agent from an individual chat", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/1557560618760689" },
    { title: "How to set up Meta Business Agent", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/1153795669452207" },
    { title: "About using Meta Business Agent to chat with customers", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/291930066973116" },
    { title: "Greeting and away messages are disabled when AI is onboarded", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/1060682242241308" },
    { title: "About using Meta Business Agent with Meta One", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/2112106596314330" },
    {
      title: "Introducing Meta One",
      publisher: "Meta",
      url: "https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/",
    },
    {
      title: "Pricing for non-template messages",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/",
    },
    {
      title: "Meta's AI agent for WhatsApp Business is now available globally",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/2026/06/03/metas-ai-agent-for-whatsapp-business-is-now-available-globally/",
    },
  ],
  related: [
    "best-free-whatsapp-chatbot",
    "whatsapp-business-app-vs-api",
    "whatsapp-chatbot-cost",
    "whatsapp-auto-reply",
    "chatgpt-whatsapp-business",
    "how-to-create-a-whatsapp-chatbot",
  ],
};
