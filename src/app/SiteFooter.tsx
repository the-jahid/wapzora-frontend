import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LogInLink } from "@/components/auth/LogInLink";
import { BrandMark } from "@/components/brand/BrandMark";
import { SUPPORT_WHATSAPP_URL } from "@/components/nav/supportWhatsApp";
import type { Lang } from "@/content/blog";
import { menuLang, type MenuLang } from "@/content/blog/locale";
import styles from "./landing.module.css";

// Portuguese, Spanish and Italian blog posts print the footer in their language too; the links
// still lead to the landing page, which the site translator shows in the visitor's language.
const labels = {
  en: {
    product: "Product",
    demo: "Interactive demo",
    features: "Features",
    howItWorks: "How it works",
    resources: "Resources",
    about: "What is Wapzora?",
    tools: "Free tools",
    prompts: "Starter prompts",
    calculator: "Time calculator",
    faq: "FAQ",
    getStarted: "Get started",
    logIn: "Log in",
    createAgent: "Create an agent",
    support: "WhatsApp support",
  },
  "pt-BR": {
    product: "Produto",
    demo: "Demonstração interativa",
    features: "Recursos",
    howItWorks: "Como funciona",
    resources: "Conteúdo",
    about: "O que é o Wapzora?",
    tools: "Ferramentas grátis",
    prompts: "Prompts prontos",
    calculator: "Calculadora de tempo",
    faq: "Dúvidas",
    getStarted: "Comece grátis",
    logIn: "Entrar",
    createAgent: "Criar um agente",
    support: "Suporte no WhatsApp",
  },
  "es-MX": {
    product: "Producto",
    demo: "Demo interactiva",
    features: "Funciones",
    howItWorks: "Cómo funciona",
    resources: "Recursos",
    about: "¿Qué es Wapzora?",
    tools: "Herramientas gratis",
    prompts: "Prompts listos",
    calculator: "Calculadora de tiempo",
    faq: "Preguntas frecuentes",
    getStarted: "Empieza gratis",
    logIn: "Entrar",
    createAgent: "Crear un agente",
    support: "Soporte por WhatsApp",
  },
  "it-IT": {
    product: "Prodotto",
    demo: "Demo interattiva",
    features: "Funzionalità",
    howItWorks: "Come funziona",
    resources: "Risorse",
    about: "Che cos’è Wapzora?",
    tools: "Strumenti gratuiti",
    prompts: "Prompt pronti",
    calculator: "Calcolatore del tempo",
    faq: "Domande frequenti",
    getStarted: "Inizia gratis",
    logIn: "Accedi",
    createAgent: "Crea un agente",
    support: "Assistenza su WhatsApp",
  },
} satisfies Record<MenuLang, Record<string, string>>;

// On the landing page, section links stay on the page; elsewhere, such as on
// the blog, they lead back to the landing page.
function SectionLink({ id, onLanding, children }: { id: string; onLanding: boolean; children: ReactNode }) {
  return onLanding ? <a href={`#${id}`}>{children}</a> : <Link href={`/#${id}`}>{children}</Link>;
}

/** The marketing footer, shared by the landing page and the blog. */
export function SiteFooter({ onLanding = false, lang = "en" }: { onLanding?: boolean; lang?: Lang }) {
  const text = labels[menuLang(lang)];
  return (
    <footer className={styles.footer}>
      <div>
        {onLanding ? (
          <a href="#top" className={`${styles.brand} notranslate`}>
            <span>
              <BrandMark />
            </span>
            Wapzora
          </a>
        ) : (
          <Link href="/" className={`${styles.brand} notranslate`}>
            <span>
              <BrandMark />
            </span>
            Wapzora
          </Link>
        )}
        <span>© {new Date().getFullYear()} Wapzora</span>
      </div>
      <nav aria-label={text.product}>
        <h3>{text.product}</h3>
        <SectionLink id="demo" onLanding={onLanding}>{text.demo}</SectionLink>
        <SectionLink id="features" onLanding={onLanding}>{text.features}</SectionLink>
        <SectionLink id="how-it-works" onLanding={onLanding}>{text.howItWorks}</SectionLink>
      </nav>
      <nav aria-label={text.resources}>
        <h3>{text.resources}</h3>
        <Link href="/about">{text.about}</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/tools">{text.tools}</Link>
        <SectionLink id="use-cases" onLanding={onLanding}>{text.prompts}</SectionLink>
        <SectionLink id="calculator" onLanding={onLanding}>{text.calculator}</SectionLink>
        <SectionLink id="faq" onLanding={onLanding}>{text.faq}</SectionLink>
      </nav>
      <nav aria-label={text.getStarted}>
        <h3>{text.getStarted}</h3>
        <LogInLink>{text.logIn}</LogInLink>
        <Link href="/dashboard/chat" prefetch={false}>
          {text.createAgent}
        </Link>
        <a href={SUPPORT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          {text.support} <ArrowUpRight size={15} />
        </a>
      </nav>
    </footer>
  );
}
