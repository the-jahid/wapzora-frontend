"use client";

import { Fragment, useId, useRef, useState, type KeyboardEvent } from "react";
import { Bold, Code, Eraser, Italic, List, ListOrdered, SquareCode, Strikethrough, TextQuote, Type, type LucideIcon } from "lucide-react";
import { Bubble, Choice, CopyButton, SendLink } from "./ui";
import { fancyFonts, MAX_TEXT, stripFormatting, toggleLines, toggleWrap, type Edit, type LineKind, type WrapMark } from "./whatsappFormat";
import styles from "./FreeTools.module.css";

type Action = { label: string; icon: LucideIcon; run: (value: string, start: number, end: number) => Edit };

const wrap = (mark: WrapMark) => (value: string, start: number, end: number) => toggleWrap(value, start, end, mark);
const lines = (kind: Exclude<LineKind, "text">) => (value: string, start: number, end: number) => toggleLines(value, start, end, kind);

// Text styles, code, then blocks.
const toolbar: Action[][] = [
  [
    { label: "Bold", icon: Bold, run: wrap("bold") },
    { label: "Italic", icon: Italic, run: wrap("italic") },
    { label: "Strikethrough", icon: Strikethrough, run: wrap("strike") },
  ],
  [
    { label: "Monospace", icon: SquareCode, run: wrap("mono") },
    { label: "Inline code", icon: Code, run: wrap("code") },
  ],
  [
    { label: "Bulleted list", icon: List, run: lines("bullet") },
    { label: "Numbered list", icon: ListOrdered, run: lines("number") },
    { label: "Quote", icon: TextQuote, run: lines("quote") },
  ],
];

const samples = [
  {
    name: "Order update",
    text: "Hi Priya, your order *#1042* is confirmed ✅\n\n1. Linen tote × 1\n2. Cotton scarf × 2\n\nTotal: *$68* (paid)\nDelivery: _Thursday, 2–6 pm_\n\n> Need to change the address? Just reply here.",
  },
  {
    name: "Price list",
    text: "*Haircut and styling* 💇\n\n- Men's cut: ~$30~ *$25*\n- Women's cut: *$45*\n- Blow-dry: *$35*\n\nUse code `WEEKEND10` for 10% off on Saturdays.",
  },
  {
    name: "Opening hours",
    text: "*Opening hours* 🕘\n\n- Mon–Fri: 9 am – 7 pm\n- Saturday: 10 am – 4 pm\n- Sunday: _closed_\n\n> Public holiday hours may differ.",
  },
];

export function TextFormatter() {
  const id = useId();
  const editor = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState(samples[0].text);
  const [view, setView] = useState<"preview" | "fonts">("preview");
  const hasText = text.trim().length > 0;

  function apply(run: Action["run"]) {
    const field = editor.current;
    if (!field) return;
    const edit = run(text, field.selectionStart, field.selectionEnd);
    if (edit.value.length > MAX_TEXT) return;
    setText(edit.value);
    // The new value renders first; focus and the selection come back after it.
    requestAnimationFrame(() => {
      field.focus();
      field.setSelectionRange(edit.start, edit.end);
    });
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
    const key = event.key.toLowerCase();
    const mark: WrapMark | undefined = key === "b" ? "bold" : key === "i" ? "italic" : event.shiftKey && key === "x" ? "strike" : undefined;
    if (!mark) return;
    event.preventDefault();
    apply(wrap(mark));
  }

  return (
    <div className={styles.tool}>
      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <div className={styles.field}>
          <div className={styles.labelRow}>
            <label htmlFor={`${id}-text`}>Your message</label>
            <span className={`${styles.counter} notranslate`}>
              {text.length}/{MAX_TEXT}
            </span>
          </div>
          <div>
            <div className={styles.toolbar} role="toolbar" aria-label="Formatting" aria-controls={`${id}-text`}>
              {toolbar.map((group, index) => (
                <Fragment key={index}>
                  {index > 0 && <span className={styles.divider} aria-hidden="true" />}
                  {group.map((action) => (
                    <button
                      key={action.label}
                      type="button"
                      aria-label={action.label}
                      title={action.label}
                      // Keeps the selection in the text box.
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => apply(action.run)}
                    >
                      <action.icon size={17} />
                    </button>
                  ))}
                </Fragment>
              ))}
              <span className={styles.divider} aria-hidden="true" />
              <button type="button" aria-label="Remove formatting" title="Remove formatting" disabled={!hasText} onClick={() => setText(stripFormatting(text))}>
                <Eraser size={17} />
              </button>
            </div>
            <textarea
              ref={editor}
              id={`${id}-text`}
              className={`${styles.input} ${styles.textarea} ${styles.editor}`}
              maxLength={MAX_TEXT}
              placeholder="Type or paste your message"
              value={text}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={onKeyDown}
              aria-describedby={`${id}-hint`}
            />
          </div>
          <p id={`${id}-hint`} className={styles.hint}>
            Select some words, then click a format. Click it again to undo. Ctrl+B and Ctrl+I work too (⌘ on a Mac).
          </p>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Start from an example</span>
          <div className={styles.chips}>
            {samples.map((sample) => (
              <button key={sample.name} type="button" className={styles.chipButton} aria-pressed={text === sample.text} onClick={() => setText(sample.text)}>
                {sample.name}
              </button>
            ))}
            <button type="button" className={styles.chipButton} disabled={!text} onClick={() => setText("")}>
              Clear
            </button>
          </div>
        </div>
      </form>

      <section className={styles.result} aria-label="Result">
        <Choice
          label="Show"
          value={view}
          options={[
            { value: "preview", label: "WhatsApp preview" },
            { value: "fonts", label: "Fancy fonts" },
          ]}
          onChange={setView}
          look="segmented"
        />
        {!hasText ? (
          <div className={styles.empty}>
            <Type size={32} strokeWidth={1.5} aria-hidden="true" />
            <p>Your message appears here the way WhatsApp shows it.</p>
          </div>
        ) : view === "preview" ? (
          <>
            <Bubble text={text} />
            <div className={styles.actions}>
              <CopyButton text={text} primary>
                Copy message
              </CopyButton>
              <SendLink text={text} />
            </div>
            <p className={styles.hint}>Paste it into any chat. WhatsApp turns the symbols into formatting.</p>
          </>
        ) : (
          <>
            <ul className={`${styles.fonts} notranslate`} translate="no">
              {fancyFonts.map((font) => {
                const value = font.convert(stripFormatting(text));
                return (
                  <li key={font.name}>
                    <div>
                      <small>{font.name}</small>
                      <p>{value}</p>
                    </div>
                    <CopyButton text={value} label={`${font.name} text`} />
                  </li>
                );
              })}
            </ul>
            <p className={styles.hint}>
              These are look-alike symbols, not a font setting. Screen readers may skip them, so use them for a name or a heading, not a whole message.
            </p>
          </>
        )}
      </section>
    </div>
  );
}
