import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";
import { bubble, handset, handsetTransform } from "./whatsappPaths";

const svg = (content: string) => `data:image/svg+xml;base64,${Buffer.from(content).toString("base64")}`;

// The page's sky panel: the same gradient and dots as paper.module.css.
const sky = svg(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#cdebfd"/><stop offset=".5" stop-color="#ecf8fd"/><stop offset="1" stop-color="#e6f8f0"/></linearGradient>
    <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><g fill="#0d364a" fill-opacity=".13"><circle cx="4" cy="4" r="1.3"/><circle cx="13" cy="13" r="1.3"/></g></pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#sky)"/><rect width="1200" height="630" fill="url(#dots)"/>
</svg>`);

const whatsapp = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
  <defs><linearGradient id="g" x2=".4" y2="1"><stop stop-color="#61ee79"/><stop offset=".52" stop-color="#1fce55"/><stop offset="1" stop-color="#0ab948"/></linearGradient></defs>
  <rect width="40" height="40" rx="10.5" fill="url(#g)"/>
  <g transform="translate(6.6 6.6) scale(.84)" fill="#fff"><path fill-rule="evenodd" d="${bubble}"/><path d="${handset}" transform="${handsetTransform}"/></g>
</svg>`);

const line = (color: string, paths: string) =>
  svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`);

/** One icon for each part of the site that has share images. */
const icons = {
  blog: line("#057958", `<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>`),
  tools: line("#b86a00", `<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>`),
};

// The four folder colours, in the order the cards use them on /blog.
const folders = [
  ["#d5f3e6", "#f0faf6"],
  ["#d5eafb", "#f1f8fe"],
  ["#ffeac4", "#fff9ee"],
  ["#e3defe", "#f7f5ff"],
];

function Tile({ size, rotate = 0, style, icon, iconSize }: { size: number; rotate?: number; style?: CSSProperties; icon: string; iconSize: number }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        borderRadius: size * 0.24,
        background: "linear-gradient(160deg, #ffffff 30%, #eef4f6)",
        boxShadow: "0 3px 6px rgba(13, 54, 74, .1), 0 18px 32px rgba(13, 54, 74, .2)",
        transform: `rotate(${rotate}deg)`,
        ...style,
      }}
    >
      {/* next/og renders plain <img>; next/image doesn't apply here. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={icon} width={iconSize} height={iconSize} alt="" />
    </div>
  );
}

/**
 * The 1200 × 630 share image of a blog post or a free tool: a folder on the sky
 * panel, with `badge` on its tab. `color` picks the folder's colour, 0 to 3.
 */
export async function coverImage({ badge, title, tagline, section, color }: { badge: string; title: string; tagline: string; section: "blog" | "tools"; color: number }) {
  const [mark, regular, semiBold] = await Promise.all([
    // Whole paths, so the build can tell which files the image needs.
    readFile(join(process.cwd(), "public/brand/wapzora-mark.png")),
    readFile(join(process.cwd(), "src/assets/fonts/Geist-Regular.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/Geist-SemiBold.ttf")),
  ]);
  const [top, bottom] = folders[color];
  const slope = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74 56"><path d="M0 0h7c13 0 19 5 25 16l13 22c7 13 13 18 29 18H0Z" fill="${top}"/></svg>`);

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          color: "#0d151b",
          fontFamily: "Geist",
          backgroundImage: `url(${sky})`,
        }}
      >
        <div style={{ position: "absolute", left: 60, top: 38, display: "flex", alignItems: "center", gap: 18 }}>
          <Tile size={68} icon={`data:image/png;base64,${mark.toString("base64")}`} iconSize={42} />
          <span style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.05em" }}>Wapzora</span>
        </div>

        <div style={{ position: "absolute", left: 60, top: 146, display: "flex" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              height: 56,
              paddingLeft: 42,
              paddingRight: 8,
              borderTopLeftRadius: 28,
              background: top,
              fontSize: 27,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#04543e",
            }}
          >
            {badge}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={slope} width={74} height={56} alt="" style={{ marginLeft: -1 }} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 201,
            width: 1080,
            height: 377,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "42px 46px 34px 42px",
            borderRadius: "0 34px 34px 34px",
            background: `linear-gradient(170deg, ${top}, ${bottom})`,
            boxShadow: "0 26px 44px rgba(13, 54, 74, .13)",
          }}
        >
          <div
            style={{
              display: "flex",
              maxWidth: 940,
              fontSize: title.length > 90 ? 52 : title.length > 60 ? 57 : title.length > 34 ? 70 : 82,
              fontWeight: 600,
              lineHeight: 1.09,
              letterSpacing: "-0.045em",
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 25, letterSpacing: "-0.015em", color: "#46565f" }}>
            <span>{tagline}</span>
            <span>
              {new URL(siteConfig.url).host}/{section}
            </span>
          </div>
        </div>

        <Tile size={96} rotate={-7} icon={icons[section]} iconSize={48} style={{ position: "absolute", right: 208, top: 74 }} />
        <Tile size={122} rotate={8} icon={whatsapp} iconSize={74} style={{ position: "absolute", right: 74, top: 104 }} />
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Geist", data: regular, weight: 400 },
        { name: "Geist", data: semiBold, weight: 600 },
      ],
    },
  );
}
