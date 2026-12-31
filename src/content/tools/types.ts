import type { Block } from "@/content/blog/types";

// Each free tool's page copy. The interactive part lives in
// src/components/free-tools; src/app/(site)/tools/<slug>/page.tsx joins the two.
// Text uses the blog's inline marks: **bold** and [label](url).

export type ToolGroup = "Messages" | "Sales" | "Links" | "Insights";

export type Tool = {
  slug: string;
  /** What people call it: cards, breadcrumbs and structured data. */
  name: string;
  /** The page's h1. */
  title: string;
  /** The <title> before " | Wapzora" is added: 50 characters or fewer, so the full title fits in 60. */
  seoTitle: string;
  /** The meta description, under 160 characters. */
  description: string;
  /** Under the h1, and on the tool's card. */
  intro: string;
  group: ToolGroup;
  /** The first keyword is the page's primary search phrase. */
  keywords: string[];
  /** When the page or the tool last changed, YYYY-MM-DD. */
  updated: string;
  /** How to use it, step by step. */
  steps: string[];
  body: Block[];
  faqs: { question: string; answer: string }[];
  sources?: { title: string; publisher: string; url: string }[];
  /** Slugs of two or three other tools. */
  related: string[];
  /** Slugs of blog guides on the same subject. */
  guides: string[];
};
