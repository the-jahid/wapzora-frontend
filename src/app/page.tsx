import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Bot, BookOpen, Plus, Smartphone } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { SUPPORT_WHATSAPP_URL } from "@/components/nav/supportWhatsApp";
import { siteConfig } from "@/lib/site";
import { LandingHero } from "./LandingHero";
import { BusinessExamples, TimeCalculator } from "./LandingTools";
import { landingDescription, landingTitle, questions } from "./landing-content";
import styles from "./landing.module.css";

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

const publisher = { "@id": `${url}#organization` };
const website = { "@id": `${url}#website` };
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      ...publisher,
      name,
      url,
      logo: new URL("/brand/icon-512.png", url).href,
    },
    { "@type": "WebSite", ...website, name, url, publisher, inLanguage: "en" },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      name: landingTitle,
      description: landingDescription,
      url,
      inLanguage: "en",
      isPartOf: website,
      image: shareImage.url,
      mainEntity: {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        serviceType: "WhatsApp AI chatbot for sales and customer support",
        description: landingDescription,
        provider: publisher,
        url,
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
        <BusinessExamples />
        <section className={styles.steps} id="how-it-works">
          <h2>
            How to automate <em>WhatsApp replies</em>
          </h2>
          <div className={styles.stepList}>
            {steps.map(({ icon: Icon, title, body }, index) => (
              <article key={title}>
                <div className={styles.stepIcon}>
                  <Icon size={25} />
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
        <section className={styles.closing}>
          <h2>
            Ready for your <em>first chat?</em>
          </h2>
          <Link href="/dashboard/chat" prefetch={false} className={styles.primary}>
            Get started free <ArrowUpRight size={19} />
          </Link>
        </section>
      </main>
      <footer className={styles.footer}>
        <div>
          <a href="#top" className={`${styles.brand} notranslate`}>
            <span>
              <BrandMark />
            </span>
            Wapzora
          </a>
          <span>© {new Date().getFullYear()} Wapzora</span>
        </div>
        <nav aria-label="Product">
          <h3>Product</h3>
          <a href="#demo">Interactive demo</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <nav aria-label="Resources">
          <h3>Resources</h3>
          <a href="#use-cases">Starter prompts</a>
          <a href="#calculator">Time calculator</a>
          <a href="#faq">FAQ</a>
        </nav>
        <nav aria-label="Get started">
          <h3>Get started</h3>
          <Link href="/dashboard" prefetch={false}>Log in</Link>
          <Link href="/dashboard/chat" prefetch={false}>Create an agent</Link>
          <a href={SUPPORT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            WhatsApp support <ArrowUpRight size={15} />
          </a>
        </nav>
      </footer>
    </div>
  );
}
