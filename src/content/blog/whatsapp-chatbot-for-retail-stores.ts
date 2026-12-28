import type { Post } from "./types";

export const whatsappChatbotForRetailStores: Post = {
  slug: "whatsapp-chatbot-for-retail-stores",
  title: "WhatsApp chatbot for retail stores: answer stock questions and take pickup orders",
  seoTitle: "Retail Chatbot for WhatsApp: Free AI for Stores",
  description:
    "A free retail chatbot for WhatsApp answers stock and price questions, finds products from photos and holds items for pickup. Examples, setup and templates.",
  section: "Retail",
  keywords: [
    "whatsapp chatbot for retail",
    "retail chatbot",
    "whatsapp chatbot for retail stores",
    "whatsapp for retail",
    "whatsapp automation for retail",
    "ai chatbot for retail stores",
    "whatsapp ordering for local shops",
    "free chatbot for small shops",
    "retail chatbot examples",
    "retail ai chatbot",
    "best retail chatbots",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
    { name: "Retail", sameAs: "https://en.wikipedia.org/wiki/Retail" },
    { name: "Click and collect", sameAs: "https://en.wikipedia.org/wiki/Click_and_collect" },
  ],
  published: "2026-12-17",
  updated: "2026-12-28",
  answer:
    "A WhatsApp chatbot for retail stores tells shoppers whether you have an item, what it costs and when you're open, recognizes products from photos, holds items for pickup and takes local delivery orders, then alerts your staff. With a free, no-code tool like Wapzora, you upload your product list, link the WhatsApp number your customers already use and set it up in about a minute.",
  takeaways: [
    "Most shopping still happens in stores: e-commerce was 17.9% of US retail sales in the third quarter of 2026, according to the US Census Bureau. Shoppers message first to check before they make the trip.",
    "“Do you have it in stock?” is the question that matters most. Answer it from a stock list you update every day, or connect your point-of-sale system for live stock.",
    "Shoppers send photos and screenshots. A chatbot that reads photos can match them to your products, even when the shopper doesn't know the name.",
    "Since November 15, 2026, WhatsApp has been removing order tools from the Business app, so stores need their own way to save and track orders.",
    "Wapzora is a free, no-code WhatsApp AI chatbot maker: it answers from your product list, holds items for pickup, takes delivery orders and alerts your staff on WhatsApp.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is a WhatsApp chatbot for retail stores?" },
    {
      type: "p",
      text: "A WhatsApp chatbot for retail stores is an AI assistant on your shop's WhatsApp number. It replies the moment a shopper writes: it checks whether you have an item and in which size or color, gives the price, shares your opening hours and directions, holds items for pickup and takes local delivery orders. Anything unusual goes to your staff.",
    },
    {
      type: "p",
      text: "It's built for physical shops: boutiques, electronics and phone shops, hardware stores, bookshops, gift shops, toy stores, grocery stores and pet shops. If you sell mainly online, our [guide for online stores](/blog/whatsapp-chatbot-for-ecommerce) covers carts, shipping and order tracking.",
    },

    { type: "h2", id: "why", text: "Why retail stores use WhatsApp chatbots" },
    {
      type: "p",
      text: "Stores still make most retail sales. The US Census Bureau's [latest quarterly estimate](https://www.census.gov/retail/ecommerce.html) puts e-commerce at 17.9% of total retail sales in the third quarter of 2026, which leaves more than four in five dollars spent outside online stores. But shoppers check online before they leave home, and a quick message asking “do you have this?” is how many of them check.",
    },
    {
      type: "ul",
      items: [
        "**Staff are busy with customers in the store.** Every phone call or message answered at the till keeps a paying customer waiting. A chatbot answers online shoppers while your team serves the ones in front of them.",
        "**A shopper who gets no answer goes elsewhere.** If the shop down the road replies first that it has the item, that's where the shopper goes.",
        "**Messages arrive after closing time.** Shoppers plan tomorrow's trip tonight. The chatbot answers, holds the item and the sale is waiting in the morning.",
      ],
    },
    {
      type: "p",
      text: "WhatsApp has [more than 3 billion monthly users](https://techcrunch.com/2025/05/01/whatsapp-now-has-more-than-3-billion-users/), so most of your customers already have it, with no app to download.",
    },

    { type: "h2", id: "what-it-does", text: "What can a retail WhatsApp chatbot do?" },
    {
      type: "table",
      caption: "Retail store tasks a WhatsApp chatbot can handle",
      head: ["Task", "What the chatbot does", "Wapzora feature"],
      rows: [
        ["Answer stock and price questions", "Checks your product list for the item, size, color and price", "Knowledge Base"],
        ["Check live stock", "Looks up the item in your point-of-sale or inventory system", "API Request"],
        ["Find products from photos", "Reads a shopper's photo or screenshot and suggests the matching product", "Read photos"],
        ["Send product photos", "Sends photos, price lists and brochures when asked", "Images & Files"],
        ["Hold items for pickup", "Collects the item, name and pickup time, then confirms the hold", "Take Order"],
        ["Take delivery orders", "Collects items, quantities, address and delivery time for local delivery", "Take Order"],
        ["Share directions", "Sends your address and map link as a separate message", "Send Text"],
        ["Alert your staff", "Sends each new order or hold to a staff member's WhatsApp", "Order alerts on WhatsApp"],
        ["Bring shoppers back", "Drafts a short message for shoppers who asked about an item but didn't buy", "Follow-ups"],
        ["Hand off to staff", "Calls a person for returns, warranty claims, complaints and bulk orders", "Human Intervention"],
      ],
    },

    { type: "h2", id: "stock", text: "How to keep stock answers accurate" },
    {
      type: "p",
      text: "A chatbot that says an item is in stock when it isn't costs you more than a slow reply. Set it up so its answers stay true:",
    },
    {
      type: "ol",
      items: [
        "**Export your stock from your point-of-sale system** as a spreadsheet, with one product per row: name, brand, size or variant, color, price, quantity in stock and which store it's in.",
        "**Upload a new export every day,** before you open, and replace the old file in your knowledge base.",
        "**Tell the chatbot to hold, not promise.** Instead of “yes, we have 2 left,” it says “it's showing in stock, and I can hold one for you,” and staff confirm the hold.",
        "**For live stock, connect your system.** If your point-of-sale or inventory system has an API, create an **API Request** tool under **Tools** that looks up an item, and select it in your agent.",
      ],
    },
    {
      type: "p",
      text: "If you have several branches, add a store column, and tell the chatbot to ask which branch the shopper prefers. If your website lists your products, turn on **Web Search** with your website's address, so the agent can read your product pages too.",
    },

    { type: "h2", id: "order-tools", text: "What changed for retail stores on WhatsApp in 2026?" },
    {
      type: "p",
      text: "WhatsApp began removing order tools from the WhatsApp Business app on November 15, 2026. The **Orders** tab and the built-in actions for accepting carts and updating an order's status are gone from the app, and access for active orders ended on December 28, 2026. Shoppers can still browse your catalog and send carts, according to the [WhatsApp Help Center](https://faq.whatsapp.com/945451233102323).",
    },
    {
      type: "p",
      text: "So WhatsApp is now where shoppers ask and order, not where you manage orders. A chatbot that saves every hold and delivery order to a dashboard gives you that list back. Our [guide to taking orders on WhatsApp](/blog/how-to-take-orders-on-whatsapp) covers the whole process, with or without automation.",
    },

    { type: "h2", id: "never-automate", text: "What should a retail chatbot never handle alone?" },
    {
      type: "ul",
      items: [
        "**Promises about stock it can't check.** Unless the chatbot reads live stock, it offers to hold the item and lets staff confirm.",
        "**Returns, refunds and warranty claims.** The chatbot explains your policy, then passes the case to a person who can look at the receipt and the product.",
        "**Discounts and price matching.** Only the deals in your documents. Anything else goes to the manager.",
        "**Card details.** Never ask for card numbers in the chat. PCI DSS [prohibits sending unprotected card numbers over messaging](https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/can-unencrypted-pans-be-sent-over-e-mail-instant-messaging-sms-or-chat/). Take payment in store, on delivery or through a secure payment link.",
        "**Restricted products.** WhatsApp's commerce rules don't allow [alcohol, supplements or pharmaceuticals](https://faq.whatsapp.com/933578044281252) to be sold with its catalog and payment features, and alcohol can't be promoted in messages. Keep them out of your catalog and promotions, and pass questions about age-restricted items to staff.",
      ],
    },

    { type: "h2", id: "setup", text: "How to set up a free WhatsApp chatbot for your store" },
    {
      type: "p",
      text: "[Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. It links to the number your customers already message, so there's no API application, template approval or new number. Creating your agent and linking your number takes about a minute. Exporting your product list is most of the work.",
    },
    { type: "h3", text: "Step 1: Prepare your product list and store details" },
    {
      type: "ul",
      items: [
        "Your stock export, as described above",
        "Photos of your best-selling products, and of your shop front so shoppers can find you",
        "Opening hours for each branch, including holidays, with addresses and map links",
        "Pickup rules: how long you hold an item, and what shoppers need to bring",
        "Delivery areas, fees, minimum order and delivery times",
        "Your returns, exchange and warranty policies, word for word",
      ],
    },
    { type: "h3", text: "Step 2: Create your knowledge base and agent" },
    {
      type: "p",
      text: "In Wapzora, open **Knowledge Base**, create a knowledge base and upload your files. Add product photos under **Images & Files**, and add your map link as a **Send Text** tool. Then open **Chat Agents**, create an agent, connect the knowledge base and paste a system prompt. Here's one to adapt:",
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for a retail store",
          text: "You are the WhatsApp assistant for [Store name], a [type of store] in [area, city]. Help shoppers find products, check prices and availability, hold items for pickup and order for local delivery. Answer only from the knowledge base and our website. Keep replies short and friendly, and reply in the shopper's language. When a shopper sends a photo, suggest the closest matching products from the knowledge base, and say if we don't carry it. Never promise an item is in stock: say it's showing in stock and offer to hold it. Never offer discounts that aren't in the knowledge base, and never ask for card details. For returns, refunds, warranty claims, complaints and orders over [amount], call a person.",
        },
      ],
    },
    { type: "h3", text: "Step 3: Turn on holds and delivery orders" },
    {
      type: "p",
      text: "Open **Take Order** in your agent, write your **Order instructions** and turn on **Enable order taking**. Add a staff number under **Order alerts on WhatsApp**, so someone gets a message for every hold and order.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Order instructions for a retail store",
          text: "Take two kinds of orders. For a pickup hold, collect each item with its size, color and quantity, the branch, the shopper's name and when they'll come. Tell them we hold items for [24 hours]. For a delivery order, collect each item with its quantity, the full delivery address with a landmark, a phone number and the preferred delivery time. We deliver only to [areas], with a minimum order of [amount] and a delivery fee of [amount]. Check every item against the product list. Repeat the order with the total and ask the shopper to reply YES before saving it. Tell them staff will confirm the hold or delivery.",
        },
      ],
    },
    {
      type: "p",
      text: "Turn on **Read photos**, so the agent can match photos and screenshots to your products. Each order appears under **Orders**. Move it from New to Confirmed, Processing and Completed as staff pick it, and export everything to CSV when you need it.",
    },
    { type: "h3", text: "Step 4: Set up the handoff to staff" },
    {
      type: "p",
      text: "Under **Human Intervention**, describe when a person should take over, for example: “The shopper wants to return or exchange something, reports a faulty product, asks for a discount, complains, or wants to order more than [quantity] items.” Add the manager's number for alerts. Turn on **Turn the AI off for that customer after calling a person** if staff should finish those conversations themselves.",
    },
    { type: "h3", text: "Step 5: Link your WhatsApp number and test it" },
    {
      type: "p",
      text: "Open **Phone Numbers**, add your number and scan the QR code from **Linked devices** in WhatsApp on your phone. Then assign the number to your agent. Before shoppers see it, send ten real questions from your chat history: an item you sold out of, a photo of something you don't carry, a return. Fix every wrong answer in the knowledge base or the prompt. Our [guide to creating a WhatsApp chatbot](/blog/how-to-create-a-whatsapp-chatbot) explains each setting in more detail.",
    },
    {
      type: "note",
      title: "Keep WhatsApp active on your phone",
      text: "Wapzora connects through Linked devices, like WhatsApp Web, so it keeps replying while your phone is offline. WhatsApp logs out linked devices if your phone goes unused for more than 14 days, so open WhatsApp on the shop's phone at least every two weeks.",
    },

    { type: "h2", id: "follow-ups", text: "How to bring shoppers back with follow-ups" },
    {
      type: "p",
      text: "Many shoppers ask about an item, then don't come in. **Follow-ups** in Wapzora reads your recent chats and drafts a short, personal message for shoppers who match rules you write in plain words. You can preview every draft before anything is sent. Only message shoppers who contacted you first, and stop as soon as someone asks you to.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Follow-up rules for a retail store",
          text: "Follow up with shoppers who asked about an item but didn't place a hold or order, once 24 hours have passed. Mention the item and offer to hold it. Also follow up with shoppers whose hold expires today, and ask if they still want it. Keep it to two friendly sentences. Don't follow up with shoppers who already bought, complained or said no.",
        },
      ],
    },
    {
      type: "p",
      text: "Our [WhatsApp follow-up guide](/blog/whatsapp-follow-up-messages) has more rules and timing advice.",
    },

    { type: "h2", id: "examples", text: "Retail chatbot examples from a normal day in the shop" },
    {
      type: "p",
      text: "Most lists of retail chatbot examples show global brands with big budgets. These show what a neighborhood shop's chatbot handles between opening and closing:",
    },
    {
      type: "table",
      caption: "Retail chatbot examples on WhatsApp",
      head: ["Time", "The shopper writes", "The chatbot replies", "Result"],
      rows: [
        [
          "8:10",
          "“What time do you open?”",
          "“We open at 9 today and close at 7. Can I check something for you before you come?”",
          "A visit, not a missed call",
        ],
        [
          "11:30",
          "A photo of a broken lamp",
          "“That looks like an E27 lamp holder. We sell one for [price]. Shall I hold it for you?”",
          "An item on hold",
        ],
        [
          "14:05",
          "“Do you have paint, white, 10 liters?”",
          "“Yes, two brands: [brand 1] at [price] and [brand 2] at [price]. Is it for inside or outside?”",
          "The right product",
        ],
        [
          "18:50",
          "“Can you deliver to [area] today?”",
          "“Orders after 5 go out tomorrow morning. Delivery to [area] is [fee]. Would you like that?”",
          "An honest answer",
        ],
        [
          "21:40",
          "“I want my money back”",
          "“I'll pass this to the manager, who will reply when we open at 9. Do you have the receipt number?”",
          "A person decides",
        ],
      ],
    },
    {
      type: "p",
      text: "The last row matters most. A shop can be held to what its chatbot tells customers, so refunds, discounts and warranty decisions belong to a person.",
    },

    { type: "h2", id: "templates", text: "WhatsApp message templates for retail stores" },
    {
      type: "p",
      text: "Use these in the WhatsApp Business app, or give them to your chatbot as examples of your tone. Replace the text in [brackets].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Greeting message",
          text: "Hi, welcome to [Store name]! Looking for something? Send the product name or a photo, and I'll check if we have it. We're open today from [time] to [time].",
        },
        {
          label: "Away message (store closed)",
          text: "Thanks for your message! We're closed right now and open again [day] at [time]. Send me what you're looking for, and I can hold it for you.",
        },
        {
          label: "In stock, offer a hold",
          text: "Good news, [Name]! The [product] in [size/color] is showing in stock at our [branch] store for [price]. Shall I hold one for you until [time] tomorrow?",
        },
        {
          label: "Item held for pickup",
          text: "Done! I've asked the team to hold the [product] for you at [branch] until [time, day]. Just give your name, [Name], at the counter. Here's the map: [map link]",
        },
        {
          label: "Out of stock",
          text: "Sorry, [Name], the [product] is sold out right now. We have [alternative 1] and [alternative 2], which are similar. Would you like photos?",
        },
        {
          label: "Delivery order confirmation",
          text: "Thanks, [Name]! Here's your order:\n• [Quantity] × [product]\n• Delivery to [address] on [day] between [time] and [time]\n• Total: [amount], including [delivery fee] delivery\n\nReply YES to confirm, or tell me what to change.",
        },
        {
          label: "Review request",
          text: "Thanks for shopping with us, [Name]! If you're happy with your [product], a quick review helps other shoppers find us: [review link]",
        },
      ],
    },

    { type: "h2", id: "compare", text: "Retail WhatsApp chatbot options compared" },
    {
      type: "table",
      caption: "Ways to automate a retail store's WhatsApp",
      head: ["Option", "Cost", "Setup", "Good for", "Watch out for"],
      rows: [
        [
          "WhatsApp Business app tools",
          "Free",
          "Minutes",
          "Greeting and away messages, quick replies, a catalog",
          "Fixed text only; order tools have left the app",
        ],
        [
          "Meta Business Agent",
          "Free monthly allowance, then paid plans",
          "Minutes, where available",
          "Answering common questions inside Meta's app",
          "Select businesses in limited countries; disconnects linked devices",
        ],
        [
          "Retail messaging platform (WhatsApp API)",
          "Monthly subscription plus Meta's per-message fees",
          "Days to weeks",
          "Retail chains that need their point-of-sale system and campaigns connected",
          "Since October 1, 2026, Meta charges for every service message",
        ],
        [
          "Wapzora",
          "Free",
          "About a minute",
          "Independent shops, boutiques and small chains with a few branches",
          "Open WhatsApp on your phone every 14 days; not for bulk marketing",
        ],
      ],
    },
    {
      type: "p",
      text: "On the WhatsApp Business Platform, Meta has [charged for service messages since October 1, 2026](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/), so every reply to a shopper has a price. Wapzora connects through Linked devices and isn't part of Meta's Business Platform. Use it to answer shoppers who message you, not to send promotions to lists.",
    },

    { type: "h2", id: "measure", text: "How to tell if your retail chatbot is working" },
    {
      type: "ul",
      items: [
        "**Response time:** how fast shoppers get a first reply, during busy hours and after closing.",
        "**Holds and orders:** count them under **Orders** each week, and how many holds were collected.",
        "**Wrong stock answers:** note every time a held item wasn't there. Several in a week means you need to update the stock list more often.",
        "**Handoffs:** read a sample of chats in **Conversations** every week. Questions that keep coming up belong in the knowledge base.",
      ],
    },
    {
      type: "p",
      text: "Our [time savings calculator](/#calculator) estimates how many hours a chatbot could give back to your team.",
    },

    { type: "h2", id: "mistakes", text: "Mistakes retail stores make with WhatsApp chatbots" },
    {
      type: "ul",
      items: [
        "**A stock list from last week.** Upload a fresh export every morning, or connect live stock.",
        "**Holding items forever.** Set a hold time, tell the shopper, and follow up when it runs out.",
        "**One answer for every branch.** If stock differs by store, the chatbot needs to know which store the shopper means.",
        "**Sending promotions to everyone.** Message only shoppers who contacted you or agreed to hear from you, as the [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) requires.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the best WhatsApp chatbot for retail stores?",
      answer:
        "It depends on your size and systems. Independent shops that want AI on their current number at no cost can use Wapzora, a free, no-code chatbot maker that answers stock questions, reads product photos, holds items and takes delivery orders. Meta Business Agent is free up to a monthly allowance where it's available. Retail chains that need their point-of-sale system connected usually use a WhatsApp Business Platform (API) provider, which charges a subscription plus Meta's per-message fees.",
    },
    {
      question: "Can a WhatsApp chatbot check if an item is in stock?",
      answer:
        "Yes. Upload a stock export from your point-of-sale system every day, and the chatbot answers from it. For live stock, connect your point-of-sale or inventory system's API with an **API Request** tool. Either way, the chatbot should offer to hold the item and let staff confirm.",
    },
    {
      question: "Is there a free WhatsApp chatbot for small shops?",
      answer:
        "Yes. Wapzora is free and needs no code: upload your product list, create an agent and link your WhatsApp number in about a minute. The WhatsApp Business app's greeting messages, away messages, quick replies and catalog are also free, but they only send fixed text.",
    },
    {
      question: "Can the chatbot find a product from a photo?",
      answer:
        "Yes. Turn on **Read photos**, and the agent reads a shopper's photo or screenshot and suggests the matching products from your knowledge base. Product names and descriptions in your stock list help it match accurately.",
    },
    {
      question: "Can customers pay in the WhatsApp chat?",
      answer:
        "Don't take card numbers in the chat. Take payment when the shopper collects the item or receives the delivery, or send a secure payment link from your payment provider. PCI DSS prohibits sending unprotected card numbers over messaging.",
    },
    {
      question: "What's the difference between a retail and an ecommerce chatbot?",
      answer:
        "A retail chatbot helps shoppers visit or order from a physical store: stock in a branch, holds for pickup, local delivery and opening hours. An ecommerce chatbot helps online shoppers with carts, shipping and order tracking. Many shops need both, and one Wapzora agent can handle both with the right instructions.",
    },
    {
      question: "Do I need the WhatsApp API for a retail chatbot?",
      answer:
        "No. Wapzora links to your existing WhatsApp or WhatsApp Business number through **Linked devices**, the way WhatsApp Web does. You need the WhatsApp Business Platform (API) for approved message templates and for messaging large opted-in lists.",
    },
    {
      question: "What is an example of a retail chatbot?",
      answer:
        "A hardware store's WhatsApp chatbot that recognizes a part from a photo, says whether it's in stock and holds it for pickup is a retail chatbot. So is a supermarket's assistant that takes a grocery list and passes it to staff to pack.",
    },
  ],
  sources: [
    {
      title: "Quarterly Retail E-Commerce Sales, 3rd Quarter 2026",
      publisher: "US Census Bureau",
      url: "https://www.census.gov/retail/ecommerce.html",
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
    "whatsapp-chatbot-for-ecommerce",
    "how-to-take-orders-on-whatsapp",
    "whatsapp-follow-up-messages",
    "whatsapp-chatbot-for-restaurants",
    "whatsapp-chatbot-for-boutiques",
    "whatsapp-chatbot-for-car-dealerships",
  ],
};
