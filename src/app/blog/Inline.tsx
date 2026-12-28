import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { inlineMarks, smart } from "@/content/blog";

/** Renders a post's inline marks: **bold** and [label](url). Links to "#id" stay on the page. */
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(inlineMarks)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(<Fragment key={`t${last}`}>{smart(text.slice(last, start))}</Fragment>);
    const [, bold, label, href] = match;
    if (bold) {
      parts.push(<strong key={start}>{smart(bold)}</strong>);
    } else if (href.startsWith("/")) {
      parts.push(
        <Link key={start} href={href}>
          {smart(label)}
        </Link>,
      );
    } else if (href.startsWith("#")) {
      parts.push(
        <a key={start} href={href}>
          {smart(label)}
        </a>,
      );
    } else {
      parts.push(
        <a key={start} href={href} target="_blank" rel="noopener">
          {smart(label)}
        </a>,
      );
    }
    last = start + match[0].length;
  }
  if (last < text.length) parts.push(<Fragment key={`t${last}`}>{smart(text.slice(last))}</Fragment>);
  return parts;
}
