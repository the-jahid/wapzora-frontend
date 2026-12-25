import type { MetadataRoute } from "next";
import { latestUpdate, postPath, posts } from "@/content/blog";
import { siteConfig } from "@/lib/site";
import { landingUpdated } from "./landing-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = siteConfig;
  return [
    { url, lastModified: landingUpdated },
    { url: new URL("/about", url).href, lastModified: landingUpdated },
    { url: new URL("/blog", url).href, lastModified: latestUpdate() },
    ...posts.map((post) => {
      const postUrl = new URL(postPath(post.slug), url).href;
      return { url: postUrl, lastModified: post.updated, images: [`${postUrl}/cover.png`] };
    }),
  ];
}
