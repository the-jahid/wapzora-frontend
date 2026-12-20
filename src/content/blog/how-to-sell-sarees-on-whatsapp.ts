import type { Post } from "./types";

export const howToSellSareesOnWhatsapp: Post = {
  slug: "how-to-sell-sarees-on-whatsapp",
  lang: "en-IN",
  title: "How to sell sarees on WhatsApp: a step-by-step guide for home sellers and boutiques",
  seoTitle: "How to Sell Sarees on WhatsApp from Home (Free)",
  description:
    "How to sell sarees on WhatsApp from home: catalogue, status and group posts, message samples, UPI checks, GST rules, returns and a free chatbot for orders.",
  section: "Sarees and clothing",
  keywords: [
    "how to sell sarees on whatsapp",
    "saree business from home",
    "how to sell sarees online from home",
    "whatsapp saree business",
    "how to start a saree business from home",
    "how to sell clothes on whatsapp",
    "whatsapp greeting message for clothing business",
    "online saree business",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Sari", sameAs: "https://en.wikipedia.org/wiki/Sari" },
    { name: "Silk Mark", sameAs: "https://en.wikipedia.org/wiki/Silk_Mark" },
    { name: "Goods and Services Tax (India)", sameAs: "https://en.wikipedia.org/wiki/Goods_and_Services_Tax_(India)" },
  ],
  published: "2026-12-20",
  updated: "2026-12-20",
  answer:
    "To sell sarees on WhatsApp, set up a WhatsApp Business profile, photograph each saree in daylight with the fabric, length and blouse piece written clearly, post new pieces on your status and in opt-in groups, confirm every order in writing, check the UPI credit in your own app, and ship with a tracking number. Wapzora, a free, no-code AI chatbot maker for WhatsApp, can answer “price?” and “is this available?” for you and save the orders.",
  takeaways: [
    "SareeVenue.com gets nearly 40% of its orders through the WhatsApp Business app, according to WhatsApp's own case study.",
    "Give every saree a code. “SR-104 available?” is quicker to answer than a screenshot from three weeks ago.",
    "Sarees attract 5% GST. If you send goods to customers in other states, GST registration is compulsory whatever your turnover.",
    "Call it pure silk only when it is. Silk Mark labels can be checked online by their number.",
    "WhatsApp began removing order tools from the Business app on 15 November 2026, so keep your orders somewhere else.",
  ],
  body: [
    { type: "h2", id: "steps", text: "How to sell sarees on WhatsApp in 8 steps" },
    {
      type: "ol",
      items: [
        "**Pick a narrow range.** Daily-wear cottons, office sarees, bridal silks or one weave. People remember a specialist.",
        "**Set up WhatsApp Business** with your name, area, timings, Instagram link and a clear photo.",
        "**Give each saree a code** and write down its fabric, length, blouse piece, colours and price.",
        "**Photograph in daylight:** full drape, pallu, border close-up and blouse piece. Add a 10-second video for sheen and fall.",
        "**Post on status** at the same times daily, and in a group people chose to join.",
        "**Confirm orders in writing:** code, colour, price, address, total.",
        "**Check the payment** in your bank or UPI app, then pack.",
        "**Ship with tracking** and ask for a photo or review after delivery.",
      ],
    },
    {
      type: "p",
      text: "It works at a bigger scale too. [SareeVenue.com](https://www.whatsapp.com/stories/business/India/saree-venue-com?lang=en), started by a student with his scholarship money, gets nearly 40% of its orders through the WhatsApp Business app.",
    },

    { type: "h2", id: "catalogue", text: "Build a catalogue that answers questions" },
    {
      type: "p",
      text: "Most chats ask the same six things: price, fabric, length, blouse piece, colours and delivery. Put them in a table and you, a family member or a chatbot can answer in seconds.",
    },
    {
      type: "table",
      caption: "Example product table for a saree seller",
      head: ["Code", "Saree", "Fabric", "Length and blouse", "Price", "Colours in stock", "Care"],
      rows: [
        ["SR-104", "Chanderi with zari border", "Silk-cotton", "5.5 m + 0.8 m blouse", "₹2,450", "Maroon, bottle green", "Dry clean"],
        ["SR-118", "Jamdani daily wear", "Cotton", "5.5 m, no blouse", "₹1,150", "Indigo, mustard", "Hand wash"],
        ["SR-131", "Kanjivaram, Silk Mark label", "Pure silk", "5.5 m + 0.8 m blouse", "₹12,900", "Pink with gold", "Dry clean"],
      ],
    },
    {
      type: "ul",
      items: [
        "Say “silk blend” or “art silk” when that's what it is. Wrong fabric claims are a quick way to lose customers.",
        "Mention colour difference: “Colours can look slightly different on your screen.”",
        "Mark sold pieces the same day. One-of-a-kind sarees sell once.",
      ],
    },
    {
      type: "p",
      text: "For silk, the [Silk Mark Organisation of India](https://silkmarkindia.com/) lets buyers check a label's authentication number online. Send a photo of the label before they ask.",
    },

    { type: "h2", id: "messages", text: "WhatsApp messages for a saree or clothing business" },
    {
      type: "p",
      text: "Replace the text in [brackets]. Use them as quick replies in WhatsApp Business, or give them to a chatbot as examples of your tone.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Greeting message",
          text: "Namaste! Welcome to [shop name]. We sell [type] sarees and ship across [areas]. See today's collection: [link]. Is it for daily wear, office or a function?",
        },
        {
          label: "Price and availability",
          text: "Yes, [code] is available in [colours]. ₹[price], [with/without] blouse piece, shipping ₹[amount]. Shall I send a video of the pallu?",
        },
        {
          label: "Status caption",
          text: "New: [code], [fabric] with [detail]. ₹[price]. [Number] colours. Message the code to book.",
        },
        {
          label: "Sold out",
          text: "Sorry, [code] just got sold. I have a similar [fabric] piece in [colour] for ₹[price]. Would you like to see it?",
        },
        {
          label: "Order confirmation",
          text: "Please confirm your order:\n• [code], [colour]: ₹[price]\n• Fall and pico: ₹[amount]\n• Shipping to [PIN code]: ₹[amount]\nTotal: ₹[total]\n\nName and full address with PIN code? Reply YES and I'll send the UPI ID.",
        },
        {
          label: "Payment request",
          text: "Thank you, [name]! Please pay ₹[total] by UPI to [UPI ID], name [account name], and share the UTR. I'll pack it as soon as the amount shows in our account.",
        },
        {
          label: "Shipped",
          text: "Your saree is on its way, [name]! Courier: [courier], tracking no. [number], [link]. Expected by [date]. Please record a video while opening the parcel.",
        },
        {
          label: "Exchange reply",
          text: "I'm sorry it wasn't right, [name]. Our policy: [number] days, unused, with the tag. Please send a photo and your unboxing video, and I'll tell you the next step today.",
        },
        {
          label: "Hinglish: booking",
          text: "Ji, [code] available hai, ₹[price]. Aaj book kar dijiye to kal dispatch ho jayega. Address aur PIN code bhej dijiye.",
        },
        {
          label: "Festival collection",
          text: "[Name] ji, our [festival] collection is here: [link]. You liked [colour or fabric] last time, so I've kept [code] aside till [date]. Shall I hold it?",
        },
      ],
    },
    {
      type: "p",
      text: "More ideas for openings, festivals and returning customers are in our [40 greeting messages](/blog/greeting-message-for-customers).",
    },

    { type: "h2", id: "find-customers", text: "Where to find customers without spending on ads" },
    {
      type: "ul",
      items: [
        "**Status, twice a day.** Three or four sarees at a time with codes and prices. Only people who saved your number can see it, so ask every buyer to save you.",
        "**One group or channel people chose.** Share the join link on your bill and Instagram. Never add people without asking.",
        "**Instagram and Facebook** with a WhatsApp button. Put the price in the post to reduce “PP” messages.",
        "**Your building, office and family network.** A Sunday display at home often starts the list.",
        "**A card in every parcel** with your number, care instructions and a QR code.",
      ],
    },
    {
      type: "p",
      text: "Avoid forwarding the same photos to hundreds of contacts. WhatsApp's [policy](https://whatsappbusiness.com/policy/) asks for permission first, and reports can get your number restricted.",
    },

    { type: "h2", id: "payment", text: "Payments: avoid the fake screenshot" },
    {
      type: "p",
      text: "Screenshots are easy to fake, and some apps exist only to show a false “payment successful” screen. [Open your own bank or merchant app and match the amount, time and reference](https://razorpay.com/learn/fake-payment-app-scams/) before you pack. For cash on delivery, call to confirm the address and take a small advance on expensive pieces, so a refused parcel doesn't cost you shipping both ways.",
    },
    {
      type: "p",
      text: "If a customer pays in parts, our [payment reminder samples](/blog/payment-reminder-message) keep it polite.",
    },

    { type: "h2", id: "gst", text: "GST and registration for a home saree business" },
    {
      type: "table",
      caption: "GST basics for saree sellers",
      head: ["Question", "Answer"],
      rows: [
        ["GST rate on sarees", "5% on silk, cotton and man-made fibre sarees, in the CBIC's FAQ"],
        ["Turnover limit for sellers of goods", "₹40 lakh a year in most states, ₹20 lakh in some"],
        ["Selling to customers in other states", "Registration is compulsory whatever your turnover"],
        ["Stitched clothes, such as kurtis", "Different rule: usually 5% up to ₹2,500 a piece, 18% above"],
      ],
    },
    {
      type: "p",
      text: "Rates are from the [CBIC's GST FAQ](https://cbic-gst.gov.in/gst-rates-faq.html) and [BUSY](https://busy.in/gst-rates/silk-sarees/); limits are from [Taxmann, updated 8 December 2026](https://www.taxmann.com/post/blog/gst-registration-limit). The interstate rule surprises many home sellers, because one parcel from Surat to Pune counts. Some artisans have exemptions. Ask a CA before your first out-of-state order.",
    },

    { type: "h2", id: "returns", text: "Write a return policy before you need one" },
    {
      type: "p",
      text: "Four lines prevent most arguments. Send them with the order confirmation:",
    },
    {
      type: "ul",
      items: [
        "How many days the customer has, counted from delivery.",
        "The condition: unused, unwashed, tag on, before fall and pico.",
        "Who pays the return courier, and how refunds are sent.",
        "What you always accept: a damaged or wrong piece.",
      ],
    },

    { type: "h2", id: "chatbot", text: "Let a free chatbot answer “price?” at night" },
    {
      type: "p",
      text: "Saree shoppers browse after dinner, when you're finally off work. [Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. It links to your existing number in about a minute, answers from your product table, recognises a saree from a screenshot of your status, and takes the order.",
    },
    {
      type: "table",
      caption: "What the chatbot handles for a saree seller",
      head: ["Task", "What it does", "Wapzora feature"],
      rows: [
        ["Price, fabric, stock", "Answers from your table, in the customer's language", "Knowledge Base"],
        ["Photos", "Sends the saree photo or your PDF catalogue", "Images & Files"],
        ["“Is this available?” with a screenshot", "Reads the photo and looks for the matching code", "Read photos"],
        ["Orders", "Collects code, colour, address and PIN code, and saves them", "Take Order"],
        ["Alerts", "Sends you each new order on WhatsApp", "Order alerts on WhatsApp"],
        ["People who asked and didn't buy", "Drafts a follow-up for you to approve", "Follow-ups"],
        ["Bulk orders, complaints, payment checks", "Calls you", "Human Intervention"],
      ],
    },
    { type: "h3", text: "Set it up" },
    {
      type: "ol",
      items: [
        "Save your product table as CSV or PDF and upload it under **Knowledge Base**, with your shipping, payment and return rules.",
        "Add photos of your best sellers under **Images & Files**, named by code.",
        "Create an agent under **Chat Agents** and paste the prompt below.",
        "Open **Take Order**, add the order instructions, turn on **Enable order taking** and enter your number for alerts.",
        "Scan the QR code under **Phone Numbers** and test it with a status screenshot, “price?” and “payment ho gaya”.",
      ],
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for a saree seller",
          text: "You are the WhatsApp assistant for [shop name], which sells [type] sarees from [city] and ships to [areas]. Help customers with price, fabric, length, blouse piece, colours, shipping and returns, using only the knowledge base. Reply in the customer's language, including Hindi or Hinglish, warmly and in short messages. If they send a photo, find the matching code; if you're not sure, ask which one they mean. Never call a saree pure silk or handloom unless the knowledge base says so. Never offer discounts or hold a piece without our approval. When they want to buy, take the order. Don't confirm payments: say we'll check our account first. For wholesale, customisation, complaints or returns, call a person.",
        },
        {
          label: "Order instructions for sarees",
          text: "Take saree orders. Collect the code and colour, quantity, whether they want fall and pico or blouse stitching, full name, address with PIN code, phone number and payment method. Check that the colour is listed as in stock. Repeat the order with the price, extras, shipping and total, share the return policy, and ask them to reply YES before saving. Say the parcel ships after we confirm the payment.",
        },
      ],
    },
    {
      type: "p",
      text: "Saved orders appear under **Orders**, where you can update the status, add a note such as the tracking number and export a CSV. That helps now that WhatsApp has started [removing order tools from the Business app](https://faq.whatsapp.com/945451233102323). Active orders there can be finished only until 28 December 2026, though the catalogue and cart remain.",
    },
    {
      type: "note",
      title: "Good to know",
      text: "Wapzora connects like WhatsApp Web and isn't part of Meta's official API. It's made for replying to people who message you, not for mass forwards. Use WhatsApp on your phone at least once every [14 days](https://faq.whatsapp.com/647349420360876) so it stays linked.",
    },
  ],
  faqs: [
    {
      question: "How do I start selling sarees from home?",
      answer:
        "Start with 15 to 25 pieces in one style, photograph them in daylight, and share them on WhatsApp status and Instagram with codes and prices. Take orders in writing, confirm UPI payments in your own app and ship with tracking. Reinvest in what sells before widening the range.",
    },
    {
      question: "Do I need GST registration to sell sarees on WhatsApp?",
      answer:
        "If you sell only within your state, registration is generally needed once turnover crosses ₹40 lakh, or ₹20 lakh in some states. If you send goods to other states, it's compulsory whatever your turnover, with a few exemptions for artisans. Check your case with a CA.",
    },
    {
      question: "What should I write when posting a saree on WhatsApp status?",
      answer:
        "The code, fabric, one detail and the price: “SR-104, Chanderi silk-cotton with zari border, ₹2,450, two colours. Message the code to book.” Add a drape photo and a close-up of the border.",
    },
    {
      question: "Can I sell sarees in WhatsApp groups?",
      answer:
        "Yes, in a group people joined by choice. Post at fixed times, give every saree a code, and move to a private chat for the address and payment. In Wapzora, group replies are off until you turn them on for a group, and it answers there only when tagged.",
    },
    {
      question: "How do I avoid fake payment screenshots?",
      answer:
        "Ignore the screenshot and look for the credit in your own bank or UPI app, matching the amount, time and reference number. Tell customers in advance that parcels ship after the amount shows in your account.",
    },
    {
      question: "Is there a free chatbot for a saree or clothing business?",
      answer:
        "Yes. Wapzora is fully free and needs no code. Upload your product table, link your WhatsApp number in about a minute, and it answers price and stock questions and saves orders. Selling stitched clothes too? The same setup works with sizes added to the table.",
    },
  ],
  sources: [
    {
      title: "SareeVenue.com: WhatsApp Business story",
      publisher: "WhatsApp",
      url: "https://www.whatsapp.com/stories/business/India/saree-venue-com?lang=en",
    },
    {
      title: "GST rates: frequently asked questions (sarees, HS 5007, 5208, 5209, 5407, 5408)",
      publisher: "Central Board of Indirect Taxes and Customs",
      url: "https://cbic-gst.gov.in/gst-rates-faq.html",
    },
    {
      title: "GST registration limit and compulsory registration under Section 24",
      publisher: "Taxmann",
      url: "https://www.taxmann.com/post/blog/gst-registration-limit",
    },
    { title: "Saree GST rate and HSN code", publisher: "BUSY", url: "https://busy.in/gst-rates/silk-sarees/" },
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
      title: "About order tools changes on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/945451233102323",
    },
    {
      title: "WhatsApp Business Messaging Policy",
      publisher: "WhatsApp",
      url: "https://whatsappbusiness.com/policy/",
    },
    {
      title: "About linked devices on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/647349420360876",
    },
  ],
  related: ["greeting-message-for-customers", "whatsapp-chatbot-for-retail-stores", "payment-reminder-message"],
};
