import { tools, type ToolGroup } from "@/content/tools";
import { coverImage } from "../../../../coverImage";

// Each tool's share image, generated at build time and served at
// /tools/<slug>/cover.png.
export const dynamicParams = false;

// The colour of the tool's folder on /tools (see tools.module.css).
const folderColors: Record<ToolGroup, number> = { Messages: 0, Links: 1, Sales: 2, Insights: 3 };

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  if (!tool) return new Response("Not found", { status: 404 });
  return coverImage({
    badge: "Free tool",
    title: tool.title,
    tagline: "Free WhatsApp tools for business. No sign-up",
    section: "tools",
    color: folderColors[tool.group],
  });
}
