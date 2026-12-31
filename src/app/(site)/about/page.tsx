import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";
import { SUPPORT_WHATSAPP_URL } from "@/components/nav/supportWhatsApp";
import type { Block } from "@/content/blog";
import { siteConfig } from "@/lib/site";
import { BlogHeader } from "../../blog/BlogHeader";
import { PostBody } from "../../blog/PostBody";
import { PageIntro, TilesArt } from "../../PageIntro";
import { SiteCta } from "../../SiteCta";
import intro from "../../page-intro.module.css";
import styles from "../../blog/blog.module.css";
import { landingUpdated, whatIsWapzora } from "../../landing-content";
import { SiteFooter } from "../../SiteFooter";
import { aboutUrl, organization, organizationRef, website, websiteRef } from "../../structured-data";

const { name, url } = siteConfig;
const title = "What Is Wapzora? The Free WhatsApp AI Chatbot Maker";
const description =
  "Wapzora is a free, no-code AI chatbot maker for WhatsApp. See what it does, how it connects to your number, what it costs and how to reach the team.";
const shareImage = {
  url: new URL("/landing/whatsapp-ai-chatbot.jpg", url).href,
  width: 1200,
  height: 630,
  alt: "Wapzora WhatsApp AI chatbot for business",
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: aboutUrl },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: { type: "website", siteName: name, url: aboutUrl, title, description, images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    website,
    {
      "@type": "AboutPage",
      "@id": aboutUrl,
      url: aboutUrl,
      name: title,
      description,
      inLanguage: "en",
      dateModified: landingUpdated,
      isPartOf: websiteRef,
      about: organizationRef,
      mainEntity: organizationRef,
      breadcrumb: { "@id": `${aboutUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${aboutUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: url },
        { "@type": "ListItem", position: 2, name: "What is Wapzora?", item: aboutUrl },
      ],
    },
  ],
};

const body: Block[] = [
  {
    type: "table",
    caption: "Wapzora at a glance",
    head: ["Question", "Answer"],
    rows: [
      ["What it is", "A web app for building an AI chatbot that answers WhatsApp messages"],
      ["Who it's for", "Small businesses that sell to customers or support them on WhatsApp"],
      ["Price", "Free"],
      ["Coding", "None"],
      ["Meta API key", "Not needed"],
      ["WhatsApp number", "The WhatsApp or WhatsApp Business number you already use"],
      ["Reply language", "The language of the customer's latest message, unless you choose one"],
      ["Website", "wapzora.com"],
    ],
  },
  { type: "h2", id: "what-it-does", text: "What does Wapzora do?" },
  {
    type: "ul",
    items: [
      "**Answers questions.** Your agent replies using the catalog, prices, FAQs and policies you add to its knowledge base.",
      "**Takes orders.** It collects the details you ask for, such as item, quantity and pickup time, and saves each order in your dashboard.",
      "**Follows up.** It drafts messages for customers who went quiet. You can review each one or turn on automatic sending.",
      "**Hands over to a person.** You choose when it alerts your team, and you can pause AI replies in any chat.",
      "**Understands photos and voice messages.** It can read a photo or transcribe a voice message, then reply in text.",
    ],
  },
  { type: "h2", id: "how-it-connects", text: "How does Wapzora connect to WhatsApp?" },
  {
    type: "p",
    text: "Through **Linked devices**, the same WhatsApp feature that WhatsApp Web uses. You scan a QR code or enter a pairing code, then assign the number to your agent. There's no Meta API key, no API application and no new number, and you keep using WhatsApp on your phone. Open WhatsApp on that phone at least every two weeks, because WhatsApp logs out linked devices after 14 days without use.",
  },
  {
    type: "p",
    text: "For the full setup, see [how to create a WhatsApp chatbot](/blog/how-to-create-a-whatsapp-chatbot).",
  },
  { type: "h2", id: "price", text: "Is Wapzora free?" },
  {
    type: "p",
    text: "Yes. You can create an account, build an agent and connect your WhatsApp number for free. You can also try the [interactive demo](/#demo) without signing up.",
  },
  { type: "h2", id: "whatsapp-and-meta", text: "Is Wapzora part of WhatsApp or Meta?" },
  {
    type: "p",
    text: "No. Wapzora is an independent product that works with WhatsApp. WhatsApp and Meta don't make or endorse it.",
  },
  { type: "h2", id: "similar-names", text: "Is Wapzora the same as Zapora or WPZora?" },
  {
    type: "p",
    text: "No. The names look alike, but they're separate. Zapora makes WhatsApp links and QR codes, and WPZora is a WordPress site. Wapzora is the AI chatbot maker at wapzora.com.",
  },
  { type: "h2", id: "contact", text: "How do I contact Wapzora?" },
  {
    type: "p",
    text: `Message the team [on WhatsApp](${SUPPORT_WHATSAPP_URL}) at +880 1639-726992.`,
  },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <BlogHeader />
      <main>
        <article>
          <PageIntro icon={<BrandMark />} art={<TilesArt />}>
            <nav className={intro.breadcrumb} aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
              </ol>
            </nav>
            <header>
              <h1>
                What is <em>Wapzora?</em>
              </h1>
              <p className={intro.lead}>{whatIsWapzora}</p>
            </header>
          </PageIntro>
          <div className={`${styles.article} ${styles.about}`}>
            <div className={styles.prose}>
              <PostBody blocks={body} />
            </div>
            <SiteCta
              title="Put an AI agent on your WhatsApp number"
              text="Add your business details, link your number and test your agent with a real question."
              start="Get started free"
              demo="Try the demo"
            />
          </div>
        </article>
      </main>
      <div className={styles.footerSpace}>
        <SiteFooter />
      </div>
    </div>
  );
}
