import { useState, useSyncExternalStore } from "react";

// The generators write their messages in the four languages the site has guides
// in. This is the language of the message, not of the page around it.

export const messageLanguages = [
  { value: "en", label: "English", locale: "en-US" },
  { value: "pt", label: "Português (Brasil)", locale: "pt-BR" },
  { value: "es", label: "Español", locale: "es-MX" },
  { value: "it", label: "Italiano", locale: "it-IT" },
] as const;

export type MessageLanguage = (typeof messageLanguages)[number]["value"];

export const localeOf = (language: MessageLanguage) =>
  messageLanguages.find((item) => item.value === language)?.locale ?? "en-US";

function browserLanguage(): MessageLanguage {
  const code = navigator.language.slice(0, 2).toLowerCase();
  return messageLanguages.find((item) => item.value === code)?.value ?? "en";
}

const never = () => () => {};

/** Starts on the browser's language when the tools write it, until the visitor picks one. */
export function useMessageLanguage() {
  const detected = useSyncExternalStore(never, browserLanguage, () => "en" as const);
  const [chosen, setChosen] = useState<MessageLanguage | null>(null);
  return [chosen ?? detected, setChosen] as const;
}

/** Today's date, once the page runs in the browser. The server's day may be a different one. */
export function useToday() {
  return useSyncExternalStore(never, () => isoDay(new Date()), () => null);
}

/** A local date as YYYY-MM-DD, the value date inputs use. */
export function isoDay(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function addDays(day: string, days: number) {
  const [year, month, date] = day.split("-").map(Number);
  return isoDay(new Date(year, month - 1, date + days));
}

export function dayText(day: string, language: MessageLanguage, options: Intl.DateTimeFormatOptions = { day: "numeric", month: "long" }) {
  const [year, month, date] = day.split("-").map(Number);
  return new Intl.DateTimeFormat(localeOf(language), options).format(new Date(year, month - 1, date));
}
