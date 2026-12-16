import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getPost, labelsFor, postLang, posts, smart } from "@/content/blog";
import { siteConfig } from "@/lib/site";

// Each post's share image, generated at build time and served at
// /blog/<slug>/cover.png. It is also the article image in structured data.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return new Response("Not found", { status: 404 });
  const text = labelsFor(postLang(post));
  const mark = await readFile(join(process.cwd(), "public/brand/wapzora-mark.png"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          color: "#0d151b",
          background: "linear-gradient(155deg, #dff4ec 0%, #f4fbf9 55%, #ffffff 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* next/og renders plain <img>; next/image doesn't apply here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${mark.toString("base64")}`} width={54} height={42} alt="" />
          <span style={{ fontSize: 36, letterSpacing: "-0.05em" }}>Wapzora</span>
          <span
            style={{
              marginLeft: 20,
              padding: "6px 16px",
              borderRadius: 999,
              fontSize: 20,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#057958",
              background: "#ffffffb3",
            }}
          >
            {text.coverBadge(post.section)}
          </span>
        </div>
        <div style={{ display: "flex", maxWidth: 1020, fontSize: 64, lineHeight: 1.08, letterSpacing: "-0.045em" }}>
          {smart(post.title)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#526169" }}>
          <span>{text.coverTagline}</span>
          <span>{new URL(siteConfig.url).host}/blog</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
