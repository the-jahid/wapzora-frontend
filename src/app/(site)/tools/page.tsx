import type { Metadata } from "next";
import { Wrench } from "lucide-react";
import { isoDate, smart } from "@/content/blog";
import { latestToolUpdate, toolGroups, toolPath, tools, toolsDescription, toolsTitle } from "@/content/tools";
import { siteConfig } from "@/lib/site";
import { BlogHeader } from "../../blog/BlogHeader";
import blog from "../../blog/blog.module.css";
import { PageIntro, ToolsArt } from "../../PageIntro";
import { SiteFooter } from "../../SiteFooter";
import intro from "../../page-intro.module.css";
import paper from "../../paper.module.css";
import { organization, organizationRef, website, websiteRef } from "../../structured-data";
import { ToolCard } from "./ToolCard";
import { JsonLd, ToolsCta } from "./ToolPage";
import styles from "./tools.module.css";

const { name, url } = siteConfig;
const toolsUrl = new URL("/tools", url).href;
const shareImage = {
  url: new URL("/landing/whatsapp-ai-chatbot.jpg", url).href,
  width: 1200,
  height: 630,
  alt: "Wapzora WhatsApp AI chatbot for business",
};

export const metadata: Metadata = {
  title: toolsTitle,
  description: toolsDescription,
  alternates: { canonical: toolsUrl },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: { type: "website", siteName: name, url: toolsUrl, title: toolsTitle, description: toolsDescription, images: [shareImage] },
  twitter: { card: "summary_large_image", title: toolsTitle, description: toolsDescription, images: [shareImage] },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    website,
    {
      "@type": "CollectionPage",
      "@id": toolsUrl,
      url: toolsUrl,
      name: toolsTitle,
      description: toolsDescription,
      inLanguage: "en",
      dateModified: isoDate(latestToolUpdate()),
      isPartOf: websiteRef,
      publisher: organizationRef,
      breadcrumb: { "@id": `${toolsUrl}#breadcrumb` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: tools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: smart(tool.name),
          url: new URL(toolPath(tool.slug), url).href,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${toolsUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: url },
        { "@type": "ListItem", position: 2, name: "Free tools", item: toolsUrl },
      ],
    },
  ],
};

export default function ToolsIndex() {
  return (
    <div className={blog.page}>
      <JsonLd data={structuredData} />
      <BlogHeader onTools />
      <main>
        <PageIntro icon={<Wrench strokeWidth={1.8} />} art={<ToolsArt />}>
          <header>
            <h1>
              Free WhatsApp tools for <em>your business</em>
            </h1>
            <p className={intro.lead}>
              Write messages, send quotes, take orders and see how fast you reply. No sign-up.
            </p>
          </header>
        </PageIntro>
        {toolGroups.map(({ group, heading }) => (
          <section
            key={group}
            className={`${paper.folder} ${styles.folder}`}
            data-group={group}
            aria-labelledby={`tools-${group.toLowerCase()}`}
          >
            <h2 id={`tools-${group.toLowerCase()}`}>{heading}</h2>
            <ul className={styles.cards}>
              {tools
                .filter((tool) => tool.group === group)
                .map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
            </ul>
          </section>
        ))}
        <div className={styles.ctaWrap}>
          <ToolsCta />
        </div>
      </main>
      <div className={blog.footerSpace}>
        <SiteFooter />
      </div>
    </div>
  );
}
