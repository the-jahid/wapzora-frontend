import { languageGuides, postToMarkdown, posts } from "@/content/blog";
import { siteConfig } from "@/lib/site";
import { landingDescription } from "../landing-content";

export const dynamic = "force-static";

// Every blog post in Markdown, for AI tools that read a site's full text
// (linked from /llms.txt). Generated from the same source as the pages.
export function GET() {
  const { name, url } = siteConfig;
  const intro = `# ${name} guides

> ${landingDescription}

The full text of the guides at ${new URL("/blog", url).href}. Each guide states its language and ends with its sources. The guides for India use Indian prices, laws and examples. The guides for Brazilian businesses are written in Portuguese, and the guides for Mexican and Peruvian businesses in Spanish.

${languageGuides.map(({ aboutLabel, about }) => `${aboutLabel}: ${about}`).join("\n\n")}`;
  const body = [intro, ...posts.map((post) => postToMarkdown(post, url))].join("\n\n---\n\n");
  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
