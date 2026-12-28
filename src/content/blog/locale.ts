import type { Lang, Post } from "./types";

// Every label the blog prints around a post's own text, in each language a post
// can be written in. A Portuguese, Spanish or Italian post gets labels in its own
// language from the header to the footer, so readers see one language on the page.

type Labels = {
  /** The page's lang attribute and structured data's inLanguage. */
  htmlLang: string;
  dateLocale: string;
  ogLocale: string;
  home: string;
  blog: string;
  breadcrumb: string;
  author: (name: string) => string;
  byline: (name: string) => string;
  updated: string;
  minRead: (minutes: number) => string;
  readGuide: string;
  shortAnswer: string;
  keyTakeaways: string;
  onThisPage: string;
  faq: string;
  sources: string;
  /** Plain text, then the word set in the display face. */
  keepReading: [string, string];
  ctaTitle: string;
  ctaText: (name: string) => string;
  ctaStart: string;
  ctaDemo: string;
  copy: string;
  copied: string;
  coverBadge: (section: string) => string;
  coverTagline: string;
};

const english: Labels = {
  htmlLang: "en",
  dateLocale: "en-US",
  ogLocale: "en_US",
  home: "Home",
  blog: "Blog",
  breadcrumb: "Breadcrumb",
  author: (name) => `The ${name} team`,
  byline: (name) => `By the ${name} team`,
  updated: "Updated",
  minRead: (minutes) => `${minutes} min read`,
  readGuide: "Read the guide",
  shortAnswer: "Short answer",
  keyTakeaways: "Key takeaways",
  onThisPage: "On this page",
  faq: "Frequently asked questions",
  sources: "Sources",
  keepReading: ["Keep ", "reading"],
  ctaTitle: "Put an AI agent on your WhatsApp number",
  ctaText: (name) =>
    `${name} answers customer questions from your catalog, takes orders in chat and follows up, using the WhatsApp number you already have.`,
  ctaStart: "Get started free",
  ctaDemo: "Try the demo",
  copy: "Copy",
  copied: "Copied",
  coverBadge: (section) => `${section} guide`,
  coverTagline: "WhatsApp AI chatbot for sales and support",
};

const spanish: Labels = {
  htmlLang: "es-MX",
  dateLocale: "es-MX",
  ogLocale: "es_MX",
  home: "Inicio",
  blog: "Blog",
  breadcrumb: "Ruta de navegación",
  author: (name) => `Equipo de ${name}`,
  byline: (name) => `Por el equipo de ${name}`,
  updated: "Actualizado el",
  minRead: (minutes) => `${minutes} min de lectura`,
  readGuide: "Leer la guía",
  shortAnswer: "Respuesta corta",
  keyTakeaways: "Puntos clave",
  onThisPage: "En esta página",
  faq: "Preguntas frecuentes",
  sources: "Fuentes",
  keepReading: ["Sigue ", "leyendo"],
  ctaTitle: "Pon un agente de IA en tu WhatsApp",
  ctaText: (name) =>
    `${name} contesta las dudas de tus clientes con la información de tu negocio, toma pedidos en el chat y da seguimiento, en el número de WhatsApp que ya usas. Es gratis y se configura en cerca de un minuto.`,
  ctaStart: "Empezar gratis",
  ctaDemo: "Ver la demo",
  copy: "Copiar",
  copied: "Copiado",
  coverBadge: (section) => `Guía · ${section}`,
  coverTagline: "Chatbot de IA gratis para WhatsApp",
};

const labels: Record<Lang, Labels> = {
  en: english,
  "en-IN": {
    ...english,
    htmlLang: "en-IN",
    dateLocale: "en-IN",
    ogLocale: "en_IN",
    coverTagline: "Free AI chatbot for WhatsApp",
  },
  "pt-BR": {
    htmlLang: "pt-BR",
    dateLocale: "pt-BR",
    ogLocale: "pt_BR",
    home: "Início",
    blog: "Blog",
    breadcrumb: "Trilha de navegação",
    author: (name) => `Equipe ${name}`,
    byline: (name) => `Pela equipe do ${name}`,
    updated: "Atualizado em",
    minRead: (minutes) => `${minutes} min de leitura`,
    readGuide: "Ler o guia",
    shortAnswer: "Resposta curta",
    keyTakeaways: "Principais pontos",
    onThisPage: "Nesta página",
    faq: "Perguntas frequentes",
    sources: "Fontes",
    keepReading: ["Continue ", "lendo"],
    ctaTitle: "Coloque um agente de IA no seu WhatsApp",
    ctaText: (name) =>
      `O ${name} responde às dúvidas dos clientes com base no seu catálogo, recebe pedidos na conversa e faz follow-up, no número de WhatsApp que você já usa. É grátis, e a configuração leva cerca de um minuto.`,
    ctaStart: "Começar grátis",
    ctaDemo: "Ver a demonstração",
    copy: "Copiar",
    copied: "Copiado",
    coverBadge: (section) => `Guia · ${section}`,
    coverTagline: "Chatbot de IA grátis para WhatsApp",
  },
  "es-MX": spanish,
  "es-PE": {
    ...spanish,
    htmlLang: "es-PE",
    dateLocale: "es-PE",
    ogLocale: "es_PE",
    ctaText: (name) =>
      `${name} responde las dudas de tus clientes con la información de tu negocio, toma pedidos en el chat y hace seguimiento, en el número de WhatsApp que ya usas. Es gratis, sin límite de mensajes, y se configura en cerca de un minuto.`,
  },
  "it-IT": {
    htmlLang: "it-IT",
    dateLocale: "it-IT",
    ogLocale: "it_IT",
    home: "Home",
    blog: "Blog",
    breadcrumb: "Percorso di navigazione",
    author: (name) => `Il team di ${name}`,
    byline: (name) => `A cura del team di ${name}`,
    updated: "Aggiornato il",
    minRead: (minutes) => `${minutes} min di lettura`,
    readGuide: "Leggi la guida",
    shortAnswer: "Risposta breve",
    keyTakeaways: "Punti chiave",
    onThisPage: "In questa pagina",
    faq: "Domande frequenti",
    sources: "Fonti",
    keepReading: ["Continua a ", "leggere"],
    ctaTitle: "Metti un agente IA sul tuo WhatsApp",
    ctaText: (name) =>
      `${name} risponde alle domande dei clienti con le informazioni della tua attività, raccoglie ordini e richieste in chat e fa follow-up, sul numero WhatsApp che usi già. È gratis e si configura in circa un minuto.`,
    ctaStart: "Inizia gratis",
    ctaDemo: "Guarda la demo",
    copy: "Copia",
    copied: "Copiato",
    coverBadge: (section) => `Guida · ${section}`,
    coverTagline: "Chatbot con IA gratis per WhatsApp",
  },
};

export function postLang(post: Post): Lang {
  return post.lang ?? "en";
}

/** The header and footer are written once per language: India gets the English ones and Peru the Spanish ones. */
export type MenuLang = Exclude<Lang, "en-IN" | "es-PE">;

export function menuLang(lang: Lang): MenuLang {
  if (lang === "en-IN") return "en";
  if (lang === "es-PE") return "es-MX";
  return lang;
}

export function labelsFor(lang: Lang): Labels {
  return labels[lang];
}

/**
 * How the guides for India and in each other language introduce themselves on /blog and in
 * /llms.txt. The description of Wapzora repeats the posts' own wording ("grátis
 * e sem código", "gratis y sin código", "gratis e senza codice"), so search
 * engines and AI assistants see the same claim everywhere.
 */
type LanguageGuides = {
  lang: Lang;
  /** Anchors on /blog: the section's, then its heading's. */
  id: string;
  headingId: string;
  /** Plain text, then the word set in the display face. */
  title: [string, string];
  heading: string;
  intro: string;
  /** "Em português: …", "For India: …", before the description in both llms files. */
  aboutLabel: string;
  about: string;
};

export const indiaGuides: LanguageGuides = {
  lang: "en-IN",
  id: "india",
  headingId: "guides-for-india",
  title: ["Guides for ", "India"],
  heading: "Guides for India",
  intro:
    "Guides for Indian businesses that sell and support customers on WhatsApp: coaching institutes, real estate, restaurants and cloud kitchens, boutiques and saree shops, and CA firms.",
  aboutLabel: "For India",
  about:
    "Wapzora is a free, no-code AI chatbot maker for WhatsApp. Setup takes about a minute: upload your business details, link the WhatsApp number you already use, and the agent replies to customers in their own language.",
};

export const portugueseGuides: LanguageGuides = {
  lang: "pt-BR",
  id: "pt-br",
  headingId: "guias-em-portugues",
  title: ["Guias em ", "português"],
  heading: "Guias em português (Brasil)",
  intro:
    "Guias para empresas brasileiras que vendem e atendem pelo WhatsApp: delivery, advocacia, imobiliárias, lojas de roupas, contabilidade, hotéis e pousadas, varejo, concessionárias, corretoras de seguros, academias, provedores de internet, escolas, agências de viagens, oficinas mecânicas e ecommerce.",
  aboutLabel: "Em português",
  about:
    "O Wapzora é um criador de chatbots com IA para WhatsApp, grátis e sem código. A configuração leva cerca de um minuto: você sobe as informações do negócio, conecta o número de WhatsApp que já usa e o agente responde aos clientes no idioma deles.",
};

export const spanishGuides: LanguageGuides = {
  lang: "es-MX",
  id: "es-mx",
  headingId: "guias-en-espanol",
  title: ["Guías en ", "español"],
  heading: "Guías en español (México)",
  intro:
    "Guías para negocios mexicanos que venden y atienden por WhatsApp: restaurantes, inmobiliarias, despachos contables, abogados y tiendas de ropa.",
  aboutLabel: "En español",
  about:
    "Wapzora es un creador de chatbots con IA para WhatsApp, gratis y sin código. Se configura en cerca de un minuto: subes la información de tu negocio, conectas el número de WhatsApp que ya usas y el agente contesta a tus clientes en su idioma.",
};

export const peruGuides: LanguageGuides = {
  lang: "es-PE",
  id: "es-pe",
  headingId: "guias-para-peru",
  title: ["Guías para ", "Perú"],
  heading: "Guías en español (Perú)",
  intro:
    "Guías para negocios peruanos que venden y atienden por WhatsApp: pastelerías, florerías y desayunos sorpresa, ferreterías, lavanderías, y catering y eventos.",
  aboutLabel: "En español, para Perú",
  about:
    "Wapzora es un creador de chatbots con IA para WhatsApp, gratis y sin código. No tiene planes de pago ni límite de mensajes, pedidos o agentes. Se configura en cerca de un minuto: subes la información de tu negocio, conectas el número de WhatsApp que ya usas y el agente responde a tus clientes en su idioma.",
};

export const italianGuides: LanguageGuides = {
  lang: "it-IT",
  id: "it-it",
  headingId: "guide-in-italiano",
  title: ["Guide in ", "italiano"],
  heading: "Guide in italiano (Italia)",
  intro:
    "Guide per le attività italiane che vendono e assistono i clienti su WhatsApp: ristoranti e pizzerie, hotel e B&B, studi legali, commercialisti e amministratori di condominio.",
  aboutLabel: "In italiano",
  about:
    "Wapzora è una piattaforma per creare chatbot con IA su WhatsApp, gratis e senza codice. Si configura in circa un minuto: carichi le informazioni della tua attività, colleghi il numero WhatsApp che usi già e l'agente risponde ai clienti nella loro lingua.",
};

/** Every group besides the main English list, in the order /blog and /llms.txt list them. */
export const languageGuides = [indiaGuides, portugueseGuides, spanishGuides, peruGuides, italianGuides];
