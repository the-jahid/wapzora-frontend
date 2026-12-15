import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import landing from "../landing.module.css";
import styles from "./blog.module.css";

export function BlogHeader({ onIndex = false }: { onIndex?: boolean }) {
  return (
    <header className={styles.header}>
      <Link href="/" className={`${landing.brand} notranslate`}>
        <span>
          <BrandMark priority />
        </span>
        Wapzora
      </Link>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/#features">Features</Link>
        <Link href="/#use-cases">Use cases</Link>
        <Link href="/blog" aria-current={onIndex ? "page" : undefined}>
          Blog
        </Link>
        <Link href="/#faq">FAQ</Link>
      </nav>
      <div className={styles.account}>
        <Link href="/dashboard" prefetch={false}>
          Log in
        </Link>
        <Link href="/dashboard/chat" prefetch={false} className={`${landing.primary} ${styles.headerCta}`}>
          Get started <ArrowUpRight size={17} />
        </Link>
      </div>
    </header>
  );
}
