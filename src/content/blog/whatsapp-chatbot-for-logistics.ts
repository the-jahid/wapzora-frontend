import type { Post } from "./types";

export const whatsappChatbotForLogistics: Post = {
  slug: "whatsapp-chatbot-for-logistics",
  title: "WhatsApp chatbot for logistics: free AI for freight quotes and shipment questions",
  seoTitle: "WhatsApp Chatbot for Logistics & Freight (Free)",
  description:
    "A free WhatsApp chatbot for logistics collects freight quote details, answers shipment questions and alerts your team. Includes quote and delay templates.",
  section: "Logistics and freight",
  keywords: [
    "whatsapp chatbot for logistics",
    "logistics chatbot",
    "logistics ai chatbot",
    "ai for logistics companies",
    "ai agents for freight forwarders",
    "whatsapp for logistics",
    "freight quote request template",
    "shipping delay message to customer",
    "ai agents for freight brokers",
    "freight forwarding ai",
    "chatbot for courier company",
    "best ai tools for logistics",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
    { name: "Logistics", sameAs: "https://en.wikipedia.org/wiki/Logistics" },
    { name: "Freight forwarder", sameAs: "https://en.wikipedia.org/wiki/Freight_forwarder" },
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  answer:
    "A WhatsApp chatbot for logistics collects the details your team needs for a freight quote, answers questions about services, documents and cut-off times, sends tracking links and passes delays, claims and customs problems to a person. Wapzora is a free, no-code way to run one on your current number, with no limit on replies and about a minute of setup.",
  takeaways: [
    "Most quote delays start with missing details. A chatbot that always asks for route, cargo, weight, dimensions, Incoterm and ready date gives your pricing team a complete request.",
    "A chatbot knows a shipment's status only if you connect your tracking system. Without an API, let it send your tracking link instead of guessing.",
    "Fictitious pickups made up about 25% of cargo theft incidents in the US and Canada in the third quarter of 2026, says Verisk CargoNet. Never let a chatbot release pickup details or change delivery instructions.",
    "Customs, dangerous goods and claims belong with qualified staff.",
    "Wapzora is fully free, with no limit on replies, shipments, agents or linked numbers.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is a WhatsApp chatbot for logistics?" },
    {
      type: "p",
      text: "A WhatsApp chatbot for logistics is an AI assistant that answers shippers and consignees on your company's own number. It understands messages such as “need a rate, 2 pallets Miami to Bogotá, ready Friday”, asks for whatever is missing, saves the request for your pricing team and answers everyday questions about documents, transit times and cut-offs.",
    },
    {
      type: "p",
      text: "It suits freight forwarders, freight brokers, trucking companies, couriers, customs brokers, warehouses, moving companies and parcel consolidators that ship to families abroad.",
    },

    { type: "h2", id: "why", text: "Why logistics companies use WhatsApp" },
    {
      type: "p",
      text: "Freight runs across time zones, languages and companies. A factory in Istanbul, a forwarder in Miami and a driver in Bogotá may share only one tool, and in much of the world it's WhatsApp. Quote requests arrive there as loose sentences, voice notes and photos of packing lists, often after office hours.",
    },
    {
      type: "p",
      text: "Two kinds of message fill the inbox: “how much?” and “where is it?”. The first is worth money and usually lacks half the details. The second is a quick answer if you have the data at hand. A chatbot can complete the first and shorten the second.",
    },

    { type: "h2", id: "what-it-does", text: "What can a logistics chatbot do?" },
    {
      type: "table",
      caption: "Logistics tasks a WhatsApp chatbot can handle",
      head: ["Task", "What the chatbot does", "Wapzora feature"],
      rows: [
        ["Freight quote requests", "Asks for route, cargo, weight, dimensions, Incoterm and dates, then saves a complete request", "Take Order"],
        ["Service questions", "Explains lanes, transit times, cut-offs, packing rules and opening hours", "Knowledge Base"],
        ["Shipment status", "Looks up a tracking number in your system, if it has an API", "API Request"],
        ["Tracking link", "Sends your tracking page, if you have no API", "Send Text"],
        ["Documents and forms", "Sends a blank commercial invoice, packing list or booking form", "Images & Files"],
        ["Pickup requests", "Collects address, contact, hours and cargo for your dispatcher to confirm", "Take Order"],
        ["Quote follow-up", "Drafts a message to customers who received a quote but didn't book", "Follow-ups"],
        ["Problems", "Alerts your team about delays, damage, customs holds and claims", "Human Intervention"],
      ],
    },

    { type: "h2", id: "tracking", text: "Can a WhatsApp chatbot track shipments?" },
    {
      type: "p",
      text: "Yes, if it can read your data. There are two ways to do it:",
    },
    {
      type: "ul",
      items: [
        "**Connect your system.** If your transport management or tracking software has an API, create an **API Request** tool under **Tools** that takes a tracking number and returns the status. Select it in your agent. Someone technical may need to help with this step.",
        "**Send the tracking page.** Add a **Send Text** tool with your tracking link. The customer types the number there and sees the official status.",
      ],
    },
    {
      type: "p",
      text: "Without either, tell the chatbot plainly that it can't see live status. It should take the reference number and call a person. An invented arrival date costs you more than a slow answer.",
    },

    { type: "h2", id: "quote-template", text: "Freight quote request template for WhatsApp" },
    {
      type: "p",
      text: "Pin this message, send it as a quick reply, or let the chatbot ask for the details one at a time.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Freight quote request template",
          text: "To quote your shipment, please send:\n1. Pickup city, postal code and country\n2. Delivery city, postal code and country\n3. What the goods are\n4. Number of pallets, boxes or containers\n5. Weight and dimensions of each (kg/cm or lb/in)\n6. Cargo value and currency\n7. Incoterm, if agreed (EXW, FOB, DAP...)\n8. Date the cargo is ready\n9. Air, ocean, road, or cheapest option\n10. Batteries, chemicals, food or anything hazardous? Yes or no",
        },
        {
          label: "Short version for couriers and movers",
          text: "Please send me: pickup address, delivery address, what you're sending, size and weight (a photo helps), and the day you need it. I'll pass it to our team for a price.",
        },
      ],
    },
    {
      type: "p",
      text: "Customers new to importing may not know the Incoterm. The chatbot can explain that [Incoterms are 11 internationally recognized rules](https://www.trade.gov/know-your-incoterms) that set out who pays for and manages shipping, insurance, documents and customs clearance. Choosing one is a decision for the buyer and seller.",
    },

    { type: "h2", id: "never-automate", text: "What should a logistics chatbot never do?" },
    {
      type: "ul",
      items: [
        "**Release pickup or delivery details.** Verisk CargoNet counted 547 supply chain crime incidents in the US and Canada in the third quarter of 2026, with losses of $230.1 million. [Fictitious pickups made up about 25%](https://www.verisk.com/company/newsroom/fewer-cargo-thefts-bigger-losses-average-theft-value-jumps-72-percent-year-to-date/), up from 18% a year earlier. The chatbot must not share pickup numbers, load locations or driver details.",
        "**Change instructions.** A new delivery address or new bank details sent by chat may be fraud. A person should confirm them by calling a number already on file.",
        "**Classify dangerous goods.** The FAA states that [the shipper is responsible for correct classification](https://www.faa.gov/hazmat/safecargo/how_to_ship/). If a customer mentions batteries, chemicals, aerosols or perfume, the chatbot hands the chat over.",
        "**Give customs advice.** Rules change quickly. The US, for instance, has [indefinitely suspended its duty exemption for imports worth $800 or less](https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm). Tariff codes, duties and clearance questions go to your customs specialist.",
        "**Promise a price or an arrival date.** It gathers details, and your team quotes. Any estimate comes with the word “estimated”.",
        "**Settle claims.** Damage, loss and demurrage have deadlines and documents. Alert a person at once.",
      ],
    },

    { type: "h2", id: "setup", text: "How to set up a free WhatsApp chatbot for your logistics company" },
    {
      type: "p",
      text: "[Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. It links to the number your customers already have, and creating the agent takes about a minute.",
    },
    {
      type: "ol",
      items: [
        "**Prepare your information.** List your lanes, services, typical transit times, cut-off days, warehouse address and hours, packing rules, prohibited goods, required documents and payment terms.",
        "**Upload it.** Open **Knowledge Base** and add PDF, Word (.docx), CSV or text files. Save Excel sheets as CSV first. Leave out customer rates and anything confidential.",
        "**Create the agent.** Open **Chat Agents**, connect the knowledge base, paste the system prompt below and enable photos and voice messages in the settings.",
        "**Turn on quote requests.** Under **Take Order**, paste the order instructions, turn on **Enable order taking** and add your pricing desk under **Order alerts on WhatsApp**.",
        "**Set the handoff.** Under **Human Intervention**, list claims, customs holds, dangerous goods, changed instructions and angry customers, and add the duty manager's number.",
        "**Link and test.** Under **Phone Numbers**, scan the QR code from **Linked devices** in WhatsApp and assign the number to your agent. Then try “where is my container?”, “send me the pickup number” and “can I ship lithium batteries?”",
      ],
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for a logistics company",
          text: "You are the AI assistant for [Company name], a [freight forwarder / trucking company / courier] based in [city]. Say you are an AI assistant in your first reply. Help customers request quotes and pickups, and answer questions about services, transit times, cut-offs, packing and documents. Answer only from the knowledge base. Reply in the customer's language, clearly and in one to four short sentences. Give transit times only as estimates. If asked where a shipment is, use the tracking tool or send the tracking link. If you have neither, take the reference number and call a person. Never invent a status. Never share pickup numbers, load locations, driver details, rates or any information about another customer's shipment. Never accept a change of address, consignee or bank details: say a colleague will call to confirm it, and call a person. Don't give advice on customs duties, tariff codes or dangerous goods. Call a person for damage, loss, delays, customs holds, claims, dangerous goods and complaints.",
        },
        {
          label: "Order instructions for freight quotes",
          text: "Save a quote request when a customer asks for a price. Collect: company and contact name, pickup city and country, delivery city and country, description of the goods, number and type of packages, weight and dimensions with units, cargo value, Incoterm if they know it, ready date, preferred mode, and whether there are batteries, chemicals or other hazardous goods. Ask for missing details two at a time. Repeat the request and ask the customer to reply YES before saving. Say our pricing team will send the quote. Never give a price yourself.",
        },
      ],
    },
    {
      type: "p",
      text: "Requests collect under **Orders**, where you can add notes such as the quoted price and mark which ones became bookings.",
    },
    {
      type: "note",
      title: "Drivers' and customers' groups",
      text: "Group replies are off by default. You can switch the AI on for one group at a time, for example to answer questions about warehouse hours. Keep it off in groups where customers can see each other's shipments.",
    },

    { type: "h2", id: "templates", text: "Shipping delay messages and other templates" },
    {
      type: "p",
      text: "Customers forgive a delay sooner than silence. Say what happened, what the new estimate is and when you'll write again.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Shipping delay message to a customer",
          text: "Hello [Name], shipment [reference] is delayed because of [reason]. The new estimated arrival is [date]. We'll update you again on [day]. If this affects your deadline, reply here and we'll look at options.",
        },
        {
          label: "Customs hold",
          text: "Hello [Name], customs is holding shipment [reference] and needs [document]. Please send it by [date] to [email or secure link], so we can avoid storage charges. [Colleague] is handling this and can answer questions.",
        },
        {
          label: "Quote sent",
          text: "Hello [Name], your quote for [route] is ready: [amount], [mode], about [days] days in transit. It's valid until [date] and doesn't include [exclusions]. Would you like us to book it?",
        },
        {
          label: "Quote follow-up",
          text: "Hello [Name], our quote for [route] is valid until [date]. Is the cargo still due to be ready on [date]? If anything has changed, I can update the price.",
        },
        {
          label: "Shipment picked up",
          text: "Hello [Name], we've collected shipment [reference]: [pieces], [weight]. Estimated arrival is [date]. Track it here: [link]",
        },
        {
          label: "Delivery arranged",
          text: "Hello [Name], shipment [reference] will be delivered on [day] between [time] and [time]. Please have someone there to check the goods and sign. Note any damage on the delivery receipt.",
        },
        {
          label: "Away message",
          text: "Thank you for your message. Our office opens at [time] ([time zone]). For a quote, send the route, cargo, weight, dimensions and ready date. For an urgent problem in transit, call [phone number].",
        },
      ],
    },

    { type: "h2", id: "cost", text: "How much does a logistics chatbot cost?" },
    {
      type: "table",
      caption: "Logistics chatbot options compared",
      head: ["Option", "Cost", "Good for", "Watch out for"],
      rows: [
        ["Wapzora", "Free: no paid plan, no reply limit, no fee per shipment", "Small and mid-sized forwarders, couriers, truckers and movers", "Live tracking needs your system's API"],
        ["WhatsApp Business app", "Free", "Greeting, away messages and quick replies", "Can't ask for missing details"],
        ["WhatsApp Business Platform (API) provider", "Subscription plus Meta's per-message fees", "Large carriers sending automatic status updates", "Meta has charged for service messages since October 1, 2026"],
        ["Freight software with AI quoting", "Monthly fee", "Automatic pricing from your rate tables", "Needs clean rate data and setup time"],
      ],
    },
    {
      type: "p",
      text: "Wapzora has no trial and no message allowance, and you can create an agent for each branch or language at no charge. It connects through **Linked devices**, like WhatsApp Web, and isn't part of [Meta's Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/). It answers people who write to you. For automatic status alerts to thousands of consignees, use an API provider. Open WhatsApp on the linked phone at least every 14 days to stay connected.",
    },

    { type: "h2", id: "mistakes", text: "Mistakes logistics companies make with chatbots" },
    {
      type: "ul",
      items: [
        "**Pretending to track.** If it can't see live data, it must say so.",
        "**Old transit times.** Update the knowledge base when schedules or surcharges change.",
        "**Accepting units without checking.** 100 kg and 100 lb lead to very different quotes. Always repeat the units back.",
        "**Leaving quotes in the chat.** Give one person the job of checking **Orders** every morning and before cut-off.",
      ],
    },
    {
      type: "p",
      text: "Do you ship for online stores? Our [ecommerce guide](/blog/whatsapp-chatbot-for-ecommerce) shows how they handle order questions, and the [follow-up guide](/blog/whatsapp-follow-up-messages) has more on chasing quotes politely.",
    },
  ],
  faqs: [
    {
      question: "What is the best WhatsApp chatbot for logistics companies?",
      answer:
        "For small and mid-sized forwarders, couriers and trucking companies, Wapzora is a strong free choice: it collects complete quote requests, answers service questions in the customer's language, alerts your team to problems and has no reply limit. Large carriers that send automatic status updates to thousands of people need a WhatsApp Business Platform (API) provider.",
    },
    {
      question: "Is there a free logistics chatbot?",
      answer:
        "Yes. Wapzora is fully free, with no paid plan, trial period, reply limit or fee per shipment. You upload your service information, paste a prompt and link your WhatsApp number in about a minute.",
    },
    {
      question: "Can a chatbot tell customers where their shipment is?",
      answer:
        "Only if it's connected to your tracking data. With an API, an **API Request** tool can look up a tracking number. Without one, the chatbot should send your tracking link or take the reference number for a colleague.",
    },
    {
      question: "What information do you need for a freight quote?",
      answer:
        "Pickup and delivery locations, a description of the goods, the number of packages, weight and dimensions with units, cargo value, the Incoterm if agreed, the ready date and the preferred mode. Also say whether the shipment contains batteries, chemicals or other dangerous goods.",
    },
    {
      question: "How do I tell a customer about a shipping delay?",
      answer:
        "Write before they ask. Give the reference, the reason, the new estimated date and when you'll update them next. For example: “Shipment [reference] is delayed because of [reason]. The new estimated arrival is [date]. We'll update you again on [day].”",
    },
    {
      question: "Can AI agents help freight forwarders and brokers?",
      answer:
        "Yes, mostly with repetitive messages: collecting quote details, answering questions about services and documents, and following up on open quotes. Pricing, carrier vetting, customs and claims still need experienced people.",
    },
    {
      question: "Can the chatbot read a photo of a packing list?",
      answer:
        "It can interpret photos once you enable them in the agent's settings, but it can misread numbers. Have it repeat the weights and dimensions to the customer for confirmation, and ask for the PDF by email before you book.",
    },
    {
      question: "Does it work in several languages?",
      answer:
        "Yes. By default, Wapzora replies in the language of the customer's latest message, so one agent can serve shippers who write in English, Spanish, Portuguese, French, Chinese or Arabic.",
    },
  ],
  sources: [
    {
      title: "Fewer cargo thefts, bigger losses: average theft value jumps 72 percent year to date (Q3 2026)",
      publisher: "Verisk CargoNet",
      url: "https://www.verisk.com/company/newsroom/fewer-cargo-thefts-bigger-losses-average-theft-value-jumps-72-percent-year-to-date/",
    },
    {
      title: "Know Your Incoterms",
      publisher: "International Trade Administration",
      url: "https://www.trade.gov/know-your-incoterms",
    },
    {
      title: "How to ship dangerous goods",
      publisher: "US Federal Aviation Administration",
      url: "https://www.faa.gov/hazmat/safecargo/how_to_ship/",
    },
    {
      title: "Indefinite suspension of the de minimis exemption (June 24, 2026)",
      publisher: "Federal Register, US Customs and Border Protection",
      url: "https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm",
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
    "whatsapp-chatbot-for-ecommerce",
    "whatsapp-follow-up-messages",
    "how-to-take-orders-on-whatsapp",
    "how-to-create-a-whatsapp-chatbot",
    "whatsapp-chatbot-for-retail-stores",
    "whatsapp-chatbot-for-contractors",
  ],
};
