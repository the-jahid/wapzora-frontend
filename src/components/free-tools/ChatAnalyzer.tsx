"use client";

import { useId, useMemo, useRef, useState, type DragEvent } from "react";
import { LoaderCircle, LockKeyhole, TriangleAlert, Upload } from "lucide-react";
import { authorsOf, businessReport, guessBusiness, sampleChats, type BusinessReport, type Chat } from "./businessChat";
import { parseChat, textFromZip } from "./chatParser";
import { CopyButton } from "./ui";
import styles from "./FreeTools.module.css";

const MAX_FILE_MB = 60;
const MAX_FILES = 50;
const MAX_NAMES = 12;

const count = (value: number) => value.toLocaleString("en");
const share = (part: number, whole: number) => (whole ? `${Math.round((part / whole) * 100)}%` : "0%");
const day = (at: number) => new Date(at).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" });
const moment = (at: number) => new Date(at).toLocaleString("en", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
const hourName = (hour: number) => new Date(2000, 0, 1, hour).toLocaleTimeString("en", { hour: "numeric" });
const shorten = (text: string, limit = 180) => (text.length > limit ? `${text.slice(0, limit).trimEnd()}…` : text);

function wait(minutes: number | null) {
  if (minutes === null) return "–";
  if (minutes < 1) return "Under 1 min";
  if (minutes < 60) return `${Math.round(minutes)} min`;
  const hours = minutes / 60;
  if (hours < 48) return `${hours < 10 ? Number(hours.toFixed(1)) : Math.round(hours)} h`;
  return `${Math.round(hours / 24)} days`;
}

/** The questions found, as plain text to paste into an FAQ or a knowledge base. */
function questionList(report: BusinessReport) {
  return report.topics
    .map((topic) => [`${topic.label} (${topic.count})`, ...topic.examples.map((example) => `- ${example.replace(/\s+/g, " ")}`)].join("\n"))
    .join("\n\n");
}

export function ChatAnalyzer() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLElement>(null);
  const [chats, setChats] = useState<Chat[]>([]);
  const [business, setBusiness] = useState<ReadonlySet<string>>(new Set());
  const [open, setOpen] = useState(9);
  const [close, setClose] = useState(18);
  const [problems, setProblems] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);

  const authors = useMemo(() => authorsOf(chats), [chats]);
  const report = useMemo(() => (chats.length ? businessReport(chats, business, open, close) : null), [chats, business, open, close]);

  function show(next: Chat[]) {
    setChats(next);
    setBusiness(new Set([guessBusiness(next)]));
    requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  async function read(list: FileList | null | undefined) {
    const files = [...(list ?? [])].slice(0, MAX_FILES);
    if (!files.length) return;
    setBusy(true);
    const found: Chat[] = [];
    const failed: string[] = [];
    for (const file of files) {
      try {
        if (file.size > MAX_FILE_MB * 1024 * 1024) throw new Error(`is over ${MAX_FILE_MB} MB. Export it again without media.`);
        const text = /\.zip$/i.test(file.name) || file.type.includes("zip") ? await textFromZip(await file.arrayBuffer()) : await file.text();
        const messages = parseChat(text);
        if (!messages.length) throw new Error("has no WhatsApp messages in it.");
        found.push({ file: file.name.replace(/\.(?:txt|zip)$/i, ""), messages });
      } catch (error) {
        failed.push(`${file.name} ${error instanceof Error && /^(?:is|has|can't) /.test(error.message) ? error.message : "couldn't be read."}`);
      }
    }
    setBusy(false);
    setProblems(failed);
    if (found.length) show(found);
  }

  function drop(event: DragEvent) {
    event.preventDefault();
    setOver(false);
    void read(event.dataTransfer.files);
  }

  function toggle(name: string) {
    const next = new Set(business);
    if (!next.delete(name)) next.add(name);
    setBusiness(next);
  }

  const busiest = report ? Math.max(1, ...report.hours) : 1;
  const most = report?.topics[0]?.count ?? 1;
  const hourOptions = Array.from({ length: 24 }, (_, hour) => (
    <option key={hour} value={hour}>
      {hourName(hour)}
    </option>
  ));

  return (
    <div className={styles.tool}>
      <div className={styles.form}>
        <div
          className={styles.drop}
          data-over={over}
          onDragOver={(event) => {
            event.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={drop}
        >
          {busy ? <LoaderCircle size={32} className={styles.spin} aria-hidden="true" /> : <Upload size={32} strokeWidth={1.6} aria-hidden="true" />}
          <p>
            <strong>Drop your exported chats here</strong>
            .txt or .zip, one customer chat or several at once
          </p>
          <input
            ref={input}
            id={`${id}-files`}
            type="file"
            multiple
            accept=".txt,.zip,text/plain,application/zip"
            className="sr-only"
            tabIndex={-1}
            aria-label="Exported chats"
            onChange={(event) => {
              void read(event.target.files);
              event.target.value = "";
            }}
          />
          <div className={styles.actions}>
            <button type="button" className={`${styles.button} ${styles.primary}`} disabled={busy} onClick={() => input.current?.click()}>
              Choose files
            </button>
            <button
              type="button"
              className={styles.button}
              disabled={busy}
              onClick={() => {
                setProblems([]);
                show(sampleChats());
              }}
            >
              Try sample chats
            </button>
          </div>
        </div>
        {problems.length > 0 && (
          <div className={`${styles.warning} notranslate`} role="alert">
            <TriangleAlert size={16} aria-hidden="true" />
            <ul>
              {problems.map((problem) => (
                <li key={problem}>{problem}</li>
              ))}
            </ul>
          </div>
        )}
        <p className={styles.ok}>
          <LockKeyhole size={15} aria-hidden="true" />
          Your chats are read on this device and never uploaded.
        </p>
      </div>

      <div className={styles.result}>
        <h2 className={styles.resultTitle}>How to export a chat</h2>
        <ol className={styles.steps}>
          <li>Open the customer&rsquo;s chat on your phone.</li>
          <li>
            <strong>iPhone:</strong> tap the name at the top, then <strong>Export chat</strong>.
          </li>
          <li>
            <strong>Android:</strong> tap the three dots, then <strong>More</strong> and <strong>Export chat</strong>.
          </li>
          <li>
            Choose <strong>Without media</strong> and save the file.
          </li>
          <li>Do the same for a few more customers. More chats give a clearer picture.</li>
        </ol>
      </div>

      {chats.length > 0 && (
        <section ref={results} className={`${styles.result} ${styles.wide}`} aria-label="Report">
          <div className={styles.report}>
            <div className={styles.reportHead}>
              <div>
                <h2>Your chat report</h2>
                {report && (
                  <p className={styles.hint}>
                    {count(report.chats)} {report.chats === 1 ? "chat" : "chats"}, {day(report.first)} to {day(report.last)}
                  </p>
                )}
              </div>
            </div>

            <div className={styles.panel}>
              <fieldset className={styles.field}>
                <legend>Which name is your business?</legend>
                <div className={`${styles.chips} notranslate`}>
                  {authors.slice(0, MAX_NAMES).map((author) => (
                    <button key={author.name} type="button" className={styles.chipButton} aria-pressed={business.has(author.name)} onClick={() => toggle(author.name)}>
                      {author.name}
                    </button>
                  ))}
                </div>
                <p className={styles.hint}>We guessed one. Choose every name your team replies from.</p>
              </fieldset>
              <div className={styles.inlineFields}>
                <div className={styles.field}>
                  <label htmlFor={`${id}-open`}>You open at</label>
                  <select id={`${id}-open`} className={`${styles.input} ${styles.select}`} value={open} onChange={(event) => setOpen(Number(event.target.value))}>
                    {hourOptions}
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor={`${id}-close`}>You close at</label>
                  <select id={`${id}-close`} className={`${styles.input} ${styles.select}`} value={close} onChange={(event) => setClose(Number(event.target.value))}>
                    {hourOptions}
                  </select>
                </div>
              </div>
            </div>

            {!report || business.size === 0 ? (
              <p className={styles.empty}>{business.size === 0 ? "Choose your business name above." : "Every name is marked as your business. Leave the customers unselected."}</p>
            ) : (
              <>
                <div className={styles.tiles}>
                  <div className={styles.tile}>
                    <span>Typical first reply</span>
                    <strong>{wait(report.medianWait)}</strong>
                    <small>{report.medianWaitOpen === null ? "Half of customers waited longer" : `${wait(report.medianWaitOpen)} during opening hours`}</small>
                  </div>
                  <div className={styles.tile}>
                    <span>Answered within 1 hour</span>
                    <strong>{share(report.withinHour, report.turns)}</strong>
                    <small>{share(report.withinFive, report.turns)} within 5 minutes</small>
                  </div>
                  <div className={styles.tile}>
                    <span>No reply</span>
                    <strong>{count(report.unansweredCount)}</strong>
                    <small>of {count(report.turns)} times a customer wrote</small>
                  </div>
                  <div className={styles.tile}>
                    <span>Sent while you&rsquo;re closed</span>
                    <strong>{share(report.closedMessages, report.customerMessages)}</strong>
                    <small>
                      {count(report.closedMessages)} of {count(report.customerMessages)} customer messages
                    </small>
                  </div>
                </div>

                <div className={styles.panel}>
                  <div className={styles.reportHead}>
                    <div>
                      <h3>What customers ask about</h3>
                      <p className={styles.hint}>Open a topic for real examples and a tip.</p>
                    </div>
                    {report.topics.length > 0 && <CopyButton text={questionList(report)}>Copy the questions</CopyButton>}
                  </div>
                  {report.topics.length ? (
                    <div className={styles.topics}>
                      {report.topics.map((topic) => (
                        <details key={topic.id} className={styles.topic}>
                          <summary>
                            <strong>{topic.label}</strong>
                            <span className={styles.bar} aria-hidden="true">
                              <span style={{ width: `${(topic.count / most) * 100}%` }} />
                            </span>
                            <span>
                              {count(topic.count)} {topic.count === 1 ? "message" : "messages"}
                            </span>
                          </summary>
                          <div className={styles.topicBody}>
                            <ul className={`${styles.stack} notranslate`} style={{ gap: 8 }}>
                              {topic.examples.map((example) => (
                                <li key={example}>{shorten(example)}</li>
                              ))}
                            </ul>
                            <p>
                              <strong>Tip:</strong> {topic.advice}
                            </p>
                          </div>
                        </details>
                      ))}
                    </div>
                  ) : (
                    <p className={styles.hint}>No common topics found. The tool looks for questions in English, Portuguese, Spanish, Italian and Hinglish.</p>
                  )}
                </div>

                {report.unanswered.length > 0 && (
                  <div className={styles.panel}>
                    <h3>Messages with no reply</h3>
                    <p className={styles.hint}>No answer within three days, newest first. Some may have been settled by phone.</p>
                    <ul className={styles.slow}>
                      {report.unanswered.map((item, index) => (
                        <li key={index}>
                          <strong>No reply</strong>
                          <p className="notranslate">{shorten(item.text)}</p>
                          <small className="notranslate">
                            {item.customer}, {moment(item.at)}
                          </small>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {report.slowest.length > 0 && (
                  <div className={styles.panel}>
                    <h3>Slowest replies</h3>
                    <ul className={styles.slow}>
                      {report.slowest.map((item, index) => (
                        <li key={index}>
                          <strong>{wait(item.minutes)}</strong>
                          <p className="notranslate">{shorten(item.text)}</p>
                          <small className="notranslate">
                            {item.customer}, {moment(item.at)}
                          </small>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className={styles.panel}>
                  <h3>When customers write</h3>
                  <div
                    className={styles.hours}
                    role="img"
                    aria-label={`Customer messages by hour. The busiest hour is ${hourName(report.hours.indexOf(busiest))}, with ${busiest} messages.`}
                  >
                    {report.hours.map((value, hour) => {
                      const during = open <= close ? hour >= open && hour < close : hour >= open || hour < close;
                      return (
                        <div key={hour} className={styles.hour} data-open={during} title={`${hourName(hour)}: ${count(value)} messages`}>
                          <span style={{ height: `${(value / busiest) * 100}%` }} />
                        </div>
                      );
                    })}
                  </div>
                  <div className={styles.hourLabels} aria-hidden="true">
                    {report.hours.map((_, hour) => (
                      <span key={hour}>{hour % 6 === 0 ? hourName(hour) : ""}</span>
                    ))}
                  </div>
                  <div className={styles.legend}>
                    <span>
                      <i /> Open
                    </span>
                    <span>
                      <i /> Closed
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
