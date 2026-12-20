import type { Post } from "./types";

export const paymentReminderMessage: Post = {
  slug: "payment-reminder-message",
  lang: "en-IN",
  title: "Payment reminder messages to customers: 25 WhatsApp samples in English and Hinglish",
  seoTitle: "Payment Reminder Message: 25 WhatsApp Samples",
  description:
    "25 polite payment reminder messages in English and Hinglish: before the due date, overdue, final notice and udhaar, plus the 45-day MSME rule explained.",
  section: "Payments",
  keywords: [
    "payment reminder message",
    "payment reminder message to customer",
    "whatsapp payment reminder message",
    "reminder message for payment",
    "payment reminder message in hinglish",
    "overdue payment reminder message",
    "polite payment reminder message",
    "msme 45 days payment rule",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Unified Payments Interface", sameAs: "https://en.wikipedia.org/wiki/Unified_Payments_Interface" },
    { name: "Invoice", sameAs: "https://en.wikipedia.org/wiki/Invoice" },
    {
      name: "Ministry of Micro, Small and Medium Enterprises",
      sameAs: "https://en.wikipedia.org/wiki/Ministry_of_Micro,_Small_and_Medium_Enterprises",
    },
  ],
  published: "2026-12-20",
  updated: "2026-12-20",
  answer:
    "A polite payment reminder message names the customer, the invoice number, the amount, the due date and how to pay. For example: “Hello [name], a reminder that invoice [number] for ₹[amount] is due on [date]. You can pay by UPI to [UPI ID]. If you've already paid, please share the UTR. Thank you!” Send it 3 days before the due date, on the day, and 3, 7 and 15 days after.",
  takeaways: [
    "Every reminder needs five things: name, invoice or bill number, amount, due date and one way to pay.",
    "Ask “have you already paid?” before you ask for money. It keeps the relationship safe and often gets you the UTR.",
    "If you're a Udyam-registered micro or small manufacturer or service provider, buyers must pay within 45 days at most. Late payers owe compound interest at three times the RBI's Bank Rate.",
    "Confirm money in your own bank or UPI app, never from a screenshot.",
    "Wapzora is a free, no-code AI chatbot maker for WhatsApp. It answers “please send the bill again” instantly and drafts follow-ups you can approve.",
  ],
  body: [
    { type: "h2", id: "when-to-send", text: "When to send a payment reminder" },
    {
      type: "table",
      caption: "A reminder schedule that stays polite",
      head: ["Day", "Tone", "Sample to use"],
      rows: [
        ["3 days before the due date", "Helpful", "1 to 4"],
        ["Due date", "Direct", "5 to 7"],
        ["3 to 7 days late", "Friendly, assume they forgot", "8 to 12"],
        ["15 days late or more", "Firm, with a date", "13 to 16"],
        ["30 days late", "Phone call first, then a written notice", "16"],
      ],
    },
    {
      type: "p",
      text: "Send reminders in working hours, and always to the person, never in a group. Call before you send anything that sounds like a final notice.",
    },

    { type: "h2", id: "before-due", text: "Payment reminder messages before the due date" },
    {
      type: "templates",
      items: [
        {
          label: "1. Simple and polite",
          text: "Hello [name], a quick reminder that invoice [number] for ₹[amount] is due on [date]. UPI: [UPI ID]. Please let me know if you need the bill again. Thank you!",
        },
        {
          label: "2. With bank details",
          text: "Dear [name], invoice [number] dated [date] for ₹[amount] is due on [due date].\nBank: [bank]\nA/c: [number]\nIFSC: [code]\n\nPlease mention the invoice number in the remarks.",
        },
        {
          label: "3. Service about to renew",
          text: "Hello [name], your [service] renews on [date]. The amount is ₹[amount]. Pay here to continue without a break: [payment link]. Want to change the plan? Just reply.",
        },
        {
          label: "4. Balance before delivery",
          text: "Hi [name], your order of [item] is ready. Advance received: ₹[amount]. Balance: ₹[amount]. Please pay before [date] and I'll send it the same day.",
        },
      ],
    },

    { type: "h2", id: "due-today", text: "Messages for the due date" },
    {
      type: "templates",
      items: [
        {
          label: "5. Due today",
          text: "Hello [name], invoice [number] for ₹[amount] is due today. You can pay by UPI to [UPI ID]. Please share the UTR once it's done. Thank you.",
        },
        {
          label: "6. EMI or instalment",
          text: "Hi [name], instalment [number] of [total] for [item], ₹[amount], is due today. Remaining after this payment: ₹[balance]. Pay here: [link].",
        },
        {
          label: "7. Short version",
          text: "Reminder: ₹[amount] due today for bill [number]. UPI [UPI ID]. Already paid? Please ignore this message.",
        },
      ],
    },

    { type: "h2", id: "overdue", text: "Overdue payment reminder messages" },
    {
      type: "templates",
      items: [
        {
          label: "8. First overdue reminder",
          text: "Hello [name], I couldn't find the payment for invoice [number], ₹[amount], which was due on [date]. If you've already paid, please send me the UTR so I can update our record. If not, could you do it today?",
        },
        {
          label: "9. Ask for a date",
          text: "Hi [name], ₹[amount] against invoice [number] is still pending. By which date can I expect it? I'll note it down and won't disturb you before that.",
        },
        {
          label: "10. Offer part payment",
          text: "Hello [name], I understand cash flow can be tight. Could you pay ₹[part amount] now and the balance by [date]? That would help us both close invoice [number].",
        },
        {
          label: "11. Check for a problem",
          text: "Hi [name], invoice [number] is [number] days overdue. Was there any issue with the goods or the bill? If something needs correcting, tell me and I'll sort it out first.",
        },
        {
          label: "12. To the accounts team",
          text: "Dear [name], please find invoice [number] for ₹[amount], due on [date], attached again with PO [number] and the delivery challan. Kindly confirm the payment date. Please tell me if you need any other document.",
        },
      ],
    },

    { type: "h2", id: "final-notice", text: "Firm reminders and final notice" },
    {
      type: "templates",
      items: [
        {
          label: "13. Second overdue reminder",
          text: "Dear [name], invoice [number] for ₹[amount] is now [number] days overdue, and I haven't received a reply to my last message. Please make the payment by [date] or call me on [phone].",
        },
        {
          label: "14. Pausing further supply",
          text: "Dear [name], ₹[amount] is pending across invoices [numbers]. We value your business, but I can send the next order only after this is cleared. Can you arrange it by [date]?",
        },
        {
          label: "15. MSME reminder",
          text: "Dear [name], we are a Udyam-registered [micro/small] enterprise, registration no. [number]. Invoice [number] for ₹[amount] was accepted on [date] and is past the period allowed under Section 15 of the MSMED Act, 2006. Please release the payment by [date].",
        },
        {
          label: "16. Final notice",
          text: "Dear [name], this is our final reminder for invoice [number], ₹[amount], due on [date]. If we don't receive the payment or a written reply by [date], we will have to begin formal recovery. I'd much rather settle this with you directly. Please call me on [phone].",
        },
      ],
    },

    { type: "h2", id: "hinglish", text: "Payment reminder messages in Hinglish" },
    {
      type: "p",
      text: "Many customers reply faster to a message in the language you use at the counter.",
    },
    {
      type: "templates",
      items: [
        {
          label: "17. Polite reminder",
          text: "Namaste [name] ji, bill no. [number] ka ₹[amount] [date] ko due hai. UPI: [UPI ID]. Dhanyavaad!",
        },
        {
          label: "18. Payment is late",
          text: "Namaste [name] ji, ₹[amount] ka payment abhi tak nahi aaya hai. Agar aapne bhej diya hai to UTR bhej dijiye. Nahi to kripya aaj kar dijiye.",
        },
        {
          label: "19. Udhaar at a local shop",
          text: "Namaste [name] ji, dukaan ka hisaab ₹[amount] baaki hai, [date] se. Jab bhi aana ho to le aaiyega, ya UPI kar dijiye: [UPI ID]. Hisaab ki photo bhej raha hoon.",
        },
        {
          label: "20. Asking for a date",
          text: "[name] ji, ₹[amount] ka payment kab tak ho jayega? Ek date bata dijiye, main usi din yaad dila doonga.",
        },
        {
          label: "21. Before the next order",
          text: "[name] ji, pichhle bill ka ₹[amount] clear ho jaye to naya maal aaj hi nikal doonga. Kya aaj payment ho sakta hai?",
        },
      ],
    },

    { type: "h2", id: "after-payment", text: "Messages after the customer pays" },
    {
      type: "templates",
      items: [
        {
          label: "22. Payment received",
          text: "Received ₹[amount] against invoice [number] on [date]. Your account is clear. Thank you for the timely payment, [name]!",
        },
        {
          label: "23. Part payment received",
          text: "Received ₹[amount] today, thank you. The balance on invoice [number] is ₹[balance], due by [date] as we agreed.",
        },
        {
          label: "24. Payment not found",
          text: "Hi [name], thanks for the message. I can't see the amount in our account yet. Please send the UTR number, date and the bank you paid from, and I'll check again.",
        },
        {
          label: "25. Sorry, our mistake",
          text: "Apologies, [name]. You had already paid invoice [number] on [date]. I've corrected our record. Sorry for the trouble!",
        },
      ],
    },
    {
      type: "p",
      text: "Number 24 protects you. In September 2026, a man showed a jeweller in Kerala a [fake Google Pay screenshot and left with jewellery worth ₹16,000](https://www.onmanorama.com/news/kerala/2026/09/01/google-pay-scam-jewelry-theft-muvattupuzha.html). Look for the credit in your own app before you send goods or a receipt.",
    },

    { type: "h2", id: "msme-rule", text: "The 45-day MSME payment rule, in plain words" },
    {
      type: "p",
      text: "If a business buyer is late, the law may be on your side. The MSMED Act, 2006 sets a time limit for paying micro and small suppliers:",
    },
    {
      type: "table",
      caption: "What the MSMED Act gives a registered micro or small supplier",
      head: ["Point", "Rule"],
      rows: [
        ["No written agreement", "Payment is due within 15 days of accepting the goods or services"],
        ["Written agreement", "The agreed date, but never more than 45 days"],
        ["Interest on late payment", "Compound, monthly, at three times the RBI's Bank Rate"],
        ["Rate today", "Bank Rate is 6.25% since December 2026, so 18.75% a year"],
        ["Tax effect for the buyer", "The expense is allowed only when they actually pay you"],
      ],
    },
    {
      type: "p",
      text: "Example: ₹1,00,000 that stays unpaid for three months past the limit adds about ₹4,761 in interest at today's rate. The periods and interest are in [Sections 15 and 16](https://www.scconline.com/blog/post/2022/12/14/when-is-the-interest-rate-payable-under-section-16-of-the-msmed-act-2006-applicable/), and the Bank Rate comes from the [RBI's December 2026 policy](https://taxguru.in/rbi/rbi-raises-repo-rate-6-percent-december-2026-mpc-meeting.html). The tax rule, known as Section 43B(h), is [Section 37(2)(g) of the Income-tax Act, 2025](https://taxguru.in/income-tax/finance-ministry-clarifies-section-43bh-45-day-msme-payment-rule.html).",
    },
    {
      type: "note",
      title: "Retail and wholesale traders: read this first",
      text: "Traders can get Udyam registration, but mainly for bank lending. They [generally can't claim the delayed-payment protection](https://taxguru.in/corporate-law/udyam-registration-practical-lessons-common-errors-msme-benefits-section-43b.html), which is meant for manufacturers and service providers. Ask your CA before you send sample 15. New complaints are filed on the government's [MSME ODR portal](https://www.xflowpay.com/blog/msme-samadhaan-portal), which has replaced MSME Samadhaan for fresh cases.",
    },

    { type: "h2", id: "mistakes", text: "Mistakes that delay payment" },
    {
      type: "ul",
      items: [
        "**No invoice number.** The accounts person has to search, so it waits.",
        "**Three questions in one message.** Ask for the payment or the date, not both plus a new order.",
        "**Reminding in a group.** It embarrasses the customer and can end the relationship.",
        "**Threats in the first message.** Most late payments are forgotten, not refused.",
        "**Sending a QR code from an unknown number.** Customers are right to be careful. Use your usual business number.",
      ],
    },

    { type: "h2", id: "automate", text: "How to automate payment reminders on WhatsApp" },
    {
      type: "p",
      text: "Billing apps and official API providers can send reminders automatically from your ledger. On the API, each one is a utility message at [₹0.115 plus GST](/blog/whatsapp-api-pricing-india). That's worth it when you raise hundreds of invoices a month.",
    },
    {
      type: "p",
      text: "For the replies, a chatbot helps. [Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp that takes about a minute to link to your number. It can:",
    },
    {
      type: "ul",
      items: [
        "Share your UPI ID, bank details or payment link the moment someone asks.",
        "Collect the invoice number and UTR from a customer who says “payment done”, and alert you to check it.",
        "Prepare a follow-up for someone who promised a date in the chat. You approve it under **Follow-ups**.",
        "Call you when a customer disputes a bill or asks for more time.",
      ],
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for payment questions",
          text: "You help customers of [business] on WhatsApp with bills and payments. Share our UPI ID, bank details and payment steps only as written in the knowledge base. When someone says they've paid, thank them, collect the invoice number, amount, date and UTR, and say our team will confirm after checking the bank. Never confirm a payment yourself, never state how much a customer owes, and never offer a discount or extra time. Don't ask for a card number, OTP, UPI PIN or password. If a customer disputes a bill, is upset or wants more time, call a person. Reply in the customer's language, politely and briefly.",
        },
        {
          label: "Follow-up rule for promised payments",
          text: "Follow up with customers who promised to pay by a date in the chat and haven't confirmed, one day after that date. Mention the invoice number if it's in the chat and ask politely whether the payment is done. One message only. Don't follow up with anyone who has paid, raised a complaint or asked us to call.",
        },
      ],
    },
    {
      type: "p",
      text: "Wapzora doesn't read your Tally or khata, and it isn't meant for bulk reminders. Use it for the conversation, and keep the ledger as the record. Teach students? See the [fee reminder samples for tuition classes](/blog/whatsapp-message-for-tuition-classes).",
    },
  ],
  faqs: [
    {
      question: "How do I politely remind a customer about payment?",
      answer:
        "Name the invoice, amount and due date, give one way to pay, and add “if you've already paid, please share the UTR”. Keep it to two or three lines and avoid words like “immediately” in the first reminder.",
    },
    {
      question: "How do I write a payment reminder in Hinglish?",
      answer:
        "Try: “Namaste [name] ji, bill no. [number] ka ₹[amount] [date] ko due hai. UPI: [UPI ID]. Agar payment ho gaya hai to UTR bhej dijiye. Dhanyavaad!” Use “ji” and “kripya”, and avoid sounding like a recovery agent.",
    },
    {
      question: "How many payment reminders should I send?",
      answer:
        "Five is usually enough: 3 days before the due date, on the day, and 3, 7 and 15 days after. Call the customer before the final notice. Stop sending messages if they've given you a date, and follow up only after it passes.",
    },
    {
      question: "What is the 45-day payment rule for MSMEs?",
      answer:
        "Under the MSMED Act, buyers must pay registered micro and small suppliers by the agreed date, which can't be more than 45 days after acceptance, or within 15 days if nothing is agreed in writing. Late payments carry compound interest at three times the RBI's Bank Rate. Traders generally aren't covered.",
    },
    {
      question: "Can I charge interest on late payments?",
      answer:
        "Registered micro and small manufacturers and service providers can claim the interest set by the MSMED Act. Others can charge what the invoice or agreement says, so print your late-payment terms on every bill. Ask your CA about GST on that interest.",
    },
    {
      question: "Is it legal to send payment reminders on WhatsApp?",
      answer:
        "Yes, to your own customers about a real bill. Keep it private, polite and factual. Don't share the dues with other people, don't message at odd hours, and stop using WhatsApp if the customer asks you to contact them another way.",
    },
  ],
  sources: [
    {
      title: "When is the interest rate payable under Section 16 of the MSMED Act, 2006 applicable?",
      publisher: "SCC Online",
      url: "https://www.scconline.com/blog/post/2022/12/14/when-is-the-interest-rate-payable-under-section-16-of-the-msmed-act-2006-applicable/",
    },
    {
      title: "RBI raises repo rate to 6% in December 2026 MPC meeting (Bank Rate 6.25%)",
      publisher: "TaxGuru",
      url: "https://taxguru.in/rbi/rbi-raises-repo-rate-6-percent-december-2026-mpc-meeting.html",
    },
    {
      title: "Finance Ministry clarifies Section 43B(h) and the 45-day MSME payment rule",
      publisher: "TaxGuru",
      url: "https://taxguru.in/income-tax/finance-ministry-clarifies-section-43bh-45-day-msme-payment-rule.html",
    },
    {
      title: "Udyam registration: practical lessons, common errors and MSME benefits",
      publisher: "TaxGuru",
      url: "https://taxguru.in/corporate-law/udyam-registration-practical-lessons-common-errors-msme-benefits-section-43b.html",
    },
    {
      title: "MSME Samadhaan portal: where to file a delayed payment complaint now",
      publisher: "Xflow",
      url: "https://www.xflowpay.com/blog/msme-samadhaan-portal",
    },
    {
      title: "Flashing fake UPI screenshot, fraudster decamps with jewellery worth ₹16,000",
      publisher: "Onmanorama",
      url: "https://www.onmanorama.com/news/kerala/2026/09/01/google-pay-scam-jewelry-theft-muvattupuzha.html",
    },
  ],
  related: ["whatsapp-message-for-tuition-classes", "whatsapp-follow-up-messages", "greeting-message-for-customers"],
};
