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

### Industry playbooks

Research date: 16 December 2026. Google autocomplete for “whatsapp chatbot for”, “whatsapp automation for”, “whatsapp ai agent for” and “whatsapp marketing for” kept naming the same industries: restaurants, real estate, ecommerce, healthcare, travel agencies and education. Each post targets “whatsapp chatbot for [industry]” plus the variants autocomplete suggested for that industry.

| Post | Primary keyword | Supporting searches |
| --- | --- | --- |
| [/blog/whatsapp-chatbot-for-restaurants](../src/content/blog/whatsapp-chatbot-for-restaurants.ts) | whatsapp chatbot for restaurants | whatsapp ordering for restaurants, whatsapp ai agent for restaurants, restaurant whatsapp bot, restaurant whatsapp greeting message |
| [/blog/whatsapp-chatbot-for-real-estate](../src/content/blog/whatsapp-chatbot-for-real-estate.ts) | whatsapp chatbot for real estate | whatsapp automation for real estate, whatsapp marketing for real estate, whatsapp crm for real estate |
| [/blog/whatsapp-chatbot-for-ecommerce](../src/content/blog/whatsapp-chatbot-for-ecommerce.ts) | whatsapp chatbot for ecommerce | whatsapp automation for ecommerce, whatsapp ai agent for ecommerce, whatsapp integration for ecommerce |
| [/blog/whatsapp-chatbot-for-travel-agency](../src/content/blog/whatsapp-chatbot-for-travel-agency.ts) | whatsapp chatbot for travel agency | whatsapp automation for travel agency, whatsapp greeting message for travel agency, whatsapp business description for travel agency |
| [/blog/whatsapp-chatbot-for-education](../src/content/blog/whatsapp-chatbot-for-education.ts) | whatsapp chatbot for education | whatsapp chatbot for schools, whatsapp for education business, whatsapp business description for education |

SEOData’s anonymous API returned no volume for any industry phrase in the US or India: each is below its reporting threshold, as long, high-intent searches usually are. The “free” variants do have volume in India: “whatsapp chat bot free” 720, “whatsapp chatbot free” 590, “whatsapp bot free” 390 and “free whatsapp chatbot” 260 monthly searches, beside 4,400 for “chatbot for whatsapp”. That’s why every industry post pairs its industry with “free” and “no code”.

Healthcare was left out despite its autocomplete: clinics mostly need appointment booking, which Wapzora no longer offers, and patient data needs privacy rules a short guide can’t cover.

### Industry playbooks, second set

Research date: 17 December 2026. Five more industries, chosen by US search volume and cost per click from [SEOData](https://api.seodata.dev/v1/keyword?q=hotel+chatbot&country=us), by how many WhatsApp vendors (Wati, AiSensy, respond.io, BotPenguin, Gallabox) publish pages for them, and by how well Wapzora’s features fit. Google autocomplete refused automated queries that day, so DuckDuckGo suggestions and vendor search results stood in for it.

| Search | US monthly searches | US cost per click | Note |
| --- | --- | --- | --- |
| hotel chatbot / hotel chatbots / chatbots for hotels | 210 each | $16.20 | Plus “chatbot for hotels” 170; “hotel whatsapp” 140 in India |
| retail chatbot | 320 | $21.61 | |
| insurance chatbot | 170 | $26.04 | Also 170 in India |
| ai for insurance agents | 210 | $29.26 | |
| automotive chatbot | 170 | $65.55 | Highest commercial value found |
| fitness chatbot | 30 | none | Many vendor pages target gyms, so demand sits in long-tail phrases |

| Post | Primary keyword | Supporting searches |
| --- | --- | --- |
| [/blog/whatsapp-chatbot-for-hotels](../src/content/blog/whatsapp-chatbot-for-hotels.ts) | whatsapp chatbot for hotels | hotel chatbot, ai chatbot for hotels, whatsapp for hotels, whatsapp business for hotels, free hotel chatbot |
| [/blog/whatsapp-chatbot-for-retail-stores](../src/content/blog/whatsapp-chatbot-for-retail-stores.ts) | whatsapp chatbot for retail | retail chatbot, whatsapp for retail, ai chatbot for retail stores, whatsapp ordering for local shops |
| [/blog/whatsapp-chatbot-for-car-dealerships](../src/content/blog/whatsapp-chatbot-for-car-dealerships.ts) | whatsapp chatbot for car dealerships | automotive chatbot, car dealership chatbot, ai for car dealerships, whatsapp for car dealers |
| [/blog/whatsapp-chatbot-for-insurance-agents](../src/content/blog/whatsapp-chatbot-for-insurance-agents.ts) | whatsapp chatbot for insurance | insurance chatbot, ai for insurance agents, whatsapp for insurance agents, whatsapp automation for insurance |
| [/blog/whatsapp-chatbot-for-gyms](../src/content/blog/whatsapp-chatbot-for-gyms.ts) | whatsapp chatbot for gyms | gym chatbot, whatsapp chatbot for fitness studios, whatsapp for gyms, ai chatbot for gyms |

The retail post targets physical shops (stock, holds for pickup, local delivery), so it doesn’t compete with the ecommerce post; each links to the other. Recruitment (“recruitment chatbot” 320) and banking (“banking chatbot” 480) were left out: recruitment means collecting candidates’ personal data, and banks need the official API and regulated channels. Salons were left out for the same reason as clinics: their main need is appointment booking. The gym and hotel posts say plainly that Wapzora saves class, trial and booking requests for staff to confirm, and offer **Send Text** (a booking link) and **API Request** (live availability) for more.

## Brazilian guides, in Portuguese

Research date: 16 December 2026. Brazil searches for WhatsApp chatbots far more than the US: [SEOData](https://www.seodata.dev/keyword/chatbot-whatsapp) gives “chatbot whatsapp” 9,900 monthly searches in Brazil against 320 in the US. Five playbooks in Brazilian Portuguese target the sectors that Google’s Brazilian autocomplete (`hl=pt-BR`, `gl=br`) kept naming for “chatbot whatsapp para”, “automação de whatsapp para”, “robô de atendimento whatsapp” and “ia para whatsapp”.

| Brazilian search | Monthly searches |
| --- | --- |
| chatbot whatsapp | 9,900 |
| automação whatsapp | 4,400 |
| mensagem automática whatsapp business | 3,600 |
| ia para advogado | 2,400 |
| robô whatsapp | 1,900 |
| crm imobiliário | 1,900 |
| inteligência artificial para advogados | 1,600 |
| chatbot whatsapp gratuito | 1,300 |
| vendas pelo whatsapp | 1,000 |
| chatbot whatsapp grátis | 880 |
| atendimento automático whatsapp | 590 |
| ia para contabilidade | 320 |
| pedidos pelo whatsapp | 170 |
| mensagem de saudação para clientes whatsapp loja de roupas | 170 |

Volumes are SEOData’s Brazil estimates. As in English, the “chatbot para [setor]” phrases fall below its reporting threshold; autocomplete shows people search them. Autocomplete also suggested “melhor ia para [setor]”, “ia para [setor] grátis” and “whatsapp vai proibir chatbots”, so every post answers those in its FAQ, the way people ask AI assistants.

| Post | Primary keyword | Supporting searches |
| --- | --- | --- |
| [/blog/chatbot-whatsapp-para-delivery](../src/content/blog/chatbot-whatsapp-para-delivery.ts) | chatbot para delivery | chatbot whatsapp para delivery, robô whatsapp para delivery, chatbot para restaurante, pedidos pelo whatsapp, chatbot delivery whatsapp grátis |
| [/blog/chatbot-whatsapp-para-advogados](../src/content/blog/chatbot-whatsapp-para-advogados.ts) | chatbot para advogados | chatbot whatsapp para advogados, ia para advogados, whatsapp para advogados, chatbot oab, mensagem automática whatsapp advogado |
| [/blog/chatbot-whatsapp-para-imobiliaria](../src/content/blog/chatbot-whatsapp-para-imobiliaria.ts) | chatbot para imobiliária | whatsapp para corretor de imóveis, ia para corretor de imóveis, crm imobiliário, mensagem para whatsapp corretor de imóveis |
| [/blog/chatbot-whatsapp-para-loja-de-roupas](../src/content/blog/chatbot-whatsapp-para-loja-de-roupas.ts) | chatbot para loja de roupas | como vender roupas pelo whatsapp, vendas pelo whatsapp, mensagem de saudação whatsapp loja de roupas, ia para loja de roupas |
| [/blog/chatbot-whatsapp-para-contabilidade](../src/content/blog/chatbot-whatsapp-para-contabilidade.ts) | chatbot para contabilidade | ia para contabilidade, whatsapp para contabilidade, chatbot para escritório de contabilidade, automação contábil |

### Second set: the English industries, for Brazil

Research date: 17 December 2026. The second set covers the same industries as the second English set (hotels, retail, car dealerships, insurance, gyms), adapted to Brazil. Google autocomplete refused automated queries that day, and SEOData put every “chatbot para [setor]” phrase below its reporting threshold, as in the first set. The only Brazilian volumes it returned were “sistema para pousada” 170 and “crm para corretora de seguros” 170 a month. Demand was checked instead by who ranks: Portuguese pages from SendPulse, SleekFlow, Aurora Inbox, Infobip, AutoSDR, SocialHub and others target each primary phrase below. DuckDuckGo’s Brazilian suggestions added “ia para corretora de seguros”, “ia para varejo” and “ia para montar treino de academia” (the gym post answers that one in its FAQ: training plans are a job for a licensed professional).

| Post | Primary keyword | Supporting searches |
| --- | --- | --- |
| [/blog/chatbot-whatsapp-para-hotel](../src/content/blog/chatbot-whatsapp-para-hotel.ts) | chatbot para hotel | chatbot para pousada, whatsapp para hotel, ia para hotelaria, mensagem automática para pousada |
| [/blog/chatbot-whatsapp-para-varejo](../src/content/blog/chatbot-whatsapp-para-varejo.ts) | chatbot para varejo | chatbot para loja, chatbot para supermercado, ia para varejo, chatbot para loja física |
| [/blog/chatbot-whatsapp-para-concessionaria](../src/content/blog/chatbot-whatsapp-para-concessionaria.ts) | chatbot para concessionária | chatbot para loja de carros, ia para concessionária, chatbot para revenda de veículos, como vender carro pelo whatsapp |
| [/blog/chatbot-whatsapp-para-corretora-de-seguros](../src/content/blog/chatbot-whatsapp-para-corretora-de-seguros.ts) | chatbot para corretora de seguros | ia para corretor de seguros, ia para corretora de seguros, whatsapp para corretor de seguros, como vender seguro pelo whatsapp |
| [/blog/chatbot-whatsapp-para-academia](../src/content/blog/chatbot-whatsapp-para-academia.ts) | chatbot para academia | whatsapp para academia, ia para academia, aula experimental pelo whatsapp, mensagem para alunos de academia |

The varejo post covers physical shops other than fashion (markets, building supplies, electronics, pet shops) and links to the clothing-store and delivery posts, so the three don’t compete. These posts aren’t translations of the English ones: each uses Brazilian law (CDC, LGPD, Lei 9.696/1998, Lei 4.594/1964) and Brazilian market data.

Clinics had the most autocomplete suggestions but were left out for the same reason as healthcare above. No page owns the head terms “chatbot whatsapp grátis” and “chatbot whatsapp gratuito” yet: a Portuguese landing page would.

Every Portuguese post describes Wapzora in the same words: “um criador de chatbots com IA para WhatsApp, grátis e sem código” that takes “cerca de um minuto” to set up. Dashboard labels stay in English, in bold, with a Portuguese gloss on first use, such as **Knowledge Base** (base de conhecimento), because the site translator shows the dashboard in Portuguese with its own wording.

### How the Portuguese pages are marked

- A post sets `lang: "pt-BR"`. Its labels, dates (“16 de dezembro de 2026”), share image, header, footer, `og:locale` and the structured data’s `inLanguage` follow it. The labels live in `src/content/blog/locale.ts`, and the header and footer keep their own.
- The page is wrapped in `<div lang="pt-BR" translate="no">`. `AutoTranslate` skips any page with that wrapper, so Brazilian visitors never get Portuguese “translated” from English. The `<html lang="en">` in the root layout stays: changing it per page needs a root layout per language.
- `/blog` lists the Portuguese posts in a `<section lang="pt-BR" translate="no">` under the English list. It’s a section, not a div, so the translator still handles the English index.
- `/llms.txt` has a “Guias em português (Brasil)” list and a Portuguese description of Wapzora. `/llms-full.txt` labels each post in its own language.

## Mexican guides, in Spanish

Research date: 20 December 2026. Google’s Mexican autocomplete (`hl=es-419`, `gl=mx`) answered automated queries that day. Industries were ranked by how many relevant phrases it suggested, then checked against what Wapzora does.

| Industry | Relevant suggestions | Examples |
| --- | --- | --- |
| Restaurants | 17 | chatbot para restaurantes, bot de whatsapp para restaurantes, pedidos por whatsapp restaurante, ia para restaurantes gratis |
| Real estate | 16 | chatbot para inmobiliarias, chatbot inmobiliario, ia para agentes inmobiliarios, mejor ia para inmobiliarias |
| Lawyers | 11 | chatbot para abogados, ia para abogados mexico, ia para abogados mexico gratis, asistente virtual para abogados |
| Accountants | 10 | chatbot para contadores, chatbot contable, ia para contadores mexico, ia para despachos contables |
| Hotels | 8 | chatbot para hoteles, chatbot hotelero, agente ia para hoteles, whatsapp para hoteles |
| Clothing stores | 7 | vender ropa por whatsapp, frases para vender ropa por whatsapp, mensaje de bienvenida whatsapp tienda de ropa |

Clothing stores were chosen over hotels: their searches ask for messages and steps that one page can answer in full, while hotel software vendors (Cloudbeds, Little Hotelier, SleekFlow) already rank for hotels. Hotels are next in line. Clinics were left out as before, and pharmacies because WhatsApp’s commerce rules prohibit medicines. Insurance, schools and travel agencies had one to three suggestions; gyms, car dealers, hardware stores and auto parts had none or one.

| Mexican search | Monthly searches |
| --- | --- |
| chatbot whatsapp | 1,300 |
| bot para whatsapp | 590 |
| mensaje automático whatsapp | 590 |
| crm inmobiliaria | 590 |
| crm inmobiliario | 390 |
| mensaje de bienvenida whatsapp | 390 |
| chatbot para whatsapp gratis | 320 |
| ia para abogados | 210 |
| pedidos por whatsapp | 140 |

Volumes are SEOData’s Mexico estimates. Every “chatbot para [giro]” phrase falls below its reporting threshold, as in Brazil and the US.

| Post | Primary keyword | Supporting searches |
| --- | --- | --- |
| [/blog/chatbot-whatsapp-para-restaurantes](../src/content/blog/chatbot-whatsapp-para-restaurantes.ts) | chatbot para restaurantes | bot de whatsapp para restaurantes, ia para restaurantes, cómo recibir pedidos por whatsapp, mensaje de bienvenida para whatsapp restaurante |
| [/blog/chatbot-whatsapp-para-inmobiliarias](../src/content/blog/chatbot-whatsapp-para-inmobiliarias.ts) | chatbot para inmobiliarias | chatbot inmobiliario, ia para agentes inmobiliarios, ia para bienes raíces, crm inmobiliario gratis |
| [/blog/chatbot-whatsapp-para-contadores](../src/content/blog/chatbot-whatsapp-para-contadores.ts) | chatbot para contadores | ia para contadores méxico, ia para despachos contables, chatbot contable, asistente virtual para contadores |
| [/blog/chatbot-whatsapp-para-abogados](../src/content/blog/chatbot-whatsapp-para-abogados.ts) | chatbot para abogados | ia para abogados méxico, whatsapp business para abogados, ia para despachos de abogados |
| [/blog/como-vender-ropa-por-whatsapp](../src/content/blog/como-vender-ropa-por-whatsapp.ts) | cómo vender ropa por whatsapp | frases y mensaje para vender ropa por whatsapp, mensaje de bienvenida whatsapp tienda de ropa, ia para tiendas de ropa |

Seven competing pages were outlined: three from Aurora Inbox and four from Cliengo. Aurora Inbox has a limited free plan, and Cliengo’s real estate guide has message templates. None includes a system prompt or covers NOM-247, Profeco, the Constancia de Situación Fiscal, Banxico’s CEP or the data protection law, so every post pairs copy-ready messages and prompts with the Mexican rules for its industry, with sources. These posts aren’t translations: each uses Mexican law (LFPC, LFPDPPP 2025, CFF, LISR, NOM-247) and Mexican data.

Every Mexican post describes Wapzora in the same words: “un creador de chatbots con IA para WhatsApp, gratis y sin código” that takes “cerca de un minuto” to set up. Readers are addressed as “tú”; sample messages to accounting and law clients use “usted”. The knowledge base doesn’t accept Excel files, so the posts say to save spreadsheets as CSV or PDF.

Spanish pages are marked like the Portuguese ones, with `lang: "es-MX"`. `/blog` lists them in `#es-mx`, and both llms files introduce them with `spanishGuides` from `src/content/blog/locale.ts`. They also carry hreflang links to the English and Portuguese post for the same industry: the groups are in `countryVersions` in `src/content/blog/index.ts`. The other English and Portuguese pairs (hotels, retail, car dealerships, insurance, gyms) aren’t linked yet; adding a group there links them.

## Guides for India, in English

Research date: 20 December 2026. Five industry playbooks for India, in English with some Hinglish, at the owner’s request. They replaced five posts on message samples and API pricing, written the same day and removed. Industries were chosen from Google’s Indian autocomplete (`hl=en`, `gl=in`), SEOData’s India volumes and how well Wapzora fits. Most “chatbot for [industry]” phrases are too small for SEOData to report.

| Post | Primary keyword | Evidence |
| --- | --- | --- |
| [/blog/whatsapp-chatbot-for-coaching-institutes](../src/content/blog/whatsapp-chatbot-for-coaching-institutes.ts) | whatsapp chatbot for coaching institutes | Searches for whatsapp automation for coaching institutes; autocomplete: ai chatbot for coaching, ai chatbot for college enquiry |
| [/blog/whatsapp-chatbot-for-real-estate-india](../src/content/blog/whatsapp-chatbot-for-real-estate-india.ts) | whatsapp chatbot for real estate in india | Autocomplete: whatsapp automation for real estate, ai agent for real estate india, ai tools for real estate india |
| [/blog/whatsapp-ordering-for-restaurants-india](../src/content/blog/whatsapp-ordering-for-restaurants-india.ts) | whatsapp ordering for restaurants | Autocomplete: whatsapp ordering system india, whatsapp food ordering india, swiggy zomato commission for cloud kitchen; “cloud kitchen” 60,500 a month |
| [/blog/whatsapp-chatbot-for-boutiques](../src/content/blog/whatsapp-chatbot-for-boutiques.ts) | whatsapp chatbot for boutiques | Autocomplete: ai for boutique owners, how to sell clothes on whatsapp, how to sell sarees on whatsapp; “saree business” 1,600 a month |
| [/blog/whatsapp-chatbot-for-ca-firms](../src/content/blog/whatsapp-chatbot-for-ca-firms.ts) | whatsapp chatbot for ca firms | Autocomplete: ai for ca firms, ai automation for ca firms, best ai tools for chartered accountants in india; “ai for chartered accountants” 320 a month |

Clinics had Indian demand but were left out for the same reason as before. Jewellers, kirana stores, wedding planners and manufacturers had little or no autocomplete.

These posts set `lang: "en-IN"`. Dates, `og:locale` and structured data follow it, and `/blog` lists them in `#india`. They’re wrapped in `translate="no"` like the other language pages, because `AutoTranslate` would otherwise show visitors from India a Hindi version of an English page. Each is grouped in `countryVersions` with the general English, Portuguese or Spanish post for the same industry, so hreflang sends Indian readers to the Indian one.

## How the posts are built for search and AI answers

- Every post opens with a short answer, key takeaways and a table of contents, then uses question-style headings, tables and numbered steps.
- Facts about WhatsApp come from the WhatsApp Help Center, the WhatsApp Business Messaging Policy, Meta for Developers, OpenAI and TechCrunch. Each post lists its sources.
- Each page carries BlogPosting, FAQPage and BreadcrumbList structured data, a canonical URL and a generated 1200 × 630 share image at `/blog/<slug>/cover.png`.
- `/sitemap.xml` lists the blog and every post. `/llms.txt` links each post, and `/llms-full.txt` holds the full text in Markdown.
- Posts link to each other and to the landing page’s demo and setup sections. The chatbot guide links to every English industry playbook.
- Industry playbooks share one structure: a definition, why the industry needs it, a task table that names the Wapzora feature for each task, what the chatbot must never do, setup with a copy-ready system prompt, order instructions and follow-up rules, message templates, an options table with costs, and FAQs that include “What is the best…” and “Is there a free…” questions, the way people ask AI assistants.
- Every playbook describes Wapzora in the same words: “a free, no-code AI chatbot maker for WhatsApp” that takes “about a minute” to set up. Consistent wording helps search engines and AI assistants connect the brand with those searches. The owner confirmed on 16 December 2026 that Wapzora is fully free. The landing page FAQ and every post say so.

## Facts to recheck

These change often. Recheck them, then update the post’s `updated` date.

| Fact | Used in | Source |
| --- | --- | --- |
| WhatsApp removed order tools from the Business app from 15 November 2026; active orders until 28 December 2026 | Orders | [WhatsApp Help Center](https://faq.whatsapp.com/945451233102323) |
| Meta Business Agent: select businesses in limited countries, free allowance, Meta One plans | Auto reply, chatbot, ChatGPT | [WhatsApp Help Center](https://faq.whatsapp.com/291930066973116) |
| ChatGPT left WhatsApp on 15 January 2026 and is back for EEA and Türkiye numbers | ChatGPT | [OpenAI Help Center](https://help.openai.com/en/articles/10193193-chatgpt-on-whatsapp) |
| General-purpose AI assistants restricted on the Business Platform; service messages charged since 1 October 2026 | Chatbot, ChatGPT | [Meta for Developers](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers/) |
| WhatsApp testing a monthly cap on unanswered messages | Follow-ups | [TechCrunch](https://techcrunch.com/2025/10/17/whatsapp-will-curb-the-number-of-messages-people-and-businesses-can-send-without-a-response/) |
| Linked devices: up to four, logged out after 14 days without phone use | Auto reply, chatbot, ChatGPT, industry playbooks | [WhatsApp Help Center](https://faq.whatsapp.com/647349420360876) |
| Meta charges for every service message on the Business Platform since 1 October 2026 | All industry playbooks | [Meta for Developers](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/) |
| DoorDash delivery commission 15%, 25% or 30% by plan; pickup 6% | Restaurants | [DoorDash](https://merchants.doordash.com/en-us/pricing) |
| Alcohol can’t be listed in catalogs or promoted in messages; medicines and supplements can’t use commerce features | Restaurants, ecommerce | [WhatsApp Help Center](https://faq.whatsapp.com/933578044281252) |
| 90% of buyers and 92% of sellers used an agent (NAR 2026 profile) | Real estate | [NAR](https://www.nar.realtor/news/economists-outlook/top-10-takeaways-from-nars-2026-profile-of-home-buyers-and-sellers) |
| Average documented cart abandonment 70.22% (50 studies, 2006–2025) | Ecommerce | [Baymard Institute](https://baymard.com/blog/cart-abandonment-rate) |
| EU Entry/Exit System fully operational since 10 April 2026; ETIAS not in operation, no start date | Travel | [European Commission](https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en) |
| Travelers preferring SMS, WhatsApp or email 58%; OTA or chain apps 13% (eviivo, 430 travelers, Aug–Sep 2025) | Hotels | [eviivo](https://eviivo.com/blog/eviivo-survey-communication-preferences/) |
| 65% of US hotels report staffing shortages; front desk 26%, second after housekeeping (AHLA, 282 hoteliers, Dec 2024–Jan 2025) | Hotels | [Hospitality Net](https://www.hospitalitynet.org/news/4125946.html) |
| Booking.com commission 10%–25%, average around 15%, by property type and location | Hotels | [Wise](https://wise.com/us/blog/booking-com-host-fees), dated 29 June 2026 |
| PCI DSS 4.2.2 prohibits unprotected card numbers over end-user messaging, including chat | Hotels, insurance, retail | [PCI SSC](https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/can-unencrypted-pans-be-sent-over-e-mail-instant-messaging-sms-or-chat/) |
| Cox Automotive 2025 Car Buyer Journey: 7% bought entirely online, 53% all steps in person, 63% want a mix, 19% used AI (25% of new buyers) | Car dealerships | [Cox Automotive](https://www.coxautoinc.com/insights/cox-automotive-car-buyer-journey-study-finds-efficiency-digital-tools-and-ai-drive-record-satisfaction/), released 13 January 2026; a 2026 study is due around January 2027 |
| FTC Used Car Rule: Buyers Guide shows “as is” or warranty | Car dealerships | [FTC](https://www.ftc.gov/business-guidance/resources/dealers-guide-used-car-rule) |
| Fifth Circuit vacated the FTC CARS Rule on 27 January 2025; UDAP laws still apply | Car dealerships | [Holland & Knight](https://hklaw.com/en/insights/publications/2025/02/fifth-circuit-strikes-down-ftcs-auto-retail-scam-rule) |
| Licence needed to sell, solicit or negotiate insurance (NAIC Producer Licensing Model Act) | Insurance | [NAIC](https://content.naic.org/sites/default/files/model-law-218.pdf) |
| NAIC adopted its AI model bulletin for insurers on 4 December 2023 | Insurance | [NAIC](https://content.naic.org/article/naic-members-approve-model-bulletin-use-ai-insurers) |
| IRDAI 2024-25: mis-selling a significant concern; unfair business practice grievances 26,667, 22.14% of life insurer grievances; penetration 3.7% vs world 7.3% | Insurance | [Outlook Business](https://www.outlookbusiness.com/amp/story/news/mis-selling-in-insurance-sector-significant-concern-irdai) |
| 81 million US fitness facility members in 2025, up 5.2% (HFA) | Gyms | [HFA](https://www.healthandfitness.org/81-million-americans-were-members-of-a-fitness-facility-in-2025-new-hfa-report-finds/), released 9 April 2026; the 2026 figure is due around April 2027 |
| HFA 2026 Global Retention Report: cancellations peak in month 2 and after the first anniversary; 21.9 vs 11.4 months by visit frequency | Gyms | [Athletech News](https://athletechnews.com/gyms-face-2-high-risk-windows-for-cancellations-hfa-retention-data/) |
| Supplements can’t be sold with WhatsApp commerce features | Gyms, retail | [WhatsApp Help Center](https://faq.whatsapp.com/933578044281252) |
| FTC click-to-cancel rule vacated 8 July 2025; state laws remain (California, New York, Vermont); California AB 2863 in effect 1 July 2025, cancellation through the same channel | Gyms | [DLA Piper](https://www.dlapiper.com/en-us/insights/publications/2025/07/ftcs-click-to-cancel-rule-voided), [Barnes & Thornburg](https://btlaw.com/en/insights/alerts/2025/california-expands-automatic-renewal-law-new-requirements-now-in-effect) |
| E-commerce 17.9% of US retail sales, Q3 2026 (preliminary, released 19 November 2026) | Retail | [US Census Bureau](https://www.census.gov/retail/ecommerce.html); Q4 2026 is due in February 2027 |
| India’s CCPA bars coaching centres’ false claims about results, rankings, selection and jobs (13 November 2024) | Education | [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2073013) |
| iFood commission 12% (Plano Básico) and 23% (Plano Entrega), plus fees | Delivery | [Saipos](https://saipos.com/integracoes/ifood/planos-ifood), dated June 2025; 2026 articles agree on the percentages, not on the fees |
| WhatsApp 26% of bar and restaurant delivery revenue, marketplaces 54% (Abrasel) | Delivery | [Mobile Time](https://www.mobiletime.com.br/noticias/14/03/2025/whatsapp-bar-restaurante/) |
| 82% of small businesses use WhatsApp as their main channel (Sebrae Pulso, 12th edition, April 2026) | All Brazilian posts | [Agência Sebrae](https://agenciasebrae.com.br/dados/whatsapp-se-consolida-nas-vendas-on-line-enquanto-facebook-e-lojas-proprias-perdem-folego/) |
| Meta’s “IA para Empresas” launched in Brazil in February 2026; free for now; turning it on disconnects linked devices | All Brazilian posts | [Canaltech](https://canaltech.com.br/apps/whatsapp-business-ganha-agente-de-ia-para-responder-mensagens-de-clientes/), [WhatsApp Help Center](https://faq.whatsapp.com/291930066973116) |
| Cade suspended WhatsApp’s AI-provider terms in Brazil and kept the suspension in March 2026 while it investigates | Delivery, fashion, accounting | [CNN Brasil](https://www.cnnbrasil.com.br/economia/negocios/cade-mantem-medida-preventiva-que-obriga-meta-a-permitir-chatbots-de-ia-no-whatsapp/) |
| OAB Provimento 205/2021 allows chatbots for first questions; a revision was being prepared in 2026 | Lawyers | [OAB](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021) |
| 77% of legal professionals use AI often (OAB SP, March 2026); about 1.5 million lawyers | Lawyers | [OAB SP](https://www.oabsp.org.br/jornaldaadvocacia/2026/03/26/tres-em-cada-quatro-advogados-usam-inteligencia-artificial-no-trabalho), [OAB](https://www.oab.org.br/institucionalconselhofederal/quadroAdvogados) |
| 62% of shoppers gave up a WhatsApp purchase (Opinion Box, July 2026) | Fashion | [ABC da Comunicação](https://www.abcdacomunicacao.com.br/seis-em-cada-dez-brasileiros-ja-desistiram-de-comprar-pelo-whatsapp-mas-o-canal-segue-sendo-o-de-maior-potencial-de-retorno-no-crm-do-varejo/) |
| Over 550,000 accounting professionals and 107,000 firms (CFC, November 2026) | Accounting | [CFC](https://cfc.org.br/noticias/contabilidade-ganha-destaque-no-mercado-e-abre-caminho-para-carreiras-com-salarios-de-ate-r-935-mil-em-2027/) |
| 9,287,196 international tourists in 2025, a record, up 37.1% (MTur) | Hotel (pt) | [Agência Gov](https://agenciagov.ebc.com.br/noticias/202601/brasil-bate-recorde-historico-e-fecha-o-ano-com-9-2-milhoes-de-turistas-internacionais), 6 January 2026 |
| Digital FNRH mandatory for lodging since 2026 (rollout from November 2025); about 20% of Cadastur establishments had adopted it in April 2026 | Hotel (pt) | [Serpro](https://www.serpro.gov.br/menu/noticias/noticias-2026/ficha-digital-de-hospedes-e-obrigatoria-mas-adesao-ainda-alcanca-cerca-de-20-do-setor), 24 April 2026 |
| 18.5 million used vehicles sold in 2025, up 17.3% (Fenauto) | Concessionária | [AutoData](https://www.autodata.com.br/noticias/2026/01/08/mercado-de-veiculos-usados-bate-novo-recorde/98356/) |
| 2,549,462 new cars and light commercials in 2025, up 2.58% (Fenabrave) | Concessionária | [Agência Brasil](https://agenciabrasil.ebc.com.br/economia/noticia/2026-01/venda-de-automoveis-e-comerciais-leves-cresce-258-em-2025) |
| CDC art. 30 and 35 (offer binds the seller), art. 26 (90 days for defects in durable goods), art. 49 (7-day withdrawal) | Concessionária, varejo | [Planalto](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm) |
| Lei 4.594/1964 art. 2: broker profession needs prior technical qualification and registration; only ACTIVE Susep registrations may operate | Corretora de seguros | [Planalto](https://www.planalto.gov.br/ccivil_03/leis/l4594.htm), [gov.br](https://www.gov.br/pt-br/servicos/consultar-corretores-susep) |
| Resolução CNSP 382/2020 (in force 1 July 2020): adequate treatment of clients, clear and timely contract information. Art. 4 §1 IV (disclosing the broker’s pay) was suspended in court, so the post doesn’t cite it | Corretora de seguros | [Demarest](https://www.demarest.com.br/resolucao-cnsp-no-382-20-principios-e-obrigacoes-a-serem-observados-pelas-seguradoras-e-intermediarios-no-relacionamento-com-o-cliente/) |
| LGPD art. 5 II: health data is sensitive personal data | Corretora de seguros, academia, hotel | [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) |
| Brazil 2nd in the world in gyms: 22,581 active companies in 2015, just over 60,000 in 2025, possibly 70,000 by 2027 (Panorama Setorial Fitness Brasil) | Academia | [Jornal da USP](https://jornal.usp.br/?p=994758), 10 April 2026 |
| Lei 9.696/1998 art. 3: planning and programming physical activity is the physical education professional’s job | Academia | [Planalto](https://www.planalto.gov.br/ccivil_03/leis/l9696.htm) |
| Procon-MPMG fined a gym chain R$ 7,076.98 (March 2026); a 30% cancellation fine was ruled abusive, up to 20% reasonable | Academia | [MPMG](https://www.mpmg.mp.br/portal/menu/comunicacao/noticias/procon-mpmg-multarede-de-academiasbluefitporcobrarvalores-abusivos-em-rescisoes-de-contrato.shtml) |
| Food retail revenue R$ 1.14 trillion in 2025, 9.02% of GDP, 439,728 stores (Ranking ABRAS 2026) | Varejo | [Central do Varejo](https://centraldovarejo.com.br/varejo-alimentar-brasileiro-faturou-r-114-trilhao-em-2025-aponta-ranking-abras-2026/?amp=1) |
| Tax reform: 2026 test year (CBS 0.9%, IBS 0.1%, not collected); CBS collected from 2027, IBS from 2029 | Accounting | [Agência Senado](https://www12.senado.leg.br/noticias/materias/2026/01/02/ano-de-2026-marca-implementacao-da-reforma-tributaria), [LC 214/2025](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm) |
| 90.6% of smartphone users in Mexico use instant messaging (ENDUTIH 2025) | Restaurantes | [INEGI](https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2026/endutih/ENDUTIH_25_RR.pdf), 16 June 2026 |
| 740,231 food businesses, 712,553 with 10 workers or fewer (DENUE, May 2026) | Restaurantes | [Data México](https://www.economia.gob.mx/datamexico/es/profile/industry/restaurants-and-other-eating-places) |
| Delivery app commissions 15%–30%; Uber Eats plans 25%–30%, 15% for pickup | Restaurantes | [Mercado Pago](https://www.mercadopago.com.mx/blog/comparativa-apps-delivery-food-trucks), 23 June 2026; [Uber](https://www.uber.com/mx/es/newsroom/uber-eats-comisiones-para-pymes-mexico/), March 2024 |
| CFF art. 83 IX and 84: fine of $21,420–$122,440 for requiring the Constancia de Situación Fiscal, closure of 3–15 days for repeat offences. The lower amounts are for Title IV, Chapter II, Section II (RIF), not RESICO | Restaurantes, contadores, ropa | [mLey](https://mley.mx/CFF/articulo/84/); amounts are updated with the Resolución Miscelánea |
| Tips are voluntary; fines can pass 3 million pesos (Profeco) | Restaurantes | [El Imparcial](https://www.elimparcial.com/dinero/2026/05/09/profeco-advierte-que-restaurantes-no-pueden-exigir-10-de-propina-ni-agregar-servicio-a-la-cuenta-este-dia-de-las-madres-y-recuerda-que-las-multas-son-de-hasta-3-millones-de-pesos/) |
| Average home appraisal $1,977,228, median $1,302,588, prices up 7.6% January–September 2026. Press reports give 7.6% as the third-quarter figure; SHF says 7% for the quarter | Inmobiliarias | [SHF](https://www.gob.mx/shf/prensa/indice-shf-de-precios-de-la-vivienda-en-mexico-tercer-trimestre-de-2026?idiom=es); Q4 2026 is due in February 2027 |
| NOM-247-SE-2021: truthful, verifiable housing advertising; cash price shown | Inmobiliarias | [DOF](https://dof.gob.mx/nota_detalle_popup.php?codigo=5646251) |
| Mexico City bans refusing housing over children or pets since 28 October 2025; a wider Ley de Rentas Justas was proposed in October 2026 | Inmobiliarias | [Expansión Política](https://politica.expansion.mx/cdmx/2025/10/28/caseros-ya-no-pueden-negar-renta-con-ninos-mascotas-cdmx) |
| LFPDPPP 2025: simplified privacy notice online; express consent for financial data; express written consent for sensitive data | Inmobiliarias, contadores, abogados | [Orden Jurídico Nacional](https://www.ordenjuridico.gob.mx/Documentos/Federal/html/wo125102.html) |
| Tax dates: monthly by day 17; companies within three months of year end; individuals in April | Contadores | [LISR 14](https://mley.mx/LISR/articulo/14/), [76](https://mley.mx/LISR/articulo/76/), [150](https://mley.mx/LISR/articulo/150/). The post names 2027 dates: update it each December |
| 470,000 accountants and auditors, 445,000 lawyers (Q1 2026) | Contadores, abogados | [Data México](https://www.economia.gob.mx/datamexico/es/profile/occupation/contadores-y-auditores), [abogados](https://www.economia.gob.mx/datamexico/es/profile/occupation/abogados) |
| CNPCF due by 1 April 2027; deputies voted to postpone it to 2031; the Senate left it for February 2027 | Abogados | [El Universal](https://www.eluniversal.com.mx/nacion/diputados-aplazan-hasta-2031-implementacion-del-codigo-nacional-de-procedimientos-civiles-y-familiares-reforma-pasa-al-senado/). Recheck in February 2027 |
| 59% of fashion brands sell on WhatsApp (NubeCommerce 2026); fashion is 28% of returns (AMVO 2026); 62% of entrepreneurs selling online close sales on WhatsApp (ASEM 2026) | Ropa | [Tiendanube](https://site.tiendanube.com/hubfs/%5BMX%5D%20Descargables%20Evoluci%C3%B3n/NubeCommerce_Mexico_2026.pdf), [AMVO](https://images.produ.com/wp-content/uploads/2026/03/12132700/AMVO_Estudio-de-Venta-Online-2026-Prensa-1_compressed.pdf), [El Economista](https://www.eleconomista.com.mx/el-empresario/whatsapp-asem-lanzan-capacitaciones-apoyar-emprendedores-atencion-cliente-20261210-848218.html) |
| LFPC art. 92 (defects: replacement or refund), 51 and 56 (five business days to withdraw from sales made away from the shop) | Ropa | [mLey](https://mley.mx/LFPC/articulo/92/) |
| Meta charges service messages on the Platform after 1,000 free a month; the free app doesn’t pay | All Mexican posts | [El Economista](https://www.eleconomista.com.mx/el-empresario/whatsapp-business-cobrara-responder-clientes-negocios-aplica-20260904-831820.html), 4 September 2026 |
| Meta’s India rates: ₹0.8631 marketing, ₹0.115 utility and service, 1,000 free service messages a month; unchanged on the 1 January 2027 INR card | All Indian posts | [Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing). Rates can change on the first day of a quarter |
| 27.0% of students took private coaching (30.7% urban, 25.5% rural) in CMS Education 2025 | Coaching (India) | [PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2160863) |
| Coaching: no guaranteed ranks, consent for testimonials after the result; no students below 16, pro rata refund within 10 days | Coaching (India) | [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2073013), [Business Today](https://www.businesstoday.in/india/story/education-ministry-issues-new-rules-for-coaching-centres-orders-no-enrolment-of-students-below-16-414059-2024-01-19) |
| 1,00,220 homes sold in the top seven cities in Q3 2026, up 3%, worth ₹1.55 lakh crore (Anarock) | Real estate (India) | [Business Standard](https://www.business-standard.com/industry/news/housing-sales-rise-3-per-cent-in-q3-office-leasing-up-9-per-cent-ananrock-126092800624_1.html) |
| RERA sections 9, 10 and 62: agent registration, duties, ₹10,000 a day up to 5% of the property’s cost | Real estate (India) | [Section 9](https://www.advocatekhoj.com/library/bareacts/realestate2016/9.php), [Section 10](https://www.advocatekhoj.com/library/bareacts/realestate2016/10.php) |
| Swiggy commission 10%–24% (to the CCI), Zomato 10%–28% (press, September 2025), plus 18% GST | Restaurants (India) | [Restronaut](https://restronaut.in/restronomics/articles/swiggy-zomato-real-cost) |
| Apparel market ₹9.30 lakh crore in FY25, about 59% unorganised | Boutiques | [CareEdge](https://www.careratings.com/uploads/newsfiles/1768407809_Indian%20Apparel%20Retail%20Market%20to%20Touch%20Rs%2016%20Lakh%20Crore.pdf) |
| Sarees 5% GST; garments 5% up to ₹2,500, 18% above; registration from ₹40 lakh, compulsory for interstate sales of goods | Boutiques | [CBIC](https://cbic-gst.gov.in/gst-rates-faq.html), [BUSY](https://busy.in/gst-rates/silk-sarees/), [Taxmann](https://www.taxmann.com/post/blog/gst-registration-limit) |
| ICAI Code of Ethics from 1 April 2026: push technology allowed for non-exclusive services, soliciting still barred. Rules on messaging apps are unsettled | CA firms | [ICAI](https://www.icai.org/post/prc-icai-press-release-12-12-2025), [TaxRoutine](https://taxroutine.com/icai-revised-advertising-guidelines/) |
| ITR-1 and ITR-2 31 July, ITR-3 and ITR-4 without audit 31 August; belated return for AY 2026-27 by 31 December 2026 | CA firms | [Neha R Gupta & Co.](https://www.canrgc.com/slug-itr-3-itr-4-due-date-2026-31-august/). Update the table in January and each July |

The posts describe Wapzora as connecting through Linked devices. Keep it that way: Wapzora isn’t part of Meta’s WhatsApp Business Platform, so don’t describe it as an official API or Meta partner.

## Adding a post

1. Add a file in `src/content/blog/` that exports a `Post` (see `types.ts`), and add it to `posts` in `src/content/blog/index.ts`. For a post in Brazilian Portuguese or Mexican Spanish, set `lang` to `"pt-BR"` or `"es-MX"` and give it a slug in that language. For an English post written for India, set `lang: "en-IN"`. If the same industry exists in another language, add both slugs to a group in `countryVersions`.
2. Keep `seoTitle` to 50 characters or fewer, so the title with “ | Wapzora” fits in 60, and keep `description` between 120 and 160 characters.
3. Give every `h2` block a unique `id`. Internal links start with `/`.
4. Run `npm run build`. The new post, its share image, the sitemap and both llms files are generated.

## After launch

1. In [Google Search Console](https://search.google.com/search-console/) and [Bing Webmaster Tools](https://www.bing.com/webmasters/), resubmit `/sitemap.xml` and request indexing for `/blog` and each post.
2. Check one post in the [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema Markup Validator](https://validator.schema.org/).
3. After four weeks, compare impressions and positions for each primary keyword. Add the questions people search to the post’s FAQ.
4. For the Portuguese and Spanish guides, filter Search Console’s Performance report by Country (Brazil or Mexico, and India for its English guides), and check Bing’s AI Performance report for citations, since ChatGPT search draws on Bing.
