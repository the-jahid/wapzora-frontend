import { getPost, labelsFor, postLang } from "@/content/blog";
import { SiteDocument } from "../../site-document";

export { metadata, viewport } from "../../site-document";

export default async function PostLayout({ children, params }: LayoutProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  return <SiteDocument lang={post && labelsFor(postLang(post)).htmlLang}>{children}</SiteDocument>;
}
