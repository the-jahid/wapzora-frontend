# Wapzora blog search research

Research date: 16 December 2026. The blog targets English searches from small businesses that sell or support customers on WhatsApp. Each post targets a different intent from the homepage, which owns “WhatsApp AI chatbot for business”.

## Keyword map

Google autocomplete phrases come from an English sample and show how people phrase a question, not how often. US volumes come from [SEOData](https://www.seodata.dev/keyword/whatsapp-auto-reply) and understate demand in WhatsApp’s larger markets, such as India, Brazil and Indonesia.

| Post | Primary keyword | Supporting searches | Evidence |
| --- | --- | --- | --- |
| [/blog/how-to-create-a-whatsapp-chatbot](../src/content/blog/how-to-create-a-whatsapp-chatbot.ts) | how to create a whatsapp chatbot | how to make a whatsapp chatbot for free, whatsapp chatbot without api, whatsapp chatbot no code | “whatsapp bot” 1,000 and “whatsapp chatbot” 880 US monthly searches; autocomplete for free, no-code and without-API variants |
| [/blog/whatsapp-auto-reply](../src/content/blog/whatsapp-auto-reply.ts) | whatsapp auto reply | how to set auto reply on whatsapp business, whatsapp auto reply message sample for business, whatsapp away message | “auto reply whatsapp” 320 and “whatsapp auto reply” 260 US monthly searches, plus many variants near 40 each |
| [/blog/how-to-take-orders-on-whatsapp](../src/content/blog/how-to-take-orders-on-whatsapp.ts) | how to take orders on whatsapp | how to take orders on whatsapp business, whatsapp ordering system, whatsapp order management | Autocomplete for ordering system, free, restaurants and order management variants |
| [/blog/whatsapp-follow-up-messages](../src/content/blog/whatsapp-follow-up-messages.ts) | whatsapp follow up message | whatsapp follow up message template, whatsapp follow up automation, whatsapp lead follow up | Autocomplete for template, automation and lead variants. Ranking pages assume the WhatsApp API |
| [/blog/chatgpt-whatsapp-business](../src/content/blog/chatgpt-whatsapp-business.ts) | connect chatgpt to whatsapp business | chatgpt whatsapp business, whatsapp business chatgpt integration, can chatgpt connect to whatsapp | Autocomplete in several languages. Many ranking pages predate the January 2026 change |

“WhatsApp customer service” was left out: its autocomplete is mostly people looking for WhatsApp’s own support number.

## How the posts are built for search and AI answers

- Every post opens with a short answer, key takeaways and a table of contents, then uses question-style headings, tables and numbered steps.
- Facts about WhatsApp come from the WhatsApp Help Center, the WhatsApp Business Messaging Policy, Meta for Developers, OpenAI and TechCrunch. Each post lists its sources.
- Each page carries BlogPosting, FAQPage and BreadcrumbList structured data, a canonical URL and a generated 1200 × 630 share image at `/blog/<slug>/cover.png`.
- `/sitemap.xml` lists the blog and every post. `/llms.txt` links each post, and `/llms-full.txt` holds the full text in Markdown.
- Posts link to each other and to the landing page’s demo and setup sections.

## Facts to recheck

These change often. Recheck them, then update the post’s `updated` date.

| Fact | Used in | Source |
| --- | --- | --- |
| WhatsApp removed order tools from the Business app from 15 November 2026; active orders until 28 December 2026 | Orders | [WhatsApp Help Center](https://faq.whatsapp.com/945451233102323) |
| Meta Business Agent: select businesses in limited countries, free allowance, Meta One plans | Auto reply, chatbot, ChatGPT | [WhatsApp Help Center](https://faq.whatsapp.com/291930066973116) |
| ChatGPT left WhatsApp on 15 January 2026 and is back for EEA and Türkiye numbers | ChatGPT | [OpenAI Help Center](https://help.openai.com/en/articles/10193193-chatgpt-on-whatsapp) |
| General-purpose AI assistants restricted on the Business Platform; service messages charged since 1 October 2026 | Chatbot, ChatGPT | [Meta for Developers](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers/) |
| WhatsApp testing a monthly cap on unanswered messages | Follow-ups | [TechCrunch](https://techcrunch.com/2025/10/17/whatsapp-will-curb-the-number-of-messages-people-and-businesses-can-send-without-a-response/) |
| Linked devices: up to four, logged out after 14 days without phone use | Auto reply, chatbot, ChatGPT | [WhatsApp Help Center](https://faq.whatsapp.com/647349420360876) |

The posts describe Wapzora as connecting through Linked devices. Keep it that way: Wapzora isn’t part of Meta’s WhatsApp Business Platform, so don’t describe it as an official API or Meta partner.

## Adding a post

1. Add a file in `src/content/blog/` that exports a `Post` (see `types.ts`), and add it to `posts` in `src/content/blog/index.ts`.
2. Keep `seoTitle` to 50 characters or fewer, so the title with “ | Wapzora” fits in 60, and keep `description` between 120 and 160 characters.
3. Give every `h2` block a unique `id`. Internal links start with `/`.
4. Run `npm run build`. The new post, its share image, the sitemap and both llms files are generated.

## After launch

1. In [Google Search Console](https://search.google.com/search-console/) and [Bing Webmaster Tools](https://www.bing.com/webmasters/), resubmit `/sitemap.xml` and request indexing for `/blog` and each post.
2. Check one post in the [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema Markup Validator](https://validator.schema.org/).
3. After four weeks, compare impressions and positions for each primary keyword. Add the questions people search to the post’s FAQ.
