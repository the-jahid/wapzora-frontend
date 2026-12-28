import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import landing from "./landing.module.css";
import paper from "./paper.module.css";
import styles from "./site-cta.module.css";

/** The meadow panel that invites readers of the blog, About and tools pages to try Wapzora. */
export function SiteCta({ title, text, start, demo }: { title: string; text: string; start: string; demo: string }) {
  return (
    <aside className={styles.cta} aria-labelledby="try-wapzora">
      <div className={`${paper.tile} ${styles.mark}`} aria-hidden="true">
        <BrandMark />
      </div>
      <h2 id="try-wapzora">{title}</h2>
      <p>{text}</p>
      <div className={styles.actions}>
        <Link href="/dashboard/chat" prefetch={false} className={landing.primary}>
          {start} <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link href="/#demo" className={landing.secondary}>
          {demo}
        </Link>
      </div>
    </aside>
  );
}
