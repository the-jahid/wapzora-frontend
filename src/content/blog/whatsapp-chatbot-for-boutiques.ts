import type { Post } from "./types";

export const whatsappChatbotForBoutiques: Post = {
  slug: "whatsapp-chatbot-for-boutiques",
  lang: "en-IN",
  title: "WhatsApp chatbot for boutiques and saree shops in India: reply to “price?” and take orders, free",
  seoTitle: "WhatsApp Chatbot for Boutiques and Saree Shops",
  description:
    "A free WhatsApp chatbot for boutiques and saree shops in India answers price, size and stock and takes orders. Plus description and group name ideas.",
  section: "Boutiques and clothing",
  keywords: [
    "whatsapp chatbot for boutiques",
    "ai for boutique owners",
    "chatbot for clothing store",
    "whatsapp for boutique business",
    "how to sell sarees on whatsapp",
    "how to sell clothes on whatsapp",
    "ai chatbot for fashion",
    "free whatsapp chatbot india",
    "whatsapp business description for clothing business",
    "whatsapp group name for saree business",
    "whatsapp description for clothing business sample",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
    { name: "Boutique", sameAs: "https://en.wikipedia.org/wiki/Boutique" },
    { name: "Sari", sameAs: "https://en.wikipedia.org/wiki/Sari" },
  ],
  published: "2026-12-20",
  updated: "2026-12-28",
  answer:
    "A WhatsApp chatbot for boutiques answers “price?”, “size M hai?” and “is this available?” the moment a customer asks, even from a screenshot of your status. It shares photos, takes the order with size and address, and alerts you. Wapzora is a free, no-code AI chatbot maker for WhatsApp: upload your stock list, link the number your customers already have, and start in about a minute.",
  takeaways: [
    "About 59% of India's ₹9.30 lakh crore clothing market is still outside organised retail (CareEdge). That's boutiques, saree shops and home sellers, and WhatsApp is their showroom.",
    "SareeVenue.com gets nearly 40% of its orders through the WhatsApp Business app, according to WhatsApp.",
    "Give every piece a code. It's the simplest way to make both staff and chatbot accurate.",
    "The chatbot takes the order; you check the UPI credit before packing.",
    "Wapzora is fully free, replies in Hindi and Hinglish too, and needs no API or website.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is a WhatsApp chatbot for boutiques?" },
    {
      type: "p",
      text: "Think of it as a sales assistant who never sleeps and knows your whole stock list. A customer sends a screenshot and writes “yeh blue mein milega? XL”. The assistant finds the piece, says whether blue in XL is in stock, gives the price and offers to book it. If it isn't sure, it asks or calls you.",
    },
    {
      type: "p",
      text: "It fits boutiques, saree and suit shops, kurti resellers, kidswear, menswear, fashion jewellery, tailors who take orders, and people selling from home.",
    },

    { type: "h2", id: "why", text: "Why small fashion sellers lose orders on WhatsApp" },
    {
      type: "p",
      text: "Big brands haven't taken over this market. [CareEdge Ratings](https://www.careratings.com/uploads/newsfiles/1768407809_Indian%20Apparel%20Retail%20Market%20to%20Touch%20Rs%2016%20Lakh%20Crore.pdf) estimates it at ₹9.30 lakh crore in FY25, with about 59% outside organised retail. [SareeVenue.com](https://www.whatsapp.com/stories/business/India/saree-venue-com?lang=en) shows how far WhatsApp can go: nearly 40% of its orders come through the WhatsApp Business app. What holds most sellers back is time:",
    },
    {
      type: "ul",
      items: [
        "**You post 10 pieces on status and get 60 messages,** all in the same hour.",
        "**Customers shop after dinner,** when you've closed or are with family.",
        "**“Available?” comes with a screenshot** from last week, and you have to search for it.",
        "**By the time you reply, the mood has passed.** Clothes are an impulse buy.",
      ],
    },

    { type: "h2", id: "what-it-does", text: "What the chatbot does in your shop" },
    {
      type: "table",
      caption: "Boutique tasks and the feature that handles them",
      head: ["Task", "What happens", "Wapzora feature"],
      rows: [
        ["Price, size, fabric, stock", "Answered from your stock list", "Knowledge Base"],
        ["Screenshot of a status or reel", "Reads the photo and looks for the matching piece", "Read photos"],
        ["More photos or the catalogue", "Sends images or your PDF", "Images & Files"],
        ["Size help", "Compares the customer's measurements with your size chart", "Knowledge Base"],
        ["Orders", "Code, size, colour, address and total saved", "Take Order"],
        ["Your alert", "Each order arrives on your WhatsApp", "Order alerts on WhatsApp"],
        ["Asked but didn't buy", "A friendly message drafted for you to approve", "Follow-ups"],
        ["Bridal, customisation, wholesale, complaints", "Passed to you", "Human Intervention"],
      ],
    },

    { type: "h2", id: "example", text: "How a sale looks in the chat" },
    {
      type: "templates",
      items: [
        { label: "Customer, with a screenshot, 10:15 pm", text: "Ye wali saree available hai? Price?" },
        {
          label: "Chatbot",
          text: "Ji, ye SR-104 hai: Chanderi silk-cotton, zari border, blouse piece ke saath. ₹2,450. Maroon aur bottle green dono available hain. Kaunsa colour pasand hai?",
        },
        { label: "Customer", text: "Maroon. Pune delivery hogi?" },
        {
          label: "Chatbot",
          text: "Haan ji, Pune 3 se 5 din mein. Maroon SR-104 ₹2,450 + shipping ₹80 = ₹2,530. Name, address aur PIN code bhej dijiye? Payment confirm hote hi pack ho jayegi.",
        },
      ],
    },

    { type: "h2", id: "stock-list", text: "The stock list that makes it work" },
    {
      type: "p",
      text: "The chatbot is only as good as this sheet. One row per piece, saved as CSV or PDF:",
    },
    {
      type: "table",
      caption: "Sample stock list for a boutique",
      head: ["Code", "Item", "Fabric", "Price", "Sizes or length", "Colours in stock", "Notes"],
      rows: [
        ["SR-104", "Chanderi saree, zari border", "Silk-cotton", "₹2,450", "5.5 m + blouse piece", "Maroon, bottle green", "Dry clean"],
        ["KT-211", "A-line kurti, 3/4 sleeve", "Cotton", "₹899", "M (bust 38), L (40), XL (42)", "Blue, mustard", "Machine wash"],
        ["LH-017", "Embroidered lehenga", "Georgette", "₹7,800", "Waist up to 34, semi-stitched", "Wine", "Ready in 5 days"],
      ],
    },
    {
      type: "ul",
      items: [
        "**Write measurements, not only S, M, L.** Every brand's M is different.",
        "**Put the code on the photo,** so every screenshot carries it.",
        "**Name the fabric honestly.** “Art silk” isn't silk. For pure silk, share the [Silk Mark label](https://silkmarkindia.com/), which buyers can check online.",
        "**Mark sold pieces the same day.**",
      ],
    },

    { type: "h2", id: "setup", text: "How to set it up free" },
    {
      type: "p",
      text: "[Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. You don't need a website, a new SIM or the WhatsApp API.",
    },
    {
      type: "ol",
      items: [
        "**Upload** the stock list, size chart and your shipping, payment and exchange rules under **Knowledge Base**.",
        "**Add photos** of your best pieces under **Images & Files**, named by code.",
        "**Create an agent** under **Chat Agents**, connect the knowledge base and paste the prompt below. Turn on **Read photos** and **Reply to voice messages**.",
        "**Turn on orders** under **Take Order** with the instructions below, and add your own number for alerts.",
        "**Link your number** under **Phone Numbers** by scanning the QR code from **Linked devices** in WhatsApp.",
        "**Test it like a customer:** a screenshot, “last price?”, “COD hai?” and “payment ho gaya”.",
      ],
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for a boutique or saree shop",
          text: "You are the WhatsApp assistant for [shop name], which sells [type of clothing] from [city] and ships to [areas]. Help customers with price, size, fabric, colour, stock, shipping and exchange, using only the knowledge base. Reply in the customer's language, including Hindi and Hinglish, warmly and briefly. If they send a photo, look for the matching code; if you're not sure, ask which piece they mean. For size doubts, ask bust, waist and hip in inches and compare with the size chart; say it's a suggestion. Never call anything pure silk, handloom or original brand unless the knowledge base says so. Don't bargain or offer discounts. When they want to buy, take the order. Never confirm a payment. For bridal, customisation, wholesale, exchange or complaints, call me.",
        },
        {
          label: "Order instructions for clothing",
          text: "Take clothing orders. Collect the code, size, colour and quantity; extras such as fall and pico, blouse stitching or gift wrap; full name, address with PIN code and phone number; and payment by UPI or cash on delivery. Check that the size and colour are in stock. Repeat the order with prices, shipping and total, share the exchange rule, and ask for a YES before saving. Say it ships after we confirm the payment.",
        },
      ],
    },
    {
      type: "note",
      title: "Good to know",
      text: "Wapzora links like WhatsApp Web and isn't Meta's official API. It's for answering people who message you, not for forwarding photos to thousands. Use WhatsApp on your phone at least once every [14 days](https://faq.whatsapp.com/647349420360876), or the link is logged out.",
    },

    { type: "h2", id: "payments-gst", text: "Payments, GST and exchanges" },
    {
      type: "table",
      caption: "Three things to settle before you scale up",
      head: ["Topic", "What to know"],
      rows: [
        ["Fake UPI screenshots", "Check the credit in your own bank or UPI app before you pack"],
        ["GST rate", "Sarees 5%. Stitched garments usually 5% up to ₹2,500 a piece and 18% above"],
        ["GST registration", "Needed above ₹40 lakh turnover in most states, and at any turnover if you send goods to another state"],
        ["Order records", "WhatsApp removed order tools from its Business app; access for active orders ended on 28 December 2026"],
        ["Exchanges", "Write the days, condition and who pays courier. Send it before payment"],
      ],
    },
    {
      type: "p",
      text: "Sources: [Razorpay on fake payment apps](https://razorpay.com/learn/fake-payment-app-scams/), the [CBIC's GST FAQ](https://cbic-gst.gov.in/gst-rates-faq.html), [BUSY on garments](https://busy.in/gst-rates/silk-sarees/), [Taxmann on registration](https://www.taxmann.com/post/blog/gst-registration-limit) and the [WhatsApp Help Center](https://faq.whatsapp.com/945451233102323). The interstate rule catches many home sellers. Some artisans are exempt, so ask a CA.",
    },

    { type: "h2", id: "messages", text: "Messages for your boutique's WhatsApp" },
    {
      type: "templates",
      items: [
        {
          label: "Greeting",
          text: "Namaste! Welcome to [boutique]. See what's new: [link]. Send me a code or a screenshot, and your size. What are you shopping for?",
        },
        {
          label: "Status caption",
          text: "[Code]: [item], [fabric]. ₹[price]. Sizes [sizes]. Message the code to book.",
        },
        {
          label: "Payment received and packed",
          text: "Thank you, [name]! ₹[amount] received. [Code] is packed and ships today. I'll send the tracking number by evening.",
        },
        {
          label: "Festival or wedding collection",
          text: "[Name] ji, our [festival] pieces are here: [link]. You liked [colour or style] last time, so I kept [code] aside till [date]. Shall I hold it?",
        },
        {
          label: "Follow-up rule",
          text: "Follow up once, after 2 days, with customers who asked about a piece and didn't buy. Mention the code, size and whether it's still in stock. No discounts. Skip anyone who bought, complained or asked us to stop.",
        },
      ],
    },

    { type: "h2", id: "profile", text: "WhatsApp description and group names for a clothing business" },
    {
      type: "p",
      text: "Buyers who find you through a forwarded photo know nothing about you. Your profile has to say what you sell, where you ship and how to order.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Saree shop",
          text: "[Shop name], [city]. [Banarasi, Kanjivaram, cotton] sarees from ₹[price]. We ship across India. Send a screenshot to know price and stock. Video call available [time] to [time].",
        },
        {
          label: "Boutique with stitching",
          text: "[Boutique name]: designer blouses, lehengas and kurtis, ready-made and custom stitched in [area]. Orders take [number] days. Send your design and the date you need it.",
        },
        {
          label: "Kids' wear",
          text: "[Shop name]: kids' clothes for 0 to [age] years. Send your child's age and height for the right size. COD in [areas], UPI everywhere. Exchange within [number] days.",
        },
        {
          label: "Reseller or home business",
          text: "Daily new kurtis, sarees and dress materials from ₹[price]. Single pieces available. Message the photo to order. Dispatch in [number] days with tracking.",
        },
      ],
    },
    { type: "h3", text: "WhatsApp group name ideas for a saree or clothing business" },
    {
      type: "p",
      text: "Use your shop name plus what members get, so people remember why they joined:",
    },
    {
      type: "ul",
      items: [
        "[Shop name] New Arrivals",
        "[Shop name] Saree Collection",
        "Daily Sarees by [Your name]",
        "[City] Boutique Updates",
        "[Shop name] Festive Edit",
        "[Shop name] VIP Customers",
        "Handloom Lovers of [City]",
        "[Shop name] Under ₹999",
      ],
    },
    {
      type: "p",
      text: "Add only people who said yes, and let only admins post. In groups, the chatbot replies only when someone tags your number, so price questions are better answered in a private chat.",
    },

    { type: "h2", id: "options", text: "Which option suits your shop?" },
    {
      type: "table",
      caption: "Ways to handle WhatsApp for a clothing business",
      head: ["Option", "Cost", "Good for", "Watch out for"],
      rows: [
        ["Replying yourself", "Free", "Up to 15 or 20 chats a day", "Nights, weddings and festival rush"],
        ["Marketplaces", "Commission and return costs", "Reaching new cities", "Price wars; the customer isn't yours"],
        [
          "WhatsApp API with a provider",
          "Monthly plan, plus ₹0.8631 per marketing message before GST",
          "Campaigns to thousands who opted in",
          "Template approval, and replies charged after 1,000 a month",
        ],
        ["Wapzora", "Free", "Answering and taking orders on your own number", "Not for bulk campaigns"],
      ],
    },
    {
      type: "p",
      text: "Message rates are from [Meta's India rate card](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing). Have a physical shop with mixed goods? See the [retail store guide](/blog/whatsapp-chatbot-for-retail-stores) as well.",
    },
  ],
  faqs: [
    {
      question: "Is there a free WhatsApp chatbot for a boutique?",
      answer:
        "Yes. Wapzora is fully free and needs no code. Upload your stock list, link your WhatsApp number in about a minute, and it answers price, size and stock questions and saves orders.",
    },
    {
      question: "How can AI help a boutique owner?",
      answer:
        "It can reply to customers instantly, find a piece from a screenshot, suggest a size from measurements, take the order and remind you who didn't buy. You still choose the collection, talk to bridal clients and check payments.",
    },
    {
      question: "Can the chatbot understand a screenshot of my status?",
      answer:
        "Yes, with **Read photos** turned on. It works best when the code is written on the photo. Without a code, it compares the picture with your stock list and asks if it isn't sure.",
    },
    {
      question: "How do I sell sarees on WhatsApp from home?",
      answer:
        "Start with 15 to 25 pieces in one style, photograph them in daylight, write a code and price on each photo, and post on status at fixed times. Take orders in writing, check UPI in your own app and ship with tracking. A chatbot handles the questions while you pack.",
    },
    {
      question: "Will the chatbot bargain with customers?",
      answer:
        "Only if you let it. The prompt above tells it not to offer discounts. If you have a fixed offer, write it in the knowledge base with the dates, and it will share exactly that.",
    },
    {
      question: "Can it reply in WhatsApp groups?",
      answer:
        "Yes, group by group. Replies in groups are off until you turn them on, and then it answers only when someone tags your number. Take the address and payment in a private chat.",
    },
    {
      question: "What should I write in a WhatsApp Business description for a clothing business?",
      answer:
        "What you sell, the starting price, where you ship and how to order. For example: “[Shop name], [city]. Cotton and silk sarees from ₹[price]. We ship across India. Send a screenshot to know price and stock.”",
    },
    {
      question: "What is a good WhatsApp group name for a saree business?",
      answer:
        "Combine your shop name with the benefit, such as “[Shop name] New Arrivals” or “Daily Sarees by [Your name]”. Keep it short, because long names get cut off in the chat list.",
    },
  ],
  sources: [
    {
      title: "Indian apparel retail market to touch ₹16 lakh crore",
      publisher: "CareEdge Ratings",
      url: "https://www.careratings.com/uploads/newsfiles/1768407809_Indian%20Apparel%20Retail%20Market%20to%20Touch%20Rs%2016%20Lakh%20Crore.pdf",
    },
    {
      title: "SareeVenue.com: WhatsApp Business story",
      publisher: "WhatsApp",
      url: "https://www.whatsapp.com/stories/business/India/saree-venue-com?lang=en",
    },
    {
      title: "Label authentication",
      publisher: "Silk Mark Organisation of India",
      url: "https://silkmarkindia.com/",
    },
    {
      title: "Fake payment app scams: how to verify UPI payments",
      publisher: "Razorpay",
      url: "https://razorpay.com/learn/fake-payment-app-scams/",
    },
    {
      title: "GST rates: frequently asked questions (sarees)",
      publisher: "Central Board of Indirect Taxes and Customs",
      url: "https://cbic-gst.gov.in/gst-rates-faq.html",
    },
    { title: "Saree and garment GST rates", publisher: "BUSY", url: "https://busy.in/gst-rates/silk-sarees/" },
    {
      title: "GST registration limit and compulsory registration under Section 24",
      publisher: "Taxmann",
      url: "https://www.taxmann.com/post/blog/gst-registration-limit",
    },
    {
      title: "About order tools changes on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/945451233102323",
    },
    {
      title: "Pricing on the WhatsApp Business Platform (INR rate card)",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
    },
    {
      title: "About linked devices on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/647349420360876",
    },
  ],
  related: ["whatsapp-chatbot-for-retail-stores", "whatsapp-ordering-for-restaurants-india", "whatsapp-chatbot-for-ecommerce"],
};
