import type { Post } from "./types";

export const whatsappChatbotForInsuranceAgents: Post = {
  slug: "whatsapp-chatbot-for-insurance-agents",
  title: "WhatsApp chatbot for insurance agents: answer clients, collect quote requests and start claims",
  seoTitle: "Insurance Chatbot for WhatsApp: Free AI for Agents",
  description:
    "A free insurance chatbot for WhatsApp answers policy questions, collects quote requests and claim details, and alerts the agent. Examples and safe prompts.",
  section: "Insurance",
  keywords: [
    "whatsapp chatbot for insurance",
    "whatsapp chatbot for insurance agents",
    "insurance chatbot",
    "ai for insurance agents",
    "whatsapp for insurance agents",
    "whatsapp automation for insurance",
    "insurance agent whatsapp message templates",
    "free chatbot for insurance agents",
    "insurance chatbot examples",
    "insurance ai chatbot",
    "whatsapp status for insurance agent",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
    { name: "Insurance", sameAs: "https://en.wikipedia.org/wiki/Insurance" },
    { name: "Insurance agent", sameAs: "https://en.wikipedia.org/wiki/Insurance_agent" },
  ],
  published: "2026-12-17",
  updated: "2026-12-28",
  answer:
    "A WhatsApp chatbot for insurance agents answers clients' common questions about your products, renewals and claims from your own documents, collects the details you need for a quote, gathers the first information and photos for a claim, and sends anything that needs advice to a licensed agent. With a free, no-code tool like Wapzora, you upload your brochures and FAQs, link your WhatsApp number and set it up in about a minute.",
  takeaways: [
    "Clients message at all hours, often about something urgent, like an accident or a missed premium. A chatbot replies in seconds and gets the details to you.",
    "Advice stays with licensed people. Under the NAIC's Producer Licensing Model Act, a person must be licensed to sell, solicit or negotiate insurance. Let the chatbot inform and collect, and let agents recommend.",
    "Regulators are watching. In India, IRDAI's 2024-25 annual report called mis-selling a significant concern, and unfair business practice complaints rose to 22.14% of grievances against life insurers.",
    "Never take card numbers, bank details, ID numbers or medical histories in the chat. Send clients to the insurer's secure forms and payment pages.",
    "Wapzora is a free, no-code WhatsApp AI chatbot maker: it answers from your brochures, saves quote requests and claim reports, and alerts you on WhatsApp.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is a WhatsApp chatbot for insurance agents?" },
    {
      type: "p",
      text: "A WhatsApp chatbot for insurance agents is an AI assistant on your WhatsApp number. It answers the questions clients ask every day, such as “what does my car policy cover?”, “when is my renewal due?” or “how do I make a claim?”, using your brochures, policy wordings and FAQs. It collects the details for a quote, starts claim reports with photos, and calls you when a client needs advice.",
    },
    {
      type: "p",
      text: "It works for independent agents, brokers, small agencies and agents who sell for one insurer. It doesn't replace the agent. It handles the first minutes of every conversation, so you spend your time on advice and sales instead of retyping the same answers.",
    },

    { type: "h2", id: "why", text: "Why insurance agents use WhatsApp chatbots" },
    {
      type: "ul",
      items: [
        "**Clients write when something happens.** An accident at night, a hospital admission on a weekend or a premium due tomorrow can't wait until Monday. The chatbot answers at once, tells the client the first steps and alerts you.",
        "**Quotes need details.** Most quote conversations are a back-and-forth to collect a date of birth, a car model or a sum insured. The chatbot collects everything in one go, so you can send the quote faster.",
        "**Renewals and documents.** Clients ask for policy copies, claim forms and payment options again and again. The chatbot sends the right document or link at once.",
      ],
    },
    {
      type: "p",
      text: "The opportunity is large where insurance is still growing. In India, insurance penetration [stayed at 3.7% in FY25](https://www.outlookbusiness.com/amp/story/news/mis-selling-in-insurance-sector-significant-concern-irdai), about half the world average of 7.3%, according to IRDAI's annual report. Many first-time buyers there ask their questions on WhatsApp, which has [more than 3 billion monthly users](https://techcrunch.com/2025/05/01/whatsapp-now-has-more-than-3-billion-users/) worldwide.",
    },

    { type: "h2", id: "what-it-does", text: "What can an insurance WhatsApp chatbot do?" },
    {
      type: "table",
      caption: "Insurance tasks a WhatsApp chatbot can handle",
      head: ["Task", "What the chatbot does", "Wapzora feature"],
      rows: [
        ["Answer product questions", "Explains what a plan covers, waiting periods, exclusions and add-ons, from your documents", "Knowledge Base"],
        ["Send documents", "Sends brochures, claim forms, network hospital lists and checklists", "Images & Files"],
        ["Quote requests", "Collects the details your insurers need for a quote, such as age, vehicle or sum insured", "Take Order"],
        ["Claim reports", "Collects the policy number, what happened, when and where, with photos of the damage", "Take Order, Read photos"],
        ["Payment and renewal links", "Sends the insurer's official payment or renewal page as a separate message", "Send Text"],
        ["Policy lookups", "Checks a policy's status or renewal date in your agency system", "API Request"],
        ["Voice notes", "Understands a client who explains an accident in a voice message", "Reply to voice messages"],
        ["Follow up on quotes", "Drafts a short message for clients who asked for a quote but didn't reply", "Follow-ups"],
        ["Hand off to you", "Calls you for advice, claim disputes, cancellations and complaints", "Human Intervention"],
      ],
    },

    { type: "h2", id: "compliance", text: "How should an insurance chatbot stay compliant?" },
    {
      type: "p",
      text: "Insurance is regulated, and the rules apply to what your chatbot says on your behalf. The rules differ by country and state, so check with your insurers and your regulator, but these principles hold almost everywhere:",
    },
    {
      type: "ul",
      items: [
        "**Inform, don't advise.** Under the NAIC's [Producer Licensing Model Act](https://content.naic.org/sites/default/files/model-law-218.pdf), the basis of US state licensing laws, a person may not sell, solicit or negotiate insurance without a license for that line. Recommending a specific policy, coverage amount or insurer is advice. The chatbot should explain what your documents say and pass the recommendation to a licensed agent.",
        "**Match the product to the client.** IRDAI's 2024-25 annual report called mis-selling [a significant concern](https://www.outlookbusiness.com/amp/story/news/mis-selling-in-insurance-sector-significant-concern-irdai) and advised insurers to assess product suitability. Unfair business practice complaints against life insurers rose from 23,335 to 26,667 in a year. A chatbot that pushes a product without knowing the client's needs adds to that risk.",
        "**Answer from approved wording.** Upload the insurer's brochures and policy wordings, not your own summaries, and tell the chatbot to quote them instead of paraphrasing benefits.",
        "**Be open about AI.** Tell clients they're chatting with an automated assistant, and that they can ask for a person at any time.",
        "**Keep records.** Every conversation is saved under **Conversations**, which helps when a client later asks what they were told.",
      ],
    },
    {
      type: "p",
      text: "Insurers face AI rules of their own. In December 2023, the NAIC adopted a [model bulletin on insurers' use of AI](https://content.naic.org/article/naic-members-approve-model-bulletin-use-ai-insurers), which addresses inaccuracies, unfair bias and data security. If you sell for a carrier, ask whether it has rules for agents' use of AI tools.",
    },

    { type: "h2", id: "never-automate", text: "What should an insurance chatbot never handle alone?" },
    {
      type: "ul",
      items: [
        "**Recommendations.** “Which plan should I buy?” and “Is ₹5 lakh enough?” need a licensed agent who knows the client.",
        "**Binding or confirming cover.** The chatbot should never say a policy is active, renewed or covers a specific loss. Only the insurer's documents and your team can confirm that.",
        "**Claim decisions.** The chatbot can start a claim report and explain the process, but it should never say whether a claim will be paid.",
        "**Sensitive data.** No card numbers, bank details, ID numbers or full medical histories in the chat. PCI DSS [prohibits sending unprotected card numbers over messaging](https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/can-unencrypted-pans-be-sent-over-e-mail-instant-messaging-sms-or-chat/), and health details belong in the insurer's secure proposal form.",
        "**Exact premiums.** Premiums depend on underwriting. Unless your documents include current rate tables, the chatbot should say you'll send the exact quote.",
        "**Cancellations, complaints and disputes.** These go to you, with a reply time the client can rely on.",
      ],
    },

    { type: "h2", id: "setup", text: "How to set up a free WhatsApp chatbot for your insurance agency" },
    {
      type: "p",
      text: "[Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. It links to the number your clients already message, so there's no API application, template approval or new number. Creating your agent and linking your number takes about a minute. Collecting your documents is most of the work.",
    },
    { type: "h3", text: "Step 1: Gather your documents" },
    {
      type: "ul",
      items: [
        "Brochures and policy wordings for each product you sell, from the insurer",
        "Claim procedures for each line: motor, health, home, life, travel",
        "Lists of documents needed for a quote and for a claim",
        "Official payment and renewal pages for each insurer",
        "Your office hours, contact details and your license number, if you display it",
        "The 20 questions clients ask you most, with your answers",
      ],
    },
    { type: "h3", text: "Step 2: Create your knowledge base and agent" },
    {
      type: "p",
      text: "In Wapzora, open **Knowledge Base**, create a knowledge base and upload your documents. Add claim forms and checklists under **Images & Files**, and add each insurer's payment page as a **Send Text** tool. Then open **Chat Agents**, create an agent, connect the knowledge base and paste a system prompt. Here's one to adapt:",
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for an insurance agent",
          text: "You are the automated WhatsApp assistant for [Agent or agency name], a licensed insurance [agent/broker] in [city] who sells [motor, health, life, home] insurance from [insurers]. Tell clients you are an automated assistant when you first reply. Answer questions only from the knowledge base, using the insurers' own wording, and keep replies short and clear in the client's language. Collect details for quote requests and claim reports. Never recommend a specific plan, coverage amount or insurer, and never say that a policy is active, that a loss is covered or that a claim will be paid. Never quote exact premiums unless they are in the knowledge base. Never ask for card numbers, bank details, ID numbers or medical histories. For advice, claim disputes, cancellations and complaints, call a person.",
        },
      ],
    },
    { type: "h3", text: "Step 3: Turn on quote requests and claim reports" },
    {
      type: "p",
      text: "Open **Take Order** in your agent, write your **Order instructions** and turn on **Enable order taking**. Add your own number under **Order alerts on WhatsApp**, so you get a message for every new request.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Order instructions for an insurance agent",
          text: "Save two kinds of requests. For a quote request, collect the type of insurance and the client's full name and city. For motor insurance, also collect the vehicle's make, model, year and registration, and whether there were claims last year. For health insurance, collect the ages of the people to cover and the sum insured they want, but no medical details. For a claim report, collect the policy number, the client's name, what happened, the date, time and place, and ask for photos of the damage if there is any. Repeat the details and ask the client to reply YES before saving. Tell quote clients the agent will send a quote, and claim clients the first steps from the claim procedure in the knowledge base.",
        },
      ],
    },
    {
      type: "p",
      text: "Turn on **Read photos** and **Reply to voice messages**, so the agent understands damage photos and voice notes. Each request appears under **Orders**, where you can add notes, update its status and export everything to CSV.",
    },
    { type: "h3", text: "Step 4: Set up the handoff to you" },
    {
      type: "p",
      text: "Under **Human Intervention**, describe when you should take over, for example: “The client asks which plan to buy or how much cover they need, disputes a claim, wants to cancel, complains, or reports an injury or a death.” Add your number for alerts, and turn on **Turn the AI off for that customer after calling a person** for conversations you'd rather finish yourself.",
    },
    { type: "h3", text: "Step 5: Link your WhatsApp number and test it" },
    {
      type: "p",
      text: "Open **Phone Numbers**, add your number and scan the QR code from **Linked devices** in WhatsApp on your phone. Then assign the number to your agent. Before clients see it, test the hard questions: “which plan is best for me?”, “will my claim be paid?”, a client who sends a card number. Fix every wrong answer in the knowledge base or the prompt. Our [guide to creating a WhatsApp chatbot](/blog/how-to-create-a-whatsapp-chatbot) explains each setting in more detail.",
    },
    {
      type: "note",
      title: "Keep WhatsApp active on your phone",
      text: "Wapzora connects through Linked devices, like WhatsApp Web, so it keeps replying while your phone is offline. WhatsApp logs out linked devices if your phone goes unused for more than 14 days, so open WhatsApp on your phone at least every two weeks.",
    },

    { type: "h2", id: "follow-ups", text: "How to follow up on quotes without being pushy" },
    {
      type: "p",
      text: "Many clients ask for a quote and then go quiet. **Follow-ups** in Wapzora reads your recent chats and drafts a short, personal message for clients who match rules you write in plain words. You can preview every draft before anything is sent. Only message clients who contacted you first, and stop as soon as someone asks you to.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Follow-up rules for an insurance agent",
          text: "Follow up with clients who asked for a quote but didn't reply after receiving it, once 48 hours have passed. Mention the type of insurance and offer to answer questions or adjust the cover. Keep it to two sentences, with no pressure. Don't follow up with clients who said no, complained, made a claim this week or asked not to be contacted.",
        },
      ],
    },
    {
      type: "p",
      text: "Our [WhatsApp follow-up guide](/blog/whatsapp-follow-up-messages) has more rules and timing advice.",
    },

    { type: "h2", id: "examples", text: "Insurance chatbot examples: what to answer and what to hand over" },
    {
      type: "p",
      text: "Large insurers run chatbots that quote and settle claims inside their own systems. An independent agent needs something simpler: quick answers to routine questions, complete details for quotes, and a firm stop before advice.",
    },
    {
      type: "table",
      caption: "Insurance chatbot examples on WhatsApp",
      head: ["The client writes", "The chatbot replies", "Who finishes it"],
      rows: [
        [
          "“How much is car insurance?”",
          "“It depends on the car and the driver. I can collect the details for a quote. What's the make, model and year?”",
          "You, with a complete quote request",
        ],
        [
          "“I just had an accident”",
          "“Is everyone safe? If anyone is hurt, call [emergency number] first. Then send photos, the place and the time, and I'll alert [agent] now.”",
          "You, right away",
        ],
        [
          "“When does my policy end?”",
          "“I can't see policy records in this chat. I'll ask [agent] to check and reply today.”",
          "You",
        ],
        [
          "“Which plan is better for me?”",
          "“That's advice only a licensed agent can give. [Agent] will call you. What time suits you?”",
          "You",
        ],
        [
          "“What papers do I need for a claim?”",
          "“For [type] claims, you need [list]. Would you like the checklist as a PDF?”",
          "The chatbot",
        ],
      ],
    },
    { type: "h3", text: "WhatsApp status ideas for insurance agents" },
    {
      type: "p",
      text: "Your status reaches people who saved your number, without sending anyone a message. Teach one thing at a time and leave prices out:",
    },
    {
      type: "ul",
      items: [
        "“Three photos to take after a car accident: both plates, the damage and the whole street.”",
        "“Moving house this month? Your home policy doesn't move by itself. Ask me what to update.”",
        "“New baby in the family? Check who's named on your life policy.”",
        "“Renewal coming up? Send me your policy now and we'll go through it before the last week.”",
      ],
    },

    { type: "h2", id: "templates", text: "WhatsApp message templates for insurance agents" },
    {
      type: "p",
      text: "Use these in the WhatsApp Business app, or give them to your chatbot as examples of your tone. Replace the text in [brackets].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Greeting message",
          text: "Hello, thanks for contacting [Agency name]! I'm an automated assistant. I can answer questions about your policy, help you start a claim or collect details for a quote. You can ask for [Agent name] at any time.",
        },
        {
          label: "Away message",
          text: "Thanks for your message! Our office is closed right now. If you've had an accident, reply CLAIM and I'll tell you the first steps. For everything else, we'll reply when we open at [time].",
        },
        {
          label: "Quote request received",
          text: "Thank you, [Name]! I've passed your [type] insurance details to [Agent name], who will send you a quote by [time or day]. Questions in the meantime? Just reply here.",
        },
        {
          label: "Claim first steps",
          text: "I'm sorry this happened, [Name]. First, make sure everyone is safe. Then: 1) take photos of the damage, 2) note the other party's details, 3) don't admit fault. Send the photos here, and I'll pass your claim report to [Agent name] right away.",
        },
        {
          label: "Renewal reminder (for clients who agreed to reminders)",
          text: "Hi [Name], your [type] policy with [insurer] renews on [date]. You can renew securely here: [official renewal link]. Want to review your cover first? Reply here and [Agent name] will call you.",
        },
        {
          label: "Advice handoff",
          text: "That's a great question, and the right answer depends on your situation. I've asked [Agent name], a licensed agent, to contact you here.",
        },
        {
          label: "Referral request",
          text: "Thank you for trusting us with your insurance, [Name]! If a friend or family member needs cover, we'd be glad to help them too. Just share this number.",
        },
      ],
    },

    { type: "h2", id: "compare", text: "Insurance WhatsApp chatbot options compared" },
    {
      type: "table",
      caption: "Ways to automate an insurance agent's WhatsApp",
      head: ["Option", "Cost", "Setup", "Good for", "Watch out for"],
      rows: [
        [
          "WhatsApp Business app tools",
          "Free",
          "Minutes",
          "Greeting and away messages, quick replies",
          "Fixed text only; no answers to new questions",
        ],
        [
          "Meta Business Agent",
          "Free monthly allowance, then paid plans",
          "Minutes, where available",
          "Answering common questions inside Meta's app",
          "Select businesses in limited countries; disconnects linked devices",
        ],
        [
          "Insurer or WhatsApp Business Platform (API) provider",
          "Monthly subscription plus Meta's per-message fees",
          "Weeks",
          "Insurers and large brokers with policy systems and opted-in lists",
          "Since October 1, 2026, Meta charges for every service message",
        ],
        [
          "Wapzora",
          "Free",
          "About a minute",
          "Independent agents, brokers and small agencies",
          "Open WhatsApp on your phone every 14 days; not for bulk marketing",
        ],
      ],
    },
    {
      type: "p",
      text: "On the WhatsApp Business Platform, Meta has [charged for service messages since October 1, 2026](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/), so every reply to a client has a price. Wapzora connects through Linked devices and isn't part of Meta's Business Platform. Use it to answer clients who message you, not to send promotions to lists.",
    },

    { type: "h2", id: "measure", text: "How to tell if your insurance chatbot is working" },
    {
      type: "ul",
      items: [
        "**Response time:** how fast clients get a first reply, especially after hours.",
        "**Quote requests:** count them under **Orders** each month, and how many became policies.",
        "**Claim reports:** check that each one arrived with the details your insurers ask for.",
        "**Handoffs:** read a sample of chats in **Conversations** every week. If clients ask for advice often, make sure the chatbot calls you quickly.",
      ],
    },

    { type: "h2", id: "mistakes", text: "Mistakes insurance agents make with WhatsApp chatbots" },
    {
      type: "ul",
      items: [
        "**Uploading your own summaries.** Use the insurer's wording, so the chatbot never promises cover the policy doesn't give.",
        "**Old rate tables.** An outdated premium becomes a complaint. Leave exact prices to your quotes.",
        "**Letting the bot sell.** “This plan is perfect for you” is advice. Keep the chatbot to facts and questions.",
        "**Messaging lists.** Send renewal reminders only to clients who agreed to them, as the [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) requires, and never buy contact lists.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the best WhatsApp chatbot for insurance agents?",
      answer:
        "It depends on your size. Independent agents and brokers who want AI on their current number at no cost can use Wapzora, a free, no-code chatbot maker that answers policy questions from your documents, saves quote requests and claim reports and alerts you. Meta Business Agent is free up to a monthly allowance where it's available. Insurers and large brokers usually use a WhatsApp Business Platform (API) provider connected to their policy systems, which charges a subscription plus Meta's per-message fees.",
    },
    {
      question: "Can a WhatsApp chatbot give insurance quotes?",
      answer:
        "It can collect everything you need for a quote, such as the type of cover, the client's details and the vehicle or sum insured, and save it for you. Exact premiums depend on underwriting, so the chatbot should say that you'll send the quote, unless your knowledge base has current rate tables your insurer approved.",
    },
    {
      question: "Is there a free WhatsApp chatbot for insurance agents?",
      answer:
        "Yes. Wapzora is free and needs no code: upload your brochures and FAQs, create an agent and link your WhatsApp number in about a minute. The WhatsApp Business app's greeting messages, away messages and quick replies are also free, but they only send fixed text.",
    },
    {
      question: "Can AI give insurance advice?",
      answer:
        "It shouldn't. In the US, a person must be licensed to sell, solicit or negotiate insurance, and recommending a plan is part of that. In India, IRDAI has flagged mis-selling as a significant concern. Let the chatbot explain your documents and collect details, and have a licensed agent make every recommendation.",
    },
    {
      question: "Can a WhatsApp chatbot help with insurance claims?",
      answer:
        "Yes, with the first steps. It can tell clients what to do after an accident, collect the policy number, what happened and photos of the damage, and send you the report at once. It should never say whether a claim will be paid. Disputes go to you.",
    },
    {
      question: "Can the chatbot send renewal reminders?",
      answer:
        "Send reminders only to clients who agreed to receive them on WhatsApp. **Follow-ups** in Wapzora drafts messages for clients in your recent chats who match your rules, and you can preview each one. For large reminder campaigns to opted-in lists, the WhatsApp Business Platform with approved templates is the right tool.",
    },
    {
      question: "Do I need the WhatsApp API for an insurance chatbot?",
      answer:
        "No. Wapzora links to your existing WhatsApp or WhatsApp Business number through **Linked devices**, the way WhatsApp Web does. You need the WhatsApp Business Platform (API) for approved message templates and for messaging large opted-in lists.",
    },
    {
      question: "What is an example of an insurance chatbot?",
      answer:
        "A WhatsApp assistant that asks for the make, model and year of a car, saves the details as a quote request and alerts the agent is one example. Insurers also use chatbots to register claims and send policy documents.",
    },
    {
      question: "What should an insurance agent post on WhatsApp status?",
      answer:
        "Short, practical tips: what to photograph after an accident, what to update when moving, when to review a policy. End with a question people can reply to. Follow your insurer's and regulator's advertising rules, and don't promise prices or payouts.",
    },
  ],
  sources: [
    {
      title: "Producer Licensing Model Act (#218)",
      publisher: "National Association of Insurance Commissioners",
      url: "https://content.naic.org/sites/default/files/model-law-218.pdf",
    },
    {
      title: "NAIC members approve model bulletin on use of AI by insurers",
      publisher: "National Association of Insurance Commissioners",
      url: "https://content.naic.org/article/naic-members-approve-model-bulletin-use-ai-insurers",
    },
    {
      title: "Mis-selling in insurance sector significant concern: IRDAI",
      publisher: "Outlook Business",
      url: "https://www.outlookbusiness.com/amp/story/news/mis-selling-in-insurance-sector-significant-concern-irdai",
    },
    {
      title: "Can unencrypted PANs be sent over e-mail, instant messaging, SMS or chat?",
      publisher: "PCI Security Standards Council",
      url: "https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/can-unencrypted-pans-be-sent-over-e-mail-instant-messaging-sms-or-chat/",
    },
    {
      title: "Upcoming pricing updates for Meta Business Agent, service and utility messages",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/",
    },
    {
      title: "WhatsApp now has more than 3 billion users a month",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/2025/05/01/whatsapp-now-has-more-than-3-billion-users/",
    },
  ],
  related: [
    "whatsapp-follow-up-messages",
    "whatsapp-auto-reply",
    "how-to-create-a-whatsapp-chatbot",
    "whatsapp-chatbot-for-car-dealerships",
    "whatsapp-chatbot-for-real-estate",
    "whatsapp-chatbot-for-law-firms",
  ],
};
