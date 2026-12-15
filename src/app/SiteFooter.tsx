import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { SUPPORT_WHATSAPP_URL } from "@/components/nav/supportWhatsApp";
import styles from "./landing.module.css";

// On the landing page, section links stay on the page; elsewhere, such as on
// the blog, they lead back to the landing page.
function SectionLink({ id, onLanding, children }: { id: string; onLanding: boolean; children: ReactNode }) {
  return onLanding ? <a href={`#${id}`}>{children}</a> : <Link href={`/#${id}`}>{children}</Link>;
}

/** The marketing footer, shared by the landing page and the blog. */
export function SiteFooter({ onLanding = false }: { onLanding?: boolean }) {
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
      <nav aria-label="Product">
        <h3>Product</h3>
        <SectionLink id="demo" onLanding={onLanding}>Interactive demo</SectionLink>
        <SectionLink id="features" onLanding={onLanding}>Features</SectionLink>
        <SectionLink id="how-it-works" onLanding={onLanding}>How it works</SectionLink>
      </nav>
      <nav aria-label="Resources">
        <h3>Resources</h3>
        <Link href="/blog">Blog</Link>
        <SectionLink id="use-cases" onLanding={onLanding}>Starter prompts</SectionLink>
        <SectionLink id="calculator" onLanding={onLanding}>Time calculator</SectionLink>
        <SectionLink id="faq" onLanding={onLanding}>FAQ</SectionLink>
      </nav>
      <nav aria-label="Get started">
        <h3>Get started</h3>
        <Link href="/dashboard" prefetch={false}>
          Log in
        </Link>
        <Link href="/dashboard/chat" prefetch={false}>
          Create an agent
        </Link>
        <a href={SUPPORT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          WhatsApp support <ArrowUpRight size={15} />
        </a>
      </nav>
    </footer>
  );
}
