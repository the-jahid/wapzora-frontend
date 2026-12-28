import type { Post } from "./types";

export const whatsappOrderingForRestaurantsIndia: Post = {
  slug: "whatsapp-ordering-for-restaurants-india",
  lang: "en-IN",
  title: "WhatsApp ordering for restaurants and cloud kitchens in India: a free AI chatbot guide",
  seoTitle: "WhatsApp Ordering for Restaurants in India (Free)",
  description:
    "Set up WhatsApp ordering for your restaurant or cloud kitchen in India, free: share the menu, confirm the bill, alert the kitchen. No commission per order.",
  section: "Restaurants and cloud kitchens",
  keywords: [
    "whatsapp ordering for restaurants",
    "whatsapp ordering india",
    "whatsapp ordering system india",
    "whatsapp chatbot for restaurants",
    "whatsapp cloud kitchen",
    "whatsapp food ordering india",
    "swiggy zomato commission for cloud kitchen",
    "free whatsapp chatbot india",
    "whatsapp food ordering",
    "whatsapp ordering system for restaurants",
    "whatsapp business description for restaurant sample",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
    { name: "Virtual restaurant", sameAs: "https://en.wikipedia.org/wiki/Virtual_restaurant" },
    { name: "Online food ordering", sameAs: "https://en.wikipedia.org/wiki/Online_food_ordering" },
  ],
  published: "2026-12-20",
  updated: "2026-12-28",
  answer:
    "WhatsApp ordering for restaurants lets customers send their order to your own number instead of an app. An AI chatbot shares the menu, notes items, address and payment mode, repeats the total and alerts the kitchen. Wapzora, a free, no-code AI chatbot maker for WhatsApp, does this on your existing number with no commission per order, and links in about a minute. Your team confirms the payment and delivery.",
  takeaways: [
    "Swiggy told the competition regulator its commission ran from 10% to 24%, and Zomato's was reported at 10% to 28% in 2025. GST is added on top. A direct WhatsApp order pays none of it.",
    "Keep the apps for discovery, and bring regulars to WhatsApp. On your own number, you know who ordered and what they like.",
    "The chatbot must repeat the order with the full bill before it reaches the kitchen.",
    "Check UPI payments in your own app. A screenshot isn't a payment.",
    "Wapzora is fully free and understands voice notes and Hinglish orders, such as “do butter naan extra”.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is WhatsApp ordering for restaurants?" },
    {
      type: "p",
      text: "A customer messages your number, sees the menu, orders in the chat and gets a confirmation. With a chatbot, nobody has to type replies in the dinner rush. It works for family restaurants, cloud kitchens, tiffin services, cafés, sweet shops, home bakers and dhabas with delivery.",
    },

    { type: "h2", id: "commission", text: "What Swiggy and Zomato orders cost you" },
    {
      type: "p",
      text: "Neither platform publishes a rate card, and your contract decides your rate. The figures on record give an idea:",
    },
    {
      type: "table",
      caption: "Delivery app commissions, from public records and press reports",
      head: ["Platform", "Reported commission", "Where the figure comes from"],
      rows: [
        ["Swiggy", "10% to 24%", "Swiggy's own range, given to the CCI"],
        ["Zomato", "10% to 28%", "Press report, September 2025"],
        ["Both", "18% GST on the commission", "Not claimable by a restaurant on the 5% GST rate"],
        ["Direct WhatsApp order", "0%", "You pay only for delivery and any payment gateway"],
      ],
    },
    {
      type: "p",
      text: "[Restronaut's 2026 breakdown](https://restronaut.in/restronomics/articles/swiggy-zomato-real-cost) collects these numbers with their sources. Take a ₹500 order at 22%: ₹110 goes in commission and ₹19.80 in GST on it, before discounts and ads. Thirty such orders a day is about ₹1.17 lakh a month.",
    },
    {
      type: "p",
      text: "Don't leave the apps. They bring people who have never heard of you. The trick is the second order: when someone already likes your food, make it easy to order direct. The restaurants' association has long complained that [platforms don't share customer details](https://fandbos.com/blog/ownly-vs-swiggy-vs-zomato-2027), so your own WhatsApp list is the only one you really have.",
    },

    { type: "h2", id: "how-it-works", text: "How a WhatsApp order flows, step by step" },
    {
      type: "ol",
      items: [
        "**The customer messages** from your Google profile, Instagram, menu card or a QR code on the table.",
        "**The chatbot greets them** and sends the menu. It asks delivery, takeaway or dine-in.",
        "**It notes the order:** items, quantity, spice level, Jain or no onion-garlic, and cutlery.",
        "**It takes the address** with a landmark and checks your delivery area and minimum order.",
        "**It repeats the bill** with packing, delivery and GST, and waits for a YES.",
        "**Your kitchen gets an alert** on WhatsApp, and the order is saved.",
        "**Your staff confirm** the UPI payment and dispatch time.",
      ],
    },
    {
      type: "templates",
      items: [
        { label: "Customer, by voice note", text: "Bhaiya, do plate paneer tikka, chaar butter naan aur ek dal makhani bhej do, Sector 15, kitna time lagega?" },
        {
          label: "Chatbot's reply",
          text: "Ji, noted:\n• Paneer tikka × 2: ₹480\n• Butter naan × 4: ₹200\n• Dal makhani × 1: ₹240\nDelivery to Sector 15: ₹30\nTotal: ₹950 + GST ₹46 = ₹996\n\nLagbhag 40 minute. Pura address aur landmark bata dijiye? Payment UPI ya cash?",
        },
      ],
    },

    { type: "h2", id: "what-it-does", text: "What the chatbot can do for your restaurant" },
    {
      type: "table",
      caption: "Restaurant tasks and the feature that handles them",
      head: ["Task", "What happens", "Wapzora feature"],
      rows: [
        ["Share the menu", "Sends your PDF or menu photos", "Images & Files"],
        ["Questions on dishes, timings, area", "Answers from your documents", "Knowledge Base"],
        ["Delivery and takeaway orders", "Collects, repeats and saves the order", "Take Order"],
        ["Kitchen alert", "Every order reaches the manager's WhatsApp", "Order alerts on WhatsApp"],
        ["Table and party enquiries", "Saves date, time and guests for you to confirm", "Take Order"],
        ["Voice notes", "Understood and answered in text", "Reply to voice messages"],
        ["People who asked and didn't order", "A message drafted for your approval", "Follow-ups"],
        ["Late order, wrong item, allergy, bulk catering", "Calls your staff", "Human Intervention"],
      ],
    },
    {
      type: "note",
      title: "WhatsApp has removed its own order tools",
      text: "WhatsApp began [removing order tools from the Business app](https://faq.whatsapp.com/945451233102323) on 15 November 2026. Access for active orders ended on 28 December 2026. The catalogue and cart still work, but you need another place to track orders.",
    },

    { type: "h2", id: "rules", text: "Food rules and payments to get right" },
    {
      type: "ul",
      items: [
        "**FSSAI.** Put your licence number in your WhatsApp profile and menu. Food businesses must also show the licence with the [Food Safety Connect QR code](https://telanganatoday.com/fssai-makes-qr-code-display-of-food-license-mandatory-for-all-food-businesses-in-india) where customers can see it. A cloud kitchen has no dining room, so a photo in the chat builds trust.",
        "**Veg, non-veg and Jain.** Mark every dish in the menu file. If a dish isn't marked, the chatbot should ask the kitchen, not guess.",
        "**Allergies.** It may read out ingredients you've listed. It must never say a dish is safe for an allergy; a person takes over.",
        "**UPI.** [Match the amount in your own bank or merchant app](https://razorpay.com/learn/fake-payment-app-scams/). Screenshots and even fake payment apps are used to cheat restaurants.",
        "**Alcohol.** WhatsApp doesn't allow [alcohol in catalogues or promotional messages](https://faq.whatsapp.com/933578044281252), even for licensed bars. Keep it off the menu you send.",
        "**Full bill before YES.** Show packing, delivery and GST in the total, so there's no argument at the door.",
      ],
    },

    { type: "h2", id: "setup", text: "How to set up WhatsApp ordering free" },
    {
      type: "p",
      text: "[Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. Linking your number takes about a minute. Spend the rest of your time on a clean menu file.",
    },
    { type: "h3", text: "Step 1: Prepare the menu" },
    {
      type: "ul",
      items: [
        "One line per dish: name, half or full, price, veg or non-veg, spice level, what's in it.",
        "Delivery areas with charge, minimum order and usual time.",
        "Timings for lunch, dinner and the last order, and your weekly holiday.",
        "Payment: UPI ID, cash, card machine at the door.",
        "Save it as PDF, Word or CSV. Excel files need to be saved as CSV first.",
      ],
    },
    { type: "h3", text: "Step 2: Create the agent" },
    {
      type: "p",
      text: "Upload the file under **Knowledge Base** and the menu card under **Images & Files**. Create an agent under **Chat Agents**, connect the knowledge base and paste:",
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for an Indian restaurant or cloud kitchen",
          text: "You are the WhatsApp assistant for [restaurant], [cuisine], in [area, city]. Help customers with the menu, prices, timings, delivery and orders, using only the knowledge base. Reply in the customer's language, including Hindi and Hinglish, in short, friendly messages. Send the menu when asked. Say clearly whether a dish is veg or non-veg. Take orders and always repeat the full bill before confirming. Don't invent dishes, offers or delivery times. Never say a dish is safe for an allergy. Never confirm a payment; say our team will check. Don't promote alcohol. For complaints, late orders, allergies, parties of more than [number] or catering, call our manager.",
        },
      ],
    },
    { type: "h3", text: "Step 3: Turn on orders" },
    {
      type: "p",
      text: "Open **Take Order**, turn on **Enable order taking**, paste the instructions and put the kitchen manager's number under **Order alerts on WhatsApp**. Orders appear under **Orders**, where you move them from New to Completed and export a CSV at closing.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Order instructions for delivery and takeaway",
          text: "Take delivery and takeaway orders. Collect dishes with quantity, half or full, spice level and any change such as Jain or no onion; delivery or takeaway; name; for delivery, the full address with a landmark; and payment by UPI or cash, with change needed. Check that the address is in our delivery area and that the minimum order is met. Suggest one add-on at most, such as a drink. Repeat every item with its price, then packing, delivery, GST and total, and ask for a YES before saving. Give the usual time from the knowledge base, not a promise.",
        },
      ],
    },
    { type: "h3", text: "Step 4: Link, test, then tell customers" },
    {
      type: "p",
      text: "Scan the QR code under **Phone Numbers** from **Linked devices** in WhatsApp. Place five test orders yourself, one by voice note. Then print an “Order direct on WhatsApp” QR code for tables, the counter and your Google profile.",
    },
    {
      type: "note",
      title: "If the restaurant phone stays in a drawer",
      text: "The chatbot works while that phone is off, but WhatsApp disconnects linked devices if it isn't used for [more than 14 days](https://faq.whatsapp.com/647349420360876). Open WhatsApp on it every week.",
    },

    { type: "h2", id: "messages", text: "Ready WhatsApp messages for restaurants" },
    {
      type: "templates",
      items: [
        {
          label: "Greeting",
          text: "Namaste! Welcome to [restaurant], [area]. Menu: [link]. We deliver within [number] km till [time]. Delivery, takeaway or table?",
        },
        {
          label: "Kitchen closed",
          text: "Thank you for messaging! Our kitchen opens at [time]. Send your order now and we'll confirm it as soon as we open.",
        },
        {
          label: "Out for delivery",
          text: "Your order is on its way, [name]! [Rider], [phone], will reach in about [minutes] minutes. Amount to pay: ₹[amount].",
        },
        {
          label: "Tiffin or monthly plan",
          text: "Our tiffin plan is ₹[price] a month for [meals], [days]. Veg and Jain available. Would you like a trial meal tomorrow for ₹[price]?",
        },
        {
          label: "Follow-up rule",
          text: "Follow up once, the next day, with people who asked for the menu and didn't order. Mention the dish they asked about and today's timings. One short message. Skip anyone who ordered, complained or asked us to stop.",
        },
      ],
    },

    { type: "h2", id: "get-orders", text: "How to get customers to order on WhatsApp instead of an app" },
    {
      type: "p",
      text: "The chatbot can only take orders that reach your number. Most of the work is moving regulars, one parcel at a time:",
    },
    {
      type: "ol",
      items: [
        "**Put a QR code on every parcel.** “Order direct next time: scan, send your order, get [benefit].” Check your aggregator agreement first, because some limit what you can put in the bag.",
        "**Print it on the bill and the table.** People who already like the food are the easiest to move.",
        "**Add the number to your Google Business Profile and Instagram bio,** where people search for your name.",
        "**Post the day's special on your status before lunch and dinner,** with the price and the last order time.",
        "**Give a reason that isn't only a discount:** a free papad, a hot-packed curry or a saved address so reorders take ten seconds.",
      ],
    },
    { type: "h3", text: "WhatsApp Business description for a restaurant: samples" },
    {
      type: "templates",
      items: [
        {
          label: "Restaurant",
          text: "[Restaurant name], [area], [city]. [North Indian, Chinese] food for dine-in, takeaway and delivery within [number] km. Open [time] to [time]. Send HI for the menu. FSSAI: [number].",
        },
        {
          label: "Cloud kitchen",
          text: "[Kitchen name] delivers [biryani, rolls, thali] in [areas]. Order directly here from [time] to [time]. Pay by UPI or cash. Pure veg / non-veg: [choose]. FSSAI: [number].",
        },
        {
          label: "Tiffin service",
          text: "Home-style tiffin in [area]: [veg/non-veg], lunch and dinner. Daily, weekly and monthly plans from ₹[price]. Message your location and start date.",
        },
      ],
    },

    { type: "h2", id: "options", text: "Ordering options in India compared" },
    {
      type: "table",
      caption: "Ways to take food orders online",
      head: ["Option", "Cost", "Good for", "Watch out for"],
      rows: [
        ["Swiggy and Zomato", "Commission plus 18% GST on it", "New customers and riders", "Margin, and you don't get customer details"],
        ["Own website or app", "Monthly fee or development, plus gateway charges", "Chains with regular offers", "Customers have to find and install it"],
        [
          "WhatsApp API with a provider",
          "Monthly plan, plus ₹0.115 per utility message before GST",
          "POS integration and large campaigns",
          "Replies are charged after 1,000 a month",
        ],
        ["Wapzora", "Free", "Direct orders on your own number", "You arrange delivery; not for bulk campaigns"],
      ],
    },
    {
      type: "p",
      text: "Rates are from [Meta's India rate card](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing). Wapzora links like WhatsApp Web and isn't Meta's official API. For more on menus and reservations, see the general [restaurant chatbot guide](/blog/whatsapp-chatbot-for-restaurants).",
    },
  ],
  faqs: [
    {
      question: "How can I take food orders on WhatsApp for free in India?",
      answer:
        "Link your number to a free AI chatbot such as Wapzora, upload your menu and delivery areas, and turn on order taking. It sends the menu, collects the address, repeats the bill and alerts your kitchen. There's no commission; you arrange the delivery.",
    },
    {
      question: "How much commission do Swiggy and Zomato take?",
      answer:
        "It depends on your contract. Swiggy told the competition regulator 10% to 24%, and Zomato's was reported at 10% to 28% in 2025, plus 18% GST on the commission. Ads, discounts and other fees come on top.",
    },
    {
      question: "Is WhatsApp ordering good for a cloud kitchen?",
      answer:
        "Yes, especially for repeat customers, tiffin plans and bulk orders. A cloud kitchen has no walk-ins, so keep the apps for new customers and put your WhatsApp QR code on every package, if your platform contract allows it.",
    },
    {
      question: "Can the chatbot understand orders by voice note?",
      answer:
        "Yes. Turn on **Reply to voice messages** and it understands the voice note and answers in text. It repeats the whole order before saving it, so mistakes are caught.",
    },
    {
      question: "Who delivers the food?",
      answer:
        "You do, with your own rider or a local delivery service. Wapzora handles the conversation and the order, not the delivery. Set areas and charges that make sense for you.",
    },
    {
      question: "Can it take table bookings?",
      answer:
        "It collects the date, time, number of guests and name, and your team confirms the table. For parties and catering it passes the chat to you.",
    },
    {
      question: "How do customers order food on WhatsApp?",
      answer:
        "They open your chat, ask for the menu or send a cart from your catalog, and write what they want. You or the chatbot repeat the items, the total and the address, and they confirm. They pay by UPI or cash, and nobody needs a new app.",
    },
    {
      question: "How do I move Swiggy and Zomato customers to WhatsApp?",
      answer:
        "Focus on people who already know your food. Add a QR code to the bill and your tables, list your number on Google and Instagram, and make reordering quicker than the app. Read your aggregator agreement before you put anything in their parcels.",
    },
  ],
  sources: [
    {
      title: "Swiggy and Zomato commission in 2026: what restaurants pay",
      publisher: "Restronaut",
      url: "https://restronaut.in/restronomics/articles/swiggy-zomato-real-cost",
    },
    {
      title: "Ownly vs Swiggy vs Zomato: who wins in 2027?",
      publisher: "FandBOS",
      url: "https://fandbos.com/blog/ownly-vs-swiggy-vs-zomato-2027",
    },
    {
      title: "FSSAI makes QR code display of food licence mandatory for all food businesses",
      publisher: "Telangana Today",
      url: "https://telanganatoday.com/fssai-makes-qr-code-display-of-food-license-mandatory-for-all-food-businesses-in-india",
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
      title: "How to comply with the WhatsApp Business Messaging and Commerce policies",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/933578044281252",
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
  related: ["whatsapp-chatbot-for-restaurants", "whatsapp-chatbot-for-boutiques", "how-to-take-orders-on-whatsapp"],
};
