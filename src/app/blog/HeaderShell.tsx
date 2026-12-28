"use client";

import { useCallback, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { useMenuDismiss } from "../useMenuDismiss";
import styles from "./blog.module.css";

/** The header's layout. On small screens the links fold into a menu, as on the landing page. */
export function HeaderShell({ brand, links, account, navLabel, menuLabel }: { brand: ReactNode; links: ReactNode; account: ReactNode; navLabel: string; menuLabel: string }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useMenuDismiss(header, open, close, true);

  function onNavClick(event: MouseEvent) {
    if ((event.target as Element).closest("a")) close();
  }

  return (
    <header ref={header} className={styles.header}>
      {brand}
      <nav className={styles.nav} aria-label={navLabel} data-open={open} onClick={onNavClick}>
        {links}
      </nav>
      <div className={styles.account}>
        {account}
        <button className={styles.menuButton} aria-label={menuLabel} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
