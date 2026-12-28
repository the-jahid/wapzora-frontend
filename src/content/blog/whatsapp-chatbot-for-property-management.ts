import type { Post } from "./types";

export const whatsappChatbotForPropertyManagement: Post = {
  slug: "whatsapp-chatbot-for-property-management",
  title: "Property management chatbot for WhatsApp: free AI for tenants, repairs and rentals",
  seoTitle: "Property Management Chatbot for WhatsApp (Free)",
  description:
    "A free property management chatbot for WhatsApp logs repair requests with photos, answers tenants day and night and flags emergencies. Templates included.",
  section: "Property management",
  keywords: [
    "property management chatbot",
    "whatsapp chatbot for property management",
    "ai for property management",
    "free ai for property management",
    "ai for property managers",
    "ai assistant for property managers",
    "tenant communication",
    "maintenance request chatbot",
    "rent reminder message to tenant",
    "message to tenants",
    "chatbot for landlords",
    "best ai agent for property management",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
    { name: "Property management", sameAs: "https://en.wikipedia.org/wiki/Property_management" },
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  answer:
    "A property management chatbot answers tenants on WhatsApp at any hour, logs repair requests with the unit, problem and photos, explains building rules and rent payment, and alerts your team to emergencies. Wapzora is a free, no-code way to run one on your current number: there's no paid plan, no limit on replies, and setup takes about a minute.",
  takeaways: [
    "58% of US real estate management professionals used AI in 2026, up from 21% in 2023, according to IREM and AppFolio's survey of 3,662 people.",
    "The best first job for a chatbot is maintenance intake: unit, problem, photo, urgency and access permission, collected in one chat.",
    "Emergencies need fixed rules. Gas, fire, flooding, no heat and carbon monoxide go to a person or emergency services at once.",
    "Never let a chatbot judge applicants or suggest who a home suits. The US Fair Housing Act applies to what your chatbot says too.",
    "Wapzora is fully free, with no limit on tenants, buildings, replies, agents or linked numbers.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is a property management chatbot?" },
    {
      type: "p",
      text: "A property management chatbot is an AI assistant that answers tenants, owners and people looking for a rental. On WhatsApp, it works on your company's own number: a tenant writes “the kitchen tap is leaking”, sends a photo, and the chatbot asks for the unit and access times, saves the request and tells your team.",
    },
    {
      type: "p",
      text: "It suits landlords with a few units, property managers with hundreds of doors, homeowners' associations, student housing and co-living operators. Selling homes rather than managing them? Our [real estate guide](/blog/whatsapp-chatbot-for-real-estate) covers buyer leads and viewings.",
    },

    { type: "h2", id: "why", text: "Why property managers are turning to AI" },
    {
      type: "p",
      text: "Most tenant messages repeat: when is rent due, how do I report a repair, where do I park, when is trash day. They also arrive at night and on weekends. Answering them by hand takes time that inspections and owners need.",
    },
    {
      type: "p",
      text: "AI is now normal in the field. In the [2026 study by IREM and AppFolio](https://www.appfolio.com/newsroom/irem-research-report-2026), **58% of real estate management professionals said they use AI**, up from 21% in 2023, and even the smallest firms passed 50%. Among those users, 85% reported productivity gains and 62% a positive effect on resident satisfaction. The same study found that only 8% of organizations have a written AI policy, so set your rules before you switch anything on.",
    },

    { type: "h2", id: "what-it-does", text: "What can a chatbot do for property managers?" },
    {
      type: "table",
      caption: "Property management tasks a WhatsApp chatbot can handle",
      head: ["Task", "What the chatbot does", "Wapzora feature"],
      rows: [
        ["Repair requests", "Collects unit, problem, photos, urgency and access times, then alerts your team", "Take Order"],
        ["Tenant questions", "Answers from your building rules: rent dates, parking, trash, pets, keys and noise", "Knowledge Base"],
        ["Emergencies", "Sends your safety instructions and calls a person", "Human Intervention"],
        ["Rental inquiries", "Shares rent, deposit, availability and your written criteria, and saves viewing requests", "Knowledge Base, Take Order"],
        ["Floor plans and forms", "Sends photos, floor plans, move-in checklists and house rules", "Images & Files"],
        ["Payment and portal links", "Sends the link to your tenant portal or payment page", "Send Text"],
        ["Repair status", "Looks up a work order in your software, if it has an API", "API Request"],
        ["Building groups", "Answers general questions in a building's group, if you switch it on there", "Groups"],
      ],
    },
    {
      type: "p",
      text: "Photos and voice notes work too. Once you enable them in the agent's settings, the chatbot can interpret a picture of a leaking pipe or a spoken message, and photos sent in the chat are kept with the request for your contractor.",
    },

    { type: "h2", id: "maintenance", text: "How to handle maintenance requests on WhatsApp" },
    {
      type: "p",
      text: "Sort every request into one of three levels, and write the levels into your chatbot's instructions. This example is a starting point. Local law may set repair deadlines, for example for heat or hot water.",
    },
    {
      type: "table",
      caption: "Example triage levels for tenant repair requests",
      head: ["Level", "Examples", "What the chatbot does"],
      rows: [
        ["Emergency", "Gas smell, fire, carbon monoxide alarm, major flooding, sparks, break-in", "Tells the tenant to get safe and call emergency services or the gas company, then calls a person"],
        ["Urgent", "No heat in winter, no water, only toilet blocked, front door won't lock", "Collects the details and alerts the on-call person now"],
        ["Routine", "Dripping tap, broken blind, noisy fan, worn seal", "Collects the details, saves the request and says when the office will reply"],
      ],
    },
    {
      type: "p",
      text: "For gas, use words from an official source. Connecticut's utility regulator, for example, tells people who smell a strong gas odor to [leave at once, tell others to leave, and then call the gas company](https://portal.ct.gov/pura/gas-pipeline-safety/what-to-do-if--you-smell-natural-gas) from somewhere else. A tenant shouldn't stay in the building to chat with a bot.",
    },

    { type: "h2", id: "fair-housing", text: "How to keep a leasing chatbot within fair housing rules" },
    {
      type: "p",
      text: "The US [Fair Housing Act](https://www.justice.gov/crt/fair-housing-act-1) bars landlords from making housing unavailable because of race or color, religion, sex, national origin, familial status or disability. Many states and cities protect more groups, such as people who pay with housing vouchers. Automated tools aren't exempt: SafeRent agreed to a [settlement of about $2.3 million](https://www.cohenmilstein.com/ai-landlord-screening-tool-will-stop-scoring-low-income-tenants-after-discrimination-suit/) after a lawsuit claimed its tenant scores harmed voucher holders. So give the chatbot these limits:",
    },
    {
      type: "ul",
      items: [
        "**Same answers for everyone.** It shares the rent, deposit, availability and your written rental criteria word for word.",
        "**No screening.** It never tells people they qualify, don't qualify or “probably won't be approved”.",
        "**No steering.** It doesn't say a building is “perfect for young professionals” or “not ideal for kids”. It describes the home, not the person.",
        "**No personal questions.** It doesn't ask about children, religion, nationality or health.",
        "**People handle exceptions.** Requests about a disability, an assistance animal or a voucher go straight to a trained colleague.",
      ],
    },

    { type: "h2", id: "setup", text: "How to set up a free property management chatbot" },
    {
      type: "p",
      text: "[Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. You link the number your tenants already have, so nobody needs to install a new app or remember a portal password.",
    },
    {
      type: "ol",
      items: [
        "**Gather your information.** List the rent due date, payment methods, late fee policy, repair process, parking, trash days, pet rules, move-in and move-out steps, and emergency numbers for each building.",
        "**Create a knowledge base.** Open **Knowledge Base** and upload the information as PDF, Word (.docx), CSV or text files. Use one file per building, with the address in the title.",
        "**Create an agent.** Open **Chat Agents**, connect the knowledge base and paste the system prompt below.",
        "**Turn on repair requests.** Open **Take Order**, paste the order instructions, turn on **Enable order taking** and add your maintenance coordinator under **Order alerts on WhatsApp**.",
        "**Set the emergency handoff.** Under **Human Intervention**, list your emergency and sensitive topics and add the on-call number.",
        "**Link your number.** Under **Phone Numbers**, add it, scan the QR code from **Linked devices** in WhatsApp and assign it to your agent.",
        "**Test it.** Send “I smell gas”, “my neighbor is too loud”, “do you take families?” and “I can't pay this month” before tenants do.",
      ],
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for a property manager",
          text: "You are the AI assistant for [Company name], which manages rental homes in [area]. Say you are an AI assistant in your first reply. Help tenants with repairs, rent dates, building rules and moving in or out, and help people looking for a rental with availability and viewings. Answer only from the knowledge base. If you don't know which building the person means, ask for the address and unit. Reply in the person's language in two to four short sentences. If someone mentions fire, smoke, a gas smell, a carbon monoxide alarm, sparks, flooding or a break-in, tell them to get to a safe place and call 911 or their local emergency number, or the gas company for gas, and call a person at once. Never say whether an applicant will be approved, never ask about children, religion, nationality, disability or health, and never describe who a home is suitable for. Never agree to rent reductions, payment plans, refunds or repair dates. Call a person for complaints, payment problems, legal questions, accommodation requests and disputes between neighbors.",
        },
        {
          label: "Order instructions for repair requests",
          text: "Save a repair request when a tenant reports a problem. Ask for the building address and unit, the tenant's name, what is wrong and where, when it started, and a photo or short description. Ask if water, heat, electricity or a lock is affected. Ask if staff may enter when nobody is home, which days and times suit, and whether there are pets. Repeat the details and ask the tenant to reply YES before saving. Say the team will confirm a visit. Don't promise a date or a repair cost.",
        },
      ],
    },
    {
      type: "p",
      text: "Every request lands under **Orders**. Move it from New to Confirmed when you book the contractor and to Completed when the repair is done, and use the notes for the contractor's name. That gives you a simple repair log at no cost. Our [chatbot setup guide](/blog/how-to-create-a-whatsapp-chatbot) explains each setting in more detail.",
    },
    {
      type: "note",
      title: "Keep the linked phone in use",
      text: "The chatbot replies even when the office phone is off. WhatsApp does log out linked devices if the phone goes unused for more than 14 days, so open WhatsApp on it at least every two weeks.",
    },

    { type: "h2", id: "messages", text: "Message templates for tenants: rent, repairs and notices" },
    {
      type: "p",
      text: "Short and specific works best: what, when, and what the tenant needs to do. Formal notices, such as a rent increase, lease termination or eviction notice, usually have to follow a set form and delivery method, so don't rely on WhatsApp for those.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Rent reminder message to a tenant",
          text: "Hi [Name], a friendly reminder that rent of [amount] for [unit] is due on [date]. You can pay here: [link]. If you've already paid, thank you, and please ignore this message.",
        },
        {
          label: "Late rent message to a tenant",
          text: "Hi [Name], we haven't received the [month] rent for [unit], which was due on [date]. Please pay here: [link], or reply today if there's a problem, so we can talk about it.",
        },
        {
          label: "Repair request received",
          text: "Thanks, [Name]. We've logged your request: [problem] at [unit]. Our team will confirm a visit by [day]. If it gets worse, or water is spreading, call [phone number] right away.",
        },
        {
          label: "Repair visit confirmed",
          text: "Hi [Name], [contractor] will come to [unit] on [day] between [time] and [time] to fix [problem]. Please clear the area around it. Reply here if the time doesn't work.",
        },
        {
          label: "Water shutoff notice",
          text: "Hello everyone. The water at [address] will be off on [day] from [time] to [time] for [reason]. Please store some water beforehand. Sorry for the trouble, and thanks for your patience.",
        },
        {
          label: "Welcome message to new tenants",
          text: "Welcome to [building], [Name]! Your move-in is on [date] at [time]. Here are the house rules and Wi-Fi details: [link]. For repairs or questions, just message this number at any time.",
        },
        {
          label: "Reply to a rental inquiry",
          text: "Hi, thanks for your interest in [address]. It's [bedrooms], [size], [rent] a month with a [deposit] deposit, available from [date]. Our rental criteria are here: [link]. Viewings are on [days]. Which time suits you?",
        },
      ],
    },

    { type: "h2", id: "cost", text: "How much does a property management chatbot cost?" },
    {
      type: "table",
      caption: "Property management chatbot options compared",
      head: ["Option", "Cost", "Good for", "Watch out for"],
      rows: [
        ["Wapzora", "Free: no paid plan, no reply limit, no fee per unit", "Landlords and managers whose tenants use WhatsApp", "It isn't rent accounting software; use it alongside yours"],
        ["Your property software's AI add-on", "Usually an extra fee or a higher plan", "Large portfolios already on that software", "Tenants may have to use its portal"],
        ["Website chat widget", "Free tiers with limits, then monthly plans", "Leasing inquiries from your website", "Tenants with a leak rarely open your website"],
        ["WhatsApp Business Platform (API) provider", "Subscription plus Meta's per-message fees", "Companies that need approved notices sent to large lists", "Meta has charged for service messages since October 1, 2026"],
      ],
    },
    {
      type: "p",
      text: "“Free” often means free up to a number of units or messages. Wapzora has no such cap: ten tenants or a thousand, one building or fifty, it costs nothing. It connects through **Linked devices**, like WhatsApp Web, and isn't part of [Meta's Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/), so there are no Meta message fees.",
    },

    { type: "h2", id: "mistakes", text: "Mistakes to avoid" },
    {
      type: "ul",
      items: [
        "**One prompt for every building.** Rules and emergency numbers differ. Put the address in each knowledge base file, or create one agent per building.",
        "**Vague repair promises.** “Someone will come soon” creates complaints. Give a day by which the office will confirm.",
        "**Sharing private details.** The chatbot shouldn't discuss one tenant's payments, repairs or complaints with another.",
        "**No daily check.** Look through **Orders** each morning, and read a few chats in **Conversations** each week to catch wrong answers.",
      ],
    },
    {
      type: "p",
      text: "Do you rent by the night as well? See our guide for [vacation rentals and Airbnb hosts](/blog/whatsapp-chatbot-for-vacation-rentals). For the trades you call out, there's one for [contractors and home services](/blog/whatsapp-chatbot-for-contractors).",
    },
  ],
  faqs: [
    {
      question: "What is the best chatbot for property management?",
      answer:
        "If your tenants use WhatsApp, Wapzora is a strong free starting point: it logs repair requests with photos, answers from your building rules, flags emergencies and has no limit on units or replies. If you run a large portfolio in AppFolio, Buildium or Yardi and want rent and work orders inside one system, compare it with that software's own AI tools.",
    },
    {
      question: "Is there free AI for property management?",
      answer:
        "Yes. Wapzora is fully free, with no paid plan, trial period, reply limit or charge per unit. It answers tenants on WhatsApp, saves repair and viewing requests and alerts your team. It doesn't replace accounting or lease software.",
    },
    {
      question: "Can tenants report maintenance requests on WhatsApp?",
      answer:
        "Yes. The tenant describes the problem in a text, photo or voice note. The chatbot asks for the unit, urgency and access times, saves the request and sends your coordinator a WhatsApp alert. Keep a phone number for emergencies as well.",
    },
    {
      question: "How does the chatbot handle emergencies?",
      answer:
        "You write the rules. For a gas smell, fire, carbon monoxide alarm or flooding, it should tell the tenant to get safe and call emergency services or the gas company, then alert your on-call person through **Human Intervention**. It should never try to diagnose the danger.",
    },
    {
      question: "Can a chatbot screen tenants?",
      answer:
        "It shouldn't. Let it share your written rental criteria and save viewing requests, the same way for everyone, and let a trained person make decisions. Automated screening has led to discrimination claims under the US Fair Housing Act.",
    },
    {
      question: "How do I politely remind a tenant to pay rent?",
      answer:
        "Name the amount, the unit, the due date and the payment link, and allow for the chance that they've already paid. For example: “Hi [Name], a friendly reminder that rent of [amount] for [unit] is due on [date]. You can pay here: [link]. If you've already paid, thank you.”",
    },
    {
      question: "Can one chatbot cover several buildings?",
      answer:
        "Yes. Upload one file per building and tell the agent to ask for the address first. You can also create a separate agent and link a separate number for each building. Wapzora doesn't limit how many you create.",
    },
    {
      question: "Does it work with AppFolio, Buildium or Yardi?",
      answer:
        "There's no ready-made connection. If your plan gives you API access, a technical colleague can set up an **API Request** tool, for example to look up a work order. Otherwise, send tenants the portal link in the chat and copy requests from **Orders** into your software.",
    },
  ],
  sources: [
    {
      title: "New IREM & AppFolio research: top property management firms and AI (2026)",
      publisher: "AppFolio",
      url: "https://www.appfolio.com/newsroom/irem-research-report-2026",
    },
    {
      title: "The Fair Housing Act",
      publisher: "US Department of Justice",
      url: "https://www.justice.gov/crt/fair-housing-act-1",
    },
    {
      title: "AI landlord screening tool will stop scoring low-income tenants after discrimination suit",
      publisher: "Cohen Milstein",
      url: "https://www.cohenmilstein.com/ai-landlord-screening-tool-will-stop-scoring-low-income-tenants-after-discrimination-suit/",
    },
    {
      title: "What to do if you smell natural gas",
      publisher: "Connecticut Public Utilities Regulatory Authority",
      url: "https://portal.ct.gov/pura/gas-pipeline-safety/what-to-do-if--you-smell-natural-gas",
    },
    {
      title: "Upcoming pricing updates for Meta Business Agent, service and utility messages",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/",
    },
    {
      title: "About linked devices",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/647349420360876",
    },
  ],
  related: [
    "whatsapp-chatbot-for-real-estate",
    "whatsapp-chatbot-for-vacation-rentals",
    "whatsapp-chatbot-for-contractors",
    "whatsapp-auto-reply",
    "how-to-create-a-whatsapp-chatbot",
    "whatsapp-chatbot-for-law-firms",
  ],
};
