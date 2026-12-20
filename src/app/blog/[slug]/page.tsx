import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck } from "lucide-react";
import {
  displayDate,
  getPost,
  isoDate,
  labelsFor,
  languageVersions,
  plainText,
  postLang,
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
  const text = labelsFor(postLang(post));
  const { page, cover } = postUrls(post);
  const versions = languageVersions(post).map((version) => [labelsFor(postLang(version)).htmlLang, postUrls(version).page]);
  const title = smart(post.seoTitle);
  const description = plainText(post.description);
  const image = { url: cover, width: 1200, height: 630, alt: plainText(post.title) };
  return {
    title,
    description,
    alternates: { canonical: page, languages: Object.fromEntries(versions) },
    authors: [{ name: text.author(name), url }],
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: {
      type: "article",
      siteName: name,
      locale: text.ogLocale,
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
  const text = labelsFor(postLang(post));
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
        inLanguage: text.htmlLang,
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
        inLanguage: text.htmlLang,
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
          { "@type": "ListItem", position: 1, name: text.home, item: url },
          { "@type": "ListItem", position: 2, name: text.blog, item: blogUrl },
          { "@type": "ListItem", position: 3, name: plainText(post.title), item: page },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${page}#faq`,
        isPartOf: { "@id": page },
        inLanguage: text.htmlLang,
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
  const lang = postLang(post);
  const text = labelsFor(lang);
  const sections = post.body.filter((block): block is Extract<Block, { type: "h2" }> => block.type === "h2");
  const related = post.related.map(getPost).filter((item): item is Post => item !== undefined);
  // A post in another language, or written in English for India, marks its whole
  // page with that language and translate="no": the site translator only turns
  // English into the visitor's language (Hindi for most visitors from India), so it
  // skips these pages (see AutoTranslate).
  const ownLanguage = lang === "en" ? {} : { lang: text.htmlLang, translate: "no" as const };

  return (
    <div className={styles.page} {...ownLanguage}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(post)).replace(/</g, "\\u003c") }}
      />
      <BlogHeader lang={lang} />
      <main>
        <article className={styles.article}>
          <nav className={styles.breadcrumb} aria-label={text.breadcrumb}>
            <ol>
              <li>
                <Link href="/">{text.home}</Link>
              </li>
              <li>
                <Link href="/blog">{text.blog}</Link>
              </li>
            </ol>
          </nav>
          <header className={styles.postHeader}>
            <span className={styles.kicker}>{post.section}</span>
            <h1>{smart(post.title)}</h1>
            <p className={styles.dek}>{smart(post.description)}</p>
            <p className={styles.meta}>
              <span>{text.byline(name)}</span>
              <span>
                {text.updated} <time dateTime={isoDate(post.updated)}>{displayDate(post.updated, lang)}</time>
              </span>
              <span>{text.minRead(readingMinutes(post))}</span>
            </p>
          </header>

          <section className={styles.answer} aria-labelledby="short-answer">
            <h2 id="short-answer" className={styles.answerLabel}>
              {text.shortAnswer}
            </h2>
            <p>
              <Inline text={post.answer} />
            </p>
          </section>

          <section className={`${styles.box} ${styles.takeaways}`} aria-labelledby="key-takeaways">
            <h2 id="key-takeaways" className={styles.boxTitle}>
              {text.keyTakeaways}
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
              {text.onThisPage}
            </h2>
            <ol>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{plainText(section.text)}</a>
                </li>
              ))}
              <li>
                <a href="#faq">{text.faq}</a>
              </li>
            </ol>
          </nav>

          <div className={styles.prose}>
            <PostBody blocks={post.body} lang={lang} />
          </div>

          <aside className={styles.cta} aria-labelledby="try-wapzora">
            <h2 id="try-wapzora">{text.ctaTitle}</h2>
            <p>{text.ctaText(name)}</p>
            <div className={styles.ctaActions}>
              <Link href="/dashboard/chat" prefetch={false}>
                {text.ctaStart} <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/#demo">{text.ctaDemo}</Link>
            </div>
          </aside>

          <div className={styles.prose}>
            <section className={styles.faq} aria-labelledby="faq">
              <h2 id="faq">{text.faq}</h2>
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
              <h2 id="sources">{text.sources}</h2>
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
              {text.keepReading[0]}
              <em>{text.keepReading[1]}</em>
            </h2>
            <ul className={styles.relatedCards}>
              {related.map((item) => (
                <li key={item.slug} className={styles.card}>
                  <span className={styles.kicker}>{item.section}</span>
                  <h3>
                    <Link href={postPath(item.slug)}>{smart(item.title)}</Link>
                  </h3>
                  <p className={styles.cardMeta}>
                    <span>{labelsFor(postLang(item)).minRead(readingMinutes(item))}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <div className={styles.footerSpace}>
        <SiteFooter lang={lang} />
      </div>
    </div>
  );
}
