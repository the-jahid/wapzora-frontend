# Wapzora landing page search research

Research date — 15 December 2026. The page targets English searches by businesses that handle sales or customer support on WhatsApp.

## What people search for

Google autocomplete returned the following phrases in an English-language sample. Suggestions vary by location and date. They help identify how people phrase a question but do not measure its popularity.

| Search intent | Example queries | Where the page answers |
| --- | --- | --- |
| Choose a chatbot | [whatsapp ai chatbot for business](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=whatsapp%20ai%20chatbot%20), whatsapp chatbot for small business | Page title, headline, shop examples |
| Automate customer support | [whatsapp automation for business](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=whatsapp%20automation%20), [how to automate whatsapp messages with ai](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=how%20to%20automate%20whatsapp%20) | Features, setup steps, auto-reply comparison |
| Manage sales | [whatsapp order management](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=whatsapp%20order%20), [whatsapp follow up automation](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=whatsapp%20follow%20up%20) | Order demo, Take Order instructions, follow-up controls |
| Evaluate before signing up | [whatsapp chatbot for business free](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=whatsapp%20chatbot%20for%20business%20) | Free demo and starter prompts |

Two independent market samples support leading with “chatbot” and explaining “automation” through specific tasks. SEOData estimated 880 monthly US searches for [WhatsApp chatbot](https://www.seodata.dev/keyword/whatsapp-chatbot) in its July update and 260 for [WhatsApp automation](https://www.seodata.dev/keyword/whatsapp-automation) in August. [Distk’s November Keyword Planner study](https://distk.in/blog/ai-services-search-demand-india-2026.html) places both terms in the 1,000–10,000 monthly range in India. These are regional estimates for broad terms. The more specific title qualifies the business audience.

## Before and after launch

1. The public domain served a Hostinger parking page on the research date. Point the domain at the frontend deployment. The default canonical URL is `https://wapzora.com/`. If the production address changes, set `NEXT_PUBLIC_SITE_URL` before building and redirect alternate hosts to the canonical host.
2. Check the live homepage, `/robots.txt`, `/sitemap.xml`, `/llms.txt` and `/landing/whatsapp-ai-chatbot.jpg` for HTTP 200. Confirm the homepage has no `noindex` directive in the HTML or response headers. The sitemap should contain the homepage, the blog and each blog post (see [blog-seo.md](blog-seo.md)). The dashboard carries its own [noindex directive](https://developers.google.com/search/docs/crawling-indexing/block-indexing).
3. Check hosting and CDN rules for [OpenAI search](https://developers.openai.com/api/docs/bots), [Claude search and user requests](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Google and Gemini](https://developers.google.com/crawling/docs/google-extended) and [Perplexity](https://www.perplexity.ai/help-center/en/articles/10354969-how-does-perplexity-follow-robots-txt). The wildcard rule permits the public page. The [llms.txt guide](https://llmstxt.org/) is optional. [Google’s AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) emphasizes useful, crawlable pages and snippet eligibility.
4. Submit the sitemap in [Google Search Console](https://search.google.com/search-console/) and [Bing Webmaster Tools](https://www.bing.com/webmasters/). Inspect the canonical URL, check the live rendering and review search visibility settings. After indexing, compare 28-day periods for impressions, clicks and click-through rate by query and country. Track brand searches separately. Check [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) for citations and grounding queries.

Keep product answers in `src/app/landing-content.ts`. The visible FAQ, structured answers and guide links share that source. The demo prices belong to the fictional shops. Wapzora itself is fully free, as the owner confirmed on 16 December 2026: the FAQ says so, and the blog describes it as a free, no-code AI chatbot maker for WhatsApp that takes about a minute to set up. The homepage structured data also marks the service as free, with an Offer at price 0 in `src/app/(site)/page.tsx`. If pricing ever changes, update that Offer, the homepage description, the FAQ and the blog together.

## Brand answer in Google’s AI features

Checked on 26 December 2026. Search Console hides the [Generative AI report](https://support.google.com/webmasters/answer/16984139) until a property has enough impressions in AI Overviews or AI Mode. Wapzora had none, although its **Search generative AI** setting was “Include” and it had no manual actions. A sister property got the report with a single AI impression.

A search for “what is wapzora” showed an AI Overview that took the name for a typo and linked Zapora and WPZora, while wapzora.com ranked first below it. No visible text on the site answered the question, so `whatIsWapzora` in `src/app/landing-content.ts` now does. The homepage section, `/about`, `/llms.txt` and the Organization markup in `src/app/structured-data.ts` all use it. Update `landingUpdated` whenever the homepage or `/about` copy changes, so the sitemap’s date stays true.

Google says [its AI features ignore llms.txt and need no special markup](https://developers.google.com/search/docs/appearance/ai-features), and that publishing many near-identical pages to win AI answers breaks its scaled content policy. Prefer improving the current posts to adding more industry pages.

## Page language and IndexNow

Since 31 December 2026 the app has two root layouts, both built on `src/app/site-document.tsx`. `src/app/(site)` holds the English pages and the dashboard. `src/app/blog/[slug]/layout.tsx` sets `<html lang>` to the language the post is written in, which a shared layout can't know. A link between a post and any other page therefore loads that page in full.

After a deploy, `npm run indexnow` tells Bing which pages changed, and Copilot and DuckDuckGo use Bing's index. Add a date, as in `npm run indexnow -- 2026-12-31`, to send only the pages changed since then.
