"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./blog.module.css";

/** Copies a message template. The text stays selectable if the clipboard is blocked. */
export function CopyButton({
  text,
  label,
  copyText = "Copy",
  copiedText = "Copied",
}: {
  text: string;
  label: string;
  /** The button's own words, in the post's language. */
  copyText?: string;
  copiedText?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Blocked by the browser or an in-app webview: the text can still be selected.
    }
  }

  return (
    <button type="button" className={styles.copy} onClick={copy}>
      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span aria-live="polite">{copied ? copiedText : copyText}</span>{" "}
      <span className="sr-only">{label}</span>
    </button>
  );
}
