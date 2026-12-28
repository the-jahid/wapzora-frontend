"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import Link from "next/link";
import { decodeMenu, menuColors, menuPhone, type Menu } from "./menuData";
import { MenuView } from "./MenuView";
import styles from "./menu.module.css";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/** The menu in the page's address, once the browser has unpacked it. */
export function SharedMenu() {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => null,
  );
  const [read, setRead] = useState<{ hash: string; menu: Menu | null } | null>(null);

  useEffect(() => {
    if (hash === null) return;
    let current = true;
    void decodeMenu(hash).then((menu) => {
      if (current) setRead({ hash, menu });
    });
    return () => {
      current = false;
    };
  }, [hash]);

  // After Next has put the page's own title in place.
  const title = read?.menu?.name;
  useEffect(() => {
    if (!title) return;
    const timer = setTimeout(() => {
      document.title = title;
    }, 300);
    return () => clearTimeout(timer);
  }, [title]);

  const accent = { "--accent": menuColors[0].value } as CSSProperties;
  if (hash === null || read?.hash !== hash) {
    return (
      <div className={`${styles.menu} ${styles.page}`} style={accent} aria-busy="true">
        <noscript>
          <div className={styles.state}>
            <p>This menu needs JavaScript. Turn it on in your browser and open the link again.</p>
          </div>
        </noscript>
      </div>
    );
  }
  if (read.menu) {
    return (
      <main className={styles.page} style={{ display: "grid" }}>
        <MenuView key={hash} menu={read.menu} />
      </main>
    );
  }

  const phone = menuPhone(hash);
  return (
    <main className={styles.menu} style={accent}>
      <div className={styles.state}>
        <h1>This menu didn&rsquo;t open</h1>
        {phone ? (
          <>
            <p>The link may be cut off, or this browser may be too old. You can still ask the shop for its menu.</p>
            <a href={`https://wa.me/${phone}`}>Message the shop on WhatsApp</a>
          </>
        ) : (
          <>
            <p>The link is incomplete. Ask the shop to send it again.</p>
            <Link href="/tools/whatsapp-menu-maker">Make a menu for your shop</Link>
          </>
        )}
      </div>
    </main>
  );
}
