import type { Post } from "./types";

export const whatsappChatbotForRealEstate: Post = {
  slug: "whatsapp-chatbot-for-real-estate",
  title: "WhatsApp chatbot for real estate: answer property questions and qualify leads 24/7",
  seoTitle: "Real Estate Chatbot for WhatsApp (Free, No Code)",
  description:
    "A free real estate chatbot for WhatsApp answers listing questions, qualifies buyers and renters and alerts agents. Examples, prompts and templates inside.",
  section: "Real estate",
  keywords: [
    "whatsapp chatbot for real estate",
    "whatsapp automation for real estate",
    "whatsapp ai agent for real estate",
    "whatsapp marketing for real estate",
    "whatsapp business for real estate",
    "whatsapp crm for real estate",
    "real estate whatsapp message templates",
    "real estate lead qualification chatbot",
    "real estate chatbot",
    "real estate chatbot examples",
    "chatbot for real estate agents",
    "whatsapp business description for real estate",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
    { name: "Real estate", sameAs: "https://en.wikipedia.org/wiki/Real_estate" },
    { name: "Lead generation", sameAs: "https://en.wikipedia.org/wiki/Lead_generation" },
  ],
  published: "2026-12-16",
  updated: "2026-12-28",
  answer:
    "A WhatsApp chatbot for real estate replies to every property inquiry within seconds, answers questions from your listings, qualifies buyers and renters by budget, area and timeline, and passes ready leads to an agent. With a free, no-code tool like Wapzora, you upload your listings, link your agency's WhatsApp number and set it up in about a minute.",
  takeaways: [
    "Speed decides who gets the lead. In research published in Harvard Business Review, companies that tried to reach a lead within an hour were nearly seven times as likely to qualify it as those that waited even an hour longer.",
    "Buyers still want agents: 90% of US home buyers used an agent or broker in NAR's 2026 profile, the highest share in four decades. A chatbot handles the first questions so agents spend their time on qualified buyers.",
    "Upload your listings as a spreadsheet, one property per row, so the chatbot answers from facts and never invents a home.",
    "Leave negotiations, legal questions and anything about who lives in a neighborhood to people. In the US, the Fair Housing Act bars discrimination in housing.",
    "Wapzora is free and needs no code. It qualifies leads, saves viewing requests and sends hot leads to your agents on WhatsApp.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is a WhatsApp chatbot for real estate?" },
    {
      type: "p",
      text: "A WhatsApp chatbot for real estate is an AI assistant on your agency's or your own WhatsApp number. When someone messages about a listing, it replies at once, answers questions from your property data, asks the questions an agent would ask (budget, area, size, timeline and financing) and hands the conversation to an agent when the lead is ready.",
    },
    {
      type: "p",
      text: "It doesn't replace agents. It handles the first few minutes of every conversation, including the ones that arrive during viewings, late at night and on weekends, when nobody can answer.",
    },

    { type: "h2", id: "why", text: "Why speed matters for real estate leads" },
    {
      type: "p",
      text: "Property inquiries go cold fast. In research published in [Harvard Business Review](https://hbr.org/2011/03/the-short-life-of-online-sales-leads), companies that tried to contact a lead within an hour were nearly seven times as likely to qualify it as those that waited even an hour longer, and more than 60 times as likely as those that waited 24 hours or more.",
    },
    {
      type: "p",
      text: "A chatbot closes that gap. Every inquiry gets an answer in seconds, and the agent gets the lead with the budget, area and timeline already collected.",
    },
    {
      type: "p",
      text: "Agents still matter: in NAR's [2026 Profile of Home Buyers and Sellers](https://www.nar.realtor/news/economists-outlook/top-10-takeaways-from-nars-2026-profile-of-home-buyers-and-sellers), 90% of buyers used an agent or broker, the highest share in four decades, and 92% of sellers did too. The chatbot's job is to get each lead to the right agent faster, not to replace them.",
    },

    { type: "h2", id: "what-it-does", text: "What can a real estate WhatsApp chatbot do?" },
    {
      type: "table",
      caption: "Real estate tasks a WhatsApp chatbot can handle",
      head: ["Task", "What the chatbot does", "Wapzora feature"],
      rows: [
        ["Answer listing questions", "Price, size, bedrooms, parking, fees, availability and location, from your listings", "Knowledge Base"],
        ["Send brochures and photos", "Shares floor plans, brochures and photos when asked", "Images & Files"],
        ["Read your website", "Answers from the listing pages on your site", "Web Search"],
        ["Qualify leads", "Asks about budget, area, property type, timeline and financing", "System prompt"],
        ["Capture viewing requests", "Saves the property, preferred times and contact details", "Take Order"],
        ["Route hot leads", "Sends the lead's details to an agent's WhatsApp", "System prompt, Human Intervention"],
        ["Add leads to your CRM", "Sends details to your CRM or to a Zapier, Make or n8n webhook", "Tools (API Request)"],
        ["Revive quiet leads", "Drafts a personal follow-up for people who went quiet", "Follow-ups"],
      ],
    },

    { type: "h2", id: "listings", text: "How to prepare your listings for a chatbot" },
    {
      type: "p",
      text: "A chatbot is only as good as its data. The best format is a spreadsheet with one property per row, exported as a CSV file:",
    },
    {
      type: "table",
      caption: "Listing columns a real estate chatbot needs",
      head: ["Column", "Example"],
      rows: [
        ["Reference", "APT-204"],
        ["Type and purpose", "Two-bedroom apartment, for rent"],
        ["Location", "Marina District, five minutes from the metro"],
        ["Price and fees", "$2,400 a month, one month's deposit"],
        ["Size and layout", "85 m², 2 bedrooms, 2 bathrooms, balcony"],
        ["Status", "Available from February 1"],
        ["Features", "Furnished, parking space, pets allowed"],
        ["Link", "The listing page's URL"],
      ],
    },
    {
      type: "p",
      text: "Update the file whenever a property is sold, rented or repriced. A chatbot that offers a home that's already gone loses trust quickly. If your listings live on your website, turn on **Web Search** so the agent can read the listing pages too.",
    },

    { type: "h2", id: "rules", text: "What should a real estate chatbot never do?" },
    {
      type: "ul",
      items: [
        "**Negotiate or promise prices.** Offers, discounts and commission questions go to an agent.",
        "**Give legal, tax or mortgage advice.** It can explain your process and the documents you need, but contracts and financing need a professional.",
        "**Describe who lives in a neighborhood.** In the US, the [Fair Housing Act](https://www.justice.gov/crt/fair-housing-act-1) bars discrimination because of race, color, religion, sex, familial status, national origin or disability. Keep answers to the property, transport, amenities and distances, and send “is this a good area for…” questions to an agent.",
        "**Invent listings.** If a property isn't in the data, the chatbot should say so and offer similar homes or an agent.",
      ],
    },
    {
      type: "p",
      text: "Put these rules in the system prompt and add them as triggers under **Human Intervention**. Real estate rules differ by country and state, so check your local licensing and advertising rules too.",
    },

    { type: "h2", id: "setup", text: "How to set up a free WhatsApp chatbot for real estate" },
    {
      type: "p",
      text: "[Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. It connects to your agency's existing number through Linked devices, so leads keep messaging the number on your signboards, portals and ads. Creating an agent and linking the number takes about a minute.",
    },
    {
      type: "ol",
      items: [
        "**Upload your listings.** Open **Knowledge Base**, create a knowledge base and upload your listings spreadsheet, plus brochures, your fee schedule and FAQs about your process.",
        "**Create your agent.** Open **Chat Agents**, create an agent, connect the knowledge base and paste the system prompt below.",
        "**Turn on order taking for viewing requests.** In **Take Order**, write order instructions that collect the details your agents need, turn on **Enable order taking** and add an agent's number under **Order alerts on WhatsApp**.",
        "**Set the handoff.** Under **Human Intervention**, describe when an agent should take over, such as an offer, a complaint or a request to speak to a person, and add their WhatsApp number.",
        "**Link your number.** Open **Phone Numbers**, add your number and scan the QR code from **Linked devices** in WhatsApp. Then assign the number to your agent.",
      ],
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for a real estate agency",
          text: "You are the WhatsApp assistant for [Agency name], a real estate agency in [city]. Help buyers, renters and sellers. Answer property questions only from the listings in the knowledge base, and share the listing link. To recommend homes, ask one or two questions at a time: buying or renting, budget, preferred areas, property type and size, move-in date, and whether they have mortgage pre-approval. Suggest at most three matching listings. Never negotiate prices, give legal or mortgage advice, or describe who lives in an area. Once you have the person's name, budget, areas and timeline, send them to our sales team on WhatsApp at [number]. Reply in the person's language and keep replies short.",
        },
        {
          label: "Order instructions for viewing requests",
          text: "Use orders to save viewing requests. Collect the property reference, the person's full name, two preferred dates and times, whether they're buying or renting, their budget and their email. Repeat the details and ask the person to reply YES. Tell them an agent will confirm the viewing time on WhatsApp. Don't promise a time yourself.",
        },
      ],
    },
    {
      type: "p",
      text: "The last instruction in the system prompt routes qualified leads: Wapzora sends the details the person gave to the number you wrote, and it only ever sends to numbers you wrote in the prompt or saved under **Human Intervention**. Each viewing request appears under **Orders**. Move it to Confirmed once the viewing is booked and to Completed after it happens.",
    },
    {
      type: "note",
      title: "Connect your CRM",
      text: "To log every lead in your CRM, create an **API Request** tool under **Tools** that sends the lead's details to your CRM's API, or to a Zapier, Make or n8n webhook, and select it in your agent.",
    },

    { type: "h2", id: "follow-ups", text: "How to follow up with leads who went quiet" },
    {
      type: "p",
      text: "Few buyers decide in one chat. **Follow-ups** in Wapzora reads your recent conversations and drafts a personal message for each lead who matches rules you write, such as buyers who asked about a property but didn't book a viewing. Preview the drafts first, then send them yourself or turn on automatic sending.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Follow-up rules for real estate",
          text: "Follow up with people who asked about a property or shared their budget but didn't book a viewing, once 48 hours have passed. Mention the property or area they asked about and offer one similar listing if there is one. Ask one simple question, such as whether they'd like to see it this week. Don't follow up with people who said they've found a place or asked not to be contacted.",
        },
      ],
    },
    {
      type: "p",
      text: "Message only people who contacted you or agreed to hear from you. Our [WhatsApp follow-up guide](/blog/whatsapp-follow-up-messages) covers timing and opt-in in detail. If you also look after rentals, our [property management guide](/blog/whatsapp-chatbot-for-property-management) covers tenants and repairs.",
    },

    { type: "h2", id: "examples", text: "Real estate chatbot examples: from first message to viewing" },
    {
      type: "p",
      text: "A useful real estate chatbot does three jobs: it answers from the listing, asks one qualifying question at a time and knows when to bring in an agent. Here's how that looks:",
    },
    {
      type: "table",
      caption: "Real estate chatbot examples on WhatsApp",
      head: ["The lead writes", "The chatbot replies", "What the agent gets"],
      rows: [
        [
          "“Is the 2 bed on Oak Street still available?”",
          "“Yes, it's still on the market at [price]. Are you looking to buy to live in, or as an investment?”",
          "The listing and the goal",
        ],
        [
          "“Something under 1,500 near the center”",
          "“I have two rentals that fit: [listing 1] and [listing 2]. When do you need to move?”",
          "Budget, area and move date",
        ],
        [
          "“Can I see it on Saturday?”",
          "“I'll pass your request to [agent]. Is morning or afternoon better, and what name should I note?”",
          "A viewing request to confirm",
        ],
        [
          "“Would the owner take 10% less?”",
          "“That's a question for [agent], who will reply to you here.”",
          "The whole chat, handed over",
        ],
        [
          "“I want to sell my apartment”",
          "“Happy to help. What's the area, the size and when are you hoping to sell?”",
          "A seller lead",
        ],
      ],
    },
    { type: "h3", text: "WhatsApp Business description for real estate: samples" },
    {
      type: "templates",
      items: [
        {
          label: "Agency",
          text: "[Agency name] helps you buy, sell and rent homes in [areas]. Send us the listing link or tell us your budget and area, and we'll reply with options. License: [number].",
        },
        {
          label: "Independent agent",
          text: "[Name], real estate agent in [city]. Homes, apartments and land in [areas]. Message me your budget, area and move date for a shortlist. License: [number].",
        },
        {
          label: "Property manager",
          text: "[Company name] manages rentals in [city]. Tenants: report repairs here. Owners: ask for a rental estimate. Office hours: [days], [time] to [time].",
        },
      ],
    },

    { type: "h2", id: "templates", text: "Real estate WhatsApp message templates" },
    {
      type: "p",
      text: "Copy these into the WhatsApp Business app or use them as examples for your chatbot. Replace the text in [brackets].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Greeting message",
          text: "Hi, thanks for contacting [Agency name]! Send me a property link or reference, or tell me what you're looking for, such as the area, budget and number of bedrooms, and I'll share matching homes right away.",
        },
        {
          label: "Qualifying question",
          text: "Happy to help! To find the right homes for you, are you looking to buy or rent, and what's your budget range?",
        },
        {
          label: "Listing details",
          text: "[Property type] in [area]: [size], [bedrooms] bedrooms, [price]. Available from [date]. Here's the full listing with photos: [link]. Would you like to see it in person?",
        },
        {
          label: "Viewing request received",
          text: "Thanks, [Name]! I've noted your request to view [property] on [date] at [time]. An agent will confirm on WhatsApp within [time frame].",
        },
        {
          label: "Property no longer available",
          text: "Sorry, [property] has just been [sold or rented]. We have [number] similar homes in [area] between [price range]. Shall I send them?",
        },
        {
          label: "Seller inquiry",
          text: "Thanks for thinking of us to sell your home! Could you share the address, property type and size? One of our agents will contact you about a valuation.",
        },
        {
          label: "After a viewing",
          text: "Hi [Name], thanks for viewing [property] today. What did you think? If you'd like to make an offer or see similar homes, just reply here.",
        },
      ],
    },

    { type: "h2", id: "marketing", text: "Can you use WhatsApp marketing for real estate?" },
    {
      type: "p",
      text: "Yes, with care. The [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) only lets you message people who gave you their number and agreed to hear from you. The safest real estate marketing on WhatsApp brings people to you: put a WhatsApp link on your listings, portal profiles, signboards and ads, post new homes to your WhatsApp Status, and let the chatbot answer everyone who writes in.",
    },
    {
      type: "p",
      text: "Sending new listings to a large list is a job for the WhatsApp Business Platform (API), with opted-in contacts and approved templates. Linked-device tools like Wapzora are for conversations with people who message you.",
    },

    { type: "h2", id: "compare", text: "Real estate WhatsApp chatbot options compared" },
    {
      type: "table",
      caption: "Ways to automate a real estate agency's WhatsApp",
      head: ["Option", "Cost", "Setup", "Good for", "Watch out for"],
      rows: [
        [
          "WhatsApp Business app tools",
          "Free",
          "Minutes",
          "Greeting messages, quick replies and labels for leads",
          "Can't answer questions or qualify leads",
        ],
        [
          "Meta Business Agent",
          "Free monthly allowance, then paid plans",
          "Minutes, where available",
          "Answering common questions inside Meta's app",
          "Select businesses in limited countries; disconnects linked devices",
        ],
        [
          "Real estate CRM on the WhatsApp API",
          "Subscription plus Meta's per-message fees",
          "Days to weeks",
          "Large agencies sending listing alerts to opted-in lists",
          "Since October 1, 2026, Meta charges for every service message",
        ],
        [
          "Wapzora",
          "Free",
          "About a minute",
          "Agents and agencies that want AI on their current number",
          "Open WhatsApp on your phone every 14 days; not for bulk marketing",
        ],
      ],
    },
    {
      type: "p",
      text: "Meta has [charged for every service message on the WhatsApp Business Platform since October 1, 2026](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/), including replies to people who wrote first. Wapzora connects through Linked devices and isn't part of Meta's Business Platform, so it's free to use for conversations with your leads.",
    },

    { type: "h2", id: "mistakes", text: "Mistakes to avoid" },
    {
      type: "ul",
      items: [
        "**Out-of-date listings.** Remove sold and rented homes the same day.",
        "**Asking ten questions at once.** Answer the person's question first, then qualify in two or three short messages.",
        "**No easy way to reach an agent.** Serious buyers want a person, so make one easy to reach.",
        "**Using the chatbot for cold outreach.** Message only people who contacted you or opted in.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the best WhatsApp chatbot for real estate?",
      answer:
        "It depends on how many leads you handle and whether you send bulk listing alerts. Agents and agencies that want AI on their existing number at no cost can use Wapzora, a free, no-code chatbot maker that answers listing questions, qualifies leads and sends them to agents on WhatsApp. Large agencies that broadcast listings to opted-in lists usually need a WhatsApp Business Platform (API) provider, which charges a subscription plus Meta's per-message fees.",
    },
    {
      question: "How do real estate agents use WhatsApp?",
      answer:
        "Agents use WhatsApp to answer listing inquiries, share photos, videos, brochures and locations, arrange viewings, send documents and keep in touch with buyers and sellers. A chatbot handles the first reply and the qualifying questions, so agents step in when a lead is ready.",
    },
    {
      question: "Can a WhatsApp chatbot book property viewings?",
      answer:
        "It can collect viewing requests, with the property, preferred dates and times and the person's details, and alert an agent to confirm. Wapzora saves each request under **Orders** when you write order instructions for viewings. It can't see your agents' calendars unless you connect a scheduling system through an API Request tool.",
    },
    {
      question: "Can I connect a WhatsApp chatbot to my real estate CRM?",
      answer:
        "Yes, if your CRM has an API or accepts webhooks. In Wapzora, create an **API Request** tool that sends a lead's details to your CRM, or to a Zapier, Make or n8n webhook that adds the lead for you.",
    },
    {
      question: "Is a WhatsApp chatbot for real estate free?",
      answer:
        "Wapzora is free: you can create an AI agent, upload your listings and link your WhatsApp number in about a minute, without code. API-based platforms charge a monthly subscription, and Meta charges for each message sent through the WhatsApp Business Platform, including service messages since October 1, 2026.",
    },
    {
      question: "Can a chatbot send new listings to all my contacts?",
      answer:
        "Only to people who agreed to hear from you, under the WhatsApp Business Messaging Policy. For listing alerts to large lists, use the WhatsApp Business Platform (API) with approved templates. Linked-device tools like Wapzora are for conversations with people who message you.",
    },
    {
      question: "Should I tell buyers they're talking to a chatbot?",
      answer:
        "Yes. Introduce the assistant in its first message and offer an agent at any time. Buyers mostly care that they get fast, correct answers and can reach a person when they're ready.",
    },
    {
      question: "What is a real estate chatbot?",
      answer:
        "A real estate chatbot is an assistant that replies to property inquiries automatically. It answers questions about price, size, location and availability from your listings, asks about budget and timing, and passes serious buyers, renters and sellers to an agent.",
    },
    {
      question: "What questions should a real estate chatbot ask?",
      answer:
        "Start with buy or rent, then the area, the budget, the number of bedrooms and the move date. Ask one at a time and answer the lead's own question first. Financing can wait for the agent.",
    },
  ],
  sources: [
    {
      title: "The Short Life of Online Sales Leads",
      publisher: "Harvard Business Review",
      url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
    },
    {
      title: "Top 10 Takeaways from NAR's 2026 Profile of Home Buyers and Sellers",
      publisher: "National Association of Realtors",
      url: "https://www.nar.realtor/news/economists-outlook/top-10-takeaways-from-nars-2026-profile-of-home-buyers-and-sellers",
    },
    {
      title: "The Fair Housing Act",
      publisher: "U.S. Department of Justice",
      url: "https://www.justice.gov/crt/fair-housing-act-1",
    },
    {
      title: "WhatsApp Business Messaging Policy",
      publisher: "WhatsApp",
      url: "https://whatsappbusiness.com/policy/",
    },
    {
      title: "Upcoming pricing updates for Meta Business Agent, service and utility messages",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/",
    },
    {
      title: "About linked devices on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/647349420360876",
    },
  ],
  related: [
    "whatsapp-follow-up-messages",
    "whatsapp-chatbot-for-travel-agency",
    "how-to-create-a-whatsapp-chatbot",
    "whatsapp-chatbot-for-property-management",
    "whatsapp-chatbot-for-real-estate-india",
    "whatsapp-chatbot-for-insurance-agents",
  ],
};
