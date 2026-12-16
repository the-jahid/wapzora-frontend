import { chatgptWhatsappBusiness } from "./chatgpt-whatsapp-business";
import { howToCreateAWhatsappChatbot } from "./how-to-create-a-whatsapp-chatbot";
import { howToTakeOrdersOnWhatsapp } from "./how-to-take-orders-on-whatsapp";
import { whatsappAutoReply } from "./whatsapp-auto-reply";
import { whatsappChatbotForEcommerce } from "./whatsapp-chatbot-for-ecommerce";
import { whatsappChatbotForEducation } from "./whatsapp-chatbot-for-education";
import { whatsappChatbotForRealEstate } from "./whatsapp-chatbot-for-real-estate";
import { whatsappChatbotForRestaurants } from "./whatsapp-chatbot-for-restaurants";
import { whatsappChatbotForTravelAgency } from "./whatsapp-chatbot-for-travel-agency";
import { whatsappFollowUpMessages } from "./whatsapp-follow-up-messages";
import type { Block, Post } from "./types";

export type { Block, Post } from "./types";

// Listed in this order on /blog, the sitemap and /llms.txt.
export const posts: Post[] = [
  howToCreateAWhatsappChatbot,
  whatsappAutoReply,
  howToTakeOrdersOnWhatsapp,
  whatsappFollowUpMessages,
  chatgptWhatsappBusiness,
  // Industry playbooks: one per industry, each targeting "whatsapp chatbot for <industry>".
  whatsappChatbotForRestaurants,
  whatsappChatbotForRealEstate,
  whatsappChatbotForEcommerce,
  whatsappChatbotForTravelAgency,
  whatsappChatbotForEducation,
];

export const blogTitle = "WhatsApp Guides for Small Businesses";
export const blogDescription =
  "Guides to WhatsApp auto replies, chatbots, orders and follow-ups, plus playbooks for restaurants, real estate, ecommerce, travel and education.";

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function postPath(slug: string) {
  return `/blog/${slug}`;
}

/** The most recent update across all posts, for the blog index and sitemap. */
export function latestUpdate() {
  return posts.map((post) => post.updated).sort().at(-1)!;
}

/** A post date as an ISO timestamp, which search engines prefer to a bare date. */
export function isoDate(date: string) {
  return `${date}T00:00:00.000Z`;
}

export function displayDate(date: string) {
  return new Date(isoDate(date)).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

// **bold** and [label](url), the only inline marks the posts use.
export const inlineMarks = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Typographic apostrophes and quotes, matching the landing page copy. */
export function smart(text: string) {
  return text
    .replace(/(^|[\s([{—-])"/g, "$1“")
    .replace(/"/g, "”")
    .replace(/'/g, "’");
}

/** Text without inline marks, for meta tags and structured data. */
export function plainText(text: string) {
  return smart(text.replace(inlineMarks, (_match, bold?: string, label?: string) => bold ?? label ?? ""));
}

function blockText(block: Block): string[] {
  switch (block.type) {
    case "ul":
    case "ol":
      return block.items;
    case "table":
      return [block.caption, ...block.head, ...block.rows.flat()];
    case "templates":
      return block.items.flatMap((item) => [item.label, item.text]);
    case "note":
      return [block.title, block.text];
    default:
      return [block.text];
  }
}

export function wordCount(post: Post) {
  const text = [
    post.title,
    post.answer,
    ...post.takeaways,
    ...post.body.flatMap(blockText),
    ...post.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ]
    .map(plainText)
    .join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

export function readingMinutes(post: Post) {
  return Math.max(1, Math.round(wordCount(post) / 230));
}

// Internal links become absolute, so the Markdown copy works outside the site.
function absoluteLinks(text: string, siteUrl: string) {
  return text.replace(/\]\((\/[^)\s]*)\)/g, (_match, path: string) => `](${new URL(path, siteUrl).href})`);
}

function blockMarkdown(block: Block): string {
  switch (block.type) {
    case "h2":
      return `## ${block.text}`;
    case "h3":
      return `### ${block.text}`;
    case "p":
      return block.text;
    case "ul":
      return block.items.map((item) => `- ${item}`).join("\n");
    case "ol":
      return block.items.map((item, index) => `${index + 1}. ${item}`).join("\n");
    case "table": {
      const row = (cells: string[]) => `| ${cells.map((cell) => cell.replace(/\|/g, "\\|")).join(" | ")} |`;
      return [
        `**${block.caption}**`,
        "",
        row(block.head),
        row(block.head.map(() => "---")),
        ...block.rows.map(row),
      ].join("\n");
    }
    case "templates":
      return block.items
        .map((item) => `**${item.label}**\n\n${item.text.split("\n").map((line) => `> ${line}`).join("\n")}`)
        .join("\n\n");
    case "note":
      return `> **${block.title}:** ${block.text}`;
  }
}

/** The whole post as Markdown, for /llms-full.txt. */
export function postToMarkdown(post: Post, siteUrl: string) {
  const url = new URL(postPath(post.slug), siteUrl).href;
  const parts = [
    `# ${post.title}`,
    `URL: ${url}\nUpdated: ${displayDate(post.updated)}`,
    `> ${post.description}`,
    `**Short answer:** ${post.answer}`,
    `**Key takeaways**\n\n${post.takeaways.map((item) => `- ${item}`).join("\n")}`,
    ...post.body.map(blockMarkdown),
    "## Frequently asked questions",
    ...post.faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`),
    "## Sources",
    post.sources.map((source) => `- [${source.title}](${source.url}) (${source.publisher})`).join("\n"),
  ];
  return absoluteLinks(parts.join("\n\n"), siteUrl);
}
