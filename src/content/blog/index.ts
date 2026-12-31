import { bestFreeWhatsappChatbot } from "./best-free-whatsapp-chatbot";
import { chatbotWhatsappParaAbogados } from "./chatbot-whatsapp-para-abogados";
import { chatbotWhatsappParaAcademia } from "./chatbot-whatsapp-para-academia";
import { chatbotWhatsappParaAdvogados } from "./chatbot-whatsapp-para-advogados";
import { chatbotWhatsappParaAgenciaDeViagens } from "./chatbot-whatsapp-para-agencia-de-viagens";
import { chatbotWhatsappParaConcessionaria } from "./chatbot-whatsapp-para-concessionaria";
import { chatbotWhatsappParaContabilidade } from "./chatbot-whatsapp-para-contabilidade";
import { chatbotWhatsappParaContadores } from "./chatbot-whatsapp-para-contadores";
import { chatbotWhatsappParaCorretoraDeSeguros } from "./chatbot-whatsapp-para-corretora-de-seguros";
import { chatbotWhatsappParaDelivery } from "./chatbot-whatsapp-para-delivery";
import { chatbotWhatsappParaEcommerce } from "./chatbot-whatsapp-para-ecommerce";
import { chatbotWhatsappParaEscolas } from "./chatbot-whatsapp-para-escolas";
import { chatbotWhatsappParaEventosYCatering } from "./chatbot-whatsapp-para-eventos-y-catering";
import { chatbotWhatsappParaFerreterias } from "./chatbot-whatsapp-para-ferreterias";
import { chatbotWhatsappParaFlorerias } from "./chatbot-whatsapp-para-florerias";
import { chatbotWhatsappParaHotel } from "./chatbot-whatsapp-para-hotel";
import { chatbotWhatsappParaImobiliaria } from "./chatbot-whatsapp-para-imobiliaria";
import { chatbotWhatsappParaInmobiliarias } from "./chatbot-whatsapp-para-inmobiliarias";
import { chatbotWhatsappParaLavanderias } from "./chatbot-whatsapp-para-lavanderias";
import { chatbotWhatsappParaLojaDeRoupas } from "./chatbot-whatsapp-para-loja-de-roupas";
import { chatbotWhatsappParaOficinaMecanica } from "./chatbot-whatsapp-para-oficina-mecanica";
import { chatbotWhatsappParaProvedorDeInternet } from "./chatbot-whatsapp-para-provedor-de-internet";
import { chatbotWhatsappParaRestaurantes } from "./chatbot-whatsapp-para-restaurantes";
import { chatbotWhatsappParaVarejo } from "./chatbot-whatsapp-para-varejo";
import { chatbotWhatsappPerAmministratoriDiCondominio } from "./chatbot-whatsapp-per-amministratori-di-condominio";
import { chatbotWhatsappPerAvvocati } from "./chatbot-whatsapp-per-avvocati";
import { chatbotWhatsappPerCommercialisti } from "./chatbot-whatsapp-per-commercialisti";
import { chatbotWhatsappPerHotel } from "./chatbot-whatsapp-per-hotel";
import { chatbotWhatsappPerRistoranti } from "./chatbot-whatsapp-per-ristoranti";
import { chatgptWhatsappBusiness } from "./chatgpt-whatsapp-business";
import { comoVenderRopaPorWhatsapp } from "./como-vender-ropa-por-whatsapp";
import { comoVenderTortasPorWhatsapp } from "./como-vender-tortas-por-whatsapp";
import { howToCreateAWhatsappChatbot } from "./how-to-create-a-whatsapp-chatbot";
import { howToTakeOrdersOnWhatsapp } from "./how-to-take-orders-on-whatsapp";
import { watiAlternatives } from "./wati-alternatives";
import { whatsappAutoReply } from "./whatsapp-auto-reply";
import { whatsappBusinessAiAgent } from "./whatsapp-business-ai-agent";
import { whatsappBusinessAppVsApi } from "./whatsapp-business-app-vs-api";
import { whatsappChatbotCost } from "./whatsapp-chatbot-cost";
import { whatsappChatbotForContractors } from "./whatsapp-chatbot-for-contractors";
import { whatsappChatbotForEcommerce } from "./whatsapp-chatbot-for-ecommerce";
import { whatsappChatbotForBoutiques } from "./whatsapp-chatbot-for-boutiques";
import { whatsappChatbotForCaFirms } from "./whatsapp-chatbot-for-ca-firms";
import { whatsappChatbotForCarDealerships } from "./whatsapp-chatbot-for-car-dealerships";
import { whatsappChatbotForCoachingInstitutes } from "./whatsapp-chatbot-for-coaching-institutes";
import { whatsappChatbotForEducation } from "./whatsapp-chatbot-for-education";
import { whatsappChatbotForGyms } from "./whatsapp-chatbot-for-gyms";
import { whatsappChatbotForHotels } from "./whatsapp-chatbot-for-hotels";
import { whatsappChatbotForInsuranceAgents } from "./whatsapp-chatbot-for-insurance-agents";
import { whatsappChatbotForLawFirms } from "./whatsapp-chatbot-for-law-firms";
import { whatsappChatbotForLogistics } from "./whatsapp-chatbot-for-logistics";
import { whatsappChatbotForPropertyManagement } from "./whatsapp-chatbot-for-property-management";
import { whatsappChatbotForRealEstate } from "./whatsapp-chatbot-for-real-estate";
import { whatsappChatbotForRealEstateIndia } from "./whatsapp-chatbot-for-real-estate-india";
import { whatsappChatbotForRestaurants } from "./whatsapp-chatbot-for-restaurants";
import { whatsappChatbotForRetailStores } from "./whatsapp-chatbot-for-retail-stores";
import { whatsappChatbotForTravelAgency } from "./whatsapp-chatbot-for-travel-agency";
import { whatsappChatbotForVacationRentals } from "./whatsapp-chatbot-for-vacation-rentals";
import { whatsappFollowUpMessages } from "./whatsapp-follow-up-messages";
import { whatsappOrderingForRestaurantsIndia } from "./whatsapp-ordering-for-restaurants-india";
import { labelsFor, postLang } from "./locale";
import type { Block, Lang, Post } from "./types";

export type { Block, Lang, Post } from "./types";
export { labelsFor, languageGuides, postLang } from "./locale";

// Listed in this order on /blog, the sitemap and /llms.txt.
export const posts: Post[] = [
  howToCreateAWhatsappChatbot,
  whatsappAutoReply,
  howToTakeOrdersOnWhatsapp,
  whatsappFollowUpMessages,
  chatgptWhatsappBusiness,
  // Buying guides: for readers choosing a tool, with prices to recheck.
  bestFreeWhatsappChatbot,
  whatsappChatbotCost,
  whatsappBusinessAppVsApi,
  whatsappBusinessAiAgent,
  watiAlternatives,
  // Industry playbooks: one per industry, each targeting "whatsapp chatbot for <industry>".
  whatsappChatbotForRestaurants,
  whatsappChatbotForRealEstate,
  whatsappChatbotForEcommerce,
  whatsappChatbotForTravelAgency,
  whatsappChatbotForEducation,
  whatsappChatbotForHotels,
  whatsappChatbotForRetailStores,
  whatsappChatbotForCarDealerships,
  whatsappChatbotForInsuranceAgents,
  whatsappChatbotForGyms,
  whatsappChatbotForLawFirms,
  whatsappChatbotForPropertyManagement,
  whatsappChatbotForVacationRentals,
  whatsappChatbotForContractors,
  whatsappChatbotForLogistics,
  // Indian playbooks, in English, with Indian prices, laws and examples.
  // /blog lists them in their own section.
  whatsappChatbotForCoachingInstitutes,
  whatsappChatbotForRealEstateIndia,
  whatsappOrderingForRestaurantsIndia,
  whatsappChatbotForBoutiques,
  whatsappChatbotForCaFirms,
  // Brazilian playbooks, in Portuguese: each targets "chatbot para <setor>",
  // the way Brazilians search. /blog lists them in their own section.
  chatbotWhatsappParaDelivery,
  chatbotWhatsappParaAdvogados,
  chatbotWhatsappParaImobiliaria,
  chatbotWhatsappParaLojaDeRoupas,
  chatbotWhatsappParaContabilidade,
  chatbotWhatsappParaHotel,
  chatbotWhatsappParaVarejo,
  chatbotWhatsappParaConcessionaria,
  chatbotWhatsappParaCorretoraDeSeguros,
  chatbotWhatsappParaAcademia,
  chatbotWhatsappParaProvedorDeInternet,
  chatbotWhatsappParaEscolas,
  chatbotWhatsappParaAgenciaDeViagens,
  chatbotWhatsappParaOficinaMecanica,
  chatbotWhatsappParaEcommerce,
  // Mexican playbooks, in Spanish: each targets a phrase Google suggests to
  // people searching from Mexico. /blog lists them in their own section.
  chatbotWhatsappParaRestaurantes,
  chatbotWhatsappParaInmobiliarias,
  chatbotWhatsappParaContadores,
  chatbotWhatsappParaAbogados,
  comoVenderRopaPorWhatsapp,
  // Peruvian playbooks, in Spanish, with Peruvian prices, laws and payments.
  // /blog lists them in their own section.
  comoVenderTortasPorWhatsapp,
  chatbotWhatsappParaFlorerias,
  chatbotWhatsappParaFerreterias,
  chatbotWhatsappParaLavanderias,
  chatbotWhatsappParaEventosYCatering,
  // Italian playbooks, in Italian: each targets "chatbot per <settore>", the
  // phrase Google's Italian autocomplete suggests. /blog lists them in their own section.
  chatbotWhatsappPerRistoranti,
  chatbotWhatsappPerHotel,
  chatbotWhatsappPerAvvocati,
  chatbotWhatsappPerCommercialisti,
  chatbotWhatsappPerAmministratoriDiCondominio,
];

// The same playbook written for each country. Search engines use these groups
// (hreflang) to show people the version in their language.
const countryVersions = [
  [
    "whatsapp-chatbot-for-restaurants",
    "whatsapp-ordering-for-restaurants-india",
    "chatbot-whatsapp-para-delivery",
    "chatbot-whatsapp-para-restaurantes",
    "chatbot-whatsapp-per-ristoranti",
  ],
  ["whatsapp-chatbot-for-real-estate", "whatsapp-chatbot-for-real-estate-india", "chatbot-whatsapp-para-imobiliaria", "chatbot-whatsapp-para-inmobiliarias"],
  ["whatsapp-chatbot-for-education", "whatsapp-chatbot-for-coaching-institutes", "chatbot-whatsapp-para-escolas"],
  ["whatsapp-chatbot-for-travel-agency", "chatbot-whatsapp-para-agencia-de-viagens"],
  ["whatsapp-chatbot-for-ecommerce", "chatbot-whatsapp-para-ecommerce"],
  ["whatsapp-chatbot-for-ca-firms", "chatbot-whatsapp-para-contabilidade", "chatbot-whatsapp-para-contadores", "chatbot-whatsapp-per-commercialisti"],
  ["whatsapp-chatbot-for-law-firms", "chatbot-whatsapp-para-advogados", "chatbot-whatsapp-para-abogados", "chatbot-whatsapp-per-avvocati"],
  ["whatsapp-chatbot-for-boutiques", "chatbot-whatsapp-para-loja-de-roupas", "como-vender-ropa-por-whatsapp"],
  ["whatsapp-chatbot-for-hotels", "chatbot-whatsapp-para-hotel", "chatbot-whatsapp-per-hotel"],
];

/** A post and its versions for other countries, or an empty list when it has none. */
export function languageVersions(post: Post): Post[] {
  const slugs = countryVersions.find((group) => group.includes(post.slug)) ?? [];
  return slugs.map(getPost).filter((version): version is Post => version !== undefined);
}

/** The posts written in one language, in list order. */
export function postsIn(lang: Lang): Post[] {
  return posts.filter((post) => postLang(post) === lang);
}

export const blogTitle = "WhatsApp Guides for Small Businesses";
export const blogDescription =
  "Guides to WhatsApp auto replies, chatbots, orders and follow-ups, plus playbooks for restaurants, hotels, real estate, law firms, contractors and more.";

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function postPath(slug: string) {
  return `/blog/${slug}`;
}

/** The most recent update across all posts, for the blog index and sitemap. */
export function latestUpdate() {
  return posts.map((post) => post.updated).sort().at(-1)!;
}

/** A post date as an ISO timestamp, which search engines prefer to a bare date. */
export function isoDate(date: string) {
  return `${date}T00:00:00.000Z`;
}

export function displayDate(date: string, lang: Lang = "en") {
  return new Date(isoDate(date)).toLocaleDateString(labelsFor(lang).dateLocale, {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

// **bold** and [label](url), the only inline marks the posts use.
export const inlineMarks = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Typographic apostrophes and quotes, matching the landing page copy. */
export function smart(text: string) {
  return text
    .replace(/(^|[\s([{—-])"/g, "$1“")
    .replace(/"/g, "”")
    .replace(/'/g, "’");
}

/** Text without inline marks, for meta tags and structured data. */
export function plainText(text: string) {
  return smart(text.replace(inlineMarks, (_match, bold?: string, label?: string) => bold ?? label ?? ""));
}

function blockText(block: Block): string[] {
  switch (block.type) {
    case "ul":
    case "ol":
      return block.items;
    case "table":
      return [block.caption, ...block.head, ...block.rows.flat()];
    case "templates":
      return block.items.flatMap((item) => [item.label, item.text]);
    case "note":
      return [block.title, block.text];
    default:
      return [block.text];
  }
}

export function wordCount(post: Post) {
  const text = [
    post.title,
    post.answer,
    ...post.takeaways,
    ...post.body.flatMap(blockText),
    ...post.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ]
    .map(plainText)
    .join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

export function readingMinutes(post: Post) {
  return Math.max(1, Math.round(wordCount(post) / 230));
}

// Internal links become absolute, so the Markdown copy works outside the site.
function absoluteLinks(text: string, siteUrl: string) {
  return text.replace(/\]\((\/[^)\s]*)\)/g, (_match, path: string) => `](${new URL(path, siteUrl).href})`);
}

function blockMarkdown(block: Block): string {
  switch (block.type) {
    case "h2":
      return `## ${block.text}`;
    case "h3":
      return `### ${block.text}`;
    case "p":
      return block.text;
    case "ul":
      return block.items.map((item) => `- ${item}`).join("\n");
    case "ol":
      return block.items.map((item, index) => `${index + 1}. ${item}`).join("\n");
    case "table": {
      const row = (cells: string[]) => `| ${cells.map((cell) => cell.replace(/\|/g, "\\|")).join(" | ")} |`;
      return [
        `**${block.caption}**`,
        "",
        row(block.head),
        row(block.head.map(() => "---")),
        ...block.rows.map(row),
      ].join("\n");
    }
    case "templates":
      return block.items
        .map((item) => `**${item.label}**\n\n${item.text.split("\n").map((line) => `> ${line}`).join("\n")}`)
        .join("\n\n");
    case "note":
      return `> **${block.title}:** ${block.text}`;
  }
}

/** The whole post as Markdown, for /llms-full.txt, labelled in the post's language. */
export function postToMarkdown(post: Post, siteUrl: string) {
  const url = new URL(postPath(post.slug), siteUrl).href;
  const lang = postLang(post);
  const text = labelsFor(lang);
  const parts = [
    `# ${post.title}`,
    `URL: ${url}\n${text.updated}: ${displayDate(post.updated, lang)}\nLanguage: ${text.htmlLang}`,
    `> ${post.description}`,
    `**${text.shortAnswer}:** ${post.answer}`,
    `**${text.keyTakeaways}**\n\n${post.takeaways.map((item) => `- ${item}`).join("\n")}`,
    ...post.body.map(blockMarkdown),
    `## ${text.faq}`,
    ...post.faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`),
    `## ${text.sources}`,
    post.sources.map((source) => `- [${source.title}](${source.url}) (${source.publisher})`).join("\n"),
  ];
  return absoluteLinks(parts.join("\n\n").replaceAll("](#", `](${url}#`), siteUrl);
}
