import type { Post } from "./types";

export const whatsappChatbotForRestaurants: Post = {
  slug: "whatsapp-chatbot-for-restaurants",
  title: "WhatsApp chatbot for restaurants: take orders and answer guests automatically",
  seoTitle: "WhatsApp Chatbot for Restaurants (Free AI Setup)",
  description:
    "A free WhatsApp chatbot for restaurants answers menu questions, takes orders and alerts your kitchen. See chatbot examples, prompts and setup without code.",
  section: "Restaurants",
  keywords: [
    "whatsapp chatbot for restaurants",
    "whatsapp ordering for restaurants",
    "whatsapp ai agent for restaurants",
    "whatsapp automation for restaurants",
    "restaurant whatsapp bot",
    "whatsapp business for restaurants",
    "restaurant whatsapp greeting message",
    "free whatsapp chatbot for restaurants",
    "restaurant chatbot",
    "restaurant chatbot examples",
    "whatsapp business description for restaurant",
    "whatsapp ordering system for restaurants",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
    { name: "Restaurant", sameAs: "https://en.wikipedia.org/wiki/Restaurant" },
    { name: "Online food ordering", sameAs: "https://en.wikipedia.org/wiki/Online_food_ordering" },
  ],
  published: "2026-12-16",
  updated: "2026-12-28",
  answer:
    "A WhatsApp chatbot for restaurants answers guests' questions about the menu, prices, opening hours and delivery, takes orders in the chat and sends each order to your team. The quickest way to start is a free, no-code tool like Wapzora: upload your menu, link the WhatsApp number guests already message and turn on order taking. Setup takes about a minute.",
  takeaways: [
    "Guests already message restaurants on WhatsApp, which has more than 3 billion monthly users. A chatbot answers them in seconds, even during the dinner rush.",
    "Orders taken in your own chat carry no marketplace commission. DoorDash charges restaurants 15%, 25% or 30% on delivery orders, depending on the plan.",
    "Since November 15, 2026, WhatsApp has been removing order tools from the Business app, so restaurants need their own way to confirm and track orders.",
    "Never let a chatbot guess about allergies. Send those questions to a person, and keep alcohol out of your WhatsApp catalog and promotions.",
    "Wapzora is a free, no-code WhatsApp AI chatbot maker: upload your menu, link your number and turn on Take Order to save every order to a dashboard.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is a WhatsApp chatbot for restaurants?" },
    {
      type: "p",
      text: "A WhatsApp chatbot for restaurants is an automated assistant on your restaurant's WhatsApp number. It replies the moment a guest writes: it shares the menu, answers questions about dishes, prices, opening hours and delivery areas, takes orders and passes anything unusual to your staff.",
    },
    {
      type: "p",
      text: "Older restaurant bots worked like phone menus: “Reply 1 for the menu, 2 for delivery.” AI chatbots understand normal messages instead, such as “anything vegan under $15 you can deliver by 8?” They also handle typos, voice notes and photos, and they reply in the guest's language.",
    },

    { type: "h2", id: "why", text: "Why restaurants use WhatsApp chatbots" },
    {
      type: "p",
      text: "Messages arrive when the kitchen is busiest. A question left unanswered during service can easily become an order placed somewhere else. A chatbot solves three problems at once:",
    },
    {
      type: "ul",
      items: [
        "**Speed.** Guests get an answer in seconds, at 11 p.m. or in the middle of service, instead of waiting for someone to pick up the phone.",
        "**Commission-free orders.** Orders taken in your own chat don't carry marketplace fees. DoorDash, for example, charges restaurants [15%, 25% or 30% on delivery orders](https://merchants.doordash.com/en-us/pricing), depending on the plan, and 6% on pickup.",
        "**Accuracy.** A chatbot asks for the same details every time and repeats the order back, so fewer orders arrive without a size, an address or a pickup time.",
      ],
    },
    {
      type: "p",
      text: "There's no app to download and no account to create. WhatsApp has [more than 3 billion monthly users](https://techcrunch.com/2025/05/01/whatsapp-now-has-more-than-3-billion-users/), so most of your guests already have it.",
    },

    { type: "h2", id: "what-it-does", text: "What can a restaurant WhatsApp chatbot do?" },
    {
      type: "table",
      caption: "Restaurant tasks a WhatsApp chatbot can handle",
      head: ["Task", "What the chatbot does", "Wapzora feature"],
      rows: [
        ["Share the menu", "Sends your menu PDF or photos when a guest asks", "Images & Files"],
        ["Answer menu questions", "Explains dishes, prices, portion sizes and options from your menu", "Knowledge Base"],
        ["Take orders", "Collects dishes, quantities, pickup or delivery, address and time, then confirms the total", "Take Order"],
        ["Alert the kitchen", "Sends each new order to a staff WhatsApp number", "Order alerts on WhatsApp"],
        ["Reservation requests", "Collects the date, time, party size and name so staff can confirm", "Take Order"],
        ["Voice notes and photos", "Understands a voice order or a screenshot of a dish", "Reply to voice messages, Read photos"],
        ["Bring guests back", "Drafts a friendly message for guests who asked but didn't order", "Follow-ups"],
        ["Hand off to staff", "Calls a person for complaints, allergies, catering and large orders", "Human Intervention"],
      ],
    },

    { type: "h2", id: "order-tools", text: "What changed for restaurants on WhatsApp in 2026?" },
    {
      type: "p",
      text: "WhatsApp began removing order tools from the WhatsApp Business app on November 15, 2026. The **Orders** tab and the built-in actions for accepting carts and updating an order's status are gone from the app, and access for active orders ended on December 28, 2026. Guests can still browse your catalog and send carts, according to the [WhatsApp Help Center](https://faq.whatsapp.com/945451233102323).",
    },
    {
      type: "p",
      text: "For restaurants, WhatsApp is now where guests place orders, not where you manage them. You need your own way to confirm each order and track it, and a chatbot that saves orders to a dashboard does both. Our [guide to taking orders on WhatsApp](/blog/how-to-take-orders-on-whatsapp) covers the whole process, with or without automation.",
    },

    { type: "h2", id: "never-automate", text: "What should a restaurant chatbot never handle alone?" },
    {
      type: "p",
      text: "A good chatbot knows its limits. Write these rules into its instructions:",
    },
    {
      type: "ul",
      items: [
        "**Allergies and dietary needs.** The FDA lists [nine major food allergens](https://www.fda.gov/food/food-allergies/faster-act-sesame-ninth-major-food-allergen): milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans and sesame. Recipes change and kitchens share equipment, so the chatbot should share what your menu says and send allergy questions to a person.",
        "**Alcohol.** If alcohol is part of your menu, WhatsApp's commerce rules still let you message guests about everything else, but you [can't list alcohol in your catalog or promote it in messages](https://faq.whatsapp.com/933578044281252).",
        "**Complaints and refunds.** An apology from a person calms an upset guest faster than any bot.",
        "**Catering, events and large orders.** These need a quote and a real conversation.",
        "**Anything that isn't in your documents.** If a dish, price or discount isn't in the knowledge base, the chatbot should say so instead of guessing.",
      ],
    },

    { type: "h2", id: "setup", text: "How to set up a free WhatsApp chatbot for your restaurant" },
    {
      type: "p",
      text: "[Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. It links to the number your guests already message, so there's no API application, template approval or new number. Creating your agent and linking your number takes about a minute. Having your menu ready is most of the work.",
    },
    { type: "h3", text: "Step 1: Prepare your menu and restaurant details" },
    {
      type: "ul",
      items: [
        "Your menu with prices, sizes, add-ons and dish descriptions, as a PDF, a Word file or a spreadsheet",
        "Opening hours, address, parking and a map link",
        "Delivery areas, delivery fees, minimum order and typical delivery times",
        "Payment methods, and when payment is due",
        "Your rules for cancellations, late orders and refunds",
      ],
    },
    {
      type: "p",
      text: "A spreadsheet works especially well, because each row is one clear record: dish, price, description and options.",
    },
    { type: "h3", text: "Step 2: Create your knowledge base and agent" },
    {
      type: "p",
      text: "In Wapzora, open **Knowledge Base**, create a knowledge base and upload your files. Then open **Chat Agents**, create an agent, connect the knowledge base and paste a system prompt. Here's one to adapt:",
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for a restaurant",
          text: "You are the WhatsApp assistant for [Restaurant name], a [cuisine] restaurant in [area, city]. Help guests with the menu, prices, opening hours, delivery and orders. Answer only from the knowledge base. Keep replies short and friendly, and reply in the guest's language. When guests ask for suggestions, recommend dishes from the menu, such as our [popular dish]. Never guess about ingredients or allergies: tell the guest a team member will confirm, and call a person. Never promise delivery times, discounts or dishes that aren't in the knowledge base. Don't promote alcohol.",
        },
      ],
    },
    { type: "h3", text: "Step 3: Turn on order taking" },
    {
      type: "p",
      text: "Open **Take Order** in your agent, write your **Order instructions** and turn on **Enable order taking**. Add a kitchen or manager number under **Order alerts on WhatsApp**, so staff get a message for every new order.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Order instructions for a restaurant",
          text: "Take orders for pickup and delivery. Collect each dish with its quantity, size and options, the guest's name, pickup or delivery, the full delivery address with a landmark, and the time they want it. Check every dish against the menu. We deliver only to [areas], with a minimum order of [amount]. Repeat the full order with the total, including the [delivery fee], and ask the guest to reply YES before saving it. For table reservations, collect the date, time, number of guests and a name, and tell the guest the team will confirm.",
        },
      ],
    },
    {
      type: "p",
      text: "Each order appears under **Orders** with the details the guest gave. Move it from New to Confirmed, Processing and Completed as the kitchen works, and add internal notes for your team.",
    },
    { type: "h3", text: "Step 4: Set up the handoff to staff" },
    {
      type: "p",
      text: "Under **Human Intervention**, describe when a person should take over, for example: “The guest mentions an allergy, complains, asks for a refund or wants catering for more than 20 people.” Add a staff number for alerts. Turn on **Turn the AI off for that customer after calling a person** if you want staff to finish those conversations themselves.",
    },
    { type: "h3", text: "Step 5: Link your WhatsApp number and test it" },
    {
      type: "p",
      text: "Open **Phone Numbers**, add your number and scan the QR code from **Linked devices** in WhatsApp on your phone. Then assign the number to your agent. Before guests see it, send ten real questions from your chat history: an allergy question, an order outside your delivery area, a dish you don't serve. Fix every wrong answer in the knowledge base or the prompt. Our [guide to creating a WhatsApp chatbot](/blog/how-to-create-a-whatsapp-chatbot) explains each setting in more detail.",
    },
    {
      type: "note",
      title: "Keep WhatsApp active on your phone",
      text: "Wapzora connects through Linked devices, like WhatsApp Web, so it keeps replying while your phone is offline. WhatsApp logs out linked devices if your phone goes unused for more than 14 days, so open WhatsApp on your phone at least every two weeks.",
    },

    { type: "h2", id: "follow-ups", text: "How to bring guests back with follow-ups" },
    {
      type: "p",
      text: "Many guests ask about a dish, then go quiet. **Follow-ups** in Wapzora reads your recent chats and drafts a short, personal message for guests who match rules you write in plain words. You can preview every draft before anything is sent. Only message guests who contacted you first, and stop as soon as someone asks you to.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Follow-up rules for a restaurant",
          text: "Follow up with guests who asked about the menu, prices or delivery but didn't order, once 24 hours have passed. Mention what they asked about and keep it to one or two friendly sentences. Don't follow up with guests who complained, already ordered or said no.",
        },
      ],
    },
    {
      type: "p",
      text: "Our [WhatsApp follow-up guide](/blog/whatsapp-follow-up-messages) has more rules and timing advice.",
    },

    { type: "h2", id: "examples", text: "Restaurant chatbot examples: 5 everyday situations" },
    {
      type: "p",
      text: "These examples show what a restaurant chatbot should say when it has your menu, hours and delivery zones, and where it should stop and call you.",
    },
    {
      type: "table",
      caption: "Restaurant chatbot examples on WhatsApp",
      head: ["The guest writes", "The chatbot replies", "What happens next"],
      rows: [
        [
          "“do u have anything veggie”",
          "“Yes! The mushroom risotto and the falafel bowl are vegetarian. Would you like to order one, or see the full menu?”",
          "It sends the menu PDF if asked",
        ],
        [
          "A voice note: “Two margheritas for 8 pm, I'll pick up”",
          "“Two margherita pizzas for pickup at 8 pm, total [amount]. What name is the order under? Reply YES to confirm.”",
          "The order is saved and the kitchen gets an alert",
        ],
        [
          "“Are you open on Monday?”",
          "“We're closed on Mondays. We open again on Tuesday at 12. Can I note an order for then?”",
          "No staff time needed",
        ],
        [
          "“My son has a nut allergy”",
          "“Thanks for telling me. I'll ask the kitchen to answer you personally before you order.”",
          "The chat goes to a person",
        ],
        [
          "“The food arrived cold”",
          "“I'm sorry about that. I'm calling the manager into this chat now.”",
          "The chat goes to a person",
        ],
      ],
    },
    { type: "h3", text: "WhatsApp Business description for a restaurant: samples" },
    {
      type: "p",
      text: "Guests see your description when they open your profile, often before they read the menu. Say what you cook, where you are and how to order. All three samples are under 256 characters.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Restaurant",
          text: "[Restaurant name]: [cuisine] in [area]. Dine in, pickup and delivery, [days] from [time] to [time]. Message us to see today's menu, order or ask for a table.",
        },
        {
          label: "Takeaway or cloud kitchen",
          text: "[Kitchen name] cooks [dishes] for delivery in [areas]. Order here on WhatsApp from [time] to [time] and pay by [methods]. No app needed.",
        },
        {
          label: "Café or bakery",
          text: "[Café name]: fresh [items] every day from [time]. Order cakes [number] days ahead. Send us the date, the number of people and any allergies.",
        },
      ],
    },

    { type: "h2", id: "templates", text: "WhatsApp message templates for restaurants" },
    {
      type: "p",
      text: "Use these in the WhatsApp Business app, or give them to your chatbot as examples of your tone. Replace the text in [brackets].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Greeting message",
          text: "Hi, welcome to [Restaurant name]! Ask me anything about our menu, or send your order here: the dishes, how many, and pickup or delivery. Reply MENU to see today's menu.",
        },
        {
          label: "Away message (kitchen closed)",
          text: "Thanks for your message! Our kitchen is closed right now. We're open [days] from [time] to [time]. Leave your order here and we'll confirm it as soon as we open.",
        },
        {
          label: "Order confirmation",
          text: "Thanks, [Name]! Here's your order:\n• [Quantity] × [Dish] with [options]\n• [Pickup or delivery] at [time]\n• Address: [address]\n• Total: [amount], paid by [payment method]\n\nReply YES to confirm, or tell me what to change.",
        },
        {
          label: "Order ready for pickup",
          text: "Your order #[number] is ready! Pick it up at [address] any time before [time]. See you soon.",
        },
        {
          label: "Delivery running late",
          text: "Sorry, [Name], your order is running about [minutes] minutes late. It's on its way, and our driver will call you at [phone number] when they're close.",
        },
        {
          label: "Allergy question handoff",
          text: "Thanks for telling us about your [allergy]. I've asked our kitchen team to check the dishes you're interested in, and they'll reply here shortly.",
        },
        {
          label: "Review request",
          text: "Thanks for ordering from [Restaurant name], [Name]! How was everything? If you enjoyed it, a quick review helps us a lot: [review link]",
        },
      ],
    },

    { type: "h2", id: "compare", text: "Restaurant WhatsApp chatbot options compared" },
    {
      type: "table",
      caption: "Ways to automate a restaurant's WhatsApp",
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
          "WhatsApp Business Platform (API) provider",
          "Monthly subscription plus Meta's per-message fees",
          "Days to weeks",
          "Chains with high order volume and their own ordering system",
          "Since October 1, 2026, Meta charges for every service message",
        ],
        [
          "Wapzora",
          "Free",
          "About a minute",
          "Independent restaurants, cafés, bakeries and cloud kitchens",
          "Open WhatsApp on your phone every 14 days; not for bulk marketing",
        ],
      ],
    },
    {
      type: "p",
      text: "On the WhatsApp Business Platform, Meta has [charged for service messages since October 1, 2026](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/), so every reply to a guest has a price. Wapzora connects through Linked devices and isn't part of Meta's Business Platform. Use it to answer guests who message you, not to send promotions to lists.",
    },

    { type: "h2", id: "measure", text: "How to tell if your restaurant chatbot is working" },
    {
      type: "ul",
      items: [
        "**Response time:** how fast guests get a first reply, especially during service.",
        "**WhatsApp orders:** count the orders under **Orders** each week, and compare them with phone and delivery-app orders.",
        "**Handoffs:** how often the chatbot calls a person, and why. Questions that keep coming up belong in the knowledge base.",
        "**Wrong answers:** read a sample of chats in **Conversations** every week, and fix the source document, not just the reply.",
      ],
    },
    {
      type: "p",
      text: "Our [time savings calculator](/#calculator) estimates how many hours a chatbot could give back to your team.",
    },

    { type: "h2", id: "mistakes", text: "Mistakes restaurants make with WhatsApp chatbots" },
    {
      type: "ul",
      items: [
        "**Uploading an old menu.** Update the knowledge base whenever prices or dishes change.",
        "**Letting the bot promise what the kitchen can't.** Delivery times and sold-out dishes need a rule, such as “say the team will confirm the time.”",
        "**Hiding the human.** Guests should always be able to reach a person by asking.",
        "**Sending promotions to everyone.** Message only guests who contacted you or agreed to hear from you, as the [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) requires.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the best WhatsApp chatbot for restaurants?",
      answer:
        "It depends on your volume and budget. Independent restaurants that want AI on their current number at no cost can use Wapzora, a free, no-code chatbot maker that answers menu questions, takes orders and alerts the kitchen. Meta Business Agent is free up to a monthly allowance where it's available. Large chains with their own ordering systems usually use a WhatsApp Business Platform (API) provider, which charges a subscription plus Meta's per-message fees.",
    },
    {
      question: "Can a WhatsApp chatbot take restaurant orders?",
      answer:
        "Yes. An AI chatbot can collect the dishes, quantities, options, pickup or delivery details and time, repeat the order with the total and save it once the guest confirms. In Wapzora, turn on **Take Order**, write your order instructions and add a staff number under **Order alerts on WhatsApp** to get a message for every new order.",
    },
    {
      question: "Is there a free WhatsApp chatbot for restaurants?",
      answer:
        "Yes. Wapzora is free and needs no code: upload your menu, create an agent and link your WhatsApp number in about a minute. The WhatsApp Business app's greeting messages, away messages and quick replies are also free, but they only send fixed text.",
    },
    {
      question: "Can a WhatsApp chatbot take table reservations?",
      answer:
        "It can collect reservation requests: the date, time, number of guests and a name. Add these details to your order instructions so each request is saved, and have staff confirm availability. The chatbot can't see your table plan unless you connect your reservation system through an API tool.",
    },
    {
      question: "Can the chatbot understand voice note orders?",
      answer:
        "Yes. Turn on **Reply to voice messages** and the agent understands voice notes and replies in text. Turn on **Read photos** and it can read a screenshot or a photo of a dish.",
    },
    {
      question: "Should a chatbot answer allergy questions?",
      answer:
        "Only with what your menu documents say, and it should pass the question to a person. The FDA lists nine major food allergens, and recipes and shared kitchen equipment change. Add allergies to your **Human Intervention** rules so staff confirm every allergy question.",
    },
    {
      question: "Do I need the WhatsApp API for a restaurant chatbot?",
      answer:
        "No. Wapzora links to your existing WhatsApp or WhatsApp Business number through **Linked devices**, the way WhatsApp Web does. You need the WhatsApp Business Platform (API) for approved message templates and for messaging large opted-in lists.",
    },
    {
      question: "What does a restaurant chatbot do?",
      answer:
        "It answers questions about the menu, prices, hours and delivery areas, takes orders and table requests, repeats them back for confirmation and alerts the kitchen. Good ones also understand voice notes and pass allergy questions and complaints to a person.",
    },
    {
      question: "What should I write in a WhatsApp Business description for a restaurant?",
      answer:
        "Your cuisine, your area, your hours and how to order, in two or three short sentences. For example: “Family pizzeria in [area]. Dine in, pickup and delivery from [time] to [time]. Message us to see the menu or order.”",
    },
  ],
  sources: [
    {
      title: "DoorDash Merchant Fees & Pricing",
      publisher: "DoorDash",
      url: "https://merchants.doordash.com/en-us/pricing",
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
      title: "The FASTER Act: Sesame Is the Ninth Major Food Allergen",
      publisher: "U.S. Food and Drug Administration",
      url: "https://www.fda.gov/food/food-allergies/faster-act-sesame-ninth-major-food-allergen",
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
    "how-to-take-orders-on-whatsapp",
    "whatsapp-chatbot-for-ecommerce",
    "whatsapp-follow-up-messages",
    "whatsapp-chatbot-for-hotels",
    "whatsapp-ordering-for-restaurants-india",
    "whatsapp-auto-reply",
  ],
};
