# Free tools

Ten public tools at `/tools`, added on 28 December 2026. They bring in searches the blog can't answer and lead visitors to Wapzora. All are free, with no sign-up.

| Tool | Path under `/tools/` | Competition seen | Where it runs |
| --- | --- | --- | --- |
| Auto-reply, greeting and away messages | `whatsapp-auto-reply-generator` | Medium | Browser |
| Payment reminders and follow-ups | `whatsapp-payment-reminder-generator` | Low | Browser |
| Quotes, as a message or PDF | `whatsapp-quote-generator` | Low | Browser |
| Chat analyzer for businesses | `whatsapp-chat-analyzer` | Low for business use | Browser |
| Menu or mini storefront with QR code | `whatsapp-menu-maker` | Medium | Browser, plus the `/menu` page |
| Text formatter | `whatsapp-text-formatter` | Medium | Browser |
| Website chat button | `whatsapp-button-generator` | High | Browser |
| AI message templates | `ai-whatsapp-template-generator` | High | API (`/v1/free-tools/ai`) |
| API pricing calculator | `whatsapp-api-pricing-calculator` | High | Browser |
| Link and QR code | `whatsapp-link-generator` | Very high | Browser |

## Where things are

- `src/content/tools/` holds each page's copy, FAQs, sources and dates. `/tools`, the sitemap and `/llms.txt` read the same list.
- `src/components/free-tools/` holds the tools themselves.
- `src/app/(site)/tools/` holds the page layout, one small `page.tsx` per tool and the share images.

To add a tool, write its content file, add it to `src/content/tools/index.ts`, give it an icon in `ToolCard.tsx` and create its `page.tsx`. Update `updated` whenever a page changes.

## Needed for the AI tool

The AI template generator needs `SITE_VISITS_SECRET`, with the same value on the website and on the API. Without it the tool says it isn't available and links to the generators that work without AI. The API allows each visitor 20 requests an hour and 3,000 a day in total (`FREE_TOOLS_DAILY_CAP`).

## Refreshing Meta's rates

Meta can change its rates on 1 January, 1 April, 1 July and 1 October, with a month's notice. In the month before each date, run:

```
node scripts/update-whatsapp-rates.mjs
```

It downloads Meta's current and announced rate cards in all 16 currencies and rewrites `src/components/free-tools/whatsappRates.json`. The calculator switches to a new card on its start date by itself. The script stops without writing if Meta changes the format.

## Facts to recheck

| Fact | Used in | Source |
| --- | --- | --- |
| 1,000 free service messages a month per number; service and in-window utility messages charged since 1 October 2026 | Pricing calculator | [Meta for Developers](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) |
| Businesses based in India must bill in rupees by 31 December 2026 | Pricing calculator | Same page |
| Templates can't start or end with a variable; body up to 1,024 characters | AI templates | [Meta for Developers](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review/) |
| Greeting message goes out after 14 days without a chat | Auto-reply | [WhatsApp Help Center](https://faq.whatsapp.com/501866148528310) |
| Export chat steps on iPhone and Android | Chat analyzer | [WhatsApp Help Center](https://faq.whatsapp.com/1180414079177245) |

## How shared menus work

A menu lives inside its own link, `/menu#<phone>.<data>`, so nothing is stored on a server and a changed price means a new link and QR code. `/menu` is kept out of search engines. A menu holds plain text only, and `decodeMenu()` checks every field, because anyone can write such a link. The analytics wrapper removes the part after `#`. Keep old links working: if the format changes, raise `VERSION` in `menuData.ts` and keep reading the old one.

## Privacy promises on these pages

Several pages say that text stays in the browser. Keep that true: mark anything a visitor types or loads as `notranslate`, because the site translator sends other page text to Google.
