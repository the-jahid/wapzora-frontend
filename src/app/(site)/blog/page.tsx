import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import {
  blogDescription,
  blogTitle,
  isoDate,
  labelsFor,
  languageGuides,
  plainText,
  postLang,
  postPath,
  posts,
  postsIn,
  readingMinutes,
  smart,
  type Lang,
  type Post,
} from "@/content/blog";
import { siteConfig } from "@/lib/site";
import { SiteFooter } from "../../SiteFooter";
import { organization, organizationRef, website, websiteRef } from "../../structured-data";
import { BlogHeader } from "../../blog/BlogHeader";
import { BlogArt, PageIntro } from "../../PageIntro";
import intro from "../../page-intro.module.css";
import paper from "../../paper.module.css";
import styles from "../../blog/blog.module.css";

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

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    website,
    {
      "@type": "Blog",
      "@id": `${blogUrl}#blog`,
      name: blogTitle,
      description: blogDescription,
      url: blogUrl,
      inLanguage: ["en", ...languageGuides.map(({ lang }) => lang)],
      isPartOf: websiteRef,
      publisher: organizationRef,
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
          inLanguage: labelsFor(postLang(post)).htmlLang,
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

function PostCards({ list, lang, heading: Heading }: { list: Post[]; lang: Lang; heading: "h2" | "h3" }) {
  const text = labelsFor(lang);
  return (
    <ul className={styles.postList}>
      {list.map((post) => (
        <li key={post.slug} className={`${paper.folder} ${styles.card}`}>
          <span className={paper.tab}>{post.section}</span>
          <Heading>
            <Link href={postPath(post.slug)}>{smart(post.title)}</Link>
          </Heading>
          <p className={styles.cardText}>{smart(post.description)}</p>
          <p className={styles.cardMeta}>
            <span>{text.minRead(readingMinutes(post))}</span>
            <span aria-hidden="true">·</span>
            <span>{text.readGuide}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function BlogIndex() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <BlogHeader onIndex />
      <main>
        <PageIntro icon={<BookOpen strokeWidth={1.8} />} art={<BlogArt />}>
          <header>
            <h1>
              WhatsApp guides for <em>small businesses</em>
            </h1>
            <p className={intro.lead}>{blogDescription}</p>
          </header>
        </PageIntro>
        <PostCards list={postsIn("en")} lang="en" heading="h2" />
        {languageGuides.map(({ lang, id, headingId, title, intro: about }) => (
          // A <section>, not a <div>: the site translator skips whole pages
          // that contain div[lang][translate="no"], and this page is English.
          <section
            key={lang}
            id={id}
            className={`${styles.related} ${styles.languageSection}`}
            lang={lang}
            translate="no"
            aria-labelledby={headingId}
          >
            <h2 id={headingId}>
              {title[0]}
              <em>{title[1]}</em>
            </h2>
            <p>{about}</p>
            <PostCards list={postsIn(lang)} lang={lang} heading="h3" />
          </section>
        ))}
      </main>
      <div className={styles.footerSpace}>
        <SiteFooter />
      </div>
    </div>
  );
}
