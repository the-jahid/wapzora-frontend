import type { Post } from "./types";

export const whatsappFollowUpMessages: Post = {
  slug: "whatsapp-follow-up-messages",
  title: "WhatsApp follow-up messages: 26 templates, timing rules and automation",
  seoTitle: "WhatsApp Follow-Up Messages: 26 Templates",
  description:
    "26 WhatsApp follow-up message templates for clients who went quiet, quotations, payments and reviews, plus when to send them and how to automate them.",
  section: "Sales",
  keywords: [
    "whatsapp follow up message",
    "whatsapp follow up message template",
    "whatsapp follow up automation",
    "whatsapp business follow up message",
    "whatsapp lead follow up",
    "follow up message after no response",
    "follow up message to customer",
    "payment follow up message whatsapp",
    "quotation follow up message",
    "sales follow up message",
    "follow up message to client",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Lead management", sameAs: "https://en.wikipedia.org/wiki/Lead_management" },
  ],
  published: "2026-12-16",
  updated: "2026-12-28",
  answer:
    "A good WhatsApp follow-up is short, personal and specific. Mention what the customer asked about, add something useful (an answer, a photo, a deadline) and end with one easy question. Send it after a natural pause, usually the next day, stop after one or two tries, and only message people who contacted you or agreed to hear from you.",
  takeaways: [
    "Follow up for a reason: an unanswered question, a quote, an unfinished order, a payment or a recent purchase.",
    "One or two follow-ups are usually enough. Respect anyone who asks you to stop.",
    "WhatsApp's Business Messaging Policy requires opt-in before you contact people, and customers can block or report your business.",
    "WhatsApp has tested a monthly limit on messages that get no reply, so ignored follow-ups can count against you.",
    "Wapzora can read your chats, draft personal follow-ups from rules you write and let you preview them before anything is sent.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is a WhatsApp follow-up message?" },
    {
      type: "p",
      text: "A follow-up message restarts a conversation that stopped. The customer asked for a price and went quiet, received a quote, started an order or bought something last week. A good follow-up helps them take the next step. A bad one feels like spam.",
    },
    {
      type: "p",
      text: "Many sales depend on the follow-up. Customers get busy, compare options or simply forget. A friendly message at the right moment brings many of them back.",
    },

    { type: "h2", id: "rules", text: "WhatsApp rules to know before you follow up" },
    {
      type: "p",
      text: "WhatsApp is stricter than email about unwanted messages. Keep these rules in mind:",
    },
    {
      type: "ul",
      items: [
        "**Get opt-in first.** The [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/), which covers both the WhatsApp Business app and the API, says you may only contact people who gave you their phone number or username and agreed to receive messages from you. The safest follow-ups continue conversations that customers started.",
        "**Respect every stop request.** The policy requires you to honor requests to block, stop or opt out of your messages, including requests made outside WhatsApp.",
        "**People can block or report you.** Too many blocks and reports put your account at risk.",
        "**Unanswered messages may be capped.** In October 2025, WhatsApp began [testing a monthly limit](https://techcrunch.com/2025/10/17/whatsapp-will-curb-the-number-of-messages-people-and-businesses-can-send-without-a-response/) on messages that people and businesses send to others without getting a response. The app warns you before you reach it.",
        "**On the WhatsApp Business Platform (API),** you can send free-form messages only within 24 hours of the customer's last message. After that, you need an approved message template.",
      ],
    },

    { type: "h2", id: "timing", text: "When to send a follow-up message" },
    {
      type: "table",
      caption: "Follow-up timing by situation",
      head: ["Situation", "When to follow up", "Maximum follow-ups"],
      rows: [
        ["Asked about a product and stopped replying", "The next day", "1–2"],
        ["Received a quote or price list", "2–3 days later", "2"],
        ["Started an order but didn't confirm", "A few hours later, the same day", "1"],
        ["Payment due", "On the due date, then 3 days later", "2"],
        ["After delivery or pickup", "2–3 days later", "1"],
        ["Upcoming appointment", "The day before", "1"],
        ["Past customer who went quiet", "When you have something relevant, such as new stock", "1 every few months"],
      ],
    },
    {
      type: "p",
      text: "Treat these as starting points. Follow up sooner on urgent purchases, such as same-day flowers or food, and later on big decisions, such as furniture or courses. Send during business hours in the customer's time zone.",
    },

    { type: "h2", id: "templates", text: "20 WhatsApp follow-up message templates" },
    {
      type: "p",
      text: "Replace the text in [brackets] and adjust the tone to your brand. Each template mentions what the customer was interested in and ends with one easy question.",
    },
    { type: "h3", text: "When a customer stops replying" },
    {
      type: "templates",
      items: [
        {
          label: "Gentle check-in",
          text: "Hi [Name], just checking in about the [product] you asked about. Do you have any other questions I can answer?",
        },
        {
          label: "New information",
          text: "Hi [Name], good news: the [product] is back in stock in [size or color]. Would you like me to reserve one for you?",
        },
        {
          label: "Offer a choice",
          text: "Hi [Name], are you still thinking about the [product]? I can also suggest something similar within your budget. Shall I send a few options?",
        },
        {
          label: "Close the loop",
          text: "Hi [Name], I don't want to fill up your chats, so this is my last message about the [product]. If you'd like it later, just reply here. Have a great day!",
        },
      ],
    },
    { type: "h3", text: "After sending a quote" },
    {
      type: "templates",
      items: [
        {
          label: "Quote reminder",
          text: "Hi [Name], did you get a chance to look at the quote for [service]? Happy to adjust it if you need a different [quantity or option].",
        },
        {
          label: "Deadline",
          text: "Hi [Name], the price in your quote is valid until [date]. Would you like to go ahead so I can book your [date or slot]?",
        },
        {
          label: "Answer a concern",
          text: "Hi [Name], many customers ask about [common concern] before booking. [Short answer]. Is anything else holding you back?",
        },
      ],
    },
    { type: "h3", text: "Unfinished orders" },
    {
      type: "templates",
      items: [
        {
          label: "Missing details",
          text: "Hi [Name], your order for [item] is almost done. I just need your [delivery address, size or pickup time] to confirm it.",
        },
        {
          label: "Cart reminder",
          text: "Hi [Name], you left [items] in your cart. They're still available. Shall I confirm the order for [pickup or delivery]?",
        },
        {
          label: "Last chance",
          text: "Hi [Name], we can still have your [item] ready by [time] if you confirm in the next [hour]. Shall I go ahead?",
        },
      ],
    },
    { type: "h3", text: "Payments" },
    {
      type: "templates",
      items: [
        {
          label: "Friendly reminder",
          text: "Hi [Name], a quick reminder that the payment of [amount] for order [number] is due today. You can pay by [method]. Thank you!",
        },
        {
          label: "Overdue",
          text: "Hi [Name], we haven't received the payment for order [number] yet. Could you let me know when to expect it, or whether you need another way to pay?",
        },
      ],
    },
    { type: "h3", text: "After the sale" },
    {
      type: "templates",
      items: [
        {
          label: "Delivery check",
          text: "Hi [Name], your [item] should have arrived. Is everything as you expected?",
        },
        {
          label: "Review request",
          text: "Hi [Name], thanks again for choosing [Business name]! Would you mind leaving a quick review? [review link] It helps other customers find us.",
        },
        {
          label: "Care tip",
          text: "Hi [Name], a tip for your new [product]: [care tip]. Enjoy it!",
        },
        {
          label: "Reorder",
          text: "Hi [Name], it's been about [time] since your last [product] order. Would you like the same again this week?",
        },
      ],
    },
    { type: "h3", text: "Appointments" },
    {
      type: "templates",
      items: [
        {
          label: "Appointment reminder",
          text: "Hi [Name], see you tomorrow at [time] for your [service] at [address]. Reply 1 to confirm or 2 to reschedule.",
        },
        {
          label: "Missed appointment",
          text: "Hi [Name], we missed you today. Would you like to book a new time this week?",
        },
      ],
    },
    { type: "h3", text: "Win back past customers" },
    {
      type: "templates",
      items: [
        {
          label: "New arrivals",
          text: "Hi [Name], new [products] just arrived in the style you bought last time. Would you like to see photos? Reply STOP if you'd rather not get updates.",
        },
        {
          label: "Seasonal",
          text: "Hi [Name], [season or holiday] is coming up. Last year you ordered [product]. Shall I save one for you again? Reply STOP if you'd rather not get these messages.",
        },
      ],
    },

    { type: "h2", id: "payment-quotation", text: "Payment and quotation follow-up messages, from polite to firm" },
    {
      type: "p",
      text: "Unpaid invoices and unanswered quotations are the two follow-ups people put off the longest. The trick is to change the message each time, instead of sending “any update?” three times. These six continue where the templates above stop:",
    },
    { type: "h3", text: "Quotation follow-up: day 2, day 5 and day 10" },
    {
      type: "templates",
      items: [
        {
          label: "Quotation, day 2",
          text: "Hi [Name], I sent the quotation for [service] on [day]. Is there anything in it you'd like me to explain or change?",
        },
        {
          label: "Quotation, day 5",
          text: "Hi [Name], to help you compare: our price for [service] includes [item 1], [item 2] and [item 3]. Would a smaller option at [amount] suit you better?",
        },
        {
          label: "Quotation, day 10",
          text: "Hi [Name], I'll close this quotation on [date] so I can plan the team's week. If you still want to go ahead, just reply YES. If not, no problem at all.",
        },
      ],
    },
    { type: "h3", text: "Payment follow-up: before, on and after the due date" },
    {
      type: "templates",
      items: [
        {
          label: "Before the due date",
          text: "Hi [Name], a heads-up that invoice [number] for [amount] is due on [date]. Here are the payment details: [details]. Thanks!",
        },
        {
          label: "One week late",
          text: "Hi [Name], invoice [number] for [amount] was due on [date], and we haven't seen the payment yet. If you've already paid, could you send me the receipt? If not, what day works for you?",
        },
        {
          label: "Final reminder",
          text: "Hi [Name], invoice [number] is now [number] days late. Please pay [amount] by [date], or call me on [phone] today so we can agree on a plan.",
        },
      ],
    },
    {
      type: "p",
      text: "Send payment messages privately, never in a group, and stick to facts: invoice, amount, date. Many countries have rules against pressuring people over debts, so if a polite reminder and a call don't work, move the conversation off WhatsApp.",
    },

    { type: "h2", id: "write", text: "How to write follow-ups that get replies" },
    {
      type: "ul",
      items: [
        "**Lead with their interest, not your sale.** “The yellow dress you liked” beats “Our summer collection.”",
        "**Add something new.** Back in stock, a photo, an answer or a deadline. Don't just repeat your last message.",
        "**Ask one easy question.** “Shall I reserve it?” gets more replies than “Let me know.”",
        "**Keep it short.** Two or three lines that fit on a phone screen.",
        "**Use their name and their language.** A follow-up in the customer's language feels personal, not automated.",
        "**Make stopping easy.** For updates and offers, add a line such as “Reply STOP to opt out.”",
      ],
    },

    { type: "h2", id: "automate", text: "How to automate WhatsApp follow-ups" },
    {
      type: "p",
      text: "Manual follow-ups break down once you have more than a few chats a day. You forget who asked what, and the right moment passes. Automation fixes the timing, as long as each message still reads like a person wrote it.",
    },
    {
      type: "p",
      text: "**Follow-ups** in Wapzora reads your recent WhatsApp chats, decides who needs a follow-up based on rules you write in plain words, and drafts a personal message for each customer from what they actually discussed.",
    },
    {
      type: "ol",
      items: [
        "Open **Follow-ups** and choose the WhatsApp number to check.",
        "Write your **Follow-up rules**: who should get a follow-up, when, and what to say.",
        "Choose how often to check chats under **Check chats every**.",
        "Run a **Preview**. The agent reads your chats and drafts messages, but nothing is sent.",
        "Edit the drafts and send them one by one, or turn on **Send follow-ups automatically**.",
      ],
    },
    {
      type: "templates",
      items: [
        {
          label: "Example follow-up rules",
          text: "Follow up with customers who asked about a price or a product but didn't order. Wait one day. Mention the product they asked about and ask whether they'd like to order or have any questions. Don't follow up with customers who said no, complained or already ordered.",
        },
      ],
    },
    {
      type: "p",
      text: "Built-in safeguards keep automation polite. Wapzora sends at most one follow-up per customer message and never repeats it. It skips closed chats, groups and chats where you've paused the AI, and it respects customers who ask not to be contacted.",
    },
    {
      type: "note",
      title: "Start in preview mode",
      text: "Leave automatic sending off for the first week. Review the drafts, adjust your rules, then switch it on once the drafts read the way you would write them.",
    },
    {
      type: "p",
      text: "Follow-ups work best alongside an agent that answers questions and takes orders in the first place. See [how to take orders on WhatsApp](/blog/how-to-take-orders-on-whatsapp) and [how to set up WhatsApp auto replies](/blog/whatsapp-auto-reply).",
    },
  ],
  faqs: [
    {
      question: "How long should I wait before following up on WhatsApp?",
      answer:
        "Usually one day after a product question, two or three days after a quote, and a few hours after an unfinished order. Follow up faster on urgent purchases and give big decisions more time.",
    },
    {
      question: "How many follow-up messages are too many?",
      answer:
        "In most situations, stop after one or two follow-ups without a reply. Every ignored message risks a block or a report, and WhatsApp has tested monthly limits on messages that get no response.",
    },
    {
      question: "Is it allowed to send follow-up messages on WhatsApp?",
      answer:
        "Yes, when the person gave you their number and agreed to hear from you, as the WhatsApp Business Messaging Policy requires. Continuing a conversation the customer started is the safest kind of follow-up. Stop as soon as someone asks you to.",
    },
    {
      question: "What should I send when a customer doesn't reply?",
      answer:
        "Send one short message that mentions what they asked about, adds something useful and ends with an easy question. If they still don't reply, send a polite last message saying you won't message again, and leave the door open.",
    },
    {
      question: "Can I automate WhatsApp follow-ups without the API?",
      answer:
        "Yes. Wapzora connects to your WhatsApp number as a linked device and can draft or send follow-ups from rules you write. On the WhatsApp Business Platform (API), follow-ups sent more than 24 hours after the customer's last message must use approved templates.",
    },
    {
      question: "What's the difference between a follow-up and a broadcast?",
      answer:
        "A follow-up is a personal message to one customer about their own conversation. A broadcast sends the same message to many contacts at once. Broadcasts suit announcements to customers who opted in; follow-ups work better for closing a specific sale.",
    },
    {
      question: "How do I write a payment follow-up message on WhatsApp?",
      answer:
        "Name the invoice, the amount and the due date, say how to pay, and ask one question. For example: “Hi [Name], invoice [number] for [amount] was due on [date]. Have you had a chance to pay it, or is there a day that suits you better?”",
    },
    {
      question: "How do I follow up after sending a quotation?",
      answer:
        "Wait about two days, then ask whether anything needs explaining or changing. If there's no answer, send one message that adds something new, such as what's included or a smaller option, and one final message with a closing date. Three messages in ten days is enough.",
    },
  ],
  sources: [
    {
      title: "WhatsApp Business Messaging Policy",
      publisher: "WhatsApp",
      url: "https://whatsappbusiness.com/policy/",
    },
    {
      title: "WhatsApp will curb the number of messages people and businesses can send without a response",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/2025/10/17/whatsapp-will-curb-the-number-of-messages-people-and-businesses-can-send-without-a-response/",
    },
  ],
  related: [
    "how-to-take-orders-on-whatsapp",
    "whatsapp-auto-reply",
    "how-to-create-a-whatsapp-chatbot",
    "whatsapp-chatbot-for-car-dealerships",
    "whatsapp-chatbot-for-travel-agency",
    "whatsapp-chatbot-for-insurance-agents",
  ],
};
