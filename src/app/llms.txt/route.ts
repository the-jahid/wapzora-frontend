import { languageGuides, plainText, postPath, postsIn, type Post } from "@/content/blog";
import { toolPath, tools } from "@/content/tools";
import { siteConfig } from "@/lib/site";
import { landingDescription, questions, whatIsWapzora } from "../landing-content";

export const dynamic = "force-static";

export function GET() {
  const { name, url } = siteConfig;
  const links = (list: Post[]) =>
    list
      .map((post) => `- [${plainText(post.title)}](${new URL(postPath(post.slug), url).href}): ${plainText(post.description)}`)
      .join("\n");
  const guide = `# ${name}

> ${landingDescription}

${whatIsWapzora} More at [What is Wapzora?](${new URL("/about", url).href})

The interactive demo and shop conversations use fictional customers, products and prices.

${languageGuides.map(({ aboutLabel, about }) => `${aboutLabel}: ${about}`).join("\n\n")}

## Product

- [Wapzora](${url})
- [Interactive WhatsApp conversation and order demo](${url}#demo)
- [Sales and customer support features](${url}#features)
- [Starter prompts for florists, bakeries, boutiques, restaurants, hair salons, pet shops, gyms, hotels, real estate agencies and phone repair shops](${url}#use-cases)
- [How to automate WhatsApp replies](${url}#how-it-works)
- [Time savings calculator](${url}#calculator)

## Free tools

Free WhatsApp tools for businesses, with no sign-up. All of them are at ${new URL("/tools", url).href}

${tools.map((tool) => `- [${tool.name}](${new URL(toolPath(tool.slug), url).href}): ${tool.intro}`).join("\n")}

## Frequently asked questions

${questions.map(({ id, question }) => `- [${question}](${url}#${id})`).join("\n")}

## Guides

${links(postsIn("en"))}

${languageGuides.map(({ lang, heading, intro }) => `## ${heading}\n\n${intro}\n\n${links(postsIn(lang))}`).join("\n\n")}

## Optional

- [Full text of every guide, in Markdown](${new URL("/llms-full.txt", url).href})
`;
  return new Response(guide, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
