import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Search engines need to read the signed-out dashboard's noindex tag.
      { userAgent: ["Googlebot", "Bingbot"], allow: "/", disallow: "/api/" },
      // Other crawlers, including AI search, only need the public site.
      { userAgent: "*", allow: "/", disallow: ["/api/", "/dashboard"] },
    ],
    sitemap: new URL("/sitemap.xml", siteConfig.url).href,
  };
}
