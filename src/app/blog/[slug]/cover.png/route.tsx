import { getPost, labelsFor, postLang, posts, postsIn, smart } from "@/content/blog";
import { coverImage } from "../../../coverImage";

// Each post's share image, generated at build time and served at
// /blog/<slug>/cover.png. It is also the article image in structured data.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return new Response("Not found", { status: 404 });
  const lang = postLang(post);
  const text = labelsFor(lang);
  return coverImage({
    badge: text.coverBadge(post.section),
    title: smart(post.title),
    tagline: text.coverTagline,
    section: "blog",
    // The same colour as the post's card on /blog.
    color: postsIn(lang).indexOf(post) % 4,
  });
}
