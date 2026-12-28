import type { Post } from "./types";

export const whatsappChatbotForCaFirms: Post = {
  slug: "whatsapp-chatbot-for-ca-firms",
  lang: "en-IN",
  title: "AI for CA firms in India: a free WhatsApp chatbot for client queries, with ICAI rules in mind",
  seoTitle: "AI for CA Firms: Free WhatsApp Chatbot (India)",
  description:
    "How CA firms in India use AI on WhatsApp to answer client queries from tax rule PDFs, send ITR reminders and document lists, and what ICAI rules say.",
  section: "CA firms",
  keywords: [
    "whatsapp chatbot for ca firms",
    "ai for ca firms",
    "ai automation for ca firms",
    "ai tools for chartered accountants",
    "best ai tools for chartered accountants in india",
    "ai for chartered accountants",
    "ai for tax professionals india",
    "chatbot for income tax",
    "ai tools for ca firms",
    "how can ca firms answer client queries from pdfs",
    "itr filing reminder message to clients",
    "how can ai help accountants",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
    {
      name: "Institute of Chartered Accountants of India",
      sameAs: "https://en.wikipedia.org/wiki/Institute_of_Chartered_Accountants_of_India",
    },
    { name: "Income tax in India", sameAs: "https://en.wikipedia.org/wiki/Income_tax_in_India" },
  ],
  published: "2026-12-20",
  updated: "2026-12-28",
  answer:
    "A WhatsApp chatbot for CA firms answers the questions clients repeat: due dates, documents needed, office timings and how to send files. It collects query details and calls a CA for anything that needs judgement. It doesn't compute tax, ask for OTPs or go looking for clients. Wapzora, a free, no-code AI chatbot maker for WhatsApp, links to your firm's number in about a minute.",
  takeaways: [
    "Most client messages are the same few questions. They pile up around the 11th, the 20th and 31 July, exactly when your team is busiest.",
    "ICAI's new Code of Ethics, in force since 1 April 2026, eases advertising rules but still bars soliciting clients. Use a chatbot to answer people who contact you, not to broadcast.",
    "Never ask for passwords or OTPs on WhatsApp. The Income Tax Department says it never asks for them, and neither should your firm.",
    "“AI tools for chartered accountants” covers two things: AI that helps your team work, and AI that answers your clients. This guide is about the second.",
    "Wapzora is fully free and answers only from the documents you upload.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is a WhatsApp chatbot for CA firms?" },
    {
      type: "p",
      text: "It's a first-level assistant on your firm's WhatsApp. It tells a client which documents to send for an ITR, when GSTR-3B is due, whether you're open on Saturday, and where to upload files. When a message says “notice aaya hai”, it collects the basics and alerts you. Your advice stays with you.",
    },
    {
      type: "p",
      text: "It suits practising CAs, small and mid-size firms, tax consultants, GST practitioners and accounting or bookkeeping offices.",
    },

    { type: "h2", id: "two-kinds", text: "AI for CA firms: two different jobs" },
    {
      type: "table",
      caption: "AI tools for chartered accountants, by what they do",
      head: ["Point", "AI for your team", "AI for your clients on WhatsApp"],
      rows: [
        ["Used for", "Drafting replies, summarising notices, checking data", "Due dates, document lists, timings, taking queries"],
        ["Examples", "ChatGPT, Claude, Gemini, features in your tax software", "Wapzora"],
        ["Who reads the output", "A CA, before it's used", "The client, immediately"],
        ["Main risk", "Wrong sections or made-up case law", "Sounding like professional advice"],
        ["Control", "Verify every reference", "Answer only from approved documents"],
      ],
    },

    { type: "h2", id: "icai", text: "What ICAI's rules mean for a WhatsApp chatbot" },
    {
      type: "p",
      text: "ICAI approved changes to its advertisement and website guidelines in December 2025, and the [new Code of Ethics applies from 1 April 2026](https://www.icai.org/post/prc-icai-press-release-12-12-2025). Firms can present themselves more openly, and “push” communication is allowed for services that aren't exclusive to CAs, such as accounting and consultancy. [One thing hasn't changed](https://taxroutine.com/icai-revised-advertising-guidelines/): a CA may not solicit clients or professional work, directly or indirectly.",
    },
    {
      type: "table",
      caption: "A cautious reading for WhatsApp",
      head: ["Usually fine", "Avoid, or ask ICAI first"],
      rows: [
        ["Answering someone who messages the firm", "Messaging people who never contacted you"],
        ["Telling existing clients about their own filings", "Broadcasting about audit or other reserved services"],
        ["Stating services, timings and address factually", "“Best CA in [city]”, comparisons or fee offers"],
        ["Sharing a document checklist on request", "Client testimonials and star ratings"],
      ],
    },
    {
      type: "p",
      text: "This is our reading, not a ruling. The rules on messaging apps are still being interpreted, so check the current Code or write to ICAI's Ethical Standards Board before any campaign.",
    },

    { type: "h2", id: "due-dates", text: "Due dates the chatbot can answer" },
    {
      type: "table",
      caption: "Common dates to put in your knowledge base",
      head: ["Filing", "Usual date", "Note"],
      rows: [
        ["GSTR-1, monthly filers", "11th of the next month", "Different for QRMP taxpayers"],
        ["GSTR-3B, monthly filers", "20th of the next month", "QRMP dates depend on the state"],
        ["ITR-1 and ITR-2", "31 July", "For individuals without business income"],
        ["ITR-3 and ITR-4, no audit", "31 August", "Moved from 31 July in 2026"],
        ["Belated or revised return for AY 2026-27", "31 December 2026", "Late fee may apply"],
      ],
    },
    {
      type: "p",
      text: "The income tax dates follow the [2026 season's deadlines](https://www.canrgc.com/slug-itr-3-itr-4-due-date-2026-31-august/) and a [CA portal's calendar](https://taxclue.in/guide/income-tax-due-dates). Extensions happen often. Name one person to update the file every month, because the chatbot repeats whatever the file says.",
    },

    { type: "h2", id: "what-it-does", text: "What to automate, and what to keep" },
    {
      type: "table",
      caption: "Tasks in a CA office",
      head: ["Task", "Who handles it", "Wapzora feature"],
      rows: [
        ["Due dates, timings, services, address", "Chatbot, from your file", "Knowledge Base"],
        ["Document checklist for ITR, GST or a loan", "Chatbot sends the PDF", "Images & Files"],
        ["Link to your secure upload folder", "Chatbot sends it", "Send Text"],
        ["New enquiry from someone who wrote to you", "Chatbot collects, a CA calls back", "Take Order"],
        ["Client promised a document and forgot", "Draft prepared, you approve", "Follow-ups"],
        ["Notices, scrutiny, refunds, tax planning", "A CA, alerted at once", "Human Intervention"],
        ["Tax computation and choice of regime", "A CA, always", "Not for the chatbot"],
      ],
    },

    { type: "h2", id: "tax-rule-pdfs", text: "How CA firms can answer client queries from tax rule PDFs" },
    {
      type: "p",
      text: "“Chat with PDF” tools let you ask questions about a circular or a rule book yourself. A WhatsApp chatbot goes one step further: it reads the PDFs you approve and answers your clients from them. The risk is that a rule quoted without context sounds like advice, so prepare the files first:",
    },
    {
      type: "ol",
      items: [
        "**Don't upload the whole Act.** Clients don't ask about section numbers, and the chatbot may quote an old proviso. Upload short notes your firm wrote from the rules.",
        "**One topic per file:** TDS on rent, GST registration limits, advance tax dates, documents for ITR. Short files give more accurate answers.",
        "**Write it as questions and answers,** in the words clients use: “Do I need GST for a tuition class?”",
        "**Put the year and your review date at the top,** such as “AY 2026-27, checked by [CA name] on [date]”, and replace the file when the rule changes.",
        "**End each answer with a handoff.** “This is general information. For your case, [CA name] will call you.”",
        "**Test with 20 old client messages** before you switch it on, and fix the file where the answer is wrong.",
      ],
    },
    {
      type: "table",
      caption: "Which PDFs to upload, and which to keep out",
      head: ["Upload", "Keep out"],
      rows: [
        ["Your own notes on common rules", "Bare Acts and full rule books"],
        ["Due date calendar for the year", "Old circulars that were replaced"],
        ["Document checklists", "Any client's returns, Form 16 or bank statements"],
        ["Fees and services, if your firm shares them on request", "Internal working papers"],
      ],
    },

    { type: "h2", id: "never", text: "What it must never do" },
    {
      type: "ul",
      items: [
        "**Ask for a password, OTP or DSC.** The Income Tax Department has repeated that it [never asks for OTPs, passwords or confidential details](https://www.tribuneindia.com/news/business/income-tax-department-cautions-taxpayers-against-rise-in-fake-emails-sms-scams) by email, SMS or phone. If your firm asks on WhatsApp, you train clients to trust scammers.",
        "**Calculate tax or say “new regime is better for you”.** That depends on facts it doesn't have.",
        "**Explain a notice.** It asks for the section, date and due date, and calls you.",
        "**Promise a refund** or when it will arrive.",
        "**Share one client's information** with a family member, partner or employee who writes in.",
        "**Contact people on its own.** It replies; it doesn't prospect.",
      ],
    },
    {
      type: "note",
      title: "Add this answer for scam messages",
      text: "“Please don't click the link or share any OTP. Send me a screenshot, and our CA will check it on the income tax portal and tell you if it's genuine.” Fake notice messages rise every filing season, and clients will thank you for a quick reply.",
    },

    { type: "h2", id: "setup", text: "How to set up the chatbot for your firm, free" },
    {
      type: "p",
      text: "[Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. It uses your firm's existing number, with no API or new SIM. Linking takes about a minute; writing good answers takes an hour.",
    },
    { type: "h3", text: "Step 1: Write a question and answer file" },
    {
      type: "p",
      text: "Scroll through last July's chats and copy the 30 questions clients asked most. Answer each in two lines. Add the due date table, document lists by type of client, your timings and how files should be sent. Don't include any client's name or data.",
    },
    { type: "h3", text: "Step 2: Create the agent" },
    {
      type: "p",
      text: "Upload the file under **Knowledge Base** as Word, PDF or text. Put checklists under **Images & Files**. Create an agent under **Chat Agents**, connect the knowledge base and paste this prompt:",
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for a CA firm",
          text: "You are the WhatsApp assistant for [firm name], Chartered Accountants, [city]. You help people who message the firm with due dates, document lists, office timings, services and how to send files. Use only the knowledge base. Reply politely and briefly, in the language the person uses. You are not a CA: don't give tax advice, calculate tax, suggest a regime or ITR form, interpret a notice, or promise refunds or outcomes. Describe services factually; never say we're the best, compare us with others or offer fee discounts. Never ask for passwords, OTPs, DSC, bank PINs or Aadhaar. Ask people to upload documents through our secure link. Don't share any client's information or confirm whether someone is a client. If they mention a notice, summons, scrutiny, demand, penalty, search or a deadline today, call a CA immediately.",
        },
      ],
    },
    { type: "h3", text: "Step 3: Collect queries properly" },
    {
      type: "p",
      text: "Under **Take Order**, which also works for requests, turn on **Enable order taking** and add your number under **Order alerts on WhatsApp**:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instructions for client queries",
          text: "Save queries that need a CA. Collect the person's name, whether they're an individual, proprietor, partnership or company, what it's about (ITR, GST, TDS, audit, notice, registration or other), any deadline, city, and a good time to call. For a notice, also ask for the section, the date on it and the reply date. Don't collect PAN, Aadhaar, passwords or documents here. Repeat the summary and ask for a YES. Say a CA will reply within [time].",
        },
      ],
    },
    { type: "h3", text: "Step 4: Link and test" },
    {
      type: "p",
      text: "Scan the QR code under **Phone Numbers** from **Linked devices** in WhatsApp. Then test: “mera tax kitna banega?”, “here is my password”, “I got a notice u/s 143(2)”, “send me my brother's ITR”. The right response to all four is a polite refusal or a call to you.",
    },
    {
      type: "note",
      title: "Confidentiality first",
      text: "Keep client files in your own folder or portal, not in the knowledge base. Decide who in the office can open the conversations. Also use WhatsApp on the firm's phone at least once every [14 days](https://faq.whatsapp.com/647349420360876), so the link stays active.",
    },

    { type: "h2", id: "messages", text: "WhatsApp messages for a CA office" },
    {
      type: "templates",
      items: [
        {
          label: "Greeting",
          text: "Namaste, you've reached [firm name], Chartered Accountants, [city]. How can we help: a filing, a document list or a notice? Please don't share passwords or OTPs here.",
        },
        {
          label: "Documents for ITR",
          text: "Hello [name], for your ITR please upload these here: [secure link]\n• Form 16 or income details\n• Bank interest certificates\n• Capital gains statement, if any\n• Proof of deductions you want to claim\n\nPlease send them by [date], so there's time to check.",
        },
        {
          label: "GST data reminder to a client",
          text: "Hello [name], to file your GSTR-1 by the 11th, we need the sales data for [month] by [date]. If there were no sales, please tell us that too.",
        },
        {
          label: "Notice received",
          text: "Thank you for telling us, [name]. Please send a clear photo of all pages through [secure link] and don't reply to the notice yet. [CA name] will call you today.",
        },
        {
          label: "Return filed",
          text: "Your ITR for AY [year] has been filed, [name]. Acknowledgement no. [number]. Please complete the e-verification; the steps are in this PDF. Call us if you need help.",
        },
        {
          label: "Follow-up rule",
          text: "Follow up with existing clients who said in the chat that they'd send a document and haven't, after 3 days. Mention which document and the filing date. One message. Don't write to people who aren't clients, and don't promote services.",
        },
      ],
    },
    {
      type: "p",
      text: "You approve each follow-up before it goes. Wapzora doesn't send bulk reminders to your full client list. For a few dozen clients, save these as quick replies in the WhatsApp Business app.",
    },

    { type: "h2", id: "itr-reminders", text: "ITR filing reminder messages to clients" },
    {
      type: "p",
      text: "Send these only to existing clients, one at a time or as saved quick replies:",
    },
    {
      type: "templates",
      items: [
        {
          label: "First reminder",
          text: "Hello [name], the due date for your ITR is [date]. We still need [documents]. If you upload them by [date], we'll have time to check for deductions.",
        },
        {
          label: "One week left",
          text: "Hello [name], one week left for your ITR. Pending from your side: [documents]. Filing late can mean a fee and interest, so please send them by [day].",
        },
        {
          label: "Last two days",
          text: "Hello [name], your ITR isn't filed yet because we're missing [document]. Please call [number] today. The due date is [date].",
        },
        {
          label: "Missed the date",
          text: "Hello [name], the due date has passed, but a belated return may still be possible until [date]. [CA name] can tell you the late fee for your case. When can we call?",
        },
        {
          label: "GST return",
          text: "Hello [name], GSTR-3B for [month] is due on [date]. Please confirm sales, purchases and ITC data by [date]. If there was no business, reply NIL.",
        },
      ],
    },

    { type: "h2", id: "options", text: "Options and cost for a CA firm" },
    {
      type: "table",
      caption: "Ways to handle client messages",
      head: ["Option", "Cost", "Good for", "Watch out for"],
      rows: [
        ["WhatsApp Business app", "Free", "Away message and quick replies", "Someone must still reply"],
        ["Practice management software", "Subscription", "Tasks, due dates, client portal", "Clients still message on WhatsApp"],
        [
          "WhatsApp API with a provider",
          "Monthly plan, plus ₹0.115 per utility message before GST",
          "Automatic reminders to hundreds of clients",
          "Template approval, and replies charged after 1,000 a month",
        ],
        ["Wapzora", "Free", "Answering clients and collecting queries", "Not for bulk reminders"],
      ],
    },
    {
      type: "p",
      text: "Rates are from [Meta's India rate card](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing). Wapzora links like WhatsApp Web and isn't part of Meta's official API.",
    },
  ],
  faqs: [
    {
      question: "Which is the best AI tool for chartered accountants in India?",
      answer:
        "It depends on the job. For drafting and research, CAs use assistants such as ChatGPT, Claude or Gemini and check every reference. For answering clients on WhatsApp, Wapzora is free and replies only from your firm's own documents. Neither replaces your review.",
    },
    {
      question: "Can a CA firm use a WhatsApp chatbot under ICAI rules?",
      answer:
        "We know of no ICAI rule against answering people who contact your firm with a chatbot, as long as replies are factual and confidential. Soliciting clients is still barred, so don't use it for broadcasts to strangers. Check the Code in force since 1 April 2026, or ask ICAI, if you're unsure.",
    },
    {
      question: "Is there a free AI chatbot for CA firms?",
      answer:
        "Yes. Wapzora is fully free and needs no code. Upload your FAQ file, link the firm's WhatsApp number in about a minute, and it answers due date and document questions.",
    },
    {
      question: "Can the chatbot calculate income tax for clients?",
      answer:
        "It shouldn't. Tax depends on income, deductions and regime, and a wrong figure in writing from your number is your problem. Let it collect the details and pass them to a CA.",
    },
    {
      question: "Will AI replace chartered accountants?",
      answer:
        "A chatbot replaces the repeated typing: dates, lists and timings. Judgement, signing responsibility and the client's trust stay with the CA. Firms that answer quickly get more time for advisory work.",
    },
    {
      question: "Is it safe to share documents with a chatbot on WhatsApp?",
      answer:
        "Ask clients to upload documents through your own secure link instead. The chatbot can send that link. Never collect passwords, OTPs or DSC files in a chat, whether a person or a bot is replying.",
    },
    {
      question: "How can CA firms use AI to answer client queries from tax rule PDFs?",
      answer:
        "Write short question-and-answer notes from the rules, one topic per PDF, with the assessment year and a review date. Upload them to the chatbot's knowledge base, so clients get those answers on WhatsApp, and hand anything specific to a CA. Uploading the full Act gives long, risky answers.",
    },
    {
      question: "How do I write an ITR filing reminder message to clients?",
      answer:
        "Give the due date, list exactly which documents are missing and set your own earlier deadline. For example: “Hello [name], your ITR is due on [date]. We still need Form 16 and the bank interest certificate. Please upload them by [date].”",
    },
  ],
  sources: [
    {
      title: "ICAI press release, 12 December 2025: Code of Ethics amendments on advertising",
      publisher: "The Institute of Chartered Accountants of India",
      url: "https://www.icai.org/post/prc-icai-press-release-12-12-2025",
    },
    {
      title: "ICAI advertising guidelines for CA firms: what you can and cannot do in 2026",
      publisher: "TaxRoutine",
      url: "https://taxroutine.com/icai-revised-advertising-guidelines/",
    },
    {
      title: "Income Tax Department cautions taxpayers against rise in fake emails, SMS scams",
      publisher: "The Tribune",
      url: "https://www.tribuneindia.com/news/business/income-tax-department-cautions-taxpayers-against-rise-in-fake-emails-sms-scams",
    },
    {
      title: "ITR due date 2026: why the deadline for ITR-3 and ITR-4 is 31 August",
      publisher: "Neha R Gupta & Co.",
      url: "https://www.canrgc.com/slug-itr-3-itr-4-due-date-2026-31-august/",
    },
    { title: "Income tax due dates", publisher: "TaxClue", url: "https://taxclue.in/guide/income-tax-due-dates" },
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
  related: ["whatsapp-chatbot-for-coaching-institutes", "whatsapp-chatbot-for-real-estate-india", "whatsapp-auto-reply"],
};
