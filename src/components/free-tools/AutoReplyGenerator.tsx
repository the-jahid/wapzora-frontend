"use client";

import { useState } from "react";
import { autoReplies, businessTypes, replyKinds, type BusinessType, type ReplyKind, type ReplyTone } from "./autoReplies";
import { addDays, dayText, useMessageLanguage, useToday } from "./messageLanguage";
import { Choice, LanguageField, MessageCard, SelectField, TextField } from "./ui";
import styles from "./FreeTools.module.css";

const where: Record<ReplyKind, string> = {
  greeting: "In WhatsApp Business, open Tools, then Greeting message. It goes to people who write for the first time, or after 14 days without a chat.",
  away: "In WhatsApp Business, open Tools, then Away message, and set Schedule to Outside of business hours.",
  busy: "In WhatsApp Business, open Tools, then Away message, and set Schedule to Always send while you're busy. Turn it off afterwards.",
  holiday: "In WhatsApp Business, open Tools, then Away message, and set a Custom schedule for the days you're closed.",
};

export function AutoReplyGenerator() {
  const today = useToday();
  const [language, setLanguage] = useMessageLanguage();
  const [kind, setKind] = useState<ReplyKind>("greeting");
  const [tone, setTone] = useState<ReplyTone>("friendly");
  const [type, setType] = useState<BusinessType>("general");
  const [name, setName] = useState("");
  const [hours, setHours] = useState("");
  const [replyTime, setReplyTime] = useState("");
  const [link, setLink] = useState("");
  const [urgent, setUrgent] = useState("");
  const [back, setBack] = useState("");

  const replies = autoReplies({
    kind,
    tone,
    language,
    type,
    name,
    hours,
    replyTime,
    link,
    urgent,
    returnDate: back ? dayText(back, language) : "",
  });

  return (
    <div className={styles.tool}>
      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <Choice label="What should it say?" value={kind} options={replyKinds} onChange={setKind} look="segmented" />
        <TextField label="Business name" value={name} onChange={setName} placeholder="Bella Boutique" maxLength={60} />
        <div className={styles.row}>
          <SelectField label="Type of business" value={type} options={businessTypes} onChange={setType} />
          <LanguageField value={language} onChange={setLanguage} />
        </div>
        <Choice
          label="Tone"
          value={tone}
          options={[
            { value: "friendly", label: "Friendly" },
            { value: "formal", label: "Formal" },
          ]}
          onChange={setTone}
          look="segmented"
        />
        {kind === "holiday" && (
          <TextField
            label="Back on"
            type="date"
            value={back}
            onChange={setBack}
            hint={
              today ? (
                <button type="button" className={styles.textButton} onClick={() => setBack(addDays(today, 7))}>
                  Set to one week from today
                </button>
              ) : undefined
            }
          />
        )}
        <TextField
          label="Opening hours"
          optional
          value={hours}
          onChange={setHours}
          placeholder="Mon–Fri 9 am–6 pm"
          maxLength={120}
          hint="Write it in the language of the message."
        />
        <div className={styles.row}>
          {(kind === "greeting" || kind === "busy") && (
            <TextField label="Usual reply time" optional value={replyTime} onChange={setReplyTime} placeholder="1 hour" maxLength={40} />
          )}
          <TextField label="Catalog, menu or website" optional value={link} onChange={setLink} placeholder="example.com/menu" maxLength={200} inputMode="url" />
          {kind !== "greeting" && (
            <TextField label="Phone for urgent cases" optional value={urgent} onChange={setUrgent} placeholder="+1 555 010 0200" maxLength={40} inputMode="tel" />
          )}
        </div>
      </form>

      <section className={styles.result} aria-label="Your messages">
        <h2 className={styles.resultTitle}>Your {replyKinds.find((item) => item.value === kind)?.label.toLowerCase()} messages</h2>
        {replies.map((reply) => (
          <MessageCard key={reply.label} label={reply.label} text={reply.text} />
        ))}
        <p className={styles.hint}>
          <strong>Where to paste it:</strong> {where[kind]}
        </p>
      </section>
    </div>
  );
}
