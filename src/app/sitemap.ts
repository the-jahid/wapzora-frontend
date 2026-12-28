import type { MetadataRoute } from "next";
import { latestUpdate, postPath, posts } from "@/content/blog";
import { latestToolUpdate, toolPath, tools } from "@/content/tools";
import { siteConfig } from "@/lib/site";
import { landingUpdated } from "./landing-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = siteConfig;
  return [
    { url, lastModified: landingUpdated },
    { url: new URL("/about", url).href, lastModified: landingUpdated },
    { url: new URL("/tools", url).href, lastModified: latestToolUpdate() },
    ...tools.map((tool) => {
      const toolUrl = new URL(toolPath(tool.slug), url).href;
      return { url: toolUrl, lastModified: tool.updated, images: [`${toolUrl}/cover.png`] };
    }),
    { url: new URL("/blog", url).href, lastModified: latestUpdate() },
    ...posts.map((post) => {
      const postUrl = new URL(postPath(post.slug), url).href;
      return { url: postUrl, lastModified: post.updated, images: [`${postUrl}/cover.png`] };
    }),
  ];
}
