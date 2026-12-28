"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { Check, Copy, Send } from "lucide-react";
import { messageLanguages, type MessageLanguage } from "./messageLanguage";
import { copyText } from "./whatsapp";
import { WhatsAppMessage } from "./WhatsAppMessage";
import styles from "./FreeTools.module.css";

// Form controls and message previews shared by the free tools.
//
// Everything a visitor types or copies is marked "notranslate": the site
// translator would otherwise show a message that differs from the copied one,
// and would send what they typed to Google.

type TextFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
  maxLength?: number;
  /** Shows a character count; needs maxLength. */
  counter?: boolean;
  rows?: number;
  type?: "text" | "tel" | "date" | "url";
  inputMode?: "text" | "decimal" | "numeric" | "tel" | "url";
  autoComplete?: string;
  onBlur?: () => void;
};

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  optional,
  maxLength,
  counter,
  rows,
  type = "text",
  inputMode,
  autoComplete = "off",
  onBlur,
}: TextFieldProps) {
  const id = useId();
  const described = error || hint ? `${id}-hint` : undefined;
  const shared = {
    id,
    value,
    placeholder,
    maxLength,
    autoComplete,
    onBlur,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": described,
  };
  return (
    <div className={styles.field}>
      <div className={styles.labelRow}>
        <label htmlFor={id}>
          {label} {optional && <span>(optional)</span>}
        </label>
        {counter && (
          <span className={`${styles.counter} notranslate`}>
            {value.length}/{maxLength}
          </span>
        )}
      </div>
      {rows ? (
        <textarea
          {...shared}
          rows={rows}
          className={`${styles.input} ${styles.textarea}`}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          {...shared}
          type={type}
          inputMode={inputMode}
          className={styles.input}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {described && (
        <p id={described} className={error ? styles.error : styles.hint}>
          {error || hint}
        </p>
      )}
    </div>
  );
}

type Option<T extends string> = { value: T; label: string };

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  hint,
  notranslate = false,
}: {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
  hint?: ReactNode;
  notranslate?: boolean;
}) {
  const id = useId();
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        className={`${styles.input} ${styles.select} ${notranslate ? "notranslate" : ""}`}
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
        aria-describedby={hint ? `${id}-hint` : undefined}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint && (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  );
}

/** One choice out of a few. "chips" wraps onto several lines, "segmented" stays on one. */
export function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
  look = "chips",
}: {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
  look?: "chips" | "segmented";
}) {
  const name = useId();
  return (
    <fieldset className={styles.field}>
      <legend>{label}</legend>
      <div className={look === "chips" ? styles.chips : styles.segmented}>
        {options.map((option) => (
          <label key={option.value} className={look === "chips" ? styles.chip : styles.segment}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function LanguageField({
  value,
  onChange,
  label = "Message language",
}: {
  value: MessageLanguage;
  onChange: (value: MessageLanguage) => void;
  label?: string;
}) {
  return <SelectField label={label} value={value} options={messageLanguages} onChange={onChange} notranslate />;
}

export function ColorField({
  label,
  value,
  swatches,
  onChange,
}: {
  label: string;
  value: string;
  swatches: readonly { name: string; value: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className={styles.field}>
      <legend>{label}</legend>
      <div className={styles.swatches}>
        {swatches.map((swatch) => (
          <button
            key={swatch.value}
            type="button"
            className={styles.swatch}
            style={{ background: swatch.value }}
            aria-label={swatch.name}
            aria-pressed={value.toLowerCase() === swatch.value.toLowerCase()}
            title={swatch.name}
            onClick={() => onChange(swatch.value)}
          />
        ))}
        <label className={styles.customColor}>
          <input
            type="color"
            value={value}
            aria-label={`Custom ${label.toLowerCase()}`}
            onChange={(event) => onChange(event.target.value)}
          />
          <span className="notranslate">{value.toUpperCase()}</span>
        </label>
      </div>
    </fieldset>
  );
}

export function CheckField({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
}) {
  return (
    <label className={styles.check}>
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

/** Copies `text`, saying "Copied" for two seconds. `label` names what is copied for screen readers. */
export function CopyButton({
  text,
  label,
  children = "Copy",
  primary = false,
  disabled = false,
}: {
  text: string;
  label?: string;
  children?: ReactNode;
  primary?: boolean;
  disabled?: boolean;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <button
      type="button"
      className={`${styles.button} ${primary ? styles.primary : ""}`}
      disabled={disabled}
      onClick={async () => setState((await copyText(text)) ? "copied" : "failed")}
    >
      {state === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span aria-live="polite">
        {state === "copied" ? "Copied" : state === "failed" ? "Select the text to copy it" : children}
      </span>
      {label && <span className="sr-only"> {label}</span>}
    </button>
  );
}

/** Opens WhatsApp with the text ready to send, to `phone` or to a chat the visitor picks. */
export function SendLink({ text, phone = "", label }: { text: string; phone?: string; label?: string }) {
  return (
    <a
      className={styles.button}
      href={`https://wa.me/${phone}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Send size={16} aria-hidden="true" />
      Open in WhatsApp
      {label && <span className="sr-only"> {label}</span>}
    </a>
  );
}

/** A message the way WhatsApp shows it. */
export function Bubble({ text }: { text: string }) {
  return (
    <div className={`${styles.chat} notranslate`} translate="no">
      <div className={styles.bubble}>
        <WhatsAppMessage text={text} />
      </div>
    </div>
  );
}

/** A finished message with its label, preview and actions. */
export function MessageCard({
  label,
  note,
  text,
  phone,
  highlight = false,
  children,
}: {
  label: string;
  note?: ReactNode;
  text: string;
  phone?: string;
  highlight?: boolean;
  children?: ReactNode;
}) {
  return (
    <article className={styles.message} data-highlight={highlight || undefined}>
      <div className={styles.messageHead}>
        <h3>{label}</h3>
        {note && <span>{note}</span>}
      </div>
      <Bubble text={text} />
      {children}
      <div className={styles.actions}>
        <CopyButton text={text} label={label} />
        <SendLink text={text} phone={phone} label={label} />
      </div>
    </article>
  );
}
