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

### Industry playbooks, third set

Research date: 28 December 2026. Google’s US autocomplete (`hl=en`, `gl=us`) answered automated queries that day. About 34 industries without an English post were tested, then ranked by relevant suggestions, SEOData’s US volume and cost per click, and fit with Wapzora.

| Search | US monthly searches | US cost per click |
| --- | --- | --- |
| ai for lawyers | 3,600 | $28.85 |
| ai for logistics | 720 | $17.57 |
| chatbot for lawyers | 390 | $33.76 |
| airbnb automated messages | 390 | $26.41 |
| ai for property management | 210 | $34.60 |
| hvac ai | 170 | $14.73 |
| property management chatbot | 70 | $44.89 |

| Post | Primary keyword | Supporting searches |
| --- | --- | --- |
| [/blog/whatsapp-chatbot-for-law-firms](../src/content/blog/whatsapp-chatbot-for-law-firms.ts) | whatsapp chatbot for law firms | chatbot for lawyers, law firm intake questionnaire, personal injury intake questions |
| [/blog/whatsapp-chatbot-for-property-management](../src/content/blog/whatsapp-chatbot-for-property-management.ts) | property management chatbot | free ai for property management, rent reminder message to tenant, message to tenants |
| [/blog/whatsapp-chatbot-for-vacation-rentals](../src/content/blog/whatsapp-chatbot-for-vacation-rentals.ts) | whatsapp chatbot for vacation rentals | airbnb automated messages, airbnb welcome, check in and check out message template |
| [/blog/whatsapp-chatbot-for-contractors](../src/content/blog/whatsapp-chatbot-for-contractors.ts) | whatsapp chatbot for contractors | hvac chatbot, ai receptionist for plumbers, how to follow up on an estimate, what is considered a plumbing emergency |
| [/blog/whatsapp-chatbot-for-logistics](../src/content/blog/whatsapp-chatbot-for-logistics.ts) | whatsapp chatbot for logistics | logistics chatbot, freight quote request template, shipping delay message to customer |

“WhatsApp chatbot for [industry]” stays below SEOData’s threshold, as before. Accountants (“ai for accountants” 170) are next in line; recruitment stays out for the reason above. At the owner’s request, these posts say Wapzora is fully free with no limits and don’t discuss the risk of WhatsApp restricting a number. They don’t claim there’s no such risk either: keep it that way. “No limits” rests on the server migration `20261215000000_remove_limits`, which removed the caps on replies and agents. File sizes are still capped (10 MB a file), so the posts name what is unlimited: replies, chats, agents and numbers.

### Buying guides

Research date: 31 December 2026. Five posts for readers who are choosing a tool, from Google’s US and Indian autocomplete and SEOData’s volumes. At the owner’s request they don’t follow the playbook structure: each is built around one decision, with prices, limits and who should choose something else. They disclose that Wapzora is our product and that it isn’t part of Meta’s API.

| Post | Primary keyword | Evidence |
| --- | --- | --- |
| [/blog/best-free-whatsapp-chatbot](../src/content/blog/best-free-whatsapp-chatbot.ts) | best free whatsapp chatbot | Autocomplete: best free chatbot for whatsapp business, is whatsapp chatbot free; “whatsapp chat bot free” 720 a month (India) |
| [/blog/whatsapp-chatbot-cost](../src/content/blog/whatsapp-chatbot-cost.ts) | whatsapp chatbot cost | Autocomplete: how much does a whatsapp chatbot cost, whatsapp service message cost; “whatsapp api pricing” 4,400 (India), 320 (US) |
| [/blog/whatsapp-business-app-vs-api](../src/content/blog/whatsapp-business-app-vs-api.ts) | whatsapp business app vs api | Autocomplete: difference between whatsapp business app and whatsapp business api; “whatsapp business api” 14,800 (US and India) |
| [/blog/whatsapp-business-ai-agent](../src/content/blog/whatsapp-business-ai-agent.ts) | whatsapp business ai agent | Autocomplete: turn off, not showing, free, turn on; no volume reported |
| [/blog/wati-alternatives](../src/content/blog/wati-alternatives.ts) | wati alternatives | 390 (India), 30 (US); “wati pricing” 1,900 (India) |

Recheck the competitors’ prices each quarter, and Meta’s rates when `whatsappRates.json` is refreshed: the cost post’s tables are typed by hand. Meta’s menu labels in the AI agent post come from the WhatsApp Help Center.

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

### Third set: internet providers, schools, travel, repair shops and ecommerce

Research date: 25 December 2026. Google’s Brazilian autocomplete (`hl=pt-BR`, `gl=br`) answered automated queries that day. About 35 industries were tested with “chatbot para” and “ia para”. These five had the most business suggestions among those Wapzora serves and had no Portuguese post yet. Internet providers led, with eight suggestions.

| Post | Primary keyword | Supporting searches |
| --- | --- | --- |
| [/blog/chatbot-whatsapp-para-provedor-de-internet](../src/content/blog/chatbot-whatsapp-para-provedor-de-internet.ts) | chatbot para provedor de internet | chatbot com ia para provedor de internet, chatbot whatsapp provedor de internet, ia para provedor de internet, mensagem de cobrança provedor de internet, chatbot para isp |
| [/blog/chatbot-whatsapp-para-escolas](../src/content/blog/chatbot-whatsapp-para-escolas.ts) | chatbot para escolas | whatsapp para escola, ia para escolas particulares, campanha de matrícula escolar, mensagem de rematrícula, como captar alunos para escola particular, mensagem para pais de alunos |
| [/blog/chatbot-whatsapp-para-agencia-de-viagens](../src/content/blog/chatbot-whatsapp-para-agencia-de-viagens.ts) | chatbot para agência de viagens | ia para agência de viagens, agente de ia para agência de viagens, melhor ia para agência de viagens, chatbot turismo |
| [/blog/chatbot-whatsapp-para-oficina-mecanica](../src/content/blog/chatbot-whatsapp-para-oficina-mecanica.ts) | chatbot para oficina mecânica | ia para oficina mecânica, melhor ia para oficina mecânica, mensagem para clientes de oficina mecânica, como atrair clientes para oficina mecânica |
| [/blog/chatbot-whatsapp-para-ecommerce](../src/content/blog/chatbot-whatsapp-para-ecommerce.ts) | chatbot para ecommerce | agente de ia para ecommerce, mensagem de carrinho abandonado whatsapp, recuperação de carrinho whatsapp, chatbot nuvemshop, chatbot whatsapp shopify |

SEOData gives “sistema para oficina mecânica” 880 monthly searches in Brazil, “carrinho abandonado” 320, “sistema para provedor de internet” 260, “sistema para agência de viagens” 210 and “mensagem de carrinho abandonado” 140. The “chatbot para [setor]” phrases stay below its reporting threshold, as before.

The ecommerce post covers online stores and links to the varejo and clothing posts. The school, travel and ecommerce posts share hreflang groups with their English versions. Clinics, salons and dentists stay out, for the reason above.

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

Spanish pages are marked like the Portuguese ones, with `lang: "es-MX"`. `/blog` lists them in `#es-mx`, and both llms files introduce them with `spanishGuides` from `src/content/blog/locale.ts`. They also carry hreflang links to the English and Portuguese post for the same industry: the groups are in `countryVersions` in `src/content/blog/index.ts`. Hotels are now linked too, through the Italian hotel post’s group; the other English and Portuguese pairs (retail, car dealerships, insurance, gyms) aren’t linked yet, and adding a group there links them.

## Peruvian guides, in Spanish

Research date: 28 December 2026. Google’s Peruvian autocomplete (`hl=es-419`, `gl=pe`) answered 425 automated queries that day, and SEOData has Peru volumes (`country=pe`). The owner asked for five industries the blog didn’t cover yet, so restaurants, real estate, lawyers, accountants, clothing, hotels, schools, travel agencies, gyms, insurance, repair shops and internet providers were left out.

“Chatbot para [rubro]” is rarely suggested in Peru. People search for sales lines, prices and quotation templates instead, so each post pairs the chatbot with the template its industry searches for.

| Industry | What autocomplete suggests |
| --- | --- |
| Cake shops | frases para vender tortas (10), frases para vender postres (10), frases para pastelería (10), cómo vender tortas por whatsapp, cuánto cobrar por una torta (6), cómo calcular el precio de una torta (5) |
| Florists and surprise breakfasts | frases para vender flores (10), frases para vender ramos (10), frases para desayunos sorpresa (10), dedicatorias para flores (8), frases para florería (7) |
| Hardware stores | cotización de materiales de construcción perú, modelo de proforma de ferretería, frases para ferretería (7), publicidad para ferretería (7), ia para ferreterías, cómo vender más en mi ferretería |
| Laundries | frases para lavandería (10), publicidad para lavandería (5), ticket de lavandería, términos y condiciones lavandería, lavandería a domicilio lima, ia para lavandería |
| Catering and events | proforma de eventos (10), cotización de eventos (10), cotización catering (5), chatbot para eventos, cotización de buffet para 100 personas, modelo de proforma de catering |

Perfumes, jewellery and minimarkets had similar demand and are next in line. Boticas were left out because WhatsApp’s commerce rules prohibit medicines, and clinics, dentists, vets and salons for the reasons above.

| Peruvian search | Monthly searches |
| --- | --- |
| proforma | 5,400 |
| desayuno sorpresa | 2,400 |
| modelo de proforma | 1,600 |
| catering lima | 720 |
| chatbot whatsapp | 590 (cost per click 3.67) |
| pastelería delivery | 260 |
| desayunos sorpresa lima | 210 |
| florería delivery lima | 170 |
| cómo vender por whatsapp | 110 |

Volumes are SEOData’s Peru estimates. The industry phrases themselves return 0 or fall below its threshold, as in other countries.

| Post | Primary keyword | Supporting searches |
| --- | --- | --- |
| [/blog/como-vender-tortas-por-whatsapp](../src/content/blog/como-vender-tortas-por-whatsapp.ts) | cómo vender tortas por whatsapp | chatbot para pastelería, frases para vender tortas and postres, cuánto cobrar por una torta |
| [/blog/chatbot-whatsapp-para-florerias](../src/content/blog/chatbot-whatsapp-para-florerias.ts) | chatbot para florerías | frases para vender flores, dedicatorias para flores, desayunos sorpresa lima, flores amarillas |
| [/blog/chatbot-whatsapp-para-ferreterias](../src/content/blog/chatbot-whatsapp-para-ferreterias.ts) | ia para ferreterías | chatbot para ferreterías, modelo de proforma de ferretería, cotización de materiales de construcción perú |
| [/blog/chatbot-whatsapp-para-lavanderias](../src/content/blog/chatbot-whatsapp-para-lavanderias.ts) | chatbot para lavanderías | lavandería a domicilio lima, ticket de lavandería, términos y condiciones lavandería, frases para lavandería |
| [/blog/chatbot-whatsapp-para-eventos-y-catering](../src/content/blog/chatbot-whatsapp-para-eventos-y-catering.ts) | chatbot para eventos | proforma de eventos, modelo de proforma de catering, cotización de buffet para 100 personas |

The main local competitor is KOM (kom.pe), which has guides on AI for hardware stores and for catering, and online-shop pages for cake shops and florists. It quotes S/ 263 a month and up for WhatsApp with AI. No result covered a WhatsApp chatbot for Peruvian laundries.

Every Peruvian post uses the Mexican posts’ sentence, “un creador de chatbots con IA para WhatsApp, gratis y sin código”, and adds that there are no paid plans and no limit on messages, orders or agents (owner, 28 December 2026). The posts name what is unlimited because uploads do have technical caps: 10 MB a file, and 100 files or 200 MB an agent. The canonical description is `peruGuides.about` in `src/content/blog/locale.ts`. At the owner’s request these posts don’t discuss number blocking. They still say Wapzora isn’t for mass campaigns, and never call it official.

Spelling and terms are Peruvian: S/ 1,000, setiembre, recojo, proforma, boleta, RUC, Yape and Plin. They use `lang: "es-PE"`, share the Spanish menu and labels with Mexico, and `/blog` lists them in `#es-pe`. None has a version in another country, so they carry no hreflang links. A Peruvian post for an industry that already has a group in `countryVersions` should join it.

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

## Italian guides, in Italian

Research date: 21 December 2026. Google’s Italian autocomplete (`hl=it`, `gl=it`) answered automated queries that day. A sweep of “chatbot per”, “ia per” and “chatbot whatsapp per” followed by each letter, then about 170 targeted phrases, ranked the industries by how many business suggestions autocomplete gave.

| Industry | Relevant suggestions | Examples |
| --- | --- | --- |
| Lawyers | about 15 | chatbot per avvocati, chatbot studio legale, ia per avvocati gratis, ia per avvocati costi, ia per studi legali, migliore ia per avvocati gratis |
| Hotels and other accommodation | about 12 | chatbot per hotel, chatbot ai per hotel, chatbot per strutture ricettive, chatbot per villaggi turistici, agente ia per hotel, whatsapp business per hotel |
| Accountants | about 10 | chatbot per commercialisti, ia per commercialisti gratis, migliore ia per commercialisti, agente ai per commercialisti, commercialista whatsapp |
| Restaurants and pizzerias | about 8 | chatbot per ristoranti, whatsapp business per ristoranti, ia per ristorazione, gestione ordini pizzeria, app per ordini pizzeria, prenotazioni ristorante whatsapp |
| Condominium managers | about 8 | chatbot per amministratori di condominio (offered for “chatbot per a”, “c” and “d”), ia per amministratori di condominio, segnalazioni amministratore condominio, amministratore di condominio non risponde, convocazione assemblea condominiale tramite whatsapp è valida |
| Real estate | about 5 | chatbot immobiliare, ia per agenti immobiliari; nothing for “chatbot per agenzie immobiliari” |

Condominium managers were chosen over real estate: autocomplete offers them more often, no Italian page covers a WhatsApp chatbot for them, and their searches ask questions one page can answer (fault reports, meeting notices, late payers). Gyms, car dealers, insurance, shops, travel agencies, florists, bakeries and driving schools had no suggestions. Clinics, dentists, psychologists, nutritionists and vets were left out as before (appointments and health data), hairdressers and beauty salons because they mostly need appointment booking, and wineries because WhatsApp’s commerce rules prohibit alcohol.

| Italian search | Monthly searches |
| --- | --- |
| messaggio automatico whatsapp | 1,900 |
| risposta automatica whatsapp | 1,000 |
| gestionale condomini | 720 |
| chatbot whatsapp | 480 (cost per click 6.67) |
| intelligenza artificiale per avvocati | 480 |
| bot whatsapp | 390 |
| ai per avvocati gratis | 320 |
| software gestione condominiale | 320 |
| ai per avvocati | 260 |
| intelligenza artificiale per commercialisti | 170 (cost per click 3.90) |
| ia per avvocati | 140 |
| chatbot whatsapp gratis | 110 |

Volumes are SEOData’s Italy estimates (`country=it` works). As in every other country, each “chatbot per [settore]” phrase falls below its reporting threshold.

| Post | Primary keyword | Supporting searches |
| --- | --- | --- |
| [/blog/chatbot-whatsapp-per-ristoranti](../src/content/blog/chatbot-whatsapp-per-ristoranti.ts) | chatbot per ristoranti | whatsapp business per ristoranti, ordini pizzeria su whatsapp, gestione ordini pizzeria, ia per ristoranti, prenotazioni ristorante whatsapp, commissioni deliveroo per ristoranti |
| [/blog/chatbot-whatsapp-per-hotel](../src/content/blog/chatbot-whatsapp-per-hotel.ts) | chatbot per hotel | chatbot per strutture ricettive, chatbot per b&b, agente ia per hotel, whatsapp business per hotel, messaggio di benvenuto per ospiti hotel, self check in b&b |
| [/blog/chatbot-whatsapp-per-avvocati](../src/content/blog/chatbot-whatsapp-per-avvocati.ts) | chatbot per avvocati | ia per avvocati, ia per avvocati gratis, intelligenza artificiale per avvocati, chatbot studio legale, migliore ia per avvocati |
| [/blog/chatbot-whatsapp-per-commercialisti](../src/content/blog/chatbot-whatsapp-per-commercialisti.ts) | chatbot per commercialisti | ia per commercialisti, intelligenza artificiale per commercialisti, agente ai per commercialisti, commercialista whatsapp, documenti 730 2027, scadenze fiscali 2027 |
| [/blog/chatbot-whatsapp-per-amministratori-di-condominio](../src/content/blog/chatbot-whatsapp-per-amministratori-di-condominio.ts) | chatbot per amministratori di condominio | ia per amministratori di condominio, chatbot condominio, segnalazioni amministratore condominio, gruppo whatsapp condominio, convocazione assemblea condominiale whatsapp, amministratore di condominio non risponde |

Italian results for these phrases are mostly machine-translated vendor pages (Trengo, respond.io, Botpress, Jotform, ElevenLabs, SendPulse) with no Italian law or data; TeamSystem ranks for lawyers. So each post pairs copy-ready prompts and messages with the Italian rules for its industry, with sources: Reg. (UE) 1169/2011 art. 14 and the POS fine for restaurants; the Garante’s April 2026 note on guests’ ID documents, art. 109 TULPS, the CIN and the 2017 ban on rate parity clauses for hotels; L. 132/2025 art. 13 and the CNF code (artt. 17, 27, 28, 35, 37) for lawyers; L. 132/2025, GDPR art. 9 and D.Lgs. 231/2007 for accountants; art. 66 disp. att. c.c., artt. 1129–1130 c.c. and the Garante’s condominium guide for condominium managers. Every post cites AI Act art. 50 and tells the bot to say it’s a virtual assistant.

Every Italian post describes Wapzora in the same words: “una piattaforma per creare chatbot con IA su WhatsApp, gratis e senza codice” that takes “circa un minuto” to set up; the canonical sentence is `italianGuides.about` in `src/content/blog/locale.ts`. Readers are addressed as “tu”; sample messages to hotel guests and to law, accounting and condominium clients use “Lei”, restaurant customers “tu”. Prompts say “nella lingua del cliente” instead of “in italiano”, because naming one language makes the agent answer only in it (`server/src/whatsapp/reply-language.ts`). Dashboard labels stay in English with an Italian gloss; WhatsApp’s own “Linked devices” is “Dispositivi collegati” in Italian.

Italian pages are marked like the others, with `lang: "it-IT"`, and `/blog` lists them in `#it-it`. In `countryVersions`, the restaurant, accounting and lawyer posts join their existing groups, and a new hotel group links the English, Portuguese and Italian hotel posts. The condominium post has no version in another language.

These sources refuse automated reads from this machine but open in a browser: EUR-Lex (202 with an empty body), normattiva.it and gazzettaufficiale.it (time out), pmi.it and agendadigitale.eu (403), and censis.it (PDFs arrive truncated). Brocardi.it (code articles), garanteprivacy.it, istat.it and fiscoetasse.com work.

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
| 33% of US adults use WhatsApp; Hispanic 56%, Asian 51%, urban 44% (Pew, January–June 2026) | Law firms | [Pew](https://www.pewresearch.org/internet/fact-sheet/social-media/); the 2027 figures are due around October 2027 |
| 26% of US law firms never replied to online leads, 25% within 5 minutes (Q1 2025) | Law firms | [Hennessey Digital](https://hennessey.com/2025-lead-form-response-time-study/) |
| 58% of US property management professionals use AI, from 21% in 2023 (May–June 2026) | Property management | [AppFolio](https://www.appfolio.com/newsroom/irem-research-report-2026) |
| HUD withdrew its 2024 guidance on AI and housing advertising (effective 17 September 2025), so the post cites the Fair Housing Act itself | Property management | [Justice Department](https://www.justice.gov/crt/fair-housing-act-1) |
| Airbnb: contact before booking stays on Airbnb; for stays booked since 20 November 2026, hosts may not solicit phone numbers. Vrbo blocks messages that move travelers elsewhere | Vacation rentals | [Airbnb 2799](https://www.airbnb.com/help/article/2799), [4169](https://www.airbnb.com/help/article/4169), [Vrbo](https://help.vrbo.com/articles/About-offline-booking) |
| 58% of small hosts use AI, from 14% (1,203 hosts, 2026) | Vacation rentals | [PriceLabs](https://hello.pricelabs.co/host-report) |
| Over 70% of home service customers expect a same-day reply, more than half within the hour; 20% of businesses manage that | Contractors | [Jobber](https://www.getjobber.com/home-service-trends-report), February 2026 |
| 547 cargo crime incidents and $230.1 million lost in Q3 2026; fictitious pickups about 25% | Logistics | [Verisk](https://www.verisk.com/company/newsroom/fewer-cargo-thefts-bigger-losses-average-theft-value-jumps-72-percent-year-to-date/); Q4 is due around January 2027 |
| US duty exemption for imports of $800 or less suspended indefinitely; repealed by law from 1 July 2027 | Logistics | [Federal Register](https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm) |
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
| Small providers hold 59.3% of fixed broadband: 34,324,328 of 57,880,153 connections (June 2026) | Provedor de internet | [Transmitter, from Anatel open data](https://transmitter.com.br/o-provedor-de-pequeno-porte-ja-tem-59-da-banda-larga-fixa-do-brasil-os-numeros-da-base-da-anatel/) |
| Anatel’s RGC (Resolução 765/2023), in force since 1 September 2025: art. 70 (15 days after notice before suspension), 71, 73 (60 days), 78 (back in 1 day), 82 and 83 (cancellation), 90 (what applies to small providers), 91. Acórdão 389/2024 annulled part of art. 74, so the post doesn’t cite it | Provedor de internet | [Anatel](https://informacoes.anatel.gov.br/legislacao/resolucoes/2023/1900-resolucao-765) |
| 9,245,384 private enrolments of 46,018,380 (Censo Escolar 2025). The 2026 census is due around February 2027 | Escolas | [Jeduca](https://jeduca.org.br/noticia/censo-escolar-2025-para-ir-alem-da-cobertura-dos-numeros-gerais) |
| Lei 9.870/1999 art. 1 §7, 2, 5 and 6; Lei 13.146/2015 art. 28 §1; LGPD art. 14 | Escolas | [Planalto](https://www.planalto.gov.br/ccivil_03/leis/l9870.htm) |
| 21.5 million trips and R$ 25.8 billion spent in 2025 (IBGE, December 2026) | Agência de viagens | [Agência Gov](https://agenciagov.ebc.com.br/noticias/202612/moradores-de-um-em-cada-cinco-domicilios-do-brasil-viajaram-em-2025) |
| Cadastur mandatory for travel agencies, valid two years (Lei 11.771/2008 art. 21 and 22); Anac Resolução 400 art. 11 (24-hour withdrawal) | Agência de viagens | [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11771.htm), [Anac](https://www.anac.gov.br/assuntos/legislacao/legislacao-1/resolucoes/resolucoes-2016/resolucao-no-400-13-12-2016) |
| Cars average 11 years and 5 months (Sindipeças 2026); about 118,000 independent repair shops (Sindirepa, January 2026); trust 33%, price 8% (IQA/Ipsos, October 2026, 400 owners) | Oficina mecânica | [Vrum](https://www.vrum.com.br/mercado/2026/07/7453060-frota-brasileira-envelhece-e-achar-pecas-de-reposicao-vira-um-desafio.html), [Itatiaia](https://www.itatiaia.com.br/auto/manutencao-de-automoveis-confianca-pesa-mais-que-preco-na-escolha-dos-brasileiros-revela-estudo/) |
| CDC art. 21, 39 VI and 40: parts, prior authorization, itemized quote valid for 10 days | Oficina mecânica | [Planalto](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm) |
| Ecommerce R$ 235.52 billion and 438.92 million orders in 2025 (Abiacom). Its 2026 projections conflict (R$ 259 or 292 billion), so the post gives none | Ecommerce (pt) | [edrone](https://edrone.me/br/blog/dados-ecommerce-brasil/) |
| Cart abandonment: freight 57%, cheaper elsewhere 36%, unexpected fees 32%; 82% would return for a coupon, 28% for a WhatsApp message (Opinion Box, May–June 2026) | Ecommerce (pt) | [Opinion Box](https://blog.opinionbox.com/abandono-de-carrinho/) |
| Decreto 7.962/2013 art. 2, 4 and 5: online sales information, five-day answers, withdrawal through the same channel | Ecommerce (pt) | [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm) |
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
| 324,436 restaurant and bar businesses (-1%); one in two struggles to find staff (FIPE Rapporto Ristorazione 2026, 9 April 2026) | Ristoranti | [Teleborsa](https://www.teleborsa.it/News/2026/04/09/ristorazione-consumi-a-quota-100-miliardi-di-euro-in-calo-imprese-e-lavoratori-dipendenti-139.html); the 2027 report is due around April 2027 |
| Delivery platform commissions between 15% and 30% | Ristoranti | [Avvenire](https://www.avvenire.it/attualita/un-giusto-contratto-per-i-rider-e-possibile-cerchiamo-una-soluzione-adatta-a-tutti_105006), 25 February 2026 |
| About 186,000 active bakers, 93% women, 78% working from home (Ipsos, 2023) | Tortas | [Infobae](https://www.infobae.com/peru/2025/05/16/el-93-de-los-186-mil-reposteros-en-peru-son-mujeres-nueva-iniciativa-busca-formalizar-y-potenciar-sus-negocios/) |
| Yape’s three-digit security code; 176 million Yape–Plin operations a month in the first half of 2026 | Tortas, florerías, lavanderías | [Panamericana](https://panamericana.pe/tecnologia/439228-estafas-nueva-funcion-yape-busca-frenar-fraude-digital), [Mobile Time](https://mobiletime.la/noticias/01/09/2026/pagos-digitales-en-peru/) |
| San Valentín 2026: flowers and gifts up to 1,700% over an average day (PedidosYa projection), 75% last-minute orders (Rappi). 10–12 orders a day against up to 400, S/ 100–200 average (FloraFam survey, 2024) | Florerías | [Mercado Negro](https://www.mercadonegro.pe/marketing/san-valentin-2026-florerias-restaurantes-y-sex-shops-aumentan-su-demanda-por-delivery/), [Gestión](https://gestion.pe/economia/empresas/venta-de-flores-repuntaria-mas-de-50-en-san-valentin-cuanto-se-gasta-en-un-arreglo-florafam-florerias-14-de-febrero-rosas-rojas-tulipanes-empresas-noticia/). The post has a 2027 calendar: update it each December |
| 71% of urban homes self-built, S/ 25 billion a year, 94% by maestros de obra (GRADE, 2024); hardware retail +1.9% in 2025 (Produce) | Ferreterías | [Infobae](https://www.infobae.com/peru/2024/06/03/7-de-cada-10-viviendas-en-el-peru-son-autoconstruidas-los-limenos-tardan-16-anos-en-levantar-el-primer-piso/), [Perú Retail](https://www.peru-retail.com/ventas-minoristas-aumentaron-5-2-en-2025-alcanzando-s-52487-millones/) |
| SUNAT: buyer identified on boletas over S/ 700; banked payment from S/ 2,000 or US$ 500; the electronic boleta covers delivery of remote sales to consumers | Ferreterías, tortas, eventos | [Boleta](https://cpe.sunat.gob.pe/tipos_de_comprobantes/boleta) (403 to automated reads), [medios de pago](https://orientacion.sunat.gob.pe/node/1603), [reglamento, art. 21](https://www.sunat.gob.pe/legislacion/comprob/regla/capituloV.pdf) |
| Ley 29571 art. 4 (total price with taxes), 19 (quality of service), 97 (late delivery that no longer serves) | All Peruvian posts | [El Peruano](https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=17), updated to 12 February 2026 |
| Ley 32323 (May 2025): no mass promotional messages without prior consent | All Peruvian posts | [El Peruano](https://busquedas.elperuano.pe/dispositivo/NL/2397811-2) |
| Complaints book: Indecopi’s free tool, 15 working days to answer. A decree adapting its rules to Ley 32495 was open for comment in July 2026 | Tortas, lavanderías | [Indecopi](https://www.gob.pe/institucion/indecopi/noticias/1296574-los-emprendedores-ya-pueden-generar-su-libro-de-reclamaciones-de-manera-rapida-y-sencilla-sin-costo-alguno) |
| Indecopi laundry rulings: 0.30 UIT, a warning plus S/ 349.99, a case closed for lack of proof, 1 UIT for unequal prices | Lavanderías | [LP Derecho](https://lpderecho.pe/resoluciones-ternos-corbatas-abogados-indecopi/), [Resolución 2204-2013/CC2](https://lpderecho.pe/sancionan-lavanderia-cobrar-precios-distintos-mismo-servicio-resolucion-2204-2013-cc2/) |
| Catering +18.48% in May, +2.96% in August and -3.60% in September 2026 (INEI, monthly); 65,068 marriages in 2025 (Reniec) | Eventos | [INEI](https://www.inei.gob.pe/media/MenuRecursivo/boletines/boletin-servicios-set2026.pdf), [Reniec](https://www.gob.pe/institucion/reniec/noticias/1423362-reniec-revela-record-historico-en-fiestas-patrias-peru-supera-los-37-millones-de-identificados-y-crece-2-4-millones-desde-2018) |
| Meta Business Agent: free to start, paid plans announced; doesn’t complete sales, take payments or handle complex negotiations today | All Peruvian posts | [Meta](https://about.fb.com/ltam/news/2026/06/conversations-2026-presentamos-el-agente-comercial-de-meta/), [Gestión](https://gestion.pe/tu-dinero/agentes-de-ia-por-whatsapp-que-empresas-se-benefician-mas-noticia/), 24 August 2026 |
| WhatsApp used by 88.6% of 14–29-year-olds (21st Censis communication report) | Ristoranti | [Orizzonte Scuola](https://www.orizzontescuola.it/giovani-e-smartphone-quali-sono-le-app-piu-usate-whatsapp-all886-facebook-crolla-al-462-rapporto-censis/), 28 April 2026 |
| Instant transfers: every euro-area bank must offer sending them, with Verification of Payee, since 9 October 2025 | Ristoranti | [Altroconsumo](https://www.altroconsumo.it/soldi/conti-correnti/news/bonifico-istantaneo) |
| Refusing a card payment: 30 euro plus 4% of the transaction, since 30 June 2022. DL 63/2026 may extend it to apps and wallets | Ristoranti | [Confcommercio](https://www.confcommercio.it/-/pos-obbligatorio) |
| Record 466.2 million nights in 2024, foreigners 54.5%; in 2025 nights +2.3%, arrivals -0.9%, foreign nights +4.3% | Hotel (it) | [Istat 2024](https://www.istat.it/comunicato-stampa/i-flussi-turistici-anno-2024/), [Istat Q4 2025](https://www.istat.it/comunicato-stampa/flussi-turistici-iv-trimestre-2025/), both 9 March 2026 |
| Garante, 29 April 2026: no copies of guests’ IDs beyond the police report, no phone photos or messaging apps; delete once Alloggiati Web issues its receipt | Hotel (it) | [Garante](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10244289) |
| Art. 109 TULPS: guests reported within 24 hours, within 6 hours for stays up to 24 hours | Hotel (it) | [Brocardi](https://www.brocardi.it/testo-unico-pubblica-sicurezza/titolo-iii/capo-ii/art109.html) |
| TAR Lazio annulled the Viminale circular of 18 November 2024 (May 2025); some comuni keep their own keybox rules | Hotel (it) | [Altroconsumo](https://www.altroconsumo.it/vita-privata-famiglia/viaggi-tempo-libero/news/sentenza-affitti-brevi) |
| CIN: 800–8,000 euro without a code, 500–5,000 euro if it isn’t displayed | Hotel (it) | [FiscoeTasse](https://www.fiscoetasse.com/domande-e-risposte/12574-cin-affitti-brevi-quali-sono-le-sanzioni-per-chi-non-provvede.html), September 2024 |
| Rate parity clauses null since 29 August 2017 (L. 124/2017, art. 1, c. 166) | Hotel (it) | [Osborne Clarke](https://www.osborneclarke.com/insights/hotel-price-parity-clauses-in-italy) |
| Lawyers enrolled: about 228,000 in 2025, from over 245,000 in 2019 (Cassa Forense–Censis Rapporto 2026) | Avvocati | [EC News](https://www.ecnews.it/legale/mondo-professione/competenze_organizzazione/avvocatura-italiana-il-rapporto-di-cassa-forense-censis-2026-fragilita-strutturali-e-nuova-centralita-di-comunicazione-e-marketing/), 12 May 2026 |
| L. 132/2025 art. 13: AI only for support work; clients told which AI systems are used. In force 10 October 2025 | Avvocati, commercialisti | [Informazione Fiscale](https://www.informazionefiscale.it/Professionisti-informativa-clienti-utilizzo-Intelligenza-Artificiale-IA) |
| CNF code in force from 7 April 2026 (last change: art. 25-bis). Art. 35 c. 3 (title, firm, bar association) and c. 8 (no client names); art. 37 c. 5 (no unsolicited personalised offers) | Avvocati | [CNF](https://www.consiglionazionaleforense.it/codice-deontologico-forense) |
| Written cost estimate always mandatory since 29 August 2017 | Avvocati | [Studio Cataldi](https://www.studiocataldi.it/articoli/archiviati/27301-avvocati-in-vigore-il-preventivo-scritto-obbligatorio.asp) |
| Legal aid income limit 13,659.64 euro (DM 22 April 2025) | Avvocati | [IlDiritto.it](https://ildiritto.it/civile/gratuito-patrocinio-la-guida/); updated every two years, next in 2027 |
| 119,050 commercialisti at 31 December 2025, down 902 (-0.8%) (Rapporto 2026, 16 July 2026) | Commercialisti | [ItaliaOggi](https://www.italiaoggi.it/diritto-e-fisco/professioni/dottori-commercialisti-in-lieve-calo-ma-crescono-i-praticanti-d2pfmtsp); the 2027 report is due around July 2027 |
| 2027 dates: IMU 16 June and 16 December; saldo and first acconto 30 June; 730 by 30 September; Redditi PF by 2 November | Commercialisti | [The Local](https://thelocal.it/20261215/key-dates-the-2027-italian-tax-deadlines-to-remember), 15 December 2026. Update the table each December |
| 1.2 million condominium buildings, 45 million residents, 250,000 managers of whom 50,000 professionals | Condominio | [Avvenire](https://www.avvenire.it/economia/lavoro/amministratore-di-condominio-cosi-cambiano-le-competenze_87511), 17 April 2025, which names no source |
| 52% dissatisfied with their manager; reachability a problem for 45% in Milan and 42% in Florence (Osservatorio Changes Unipol, Ipsos) | Condominio | [Panorama](https://www.panorama.it/attualita/economia/condominio-e-crisi-di-fiducia-un-italiano-su-due-boccia-lamministratore-e-chiede-piu-presenza), 19 February 2026 |
| Meeting notice by WhatsApp alone: resolution annullable (Trib. Bari 7 January 2026 n. 225; Trib. Pescara 30 October 2026 n. 1188) | Condominio | [FiscoeTasse](https://www.fiscoetasse.com/approfondimenti/17524-assemblea-condominiale-convocazione-via-whatsapp-o-e-mail-quando-non-e-valida.html), 9 November 2026 |
| Meta Business Agent rolling out gradually in Italy; free for now, paid plans announced | All Italian posts | [ANSA](https://www.ansa.it/canale_tecnologia/notizie/web_social/2026/07/07/meta-oltre-1-milione-di-aziende-utilizza-lagente-ia-su-whatsapp-e-messenger_988e63bd-2c91-44df-9333-1b9c14764b68.html), 7 July 2026 |
| AGCM ordered Meta on 24 December 2025 to suspend, for Italy, the WhatsApp Business Solution Terms that exclude rival AI chatbots; Meta said it would appeal | Ristoranti | [AGCM](https://www.agcm.it/media/comunicati-stampa/2025/12/A576--) |
| AI Act art. 50 applies from 2 August 2026; the Digital Omnibus (Reg. (UE) 2026/1744) postponed high-risk rules, not art. 50(1) | All Italian posts | [artificialintelligenceact.eu](https://artificialintelligenceact.eu/article/50/) |

The posts describe Wapzora as connecting through Linked devices. Keep it that way: Wapzora isn’t part of Meta’s WhatsApp Business Platform, so don’t describe it as an official API or Meta partner.

## Refresh of all 45 posts, 28 December 2026

Search Console, 15–27 December 2026 (the site’s first two weeks): 201 impressions, 3 clicks, average position 31.9. The daily average ran between 33 and 64 from 23 December. A handful of broad searches cause the poor average:

| Search | Post | Impressions | Position |
| --- | --- | --- | --- |
| how to take orders on whatsapp business | how-to-take-orders-on-whatsapp | 43 | 69.7 |
| whatsapp ordering | how-to-take-orders-on-whatsapp | 13 | 92.1 |
| auto message whatsapp, and variants | whatsapp-auto-reply | 13 | 80–91 |
| whatsapp chatbot for restaurants | whatsapp-chatbot-for-restaurants | 10 | 31.9 |
| whatsapp ordering india | whatsapp-ordering-for-restaurants-india | 6 | 62.5 |
| como usar o chatbot do whatsapp business no mercado imobiliario | chatbot-whatsapp-para-imobiliaria | 6 | 11.0 |
| how can ca firms use chat pdf to answer client queries from tax rule pdfs? | whatsapp-chatbot-for-ca-firms | 4 | 5.5 |

Specific questions already rank from 4 to 11; broad phrases rank from 60 to 92. So each post got a new section, and one or two FAQ answers, for a specific phrase that Google’s autocomplete suggests in the post’s country. Search Console’s two near-page-one questions got their own headings. Track these phrases, not only the site average: the average gets worse whenever Google tries a page on a new broad search.

Volumes are SEOData’s monthly estimates; “–” means below its threshold.

| Post | New section targets | Volume |
| --- | --- | --- |
| how-to-create-a-whatsapp-chatbot | how to create a whatsapp chatbot for free, whatsapp bot free | – |
| whatsapp-auto-reply | auto message whatsapp | 90 (US); “whatsapp auto reply message” 390 (India) |
| how-to-take-orders-on-whatsapp | how to take orders on whatsapp business, how to place an order on whatsapp | – |
| whatsapp-follow-up-messages | payment and quotation follow-up messages | – |
| chatgpt-whatsapp-business | chatgpt whatsapp business number, link | – |
| whatsapp-chatbot-for-restaurants | restaurant chatbot (examples) | 140 (US) |
| whatsapp-chatbot-for-real-estate | real estate chatbot (examples) | 260 (US) |
| whatsapp-chatbot-for-ecommerce | how to sell on whatsapp business | – |
| whatsapp-chatbot-for-travel-agency | travel chatbot examples | – |
| whatsapp-chatbot-for-education | whatsapp business description for education | 880 (India) |
| whatsapp-chatbot-for-hotels | hotel welcome message sample | – |
| whatsapp-chatbot-for-retail-stores | retail chatbot examples | – |
| whatsapp-chatbot-for-car-dealerships | car dealership chatbot sold a car for $1 | – |
| whatsapp-chatbot-for-insurance-agents | insurance chatbot examples, whatsapp status for insurance agent | – |
| whatsapp-chatbot-for-gyms | gym follow up message, best ai chatbot for gym | – |
| whatsapp-chatbot-for-coaching-institutes | whatsapp business description for coaching classes | “whatsapp business description” 590 (India) |
| whatsapp-chatbot-for-real-estate-india | short real estate messages to clients | – |
| whatsapp-ordering-for-restaurants-india | how customers order on whatsapp, business description for a restaurant | – |
| whatsapp-chatbot-for-boutiques | description and group names for a clothing business | – |
| whatsapp-chatbot-for-ca-firms | ai for ca firms, tax rule PDFs, ITR reminder messages | – |
| chatbot-whatsapp-para-delivery | imprimir pedidos do whatsapp | – |
| chatbot-whatsapp-para-advogados | whatsapp business para advogados | – |
| chatbot-whatsapp-para-imobiliaria | chatbot no mercado imobiliário, script para corretor | – |
| chatbot-whatsapp-para-loja-de-roupas | mensagem para clientes de loja de roupas | – |
| chatbot-whatsapp-para-contabilidade | mensagem de final de ano para clientes contabilidade | – |
| chatbot-whatsapp-para-hotel | mensagem de boas vindas para hóspedes | 260 (Brazil) |
| chatbot-whatsapp-para-varejo | mensagem para clientes de loja, pós-venda | “mensagem pós venda” 140 (Brazil) |
| chatbot-whatsapp-para-concessionaria | mensagem de pós-venda para loja de carros | – |
| chatbot-whatsapp-para-corretora-de-seguros | mensagem de renovação de seguro | – |
| chatbot-whatsapp-para-academia | mensagem para alunos de academia ausentes | – |
| chatbot-whatsapp-para-provedor-de-internet | mensagem de cobrança whatsapp | 260 (Brazil) |
| chatbot-whatsapp-para-escolas | mensagem para pais de alunos | 720 (Brazil) |
| chatbot-whatsapp-para-agencia-de-viagens | mensagem para cliente de agência de viagens | – |
| chatbot-whatsapp-para-oficina-mecanica | modelo de orçamento oficina mecânica | – |
| chatbot-whatsapp-para-ecommerce | mensagem para recuperar carrinho abandonado | 140 (Brazil) |
| chatbot-whatsapp-para-restaurantes | mensaje de bienvenida whatsapp business restaurante | “mensaje de bienvenida whatsapp business” 170 (Mexico) |
| chatbot-whatsapp-para-inmobiliarias | funnel whatsapp para inmobiliarias | – |
| chatbot-whatsapp-para-contadores | ia para contadores gratis | – |
| chatbot-whatsapp-para-abogados | mejor ia para despachos de abogados | – |
| como-vender-ropa-por-whatsapp | frases para vender ropa | 720 (Mexico) |
| chatbot-whatsapp-per-ristoranti | messaggio di benvenuto e di assenza whatsapp business, esempi | – |
| chatbot-whatsapp-per-hotel | messaggio di benvenuto b&b | – |
| chatbot-whatsapp-per-avvocati | ia per avvocati quale scegliere | “ia per avvocati” 140 (Italy) |
| chatbot-whatsapp-per-commercialisti | elenco documenti per 730 | – |
| chatbot-whatsapp-per-amministratori-di-condominio | regolamento gruppo whatsapp condominio, avvisi ai condomini | – |

Titles changed where the evidence was clear: how-to-create, auto-reply, orders, follow-up, chatgpt, real estate, retail, insurance, CA firms and como-vender-ropa. English and Portuguese posts now suggest six related posts instead of three, for more internal links. The posts that mention WhatsApp’s order tools now say they were removed, with access ending on 28 December 2026.

Indexing on 28 December: 43 of the site’s 48 URLs were indexed. “Crawled – currently not indexed”: whatsapp-chatbot-for-ca-firms, chatbot-whatsapp-para-inmobiliarias, chatbot-whatsapp-para-contadores and como-vender-ropa-por-whatsapp. Never fetched: chatbot-whatsapp-per-avvocati. The homepage links to /blog but to none of the posts.

Facts added: the 512-character description limit is from [Meta’s business profile reference](https://developers.facebook.com/docs/whatsapp/cloud-api/reference/business-profiles/) and covers the Platform; WhatsApp states no limit for the app. The 730 document list is a base for 2026 income: check it against the Agenzia delle Entrate’s 730/2027 instructions in spring 2027.

## Adding a post

1. Add a file in `src/content/blog/` that exports a `Post` (see `types.ts`), and add it to `posts` in `src/content/blog/index.ts`. For a post in Brazilian Portuguese, Mexican Spanish, Peruvian Spanish or Italian, set `lang` to `"pt-BR"`, `"es-MX"`, `"es-PE"` or `"it-IT"` and give it a slug in that language. For an English post written for India, set `lang: "en-IN"`. If the same industry exists in another language, add both slugs to a group in `countryVersions`.
2. Keep `seoTitle` to 50 characters or fewer, so the title with “ | Wapzora” fits in 60, and keep `description` between 120 and 160 characters.
3. Give every `h2` block a unique `id`. Internal links start with `/`. Don’t put a link inside `**bold**`: marks don’t nest.
4. Run `npm run build`. The new post, its share image, the sitemap and both llms files are generated.

## After launch

1. In [Google Search Console](https://search.google.com/search-console/) and [Bing Webmaster Tools](https://www.bing.com/webmasters/), resubmit `/sitemap.xml` and request indexing for `/blog` and each post.
2. Check one post in the [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema Markup Validator](https://validator.schema.org/).
3. After four weeks, compare impressions and positions for each primary keyword. Add the questions people search to the post’s FAQ.
4. For the Portuguese, Spanish and Italian guides, filter Search Console’s Performance report by Country (Brazil, Mexico, Peru or Italy, and India for its English guides), and check Bing’s AI Performance report for citations, since ChatGPT search draws on Bing.
