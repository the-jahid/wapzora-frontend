import type { Post } from "./types";

export const whatsappChatbotForCoachingInstitutes: Post = {
  slug: "whatsapp-chatbot-for-coaching-institutes",
  lang: "en-IN",
  title: "WhatsApp chatbot for coaching institutes in India: answer every admission enquiry, free",
  seoTitle: "WhatsApp Chatbot for Coaching Institutes (Free)",
  description:
    "A free WhatsApp chatbot for coaching institutes in India answers fee and batch questions and books demo classes. Plus profile descriptions to copy.",
  section: "Coaching institutes",
  keywords: [
    "whatsapp chatbot for coaching institutes",
    "whatsapp automation for coaching institutes",
    "whatsapp chatbot for education",
    "ai chatbot for coaching",
    "chatbot for coaching classes",
    "ai chatbot for college enquiry",
    "whatsapp chatbot for tuition classes",
    "free whatsapp chatbot india",
    "whatsapp business description for coaching classes",
    "ai chatbot for college enquiry system",
    "best ai chatbot for coaching",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://en.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://en.wikipedia.org/wiki/Chatbot" },
    { name: "Tutoring", sameAs: "https://en.wikipedia.org/wiki/Tutoring" },
    { name: "Education in India", sameAs: "https://en.wikipedia.org/wiki/Education_in_India" },
  ],
  published: "2026-12-20",
  updated: "2026-12-28",
  answer:
    "A WhatsApp chatbot for coaching institutes replies to parents and students about fees, batches, subjects and demo classes at any hour, saves each enquiry and calls a counsellor when needed. With Wapzora, a free, no-code AI chatbot maker for WhatsApp, you upload your fee chart and timetable, link the number parents already use, and start in about a minute. It needs no API and charges nothing per message.",
  takeaways: [
    "27% of students in India took private coaching in the 2025 government survey, and 30.7% in cities. Parents compare several institutes on WhatsApp before they visit one.",
    "The chatbot should answer fees, timings and syllabus, and book demo requests. Counsellors should handle scholarships, refunds and worried parents.",
    "Never let it promise ranks or marks. Government guidelines bar guaranteed selection, false success rates and fake “limited seats”.",
    "Batch groups stay calm: in a group, Wapzora replies only when someone tags your number.",
    "Wapzora is fully free and works on your existing WhatsApp number, in English, Hindi, Hinglish and other Indian languages.",
  ],
  body: [
    { type: "h2", id: "what-is", text: "What is a WhatsApp chatbot for coaching institutes?" },
    {
      type: "p",
      text: "It's an AI assistant on your institute's WhatsApp number. A parent writes “Class 11 PCM ka fees kitna hai? evening batch chahiye”, and it answers from your own fee chart, asks one useful question and offers a demo class. It understands typed messages, voice notes and Hinglish.",
    },
    {
      type: "p",
      text: "It suits JEE and NEET centres, board-exam coaching, home tuitions, spoken English, computer classes, banking and SSC coaching, and online teachers.",
    },

    { type: "h2", id: "why", text: "Why institutes lose admissions on WhatsApp" },
    {
      type: "p",
      text: "Demand isn't the problem. The government's [education survey of 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2160863) found that 27% of all students were taking or had taken private coaching that year: 30.7% in urban areas and 25.5% in rural ones. The problem is timing. Parents message after work, when your front desk has gone home, and teachers can't reply from inside a class.",
    },
    {
      type: "ul",
      items: [
        "**Night enquiries wait till morning.** By then the parent has spoken to another institute.",
        "**The same five questions** eat the counsellor's day: fees, timings, faculty, results, location.",
        "**Enquiries get lost** between the owner's phone, the front desk and the Instagram inbox.",
        "**Nobody follows up** after the demo class.",
      ],
    },

    { type: "h2", id: "what-it-does", text: "What the chatbot does for a coaching institute" },
    {
      type: "table",
      caption: "Coaching institute tasks and who should handle them",
      head: ["Task", "What happens", "Wapzora feature"],
      rows: [
        ["Fees, instalments, batches, syllabus", "Answered from your documents", "Knowledge Base"],
        ["Brochure and timetable", "PDF sent in the chat", "Images & Files"],
        ["Demo class request", "Name, class, subject and time saved for you to confirm", "Take Order"],
        ["Alert to the counsellor", "Each request arrives on their WhatsApp", "Order alerts on WhatsApp"],
        ["Voice notes from parents", "Understood and answered in text", "Reply to voice messages"],
        ["Questions in batch groups", "Answered only when your number is tagged", "Groups"],
        ["Parents who asked and went quiet", "A personal follow-up drafted for your approval", "Follow-ups"],
        ["Refunds, scholarships, complaints, stress", "Passed to a person", "Human Intervention"],
      ],
    },

    { type: "h2", id: "example", text: "What a late-night enquiry looks like" },
    {
      type: "templates",
      items: [
        { label: "Parent, 9:40 pm", text: "Sir NEET ka batch kab start hoga? Beti 11th mein hai. Fees bhi bata dijiye" },
        {
          label: "Chatbot, a few seconds later",
          text: "Namaste! Class 11 NEET batch 5 April se start hai, Mon-Sat, 4 to 7 pm. Fees ₹85,000 per year hai, 3 instalments mein de sakte hain. Kya aap ek free demo class book karna chahenge? Saturday 4 pm ya Sunday 11 am?",
        },
      ],
    },
    {
      type: "p",
      text: "The dates and fees are made up here. Yours come from the file you upload, and if an answer isn't in it, the chatbot says a counsellor will confirm.",
    },

    { type: "h2", id: "rules", text: "What your chatbot must never say" },
    {
      type: "p",
      text: "Coaching claims are watched closely in India, and a chatbot's message is still your institute's message.",
    },
    {
      type: "table",
      caption: "Indian rules to build into the chatbot",
      head: ["Rule", "What to tell the chatbot"],
      rows: [
        ["No guaranteed rank, selection or marks", "Talk about teaching, tests and faculty, never results to expect"],
        ["No false urgency", "Say “limited seats” only if the knowledge base gives a number"],
        ["Testimonials need written consent, taken after the result", "Don't share a student's name, photo or marks"],
        ["Coaching centres shouldn't enrol students below 16", "Ask the class first; pass younger students to a counsellor"],
        ["Leaving midway: pro rata refund within 10 days", "Share your refund rule; a person handles the request"],
      ],
    },
    {
      type: "p",
      text: "The first three come from the [consumer authority's coaching advertisement guidelines](https://pib.gov.in/PressReleasePage.aspx?PRID=2073013), the last two from the [Education Ministry's 2024 guidelines](https://www.businesstoday.in/india/story/education-ministry-issues-new-rules-for-coaching-centres-orders-no-enrolment-of-students-below-16-414059-2024-01-19), which states put into effect. For children's data, collect only a name, class and parent's number.",
    },

    { type: "h2", id: "setup", text: "How to set up a free WhatsApp chatbot for your institute" },
    {
      type: "p",
      text: "[Wapzora](/) is a free, no-code AI chatbot maker for WhatsApp. Linking the number takes about a minute. Plan half an hour to prepare good information.",
    },
    { type: "h3", text: "Step 1: Collect your information" },
    {
      type: "ul",
      items: [
        "**Courses:** class, exam, subjects, board, medium and duration.",
        "**Batches:** start date, days, timings and whether seats are open.",
        "**Fees:** total, instalments, registration, what's included, and the refund rule.",
        "**Faculty and facilities:** qualifications, test series, library, doubt sessions, hostel help.",
        "**Location:** address, landmark, map link and nearest metro or bus stop.",
      ],
    },
    { type: "h3", text: "Step 2: Create the agent" },
    {
      type: "p",
      text: "Upload the file under **Knowledge Base** as PDF, Word or CSV, and add the brochure under **Images & Files**. Open **Chat Agents**, create an agent, connect the knowledge base and paste this:",
    },
    {
      type: "templates",
      items: [
        {
          label: "System prompt for a coaching institute in India",
          text: "You are the WhatsApp assistant for [institute], a coaching institute in [area, city] for [exams and classes]. Help parents and students with courses, fees, batches, demo classes and location. Use only the knowledge base. Reply in the language they write in, including Hindi and Hinglish, politely and in two to four short sentences. First find out the class, the exam or subject, and the preferred timing, one question at a time. Then offer a demo class. Never promise ranks, marks or selection, never invent success rates, and never say seats are limited unless the knowledge base gives a number. Don't offer discounts. Don't share any student's marks, attendance or fees. For refunds, scholarships, complaints, students below 16 or anyone who sounds distressed, call a counsellor.",
        },
      ],
    },
    { type: "h3", text: "Step 3: Save demo class requests" },
    {
      type: "p",
      text: "In the agent, open **Take Order**, turn on **Enable order taking**, paste the instructions and add the counsellor's number under **Order alerts on WhatsApp**. Requests then collect under **Orders**, where you can add notes and export a CSV.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instructions for demo class requests",
          text: "Save each demo class or admission request as an order. Collect the student's name, class, exam or subject, preferred batch time, the parent's name and phone number, and two possible demo times. Repeat the details and ask them to reply YES. Say a counsellor will confirm the time on WhatsApp. Don't ask for Aadhaar, photos, documents or payment.",
        },
      ],
    },
    { type: "h3", text: "Step 4: Link your number and test" },
    {
      type: "p",
      text: "Add your number under **Phone Numbers** and scan the QR code from **Linked devices** in WhatsApp. Before you announce it, ask it the hard questions: “selection guarantee hai kya?”, “fees kam ho sakti hai?”, “my son's marks?”. It should decline all three politely.",
    },
    {
      type: "note",
      title: "Keep the phone in use",
      text: "The chatbot replies even when the office phone is off. But WhatsApp logs out linked devices when the main phone isn't used for [more than 14 days](https://faq.whatsapp.com/647349420360876), so open WhatsApp on it during long holidays.",
    },

    { type: "h2", id: "messages", text: "Ready messages for admissions" },
    {
      type: "templates",
      items: [
        {
          label: "Greeting",
          text: "Namaste! Welcome to [institute]. Which class is the student in, and which exam or subject do you need? I'll share batches, fees and the next demo class.",
        },
        {
          label: "Demo confirmed by the counsellor",
          text: "Hello [name], [student]'s demo class is confirmed for [day] at [time], Room [number]. Address: [link]. Please bring a notebook. See you there!",
        },
        {
          label: "After the demo",
          text: "Hello [name], how did [student] find the demo class? If you'd like to continue, the [time] batch starts on [date]. I'm happy to answer any question.",
        },
        {
          label: "Follow-up rule",
          text: "Follow up once, 2 days after the chat, with parents who asked about fees or batches and didn't book a demo. Mention the class and exam they asked about and the next demo date. No discounts and no pressure. Skip anyone who joined, said no or asked us to stop.",
        },
      ],
    },

    { type: "h2", id: "business-description", text: "WhatsApp Business description for coaching classes: 5 samples" },
    {
      type: "p",
      text: "Parents open your profile before they trust you with a fee payment. Write what you teach, which classes, which area and what to message. Each sample is under 256 characters, well inside the [512-character limit](https://developers.facebook.com/docs/whatsapp/cloud-api/reference/business-profiles/) Meta documents for its platform.",
    },
    {
      type: "templates",
      items: [
        {
          label: "JEE and NEET coaching",
          text: "[Institute name], [area], [city]. JEE and NEET coaching for Class 11, 12 and droppers. Weekly tests and doubt classes. Message the student's class and target exam for fees and a free demo.",
        },
        {
          label: "Tuition classes",
          text: "[Class name]: Maths and Science tuition for Class [8 to 10], CBSE and [state] board, in [area]. Batches of [number]. Message the class and board to know timings and fees.",
        },
        {
          label: "Government exam coaching",
          text: "[Institute name] prepares students for [SSC, banking, railway] exams in Hindi and English. Morning and evening batches, mock tests every week. Message DEMO for the next free class.",
        },
        {
          label: "Spoken English",
          text: "[Centre name], [city]. Spoken English and interview practice for students and working people. 1-hour batches, morning and evening. Message us for a free level check.",
        },
        {
          label: "Computer classes",
          text: "[Centre name] teaches Tally, Excel, basic computer and [course] in [area]. Practical classes with a certificate. Message the course name for fees and the next batch.",
        },
      ],
    },
    {
      type: "p",
      text: "Don't write “100% selection” or “Rank 1 guaranteed” here. The profile is advertising too, so the rules on misleading claims above apply. More samples for schools and tutors are in our [education guide](/blog/whatsapp-chatbot-for-education).",
    },

    { type: "h2", id: "options", text: "What it costs: your options in India" },
    {
      type: "table",
      caption: "Ways to handle admission enquiries on WhatsApp",
      head: ["Option", "Cost", "Good for", "Watch out for"],
      rows: [
        ["WhatsApp Business app", "Free", "Greeting, away message, quick replies", "Can't answer a question it wasn't given"],
        [
          "WhatsApp API with a provider",
          "Monthly plan, plus ₹0.8631 per marketing and ₹0.115 per utility message, before GST",
          "Fee reminders and notices to thousands of parents",
          "Replies also cost ₹0.115 each after 1,000 a month",
        ],
        ["Education CRM", "Subscription", "Several branches, telecallers, reports", "Takes days to set up and train"],
        ["Wapzora", "Free", "Enquiries, demo requests and follow-ups", "Not for bulk announcements"],
      ],
    },
    {
      type: "p",
      text: "The message rates are from [Meta's India rate card](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing). Wapzora links like WhatsApp Web and isn't part of Meta's official API, so use it to answer people who message you, not for mass messages.",
    },
    {
      type: "p",
      text: "Running a school or an online academy? Our general [chatbot guide for education](/blog/whatsapp-chatbot-for-education) covers those too.",
    },
  ],
  faqs: [
    {
      question: "How can a coaching institute automate WhatsApp for free?",
      answer:
        "Link a free AI chatbot such as Wapzora to your existing number. Upload your fee chart and batch details, paste a prompt, and it answers enquiries, saves demo requests and drafts follow-ups. It takes about a minute to link and needs no API or coding.",
    },
    {
      question: "Which is the best WhatsApp chatbot for coaching institutes in India?",
      answer:
        "The best one answers from your own fees and batches, speaks the parent's language, saves demo requests and never promises results. Wapzora does this free on your current number. If you must send notices to thousands of parents, you'll also need a provider on the official API.",
    },
    {
      question: "Can the chatbot reply in Hindi, Tamil, Marathi or Bengali?",
      answer:
        "Yes. Wapzora replies in the language of the latest message by default, including Hinglish. You can keep your fee chart in English. Test a few questions in your local language before you go live.",
    },
    {
      question: "Can the chatbot send fee reminders to all parents?",
      answer:
        "No. Wapzora replies to people who message you and drafts follow-ups for recent chats. It doesn't read your fee register or send bulk reminders. Use quick replies in the WhatsApp Business app for a small list, or an API provider for a large one.",
    },
    {
      question: "Will the chatbot disturb our batch groups?",
      answer:
        "No. Group replies are off until you turn them on for a group, and even then it answers only when someone tags your number or replies to its message.",
    },
    {
      question: "Can the chatbot take admissions and fees on its own?",
      answer:
        "It collects the request; your team confirms the seat, checks documents and takes the fee. That keeps wrong commitments and fake payment screenshots out of the process.",
    },
    {
      question: "Can I use an AI chatbot for college enquiry on WhatsApp?",
      answer:
        "Yes. Upload the prospectus, fee structure, eligibility and last dates, and the chatbot answers enquiries from those files on your college's WhatsApp number. It can also save each applicant's name, course and marks for the admission cell. Seat allotment and fee payment should stay with your staff.",
    },
    {
      question: "What is a good WhatsApp Business description for coaching classes?",
      answer:
        "One that names the subjects, classes, board or exam, and your area, then tells parents what to send. For example: “Maths and Science tuition for Class 8 to 10, CBSE, in [area]. Small batches. Message the class to know timings and fees.”",
    },
  ],
  sources: [
    {
      title: "Comprehensive Modular Survey: Education, 2025",
      publisher: "Press Information Bureau, Government of India",
      url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2160863",
    },
    {
      title: "Guidelines for “Prevention of Misleading Advertisement in Coaching Sector”",
      publisher: "Press Information Bureau, Government of India",
      url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2073013",
    },
    {
      title: "Education ministry issues new rules for coaching centres",
      publisher: "Business Today",
      url: "https://www.businesstoday.in/india/story/education-ministry-issues-new-rules-for-coaching-centres-orders-no-enrolment-of-students-below-16-414059-2024-01-19",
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
    {
      title: "WhatsApp business profiles reference",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/docs/whatsapp/cloud-api/reference/business-profiles/",
    },
  ],
  related: ["whatsapp-chatbot-for-education", "whatsapp-chatbot-for-ca-firms", "whatsapp-follow-up-messages"],
};
