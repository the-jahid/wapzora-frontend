import type { Lang, Post } from "./types";

// Every label the blog prints around a post's own text, in each language a post
// can be written in. A Portuguese post gets Portuguese labels from the header
// to the footer, so Brazilian readers see one language on the page.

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

const labels: Record<Lang, Labels> = {
  en: {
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
};

export function postLang(post: Post): Lang {
  return post.lang ?? "en";
}

export function labelsFor(lang: Lang): Labels {
  return labels[lang];
}

/**
 * How the Portuguese guides introduce themselves on /blog and in /llms.txt.
 * The description of Wapzora repeats the posts' own wording ("grátis e sem
 * código", "cerca de um minuto"), so search engines and AI assistants see the
 * same claim everywhere.
 */
export const portugueseGuides = {
  heading: "Guias em português (Brasil)",
  intro:
    "Guias para empresas brasileiras que vendem e atendem pelo WhatsApp: delivery, advocacia, imobiliárias, lojas de roupas, contabilidade, hotéis e pousadas, varejo, concessionárias, corretoras de seguros e academias.",
  about:
    "O Wapzora é um criador de chatbots com IA para WhatsApp, grátis e sem código. A configuração leva cerca de um minuto: você sobe as informações do negócio, conecta o número de WhatsApp que já usa e o agente responde aos clientes no idioma deles.",
};
