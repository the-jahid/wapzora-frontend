// Blog posts are typed data, like the landing page's questions, so one source
// renders the article, its structured data and the Markdown copy in /llms-full.txt.
//
// Inline text supports two Markdown marks: **bold** and [label](url). Links that
// start with "/" are internal, and "#id" links to an h2 on the same page. Marks
// don't nest: a link inside **bold** prints its brackets. Message templates are
// plain text: they are copied into WhatsApp as written.

export type Block =
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "templates"; items: { label: string; text: string }[] }
  | { type: "note"; title: string; text: string };

/** A post's language. The page's labels, dates and structured data follow it. */
export type Lang = "en" | "en-IN" | "pt-BR" | "es-MX" | "es-PE" | "it-IT";

export type Post = {
  slug: string;
  /** Omit for English. */
  lang?: Lang;
  /** The page's h1 and the article headline. */
  title: string;
  /** The <title> before " | Wapzora" is added: 50 characters or fewer, so the full title fits in 60. */
  seoTitle: string;
  /** The meta description, under 160 characters. */
  description: string;
  section: string;
  /** The first keyword is the post's primary search phrase. */
  keywords: string[];
  about: { name: string; sameAs?: string }[];
  /** ISO dates, YYYY-MM-DD. */
  published: string;
  updated: string;
  /** A direct answer to the title's question, shown first. */
  answer: string;
  takeaways: string[];
  body: Block[];
  faqs: { question: string; answer: string }[];
  sources: { title: string; publisher: string; url: string }[];
  /** Slugs of other posts to suggest at the end. */
  related: string[];
};
