import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LogInLink } from "@/components/auth/LogInLink";
import { BrandMark } from "@/components/brand/BrandMark";
import type { Lang } from "@/content/blog";
import { menuLang, type MenuLang } from "@/content/blog/locale";
import landing from "../landing.module.css";
import { HeaderShell } from "./HeaderShell";
import styles from "./blog.module.css";

// The links lead to the English landing page, which the site translator shows
// in the visitor's language; only the labels here follow the post.
const labels: Record<MenuLang, { nav: string; menu: string; features: string; useCases: string; tools: string; faq: string; logIn: string; start: string }> = {
  en: {
    nav: "Main",
    menu: "Menu",
    features: "Features",
    useCases: "Use cases",
    tools: "Free tools",
    faq: "FAQ",
    logIn: "Log in",
    start: "Get started",
  },
  "pt-BR": {
    nav: "Principal",
    menu: "Menu",
    features: "Recursos",
    useCases: "Casos de uso",
    tools: "Ferramentas",
    faq: "Dúvidas",
    logIn: "Entrar",
    start: "Começar grátis",
  },
  "es-MX": {
    nav: "Principal",
    menu: "Menú",
    features: "Funciones",
    useCases: "Casos de uso",
    tools: "Herramientas",
    faq: "Preguntas",
    logIn: "Entrar",
    start: "Empezar gratis",
  },
  "it-IT": {
    nav: "Principale",
    menu: "Menu",
    features: "Funzionalità",
    useCases: "Casi d'uso",
    tools: "Strumenti",
    faq: "Domande",
    logIn: "Accedi",
    start: "Inizia gratis",
  },
};

export function BlogHeader({ onIndex = false, onTools = false, lang = "en" }: { onIndex?: boolean; onTools?: boolean; lang?: Lang }) {
  const text = labels[menuLang(lang)];
  return (
    <HeaderShell
      navLabel={text.nav}
      menuLabel={text.menu}
      brand={
        <Link href="/" className={`${landing.brand} notranslate`}>
          <span>
            <BrandMark priority />
          </span>
          Wapzora
        </Link>
      }
      links={
        <>
          <Link href="/#features">{text.features}</Link>
          <Link href="/#use-cases">{text.useCases}</Link>
          <Link href="/blog" aria-current={onIndex ? "page" : undefined}>
            Blog
          </Link>
          <Link href="/tools" aria-current={onTools ? "page" : undefined}>
            {text.tools}
          </Link>
          <Link href="/#faq">{text.faq}</Link>
          {/* The bar has no room for this one on narrow phones. */}
          <LogInLink className={styles.menuLogIn}>{text.logIn}</LogInLink>
        </>
      }
      account={
        <>
          <LogInLink className={styles.barLogIn}>{text.logIn}</LogInLink>
          <Link href="/dashboard/chat" prefetch={false} className={`${landing.primary} ${styles.headerCta}`}>
            {text.start} <ArrowUpRight size={17} />
          </Link>
        </>
      }
    />
  );
}
