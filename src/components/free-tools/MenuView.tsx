"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { WhatsAppGlyph } from "@/components/nav/supportWhatsApp";
import { menuColors, type Menu } from "./menuData";
import type { MessageLanguage } from "./messageLanguage";
import { moneyFormat } from "./quote";
import { waLink } from "./whatsapp";
import styles from "./menu.module.css";

const words = {
  en: {
    ask: "Ask for the price", add: "Add", remove: "Remove one", name: "Your name", notes: "Notes or delivery address", send: "Send order on WhatsApp",
    empty: "Tap + to choose", order: "Hi! I'd like to order:", total: "Total", unpriced: "plus items to be priced", nameLine: "Name", notesLine: "Notes",
    made: "Made with", maker: "Wapzora's free menu maker", run: "The shop sets this menu and takes your order on WhatsApp.",
  },
  pt: {
    ask: "Preço sob consulta", add: "Adicionar", remove: "Tirar um", name: "Seu nome", notes: "Observações ou endereço de entrega", send: "Enviar pedido no WhatsApp",
    empty: "Toque em + para escolher", order: "Olá! Quero fazer um pedido:", total: "Total", unpriced: "mais itens com preço a confirmar", nameLine: "Nome", notesLine: "Observações",
    made: "Feito com o", maker: "criador de cardápio grátis do Wapzora", run: "A loja define este cardápio e recebe seu pedido no WhatsApp.",
  },
  es: {
    ask: "Consulta el precio", add: "Agregar", remove: "Quitar uno", name: "Tu nombre", notes: "Notas o dirección de entrega", send: "Enviar pedido por WhatsApp",
    empty: "Toca + para elegir", order: "¡Hola! Quiero hacer un pedido:", total: "Total", unpriced: "más artículos con precio por confirmar", nameLine: "Nombre", notesLine: "Notas",
    made: "Hecho con el", maker: "creador de menús gratis de Wapzora", run: "La tienda define este menú y recibe tu pedido en WhatsApp.",
  },
  it: {
    ask: "Prezzo su richiesta", add: "Aggiungi", remove: "Togli uno", name: "Il tuo nome", notes: "Note o indirizzo di consegna", send: "Invia l'ordine su WhatsApp",
    empty: "Tocca + per scegliere", order: "Ciao! Vorrei ordinare:", total: "Totale", unpriced: "più articoli con prezzo da confermare", nameLine: "Nome", notesLine: "Note",
    made: "Creato con il", maker: "menu gratuito di Wapzora", run: "Il negozio definisce questo menu e riceve l'ordine su WhatsApp.",
  },
} satisfies Record<MessageLanguage, Record<string, string>>;

const MAX_EACH = 99;

/** A menu customers can order from. `preview` is the copy inside the menu maker, which isn't its own page. */
export function MenuView({ menu, preview = false }: { menu: Menu; preview?: boolean }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const text = words[menu.language];
  const money = moneyFormat(menu.currency, menu.language).text;
  const Title = preview ? "h2" : "h1";
  const Heading = preview ? "h3" : "h2";

  // Keyed by position, and rebuilt from the menu, so editing the preview can't leave a stale line in the order.
  const chosen = menu.sections.flatMap((section, s) =>
    section.items.flatMap((item, i) => {
      const count = cart[`${s}.${i}`] ?? 0;
      return count ? [{ item, count }] : [];
    }),
  );
  const count = chosen.reduce((sum, line) => sum + line.count, 0);
  const total = chosen.reduce((sum, line) => sum + (line.item.price ?? 0) * line.count, 0);
  const unpriced = chosen.some((line) => line.item.price === null);

  const order = [
    text.order,
    chosen.map(({ item, count }) => `- ${count} × ${item.name}${item.price === null ? "" : `: ${money(item.price * count)}`}`).join("\n"),
    (total > 0 || !unpriced) && `*${text.total}: ${money(total)}*${unpriced ? ` (${text.unpriced})` : ""}`,
    [name.trim() && `${text.nameLine}: ${name.trim()}`, notes.trim() && `${text.notesLine}: ${notes.trim()}`].filter(Boolean).join("\n"),
  ]
    .filter(Boolean)
    .join("\n\n");

  function change(key: string, by: number) {
    setCart((current) => ({ ...current, [key]: Math.min(MAX_EACH, Math.max(0, (current[key] ?? 0) + by)) }));
  }

  return (
    <div className={styles.menu} style={{ "--accent": menuColors[menu.color].value } as CSSProperties} lang={menu.language} translate="no">
      <header className={styles.head}>
        <div>
          <Title>{menu.name}</Title>
          {menu.note && <p>{menu.note}</p>}
        </div>
      </header>
      <div className={styles.body}>
        {menu.sections.map((section, s) => (
          <section key={s} className={styles.section}>
            {section.title && <Heading>{section.title}</Heading>}
            <ul>
              {section.items.map((item, i) => {
                const key = `${s}.${i}`;
                const quantity = cart[key] ?? 0;
                return (
                  <li key={i} className={styles.item}>
                    <div>
                      <strong>{item.name}</strong>
                      {item.about && <p>{item.about}</p>}
                      <span className={styles.price}>{item.price === null ? text.ask : money(item.price)}</span>
                    </div>
                    <div className={styles.count}>
                      {quantity > 0 && (
                        <>
                          <button type="button" className={styles.round} aria-label={`${text.remove}: ${item.name}`} onClick={() => change(key, -1)}>
                            <Minus size={19} />
                          </button>
                          <span aria-live="polite">{quantity}</span>
                        </>
                      )}
                      <button type="button" className={styles.round} data-filled={quantity > 0} aria-label={`${text.add}: ${item.name}`} onClick={() => change(key, 1)}>
                        <Plus size={19} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        <div className={styles.fields}>
          <label>
            {text.name}
            <input value={name} maxLength={80} autoComplete={preview ? "off" : "name"} onChange={(event) => setName(event.target.value)} />
          </label>
          <label>
            {text.notes}
            <textarea value={notes} maxLength={400} onChange={(event) => setNotes(event.target.value)} />
          </label>
        </div>
      </div>
      <footer className={styles.foot}>
        <p>{text.run}</p>
        {!preview && (
          <p>
            {text.made}{" "}
            <Link href="/tools/whatsapp-menu-maker" prefetch={false}>
              {text.maker}
            </Link>
            .
          </p>
        )}
      </footer>
      <div className={styles.bar}>
        <div>
          {count ? (
            <a className={styles.send} href={waLink(menu.phone, order)} target="_blank" rel="noopener noreferrer">
              <WhatsAppGlyph size={20} />
              {text.send} {total > 0 && `· ${money(total)}`}
            </a>
          ) : (
            <span className={styles.send} aria-disabled="true">
              {text.empty}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
