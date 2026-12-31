import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock3, MessagesSquare, ShoppingBag, Sparkles } from "lucide-react";
import { getPost, isoDate, plainText, postPath, smart, type Post } from "@/content/blog";
import { getTool, toolPath, type Tool } from "@/content/tools";
import { siteConfig } from "@/lib/site";
import { BlogHeader } from "../../blog/BlogHeader";
import { Inline } from "../../blog/Inline";
import { PostBody } from "../../blog/PostBody";
import blog from "../../blog/blog.module.css";
import { PageIntro, TilesArt } from "../../PageIntro";
import { SiteCta } from "../../SiteCta";
import { SiteFooter } from "../../SiteFooter";
import intro from "../../page-intro.module.css";
import { organization, organizationRef, website, websiteRef } from "../../structured-data";
import { ToolCard, toolIcons } from "./ToolCard";
import styles from "./tools.module.css";

const { name, url } = siteConfig;
const toolsUrl = new URL("/tools", url).href;

function urls(tool: Tool) {
  const page = new URL(toolPath(tool.slug), url).href;
  return { page, cover: `${page}/cover.png` };
}

export function toolMetadata(slug: string): Metadata {
  const tool = getTool(slug);
  const { page, cover } = urls(tool);
  const title = smart(tool.seoTitle);
  const description = smart(tool.description);
  const image = { url: cover, width: 1200, height: 630, alt: smart(tool.title) };
  return {
    title,
    description,
    alternates: { canonical: page },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: { type: "website", siteName: name, url: page, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

function structuredData(tool: Tool) {
  const { page, cover } = urls(tool);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      website,
      {
        "@type": "WebPage",
        "@id": page,
        url: page,
        name: smart(tool.seoTitle),
        description: smart(tool.description),
        inLanguage: "en",
        dateModified: isoDate(tool.updated),
        isPartOf: websiteRef,
        primaryImageOfPage: { "@type": "ImageObject", url: cover, width: 1200, height: 630 },
        breadcrumb: { "@id": `${page}#breadcrumb` },
        mainEntity: { "@id": `${page}#app` },
      },
      {
        "@type": "WebApplication",
        "@id": `${page}#app`,
        name: smart(tool.name),
        url: page,
        description: smart(tool.description),
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
        publisher: organizationRef,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${page}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: url },
          { "@type": "ListItem", position: 2, name: "Free tools", item: toolsUrl },
          { "@type": "ListItem", position: 3, name: smart(tool.name), item: page },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${page}#faq`,
        isPartOf: { "@id": page },
        inLanguage: "en",
        mainEntity: tool.faqs.map((faq) => ({
          "@type": "Question",
          name: plainText(faq.question),
          acceptedAnswer: { "@type": "Answer", text: plainText(faq.answer) },
        })),
      },
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Wapzora's own pitch, under every tool. */
export function ToolsCta() {
  return (
    <SiteCta
      title="Let an AI agent answer your WhatsApp"
      text={`${name} replies to customers from your own prices and policies, takes orders in the chat and follows up. It’s free, and setup takes about a minute.`}
      start="Get started free"
      demo="Try the demo"
    />
  );
}

/** A free tool's page: the tool first, then how to use it, what to know and questions. */
export function ToolPage({ slug, children }: { slug: string; children: ReactNode }) {
  const tool = getTool(slug);
  const guides = tool.guides.map(getPost).filter((post): post is Post => post !== undefined);
  return (
    <div className={blog.page}>
      <JsonLd data={structuredData(tool)} />
      <BlogHeader onTools />
      <main>
        <PageIntro art={<TilesArt icons={[toolIcons[slug] ?? Clock3, MessagesSquare, ShoppingBag, Sparkles]} />} overlap>
          <nav className={intro.breadcrumb} aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/tools">Free tools</Link>
              </li>
            </ol>
          </nav>
          <header className={intro.title}>
            <h1>{smart(tool.title)}</h1>
            <p className={intro.lead}>{smart(tool.intro)}</p>
            <ul className={intro.meta}>
              <li>
                <Check size={16} aria-hidden="true" /> Free
              </li>
              <li>
                <Check size={16} aria-hidden="true" /> No sign-up
              </li>
            </ul>
          </header>
        </PageIntro>

        <div className={styles.main}>
          {children}

          <article className={styles.article}>
            <div className={blog.prose}>
              <h2 id="how-to-use">How to use it</h2>
              <ol>
                {tool.steps.map((step) => (
                  <li key={step}>
                    <Inline text={step} />
                  </li>
                ))}
              </ol>
              <PostBody blocks={tool.body} />
            </div>
            <ToolsCta />
            <div className={blog.prose}>
              <section aria-labelledby="faq">
                <h2 id="faq">Frequently asked questions</h2>
                {tool.faqs.map((faq) => (
                  <div key={faq.question} className={blog.faqItem}>
                    <h3>{smart(faq.question)}</h3>
                    <p>
                      <Inline text={faq.answer} />
                    </p>
                  </div>
                ))}
              </section>
              {guides.length > 0 && (
                <section aria-labelledby="guides">
                  <h2 id="guides">Read next</h2>
                  <ul>
                    {guides.map((post) => (
                      <li key={post.slug}>
                        <Link href={postPath(post.slug)}>{smart(post.title)}</Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {tool.sources && (
                <section className={blog.sources} aria-labelledby="sources">
                  <h2 id="sources">Sources</h2>
                  <ol>
                    {tool.sources.map((source) => (
                      <li key={source.url}>
                        <a href={source.url} target="_blank" rel="noopener">
                          {smart(source.title)}
                        </a>{" "}
                        ({source.publisher})
                      </li>
                    ))}
                  </ol>
                </section>
              )}
            </div>
          </article>
        </div>

        <section className={styles.group} aria-labelledby="more-tools">
          <h2 id="more-tools">
            More free <em>tools</em>
          </h2>
          <ul className={`${styles.cards} ${styles.three}`}>
            {tool.related.map((related) => (
              <ToolCard key={related} tool={getTool(related)} />
            ))}
          </ul>
        </section>
      </main>
      <div className={blog.footerSpace}>
        <SiteFooter />
      </div>
    </div>
  );
}
