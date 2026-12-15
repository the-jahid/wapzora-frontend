import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  blogDescription,
  blogTitle,
  isoDate,
  plainText,
  postPath,
  posts,
  readingMinutes,
  smart,
} from "@/content/blog";
import { siteConfig } from "@/lib/site";
import { SiteFooter } from "../SiteFooter";
import { BlogHeader } from "./BlogHeader";
import styles from "./blog.module.css";

const { name, url } = siteConfig;
const blogUrl = new URL("/blog", url).href;
const shareImage = {
  url: new URL("/landing/whatsapp-ai-chatbot.jpg", url).href,
  width: 1200,
  height: 630,
  alt: "Wapzora WhatsApp AI chatbot for business",
};

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: { canonical: blogUrl },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: {
    type: "website",
    siteName: name,
    url: blogUrl,
    title: blogTitle,
    description: blogDescription,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: blogTitle,
    description: blogDescription,
    images: [shareImage],
  },
};

const organization = { "@id": `${url}#organization` };
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      ...organization,
      name,
      url,
      logo: new URL("/brand/icon-512.png", url).href,
    },
    { "@type": "WebSite", "@id": `${url}#website`, name, url, publisher: organization, inLanguage: "en" },
    {
      "@type": "Blog",
      "@id": `${blogUrl}#blog`,
      name: blogTitle,
      description: blogDescription,
      url: blogUrl,
      inLanguage: "en",
      isPartOf: { "@id": `${url}#website` },
      publisher: organization,
      breadcrumb: { "@id": `${blogUrl}#breadcrumb` },
      blogPost: posts.map((post) => {
        const postUrl = new URL(postPath(post.slug), url).href;
        return {
          "@type": "BlogPosting",
          "@id": `${postUrl}#article`,
          headline: plainText(post.title),
          description: plainText(post.description),
          url: postUrl,
          image: `${postUrl}/cover.png`,
          datePublished: isoDate(post.published),
          dateModified: isoDate(post.updated),
        };
      }),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${blogUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: url },
        { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl },
      ],
    },
  ],
};

export default function BlogIndex() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <BlogHeader onIndex />
      <main>
        <header className={styles.intro}>
          <h1>
            WhatsApp guides for <em>small businesses</em>
          </h1>
          <p>{blogDescription}</p>
        </header>
        <ul className={styles.postList}>
          {posts.map((post) => (
            <li key={post.slug} className={styles.card}>
              <span className={styles.kicker}>{post.section}</span>
              <h2>
                <Link href={postPath(post.slug)}>{smart(post.title)}</Link>
              </h2>
              <p className={styles.cardText}>{smart(post.description)}</p>
              <p className={styles.cardMeta}>
                <span>{readingMinutes(post)} min read</span>
                <span aria-hidden="true">·</span>
                <span>Read the guide</span>
                <ArrowRight size={16} aria-hidden="true" />
              </p>
            </li>
          ))}
        </ul>
      </main>
      <div className={styles.footerSpace}>
        <SiteFooter />
      </div>
    </div>
  );
}
