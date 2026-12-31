import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Bot, BookOpen, Clock3, MessagesSquare, Plus, ShoppingBag, Smartphone, Sparkles } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { SALES_WHATSAPP_URL, WhatsAppGlyph } from "@/components/nav/supportWhatsApp";
import { siteConfig } from "@/lib/site";
import { LandingHero } from "../LandingHero";
import { BusinessExamples, TimeCalculator } from "../LandingTools";
import { landingDescription, landingTitle, questions, whatIsWapzora } from "../landing-content";
import { SiteFooter } from "../SiteFooter";
import { organization, organizationRef, website, websiteRef } from "../structured-data";
import styles from "../landing.module.css";
import paper from "../paper.module.css";

const { name, url } = siteConfig;
const shareImage = {
  url: new URL("/landing/whatsapp-ai-chatbot.jpg", url).href,
  width: 1200,
  height: 630,
  alt: "Wapzora WhatsApp AI chatbot for business",
};

export const metadata: Metadata = {
  title: { absolute: landingTitle },
  description: landingDescription,
  alternates: { canonical: url },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: {
    type: "website",
    siteName: name,
    url,
    title: landingTitle,
    description: landingDescription,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: landingTitle,
    description: landingDescription,
    images: [shareImage],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    website,
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      name: landingTitle,
      description: landingDescription,
      url,
      inLanguage: "en",
      isPartOf: websiteRef,
      about: organizationRef,
      image: shareImage.url,
      mainEntity: {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        serviceType: "WhatsApp AI chatbot for sales and customer support",
        description: landingDescription,
        provider: organizationRef,
        url,
        // Wapzora is free (owner, 16 December 2026). Update this if pricing changes.
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      },
      hasPart: questions.map(({ id, question, answer }) => ({
        "@type": "Question",
        "@id": `${url}#${id}`,
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const steps = [
  {
    icon: BookOpen,
    title: "Add your business details",
    body: "Upload your catalog, paste your FAQs or add your return policy to a knowledge base.",
  },
  {
    icon: Bot,
    title: "Set up your AI agent",
    body: "In Chat Agents, connect the knowledge base and tell your agent how to reply and when to alert your team.",
  },
  {
    icon: Smartphone,
    title: "Connect WhatsApp",
    body: "Link your WhatsApp number with a QR code or pairing code. Assign it to your agent and check that the agent is active.",
  },
];

export default function Home() {
  return (
    <div className={styles.page} id="top">
      <link rel="describedby" type="text/plain" href="/llms.txt" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <main>
        <LandingHero />
        <section className={styles.whatIs} id="what-is-wapzora">
          <h2>
            What is <em>Wapzora?</em>
          </h2>
          <div>
            <p>{whatIsWapzora}</p>
            <Link href="/about">
              More about Wapzora <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
        <BusinessExamples />
        <section className={`${paper.panel} ${paper.dots} ${styles.steps}`} id="how-it-works">
          <h2>
            How to automate <em>WhatsApp replies</em>
          </h2>
          <div className={styles.stepList}>
            {steps.map(({ icon: Icon, title, body }, index) => (
              <article key={title}>
                <div className={`${paper.tile} ${styles.stepIcon}`}>
                  <Icon size={30} />
                  <span>{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <Link href="/dashboard/chat" prefetch={false} className={styles.primary}>
            Build your agent <ArrowUpRight size={19} />
          </Link>
        </section>
        <TimeCalculator />
        <section className={styles.faq} id="faq">
          <h2>
            Frequently asked <em>questions</em>
          </h2>
          <div>
            {questions.map(({ id, question, answer }) => (
              <details key={id}>
                <summary>
                  {question}
                  <Plus size={20} />
                </summary>
                <p id={id}>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className={`${paper.panel} ${styles.closing}`}>
          {[MessagesSquare, ShoppingBag, Clock3, Sparkles].map((Icon, index) => (
            <div key={index} className={`${paper.tile} ${styles.floating}`} aria-hidden="true">
              <Icon strokeWidth={1.8} />
            </div>
          ))}
          <div className={`${paper.tile} ${styles.closingMark}`} aria-hidden="true">
            <BrandMark />
          </div>
          <h2>
            Ready for your <em>first chat?</em>
          </h2>
          <Link href="/dashboard/chat" prefetch={false} className={styles.primary}>
            Get started free <ArrowUpRight size={19} />
          </Link>
        </section>
      </main>
      <SiteFooter onLanding />
      <a
        className={styles.whatsappTab}
        href={SALES_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp: +880 1639-726992"
      >
        <WhatsAppGlyph size={22} />
        <span>Chat on WhatsApp</span>
      </a>
    </div>
  );
}
