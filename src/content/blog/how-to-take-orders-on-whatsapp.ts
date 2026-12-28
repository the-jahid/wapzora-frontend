import type { Post } from "./types";

export const howToTakeOrdersOnWhatsapp: Post = {
  slug: "how-to-take-orders-on-whatsapp",
  title: "How to take orders on WhatsApp Business: a free step-by-step system",
  seoTitle: "How to Take Orders on WhatsApp Business (Free)",
  description:
    "How to take orders on WhatsApp Business now that the Orders tab is gone: catalog, checklist, confirmation, tracking and payment, with free templates.",
  section: "Sales",
  keywords: [
    "how to take orders on whatsapp",
    "how to take orders on whatsapp business",
    "how to receive orders on whatsapp",
    "whatsapp ordering system",
    "whatsapp order management",
    "whatsapp ordering system for restaurants",
    "whatsapp order confirmation message",
    "how to manage orders on whatsapp business",
    "how to get orders on whatsapp business",
    "whatsapp ordering system free",
    "how to place an order on whatsapp",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Order management system", sameAs: "https://en.wikipedia.org/wiki/Order_management_system" },
  ],
  published: "2026-12-16",
  updated: "2026-12-28",
  answer:
    "To take orders on WhatsApp, set up the WhatsApp Business app with a catalog, collect the same details for every order (item, quantity, options, pickup or delivery, address, time and payment), confirm the full order back to the customer in one message, and track it with a status. An AI agent can collect these details and save each order for you.",
  takeaways: [
    "Customers already use WhatsApp: it has more than 3 billion monthly users.",
    "WhatsApp began removing the built-in order tools from the Business app on November 15, 2026, and access for active orders ran only until December 28, 2026. Catalogs and carts still work, but you confirm and track orders yourself.",
    "Most order mistakes come from missing details. Use a fixed checklist and confirm every order in writing.",
    "Give every order a status, such as New, Confirmed, Processing, Completed or Cancelled, and keep it outside the chat.",
    "An AI agent can ask the checklist questions, confirm the order and save it while you prepare and deliver.",
  ],
  body: [
    { type: "h2", id: "quick-steps", text: "How to take orders on WhatsApp Business in 6 steps" },
    {
      type: "p",
      text: "If you only have five minutes, do this. Each step links to the details below.",
    },
    {
      type: "ol",
      items: [
        "[Add your products to the catalog](#catalog) with a clear name, price and photo.",
        "[Write an order checklist](#checklist): item, quantity, options, pickup or delivery, address, time and payment.",
        "[Confirm the whole order in one message](#confirm) and wait for a YES.",
        "[Give the order a status](#track) in a sheet or dashboard outside the chat.",
        "[Send payment details](#payment) only after the customer confirms.",
        "[Let an AI agent do steps 2 to 4](#automate) once orders arrive faster than you can type.",
      ],
    },
    {
      type: "p",
      text: "This works in the free WhatsApp Business app on one phone, with no website and no ordering software.",
    },

    { type: "h2", id: "why", text: "Why take orders on WhatsApp?" },
    {
      type: "p",
      text: "Your customers are already there. WhatsApp has [more than 3 billion monthly users](https://techcrunch.com/2025/05/01/whatsapp-now-has-more-than-3-billion-users/), according to Meta CEO Mark Zuckerberg. Ordering in a chat feels like talking to a shop assistant: customers can ask questions, send a photo of what they want and get answers in their own language, with no app to download or account to create.",
    },
    {
      type: "p",
      text: "The hard part is staying organized. Orders arrive mixed with questions, details are spread across ten messages, and nothing tracks what's been paid or delivered. The system below fixes that, whether you take five orders a week or fifty a day.",
    },

    { type: "h2", id: "order-tools-change", text: "What changed in November 2026: order tools left the Business app" },
    {
      type: "p",
      text: "WhatsApp started removing order tools from the WhatsApp Business app on November 15, 2026, and set December 28, 2026 as the last day for businesses finishing active orders. According to the [WhatsApp Help Center](https://faq.whatsapp.com/945451233102323), the change removes:",
    },
    {
      type: "ul",
      items: [
        "The **Orders** tab in business tools",
        "Creating orders for customers, including orders from carts or catalog items",
        "Accepting or declining carts with built-in actions",
        "Updating an order's status or adding tracking with built-in actions",
      ],
    },
    {
      type: "p",
      text: "Your catalog, collections and business profile stay. Customers can still browse and send you carts, and you can still confirm details and share updates in the chat. If you used the old Orders tab, move your open orders to a tracker of your own, using the statuses in step 4.",
    },
    {
      type: "note",
      title: "What this means for you",
      text: "WhatsApp is now where customers place orders, not where you manage them. You need your own confirmation message and your own place to track orders. Steps 3 and 4 below cover both.",
    },

    { type: "h2", id: "what-you-need", text: "What you need to take orders on WhatsApp" },
    {
      type: "ul",
      items: [
        "**The WhatsApp Business app** (free), with your profile, hours and address filled in",
        "**A catalog** of your products or services with prices and photos",
        "**An order checklist**: the details you need for every order",
        "**A confirmation message** that repeats the order back to the customer",
        "**A place to track orders**: chat labels, a spreadsheet or an order dashboard",
        "**Payment methods** your customers already trust",
      ],
    },

    { type: "h2", id: "catalog", text: "Step 1: Set up your business profile and catalog" },
    {
      type: "p",
      text: "Complete your business profile: description, address, hours, website and email. Then add your products to the catalog in the WhatsApp Business app, with a clear name, price, description and photo for each one.",
    },
    {
      type: "p",
      text: "With carts turned on, customers can add catalog items to a cart and send the whole cart to you as one WhatsApp message. You control this with the **Add to cart** setting in your catalog settings, and changes can take up to 24 hours to apply.",
    },

    { type: "h2", id: "customer-steps", text: "How customers place an order on WhatsApp" },
    {
      type: "p",
      text: "Many customers have never sent a cart. If yours ask how, paste these steps into a quick reply. They follow WhatsApp's own [instructions for carts](https://faq.whatsapp.com/5495780857144067/):",
    },
    {
      type: "ol",
      items: [
        "Open our chat and tap the shopping icon next to our business name.",
        "Tap the plus icon or **Add to cart** on each item you want, and set the quantity.",
        "Tap **View cart** to check it, then tap **Place order**. The cart arrives in our chat as a message.",
        "Wait for our confirmation. An order isn't final until the seller confirms it.",
      ],
    },
    {
      type: "p",
      text: "Customers don't have to use the cart. A plain “2 chicken wraps for 1 pm, pickup” is an order too, and for many shops it's how most orders arrive. That's why the checklist in the next step matters more than the catalog.",
    },

    { type: "h2", id: "checklist", text: "Step 2: Create an order checklist" },
    {
      type: "p",
      text: "An order checklist is the short list of details you need before you can fulfill an order. Ask for the same details every time, in the same order, and you'll stop chasing missing information.",
    },
    {
      type: "table",
      caption: "Order checklist examples by business type",
      head: ["Business", "Details to collect"],
      rows: [
        ["Bakery or café", "Items and quantities, pickup time, name, allergies or special requests"],
        ["Restaurant delivery", "Dishes and quantities, delivery address, phone number, delivery time, payment method"],
        ["Florist", "Bouquet or budget, delivery date, recipient's name and address, card message"],
        ["Clothing boutique", "Item, size, color, quantity, pickup or delivery, address"],
        ["Services (salon, repairs)", "Service, preferred date and time, name, address for home visits"],
      ],
    },
    {
      type: "p",
      text: "Ask for two or three details per message, not everything at once. A long form in one message feels like paperwork, and customers skip questions.",
    },

    { type: "h2", id: "confirm", text: "Step 3: Confirm every order in one message" },
    {
      type: "p",
      text: "Before you prepare anything, send one message that repeats the whole order and ask the customer to confirm it. This single habit prevents most wrong orders, and it's now the only way to confirm an order in the WhatsApp Business app.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Order confirmation",
          text: "Thanks, [Name]! Here's your order:\n• [Quantity] × [Item] ([size, color or options])\n• [Pickup or delivery] on [date] at [time]\n• Address: [address]\n• Total: [amount], paid by [payment method]\n\nReply YES to confirm, or tell me what to change.",
        },
      ],
    },

    { type: "h2", id: "track", text: "Step 4: Track orders with statuses" },
    {
      type: "p",
      text: "Every order needs one clear status, so anyone on your team can see what has to happen next. This set works for most businesses:",
    },
    {
      type: "table",
      caption: "Order statuses and next steps",
      head: ["Status", "Meaning", "Next step"],
      rows: [
        ["New", "The customer has sent an order", "Check stock and confirm the details"],
        ["Confirmed", "The customer agreed to the order and the total", "Take payment or schedule the work"],
        ["Processing", "You're preparing, packing or delivering it", "Tell the customer when it's ready or on its way"],
        ["Completed", "Delivered or picked up", "Say thanks and ask for a review"],
        ["Cancelled", "The order won't go ahead", "Note why, so you can spot patterns"],
      ],
    },
    {
      type: "p",
      text: "For a handful of orders a day, chat labels in the WhatsApp Business app, such as “New order” or “Paid”, are enough. Once orders grow, use a spreadsheet or an order dashboard, where you can filter by status, add notes and see what's due today.",
    },

    { type: "h2", id: "payment", text: "Step 5: Take payment" },
    {
      type: "p",
      text: "Offer payment methods your customers already use, and send payment details only after the order is confirmed.",
    },
    {
      type: "ul",
      items: [
        "**Bank transfer or mobile money:** save your account details as a quick reply.",
        "**Payment links:** create a link with your payment provider and send it in the chat.",
        "**Cash or card on pickup or delivery:** common for food and local services.",
        "**Payments in WhatsApp:** available in some countries, such as India and Brazil.",
      ],
    },
    {
      type: "p",
      text: "Never ask customers to send card numbers or passwords in a chat.",
    },

    { type: "h2", id: "automate", text: "Step 6: Automate order taking with an AI agent" },
    {
      type: "p",
      text: "Once you have a checklist and a confirmation message, an AI agent can handle the back-and-forth. It answers product questions, asks for missing details, confirms the order and saves it, at any hour. In Wapzora, it takes three steps:",
    },
    {
      type: "ol",
      items: [
        "Open **Chat Agents**, select your agent and open **Take Order**.",
        "Write your **Order instructions**: what to collect and how to confirm. See the example below.",
        "Turn on **Enable order taking**.",
      ],
    },
    {
      type: "templates",
      items: [
        {
          label: "Example order instructions",
          text: "Before taking an order, confirm the item, size, color and quantity, and check them against the catalog. Ask whether the customer wants pickup or delivery. For delivery, ask for the full address and a phone number. Repeat the order and the total, and ask the customer to reply YES. Refer custom requests and allergy questions to the team.",
        },
      ],
    },
    {
      type: "p",
      text: "Each order appears under **Orders** in your dashboard, where you can move it through New, Confirmed, Processing, Completed and Cancelled and add internal notes. Add a number under **Order alerts on WhatsApp** to get a message when orders come in. If you haven't built your agent yet, start with our guide to [creating a WhatsApp chatbot](/blog/how-to-create-a-whatsapp-chatbot).",
    },

    { type: "h2", id: "compare", text: "WhatsApp ordering options compared" },
    {
      type: "table",
      caption: "Ways to manage WhatsApp orders",
      head: ["Method", "Best for", "Pros", "Cons"],
      rows: [
        ["Manual chats and labels", "A few orders a day", "Free and personal", "Easy to miss details; hard to track"],
        ["Order form link", "Fixed menus and products", "Structured details", "Customers leave the chat; no answers to questions"],
        [
          "AI agent, such as Wapzora",
          "Growing businesses",
          "Answers questions and takes orders around the clock; saves every order",
          "Needs a clear catalog and instructions",
        ],
        ["E-commerce platform on the WhatsApp API", "High-volume online stores", "Connects to your store and payments", "More setup, plus per-message fees"],
      ],
    },

    { type: "h2", id: "templates", text: "WhatsApp order message templates" },
    {
      type: "templates",
      items: [
        {
          label: "Ask for missing details",
          text: "Great choice! To complete your order, could you tell me the [size or quantity] and whether you'd like pickup or delivery?",
        },
        {
          label: "Out of stock",
          text: "Sorry, [item] is sold out right now. We have [alternative] for [price]. Would you like that instead, or shall I message you when [item] is back?",
        },
        {
          label: "Payment details",
          text: "Your total is [amount]. You can pay by [method] to [account details]. Send a screenshot once it's done and we'll start preparing your order.",
        },
        {
          label: "Ready for pickup",
          text: "Your order #[number] is ready! Pick it up at [address] any time before [time].",
        },
        {
          label: "Out for delivery",
          text: "Your order is on its way and should arrive by [time]. Our driver will call you at [phone number] when they're close.",
        },
        {
          label: "Order completed",
          text: "Thanks for ordering from [Business name], [Name]! Did everything arrive as expected? Reply here if anything isn't right.",
        },
      ],
    },

    { type: "h2", id: "mistakes", text: "Order-taking mistakes to avoid" },
    {
      type: "ul",
      items: [
        "**Starting work before the customer confirms.** Always get a YES to the full order and total.",
        "**Promising stock you haven't checked.** Keep your catalog current and mark sold-out items.",
        "**Leaving orders only in chats.** If an order isn't in your tracker, it can be forgotten.",
        "**Guessing about allergies or custom requests.** Send these to a person.",
        "**Going quiet after the order.** Tell customers when it's ready or on its way, and you'll get fewer “where is my order?” messages.",
      ],
    },
    {
      type: "p",
      text: "Customers who asked about an item but never ordered are worth a second message. Our [WhatsApp follow-up templates](/blog/whatsapp-follow-up-messages) show what to send and when.",
    },
  ],
  faqs: [
    {
      question: "Is there a free WhatsApp ordering system?",
      answer:
        "The WhatsApp Business app is free and includes a catalog, carts, labels and quick replies, which is enough for a small number of orders. Since WhatsApp removed its built-in order tools, you'll need your own tracker, such as a spreadsheet, or a tool like Wapzora that takes and saves orders automatically.",
    },
    {
      question: "Can customers order directly from my WhatsApp catalog?",
      answer:
        "Yes. Customers can browse your catalog, add products to a cart and send the cart to you as a WhatsApp message. You then confirm the details, payment and delivery in the chat.",
    },
    {
      question: "What happened to the Orders tab in WhatsApp Business?",
      answer:
        "WhatsApp began removing order tools from the WhatsApp Business app on November 15, 2026, including the Orders tab and built-in actions for creating orders, accepting carts and updating order status. Businesses with accepted, active orders kept access until December 28, 2026. You now confirm orders and share updates in the chat.",
    },
    {
      question: "How do restaurants take orders on WhatsApp?",
      answer:
        "Most restaurants share a menu as a catalog, PDF or image, collect the dishes, quantities, address and delivery time, then confirm the total and payment method. An AI agent can send the menu, answer questions about dishes and record each order while staff focus on the kitchen.",
    },
    {
      question: "How do I keep track of WhatsApp orders?",
      answer:
        "Give every order a status (New, Confirmed, Processing, Completed or Cancelled) and keep it outside the chat: in labels for a few orders, a spreadsheet for more, or an order dashboard that fills itself as an AI agent takes orders.",
    },
    {
      question: "What should a WhatsApp order confirmation message include?",
      answer:
        "The items with quantities and options, pickup or delivery details, the address, the date and time, the total and how the customer will pay. End with a clear question, such as “Reply YES to confirm.”",
    },
    {
      question: "How do I get more orders on WhatsApp Business?",
      answer:
        "Make it easy to start. Put a click-to-chat link on your Instagram, Google Business Profile and packaging, post new items to your status with the price, and reply fast, because people message several shops at once. Then follow up once with anyone who asked for a price and went quiet.",
    },
    {
      question: "How do I manage orders on WhatsApp Business without the Orders tab?",
      answer:
        "Keep one list outside the chat with the customer, the items, the total, the delivery time and a status. A spreadsheet works for a few orders a day. Wapzora fills that list for you: its AI agent takes the order in the chat and saves it under **Orders**.",
    },
  ],
  sources: [
    {
      title: "About order tools changes on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/945451233102323",
    },
    {
      title: "About Cart",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/1184376605821468",
    },
    {
      title: "How to use cart on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/3569210309807042",
    },
    {
      title: "WhatsApp now has more than 3 billion users a month",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/2025/05/01/whatsapp-now-has-more-than-3-billion-users/",
    },
    {
      title: "How to place an order using cart",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/5495780857144067/",
    },
  ],
  related: [
    "whatsapp-follow-up-messages",
    "how-to-create-a-whatsapp-chatbot",
    "whatsapp-auto-reply",
    "whatsapp-chatbot-for-restaurants",
    "whatsapp-chatbot-for-ecommerce",
    "whatsapp-chatbot-for-retail-stores",
  ],
};
