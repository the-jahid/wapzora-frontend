"use client";

import { useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { LoaderCircle, RefreshCw, Sparkles, TriangleAlert } from "lucide-react";
import { toApiTemplate } from "./apiTemplate";
import { Bubble, Choice, CopyButton, MessageCard, SelectField, TextField } from "./ui";
import styles from "./FreeTools.module.css";

// Kinds, tones and languages must match the API's free-tools-prompts.ts.
// `category` is how Meta files the message on the WhatsApp Business Platform;
// kinds without one are settings in the WhatsApp Business app, not templates.
const kinds = [
  { value: "promotion", label: "Offer or news", category: "Marketing", hint: "The offer, the price or discount, and when it ends" },
  { value: "order_confirmation", label: "Order confirmation", category: "Utility", hint: "Delivery or pickup time and payment method" },
  { value: "payment_reminder", label: "Payment reminder", category: "Utility", hint: "Amount, due date and how to pay" },
  { value: "appointment_reminder", label: "Appointment reminder", category: "Utility", hint: "Date, time, address and what to bring" },
  { value: "follow_up", label: "Follow-up", category: "Marketing", hint: "What the customer asked about" },
  { value: "review_request", label: "Review request", category: "Marketing, or Utility when it's about one specific order", hint: "Where to leave the review" },
  { value: "greeting", label: "Greeting", category: "", hint: "Opening hours, what you sell and how to order" },
  { value: "away", label: "Away message", category: "", hint: "Your opening hours and when you reply" },
  { value: "quick_replies", label: "Quick replies", category: "", hint: "Prices, hours, location, delivery and payment options" },
  { value: "description", label: "Business description", category: "", hint: "What you offer, who it's for and where you are" },
] as const;
type Kind = (typeof kinds)[number]["value"];

const tones = [
  { value: "friendly", label: "Friendly" },
  { value: "professional", label: "Professional" },
  { value: "short", label: "Short" },
  { value: "persuasive", label: "Persuasive" },
  { value: "apologetic", label: "Apologetic" },
  { value: "formal", label: "Formal" },
] as const;

const languages = [
  "English", "Spanish", "Portuguese", "French", "German", "Italian", "Hindi", "Hinglish", "Bengali", "Urdu", "Arabic", "Indonesian", "Turkish", "Russian",
  "Swahili", "Tagalog",
];

// The API can also pick the language itself ("auto"), but it goes by the place
// as much as the words: English details about Lisbon came back in Portuguese.
function browserLanguage() {
  const name = new Intl.DisplayNames(["en"], { type: "language" }).of(navigator.language.split("-")[0]) ?? "";
  return languages.includes(name) ? name : name === "Filipino" ? "Tagalog" : "English";
}
const never = () => () => {};

const DESCRIPTION_LIMIT = 512;

type Option = { label: string; text: string };
type Result = { kind: Kind; options: Option[] };

export function AiTemplateGenerator() {
  const id = useId();
  const [kind, setKind] = useState<Kind>("promotion");
  const [format, setFormat] = useState<"app" | "api">("app");
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [details, setDetails] = useState("");
  const [tone, setTone] = useState<(typeof tones)[number]["value"]>("friendly");
  const detected = useSyncExternalStore(never, browserLanguage, () => "English");
  const [picked, setLanguage] = useState<string | null>(null);
  const language = picked ?? detected;
  const [tried, setTried] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const latest = useRef(0);

  const current = kinds.find((item) => item.value === kind) ?? kinds[0];
  const shownKind = kinds.find((item) => item.value === result?.kind) ?? current;
  const asTemplates = format === "api" && shownKind.category !== "";

  async function write() {
    setTried(true);
    if (!name.trim() || !business.trim()) return;
    const call = ++latest.current;
    setLoading(true);
    setError("");
    let options: Option[] = [];
    let problem = "";
    try {
      const response = await fetch("/api/free-tools/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: "business", kind, businessName: name, business, details, tone, language }),
      });
      const data = (await response.json().catch(() => null)) as { message?: string; data?: { options?: Option[] } } | null;
      options = data?.data?.options ?? [];
      if (!response.ok || !options.length) {
        problem = (response.status !== 400 && data?.message) || "Something went wrong. Check your text and try again.";
      }
    } catch {
      problem = "We couldn't reach the AI. Check your connection and try again.";
    }
    // A newer request has taken over.
    if (call !== latest.current) return;
    setLoading(false);
    setError(problem);
    if (!problem) setResult({ kind, options });
  }

  return (
    <div className={styles.tool}>
      <form
        className={styles.form}
        noValidate
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          void write();
        }}
      >
        <Choice label="Message" value={kind} options={kinds} onChange={setKind} />
        <TextField
          label="Business name"
          value={name}
          onChange={setName}
          placeholder="Bella Pizza"
          maxLength={80}
          error={tried && !name.trim() ? "Add your business name." : undefined}
        />
        <TextField
          label="What you do"
          value={business}
          onChange={setBusiness}
          placeholder="Pizza delivery in Lisbon"
          maxLength={300}
          error={tried && !business.trim() ? "Say in a few words what you do." : undefined}
        />
        <TextField
          label="Details"
          optional
          counter
          rows={3}
          maxLength={1000}
          value={details}
          onChange={setDetails}
          placeholder={current.hint}
          hint="Leave out customers' personal details. Anything you don't mention comes back as a [placeholder] to fill in."
        />
        <Choice label="Tone" value={tone} options={tones} onChange={setTone} />
        <SelectField
          label="Language"
          value={language}
          options={languages.map((item) => ({ value: item, label: item }))}
          onChange={setLanguage}
        />
        <button type="submit" className={`${styles.button} ${styles.primary} ${styles.large}`} disabled={loading}>
          {loading ? <LoaderCircle size={18} className={styles.spin} aria-hidden="true" /> : <Sparkles size={18} aria-hidden="true" />}
          {loading ? "Writing…" : kind === "quick_replies" ? "Write 5 quick replies" : "Write 3 versions"}
        </button>
      </form>

      <section className={styles.result} aria-labelledby={`${id}-title`} aria-busy={loading}>
        <div className={styles.labelRow}>
          <h2 id={`${id}-title`} className={styles.resultTitle}>
            Your messages
          </h2>
          {result && (
            <button type="button" className={styles.textButton} disabled={loading} onClick={() => void write()}>
              <RefreshCw size={14} aria-hidden="true" /> Write again
            </button>
          )}
        </div>
        <Choice
          label="Format"
          value={format}
          options={[
            { value: "app", label: "WhatsApp message" },
            { value: "api", label: "API template" },
          ]}
          onChange={setFormat}
          look="segmented"
        />
        <p className="sr-only" aria-live="polite">
          {loading ? "Writing your messages" : result && !error ? `${result.options.length} messages ready` : ""}
        </p>

        {error && (
          <div className={styles.warning} role="alert">
            <TriangleAlert size={16} aria-hidden="true" />
            <p>
              {error} The <Link href="/tools/whatsapp-auto-reply-generator">auto-reply</Link> and{" "}
              <Link href="/tools/whatsapp-payment-reminder-generator">reminder</Link> generators work without AI.
            </p>
          </div>
        )}

        {result ? (
          <div className={`${styles.stack} ${loading ? styles.stale : ""}`}>
            {format === "api" && !asTemplates && (
              <p className={styles.hint}>{shownKind.label} is a setting in the WhatsApp Business app, so it doesn&rsquo;t need an API template.</p>
            )}
            {result.options.map((option, index) => {
              const label = option.label || `Version ${index + 1}`;
              if (!asTemplates) {
                return (
                  <MessageCard key={index} label={label} text={option.text}>
                    {result.kind === "description" && (
                      <p className={option.text.length > DESCRIPTION_LIMIT ? styles.error : styles.hint}>
                        {option.text.length}/{DESCRIPTION_LIMIT} characters
                      </p>
                    )}
                  </MessageCard>
                );
              }
              const template = toApiTemplate(option.text);
              return (
                <article key={index} className={styles.message}>
                  <div className={styles.messageHead}>
                    <h3>{label}</h3>
                    <span>{shownKind.category}</span>
                  </div>
                  <Bubble text={template.body} />
                  {template.variables.length > 0 && (
                    <ul className={`${styles.hint} notranslate`}>
                      {template.variables.map((variable, position) => (
                        <li key={variable}>
                          <code>{`{{${position + 1}}}`}</code> {variable}
                        </li>
                      ))}
                    </ul>
                  )}
                  {template.problems.map((problem) => (
                    <p key={problem} className={styles.warning}>
                      <TriangleAlert size={16} aria-hidden="true" /> {problem}
                    </p>
                  ))}
                  <div className={styles.actions}>
                    <CopyButton text={template.body} label={label}>
                      Copy template body
                    </CopyButton>
                  </div>
                </article>
              );
            })}
            <p className={styles.hint}>AI makes mistakes. Read each message before you use it, and fill in anything in [brackets].</p>
          </div>
        ) : (
          <div className={styles.empty}>
            {loading ? <LoaderCircle size={32} className={styles.spin} aria-hidden="true" /> : <Sparkles size={32} strokeWidth={1.5} aria-hidden="true" />}
            <p>{loading ? "Writing your messages. This takes a few seconds." : "Say what you do and pick a message. Your versions appear here."}</p>
          </div>
        )}
      </section>
    </div>
  );
}
