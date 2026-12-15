import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck } from "lucide-react";
import {
  displayDate,
  getPost,
  isoDate,
  plainText,
  postPath,
  posts,
  readingMinutes,
  smart,
  wordCount,
  type Block,
  type Post,
} from "@/content/blog";
import { siteConfig } from "@/lib/site";
import { SiteFooter } from "../../SiteFooter";
import { BlogHeader } from "../BlogHeader";
import { Inline } from "../Inline";
import { PostBody } from "../PostBody";
import styles from "../blog.module.css";

type Props = { params: Promise<{ slug: string }> };

// Only the posts in src/content/blog exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

const { name, url } = siteConfig;
const blogUrl = new URL("/blog", url).href;

function postUrls(post: Post) {
  const page = new URL(postPath(post.slug), url).href;
  return { page, cover: `${page}/cover.png` };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const { page, cover } = postUrls(post);
  const title = smart(post.seoTitle);
  const description = plainText(post.description);
  const image = { url: cover, width: 1200, height: 630, alt: plainText(post.title) };
  return {
    title,
    description,
    alternates: { canonical: page },
    authors: [{ name: `The ${name} team`, url }],
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: {
      type: "article",
      siteName: name,
      url: page,
      title,
      description,
      publishedTime: isoDate(post.published),
      modifiedTime: isoDate(post.updated),
      section: post.section,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

function structuredData(post: Post) {
  const { page, cover } = postUrls(post);
  const organization = { "@id": `${url}#organization` };
  return {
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
        "@type": "WebPage",
        "@id": page,
        url: page,
        name: smart(post.seoTitle),
        description: plainText(post.description),
        inLanguage: "en",
        isPartOf: { "@id": `${url}#website` },
        primaryImageOfPage: { "@type": "ImageObject", url: cover, width: 1200, height: 630 },
        breadcrumb: { "@id": `${page}#breadcrumb` },
      },
      {
        "@type": "BlogPosting",
        "@id": `${page}#article`,
        headline: plainText(post.title),
        description: plainText(post.description),
        image: { "@type": "ImageObject", url: cover, width: 1200, height: 630 },
        datePublished: isoDate(post.published),
        dateModified: isoDate(post.updated),
        author: { "@type": "Organization", name, url },
        publisher: organization,
        mainEntityOfPage: { "@id": page },
        isPartOf: { "@id": `${blogUrl}#blog` },
        articleSection: post.section,
        keywords: post.keywords.join(", "),
        wordCount: wordCount(post),
        inLanguage: "en",
        about: post.about.map((topic) => ({ "@type": "Thing", ...topic })),
        citation: post.sources.map((source) => ({
          "@type": "CreativeWork",
          name: source.title,
          url: source.url,
          publisher: { "@type": "Organization", name: source.publisher },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${page}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: url },
          { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl },
          { "@type": "ListItem", position: 3, name: plainText(post.title), item: page },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${page}#faq`,
        isPartOf: { "@id": page },
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: plainText(faq.question),
          acceptedAnswer: { "@type": "Answer", text: plainText(faq.answer) },
        })),
      },
    ],
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const sections = post.body.filter((block): block is Extract<Block, { type: "h2" }> => block.type === "h2");
  const related = post.related.map(getPost).filter((item): item is Post => item !== undefined);

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(post)).replace(/</g, "\\u003c") }}
      />
      <BlogHeader />
      <main>
        <article className={styles.article}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
            </ol>
          </nav>
          <header className={styles.postHeader}>
            <span className={styles.kicker}>{post.section}</span>
            <h1>{smart(post.title)}</h1>
            <p className={styles.dek}>{smart(post.description)}</p>
            <p className={styles.meta}>
              <span>By the {name} team</span>
              <span>
                Updated <time dateTime={isoDate(post.updated)}>{displayDate(post.updated)}</time>
              </span>
              <span>{readingMinutes(post)} min read</span>
            </p>
          </header>

          <section className={styles.answer} aria-labelledby="short-answer">
            <h2 id="short-answer" className={styles.answerLabel}>
              Short answer
            </h2>
            <p>
              <Inline text={post.answer} />
            </p>
          </section>

          <section className={`${styles.box} ${styles.takeaways}`} aria-labelledby="key-takeaways">
            <h2 id="key-takeaways" className={styles.boxTitle}>
              Key takeaways
            </h2>
            <ul>
              {post.takeaways.map((takeaway) => (
                <li key={takeaway}>
                  <CircleCheck size={18} aria-hidden="true" />
                  <span>
                    <Inline text={takeaway} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <nav className={`${styles.box} ${styles.toc}`} aria-labelledby="on-this-page">
            <h2 id="on-this-page" className={styles.boxTitle}>
              On this page
            </h2>
            <ol>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{plainText(section.text)}</a>
                </li>
              ))}
              <li>
                <a href="#faq">Frequently asked questions</a>
              </li>
            </ol>
          </nav>

          <div className={styles.prose}>
            <PostBody blocks={post.body} />
          </div>

          <aside className={styles.cta} aria-labelledby="try-wapzora">
            <h2 id="try-wapzora">Put an AI agent on your WhatsApp number</h2>
            <p>
              {name} answers customer questions from your catalog, takes orders in chat and follows up, using the
              WhatsApp number you already have.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/dashboard/chat" prefetch={false}>
                Get started free <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/#demo">Try the demo</Link>
            </div>
          </aside>

          <div className={styles.prose}>
            <section className={styles.faq} aria-labelledby="faq">
              <h2 id="faq">Frequently asked questions</h2>
              {post.faqs.map((faq) => (
                <Fragment key={faq.question}>
                  <h3>{smart(faq.question)}</h3>
                  <p>
                    <Inline text={faq.answer} />
                  </p>
                </Fragment>
              ))}
            </section>
            <section className={styles.sources} aria-labelledby="sources">
              <h2 id="sources">Sources</h2>
              <ol>
                {post.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener">
                      {smart(source.title)}
                    </a>{" "}
                    ({source.publisher})
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </article>

        {related.length > 0 && (
          <section className={styles.related} aria-labelledby="keep-reading">
            <h2 id="keep-reading">
              Keep <em>reading</em>
            </h2>
            <ul className={styles.relatedCards}>
              {related.map((item) => (
                <li key={item.slug} className={styles.card}>
                  <span className={styles.kicker}>{item.section}</span>
                  <h3>
                    <Link href={postPath(item.slug)}>{smart(item.title)}</Link>
                  </h3>
                  <p className={styles.cardMeta}>
                    <span>{readingMinutes(item)} min read</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <div className={styles.footerSpace}>
        <SiteFooter />
      </div>
    </div>
  );
}
