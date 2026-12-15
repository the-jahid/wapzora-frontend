import { plainText, postPath, posts } from "@/content/blog";
import { siteConfig } from "@/lib/site";
import { landingDescription, questions } from "../landing-content";

export const dynamic = "force-static";

export function GET() {
  const { name, url } = siteConfig;
  const guide = `# ${name}

> ${landingDescription}

The interactive demo and shop conversations use fictional customers, products and prices.

## Product

- [Wapzora](${url})
- [Interactive WhatsApp conversation and order demo](${url}#demo)
- [Sales and customer support features](${url}#features)
- [Starter prompts for florists, bakeries and boutiques](${url}#use-cases)
- [How to automate WhatsApp replies](${url}#how-it-works)
- [Time savings calculator](${url}#calculator)

## Frequently asked questions

${questions.map(({ id, question }) => `- [${question}](${url}#${id})`).join("\n")}

## Guides

${posts
  .map((post) => `- [${plainText(post.title)}](${new URL(postPath(post.slug), url).href}): ${plainText(post.description)}`)
  .join("\n")}

## Optional

- [Full text of every guide, in Markdown](${new URL("/llms-full.txt", url).href})
`;
  return new Response(guide, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
