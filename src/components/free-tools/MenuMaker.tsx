"use client";

import { useEffect, useRef, useState } from "react";
import { ClipboardPaste, ExternalLink, Link2, Plus, Trash2, TriangleAlert } from "lucide-react";
import { decodeMenu, encodeMenu, menuColors, MENU_LIMITS, parseMenuText, type Menu } from "./menuData";
import { MenuView } from "./MenuView";
import { useMessageLanguage, type MessageLanguage } from "./messageLanguage";
import { PhoneField } from "./PhoneField";
import { QrCode } from "./QrCode";
import { buildQrSvg } from "./qrSvg";
import { currencies, moneyFormat, readNumber } from "./quote";
import { CopyButton, LanguageField, SelectField, TextField } from "./ui";
import { parsePhone } from "./whatsapp";
import styles from "./FreeTools.module.css";

type DraftItem = { id: string; name: string; price: string; about: string };
type DraftSection = { id: string; title: string; items: DraftItem[] };
type Draft = {
  name: string;
  phone: string;
  note: string;
  currency: string;
  language: MessageLanguage | null;
  color: number;
  sections: DraftSection[];
};

const DRAFT_KEY = "wapzora.menu-draft";
// Past this many modules a side, cheap phone cameras struggle with a small print.
const DENSE_QR = 101;

const newId = () => Math.random().toString(36).slice(2, 10);
const emptyItem = (): DraftItem => ({ id: newId(), name: "", price: "", about: "" });

const sample: Draft = {
  name: "Luna Bakery",
  phone: "",
  note: "Open Tue–Sun, 8 am–6 pm. Pickup or delivery downtown.",
  currency: "USD",
  language: null,
  color: 0,
  sections: [
    {
      id: "s1",
      title: "Pastries",
      items: [
        { id: "i1", name: "Butter croissant", price: "3.50", about: "Baked every morning" },
        { id: "i2", name: "Cinnamon roll", price: "4.25", about: "" },
      ],
    },
    { id: "s2", title: "Cakes", items: [{ id: "i3", name: "Carrot cake", price: "32", about: "Serves 8. Order one day ahead" }] },
  ],
};

function toMenu(draft: Draft, language: MessageLanguage): Menu {
  const { unit } = moneyFormat(draft.currency, language);
  return {
    phone: parsePhone(draft.phone).digits,
    name: draft.name.trim(),
    note: draft.note.trim(),
    currency: draft.currency,
    language,
    color: draft.color,
    sections: draft.sections
      .map((section) => ({
        title: section.title.trim(),
        items: section.items
          .filter((item) => item.name.trim())
          .map((item) => ({
            name: item.name.trim(),
            price: /\d/.test(item.price) ? Math.round(Math.max(0, readNumber(item.price)) * unit) : null,
            about: item.about.trim(),
          })),
      }))
      .filter((section) => section.items.length > 0),
  };
}

function toDraft(menu: Menu): Draft {
  const { unit } = moneyFormat(menu.currency, menu.language);
  const digits = Math.round(Math.log10(unit));
  return {
    ...menu,
    phone: `+${menu.phone}`,
    sections: menu.sections.map((section) => ({
      id: newId(),
      title: section.title,
      items: section.items.map((item) => ({
        id: newId(),
        name: item.name,
        price: item.price === null ? "" : (item.price / unit).toFixed(digits),
        about: item.about,
      })),
    })),
  };
}

export function MenuMaker() {
  const [detected] = useMessageLanguage();
  const [draft, setDraft] = useState<Draft>(sample);
  const [paste, setPaste] = useState<"none" | "list" | "link">("none");
  const [pasted, setPasted] = useState("");
  const [pasteError, setPasteError] = useState("");
  const [made, setMade] = useState<{ key: string; link: string } | null>(null);
  const [unsupported, setUnsupported] = useState(false);
  const loaded = useRef(false);

  const language = draft.language ?? detected;
  const menu = toMenu(draft, language);
  const key = JSON.stringify(menu);
  const ready = Boolean(menu.phone && menu.name && menu.sections.length);
  const count = draft.sections.reduce((sum, section) => sum + section.items.length, 0);

  // The draft stays on this device, so a menu can be finished later.
  useEffect(() => {
    if (!loaded.current) {
      loaded.current = true;
      try {
        const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null") as Draft | null;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- the server can't know the saved draft
        if (saved && Array.isArray(saved.sections) && saved.sections.length) setDraft({ ...sample, ...saved });
      } catch {
        // No storage, or an old draft: start from the sample.
      }
      return;
    }
    if (draft === sample) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Not saved; the link still works.
    }
  }, [draft]);

  useEffect(() => {
    if (!ready) return;
    let current = true;
    encodeMenu(JSON.parse(key) as Menu)
      .then((hash) => {
        if (current) setMade({ key, link: `${window.location.origin}/menu#${hash}` });
      })
      .catch(() => {
        if (current) setUnsupported(true);
      });
    return () => {
      current = false;
    };
  }, [key, ready]);

  const link = ready && made?.key === key ? made.link : "";
  const qr = link ? buildQrSvg(link, { fg: "#10131a", bg: "#ffffff", style: "square", logo: { kind: "none" }, caption: "" }) : null;

  const set = <K extends keyof Draft>(field: K, value: Draft[K]) => setDraft({ ...draft, [field]: value });
  const setSection = (id: string, change: Partial<DraftSection>) =>
    set(
      "sections",
      draft.sections.map((section) => (section.id === id ? { ...section, ...change } : section)),
    );
  const setItem = (section: DraftSection, id: string, change: Partial<DraftItem>) =>
    setSection(section.id, { items: section.items.map((item) => (item.id === id ? { ...item, ...change } : item)) });

  function closePaste() {
    setPaste("none");
    setPasted("");
    setPasteError("");
  }

  async function applyPasted() {
    if (paste === "list") {
      const sections = parseMenuText(pasted).slice(0, MENU_LIMITS.sections);
      if (!sections.length) return setPasteError("No prices found. Write one item a line, such as “Croissant - 3.50”.");
      let left = MENU_LIMITS.items;
      set(
        "sections",
        sections.map((section) => {
          const items = section.items.slice(0, left);
          left -= items.length;
          return {
            id: newId(),
            title: section.title.slice(0, MENU_LIMITS.title),
            items: items.map((item) => ({
              id: newId(),
              name: item.name.slice(0, MENU_LIMITS.item),
              price: item.price,
              about: item.about.slice(0, MENU_LIMITS.about),
            })),
          };
        }).filter((section) => section.items.length > 0),
      );
      return closePaste();
    }
    const opened = await decodeMenu(pasted.trim().split("#")[1] ?? "");
    if (!opened) return setPasteError("That isn't a complete menu link. Copy it again, including everything after the #.");
    setDraft(toDraft(opened));
    closePaste();
  }

  return (
    <div className={styles.tool}>
      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <TextField label="Shop name" value={draft.name} onChange={(value) => set("name", value)} maxLength={MENU_LIMITS.name} />
        <PhoneField label="WhatsApp number for orders" value={draft.phone} onChange={(value) => set("phone", value)} />
        <TextField
          label="Hours, delivery or pickup"
          optional
          value={draft.note}
          onChange={(value) => set("note", value)}
          rows={2}
          maxLength={MENU_LIMITS.note}
        />
        <div className={styles.row}>
          <LanguageField label="Menu language" value={language} onChange={(value) => set("language", value)} />
          <SelectField
            label="Currency"
            value={draft.currency}
            options={currencies.map((code) => ({ value: code, label: code }))}
            onChange={(value) => set("currency", value)}
            notranslate
          />
        </div>
        <fieldset className={styles.field}>
          <legend>Color</legend>
          <div className={styles.swatches}>
            {menuColors.map((color, index) => (
              <button
                key={color.value}
                type="button"
                className={styles.swatch}
                style={{ background: color.value }}
                aria-label={color.name}
                title={color.name}
                aria-pressed={draft.color === index}
                onClick={() => set("color", index)}
              />
            ))}
          </div>
        </fieldset>

        <div className={styles.group}>
          <div className={styles.labelRow}>
            <h3 className={styles.groupTitle}>Menu</h3>
            <span className={`${styles.counter} notranslate`}>
              {count}/{MENU_LIMITS.items}
            </span>
          </div>
          {paste === "none" ? (
            <div className={styles.actions}>
              <button type="button" className={styles.button} onClick={() => setPaste("list")}>
                <ClipboardPaste size={16} aria-hidden="true" /> Paste a price list
              </button>
              <button type="button" className={styles.button} onClick={() => setPaste("link")}>
                <Link2 size={16} aria-hidden="true" /> Edit an earlier menu
              </button>
            </div>
          ) : (
            <div className={styles.menuSection}>
              <TextField
                label={paste === "list" ? "Your price list" : "Your menu link"}
                value={pasted}
                onChange={(value) => {
                  setPasted(value);
                  setPasteError("");
                }}
                rows={paste === "list" ? 7 : 3}
                placeholder={paste === "list" ? "Pastries\nCroissant - 3.50 - baked every morning\nCinnamon roll - 4.25" : "https://wapzora.com/menu#…"}
                error={pasteError || undefined}
                hint={paste === "list" ? "One item a line. A line without a price, or one that starts with #, begins a new section. This replaces the menu below." : "This replaces the menu below."}
              />
              <div className={styles.actions}>
                <button type="button" className={`${styles.button} ${styles.primary}`} disabled={!pasted.trim()} onClick={() => void applyPasted()}>
                  {paste === "list" ? "Use this list" : "Open this menu"}
                </button>
                <button type="button" className={styles.button} onClick={closePaste}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          {draft.sections.map((section, s) => (
            <div key={section.id} className={styles.menuSection}>
              <div className={styles.menuItem}>
                <label className={styles.full}>
                  Section name
                  <input
                    className={`${styles.input} notranslate`}
                    value={section.title}
                    maxLength={MENU_LIMITS.title}
                    onChange={(event) => setSection(section.id, { title: event.target.value })}
                  />
                </label>
                <button
                  type="button"
                  className={styles.iconButton}
                  aria-label={`Remove section ${s + 1}`}
                  disabled={draft.sections.length === 1}
                  onClick={() =>
                    set(
                      "sections",
                      draft.sections.filter((other) => other.id !== section.id),
                    )
                  }
                >
                  <Trash2 size={18} />
                </button>
              </div>
              {section.items.map((item, i) => (
                <div key={item.id} className={styles.menuItem}>
                  <label>
                    Item
                    <input className={styles.input} value={item.name} maxLength={MENU_LIMITS.item} onChange={(event) => setItem(section, item.id, { name: event.target.value })} />
                  </label>
                  <label>
                    Price
                    <input
                      className={styles.input}
                      value={item.price}
                      inputMode="decimal"
                      maxLength={12}
                      placeholder="Ask"
                      onChange={(event) => setItem(section, item.id, { price: event.target.value })}
                    />
                  </label>
                  <button
                    type="button"
                    className={styles.iconButton}
                    aria-label={`Remove item ${i + 1}`}
                    disabled={section.items.length === 1}
                    onClick={() => setSection(section.id, { items: section.items.filter((other) => other.id !== item.id) })}
                  >
                    <Trash2 size={18} />
                  </button>
                  <label className={styles.full}>
                    Description (optional)
                    <input className={styles.input} value={item.about} maxLength={MENU_LIMITS.about} onChange={(event) => setItem(section, item.id, { about: event.target.value })} />
                  </label>
                </div>
              ))}
              <div>
                <button
                  type="button"
                  className={styles.textButton}
                  disabled={count >= MENU_LIMITS.items}
                  onClick={() => setSection(section.id, { items: [...section.items, emptyItem()] })}
                >
                  <Plus size={16} aria-hidden="true" /> Add an item
                </button>
              </div>
            </div>
          ))}
          <div>
            <button
              type="button"
              className={styles.textButton}
              disabled={draft.sections.length >= MENU_LIMITS.sections || count >= MENU_LIMITS.items}
              onClick={() => set("sections", [...draft.sections, { id: newId(), title: "", items: [emptyItem()] }])}
            >
              <Plus size={16} aria-hidden="true" /> Add a section
            </button>
          </div>
        </div>
      </form>

      <section className={styles.result} aria-label="Your menu">
        <div className={styles.stack}>
          <h2 className={styles.resultTitle}>Your menu link and QR code</h2>
          {unsupported ? (
            <p className={styles.warning}>
              <TriangleAlert size={16} aria-hidden="true" /> This browser is too old to make a menu link. Update it, or use another one.
            </p>
          ) : link ? (
            <>
              <input className={`${styles.input} ${styles.link} notranslate`} value={link} readOnly aria-label="Your menu link" onFocus={(event) => event.target.select()} />
              <div className={styles.actions}>
                <CopyButton text={link} primary>
                  Copy menu link
                </CopyButton>
                <a className={styles.button} href={link} target="_blank" rel="noopener">
                  <ExternalLink size={16} aria-hidden="true" /> Open menu
                </a>
              </div>
              {qr ? (
                <>
                  <QrCode image={qr} label={`QR code that opens the menu of ${menu.name}`} filename="menu-qr" />
                  {qr.width - 8 > DENSE_QR && (
                    <p className={styles.warning}>
                      <TriangleAlert size={16} aria-hidden="true" /> This is a detailed code. Print it at least 8 cm (3 in) wide, or shorten the descriptions.
                    </p>
                  )}
                </>
              ) : (
                <p className={styles.warning}>
                  <TriangleAlert size={16} aria-hidden="true" /> This menu is too long for a QR code. Share the link, or shorten the descriptions.
                </p>
              )}
              <p className={styles.hint}>
                The link holds the whole menu, so <strong>changing a price makes a new link and QR code</strong>. Finish the menu before you print it.
              </p>
            </>
          ) : (
            <p className={styles.hint}>
              {menu.phone ? "Add a shop name and at least one item." : "Add your WhatsApp number to get your link and QR code. The menu below is a sample to edit."}
            </p>
          )}
          <h2 className={styles.resultTitle}>What customers see</h2>
          <div className={styles.phone}>
            <div className={styles.phoneScreen}>
              {menu.sections.length ? <MenuView preview menu={{ ...menu, name: menu.name || "Your shop" }} /> : <p className={styles.empty}>Add an item to see your menu.</p>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
