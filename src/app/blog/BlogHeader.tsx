import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LogInLink } from "@/components/auth/LogInLink";
import { BrandMark } from "@/components/brand/BrandMark";
import type { Lang } from "@/content/blog";
import landing from "../landing.module.css";
import styles from "./blog.module.css";

// The links lead to the English landing page, which the site translator shows
// in the visitor's language; only the labels here follow the post.
const labels: Record<Exclude<Lang, "en-IN">, { nav: string; features: string; useCases: string; faq: string; logIn: string; start: string }> = {
  en: {
    nav: "Main",
    features: "Features",
    useCases: "Use cases",
    faq: "FAQ",
    logIn: "Log in",
    start: "Get started",
  },
  "pt-BR": {
    nav: "Principal",
    features: "Recursos",
    useCases: "Casos de uso",
    faq: "Dúvidas",
    logIn: "Entrar",
    start: "Começar grátis",
  },
  "es-MX": {
    nav: "Principal",
    features: "Funciones",
    useCases: "Casos de uso",
    faq: "Preguntas",
    logIn: "Entrar",
    start: "Empezar gratis",
  },
  "it-IT": {
    nav: "Principale",
    features: "Funzionalità",
    useCases: "Casi d'uso",
    faq: "Domande",
    logIn: "Accedi",
    start: "Inizia gratis",
  },
};

export function BlogHeader({ onIndex = false, lang = "en" }: { onIndex?: boolean; lang?: Lang }) {
  const text = labels[lang === "en-IN" ? "en" : lang];
  return (
    <header className={styles.header}>
      <Link href="/" className={`${landing.brand} notranslate`}>
        <span>
          <BrandMark priority />
        </span>
        Wapzora
      </Link>
      <nav className={styles.nav} aria-label={text.nav}>
        <Link href="/#features">{text.features}</Link>
        <Link href="/#use-cases">{text.useCases}</Link>
        <Link href="/blog" aria-current={onIndex ? "page" : undefined}>
          Blog
        </Link>
        <Link href="/#faq">{text.faq}</Link>
      </nav>
      <div className={styles.account}>
        <LogInLink>{text.logIn}</LogInLink>
        <Link href="/dashboard/chat" prefetch={false} className={`${landing.primary} ${styles.headerCta}`}>
          {text.start} <ArrowUpRight size={17} />
        </Link>
      </div>
    </header>
  );
}
