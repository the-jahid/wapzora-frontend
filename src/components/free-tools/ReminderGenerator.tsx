"use client";

import { useState } from "react";
import { addDays, dayText, useMessageLanguage, useToday } from "./messageLanguage";
import { followUpKinds, followUps, paymentReminder, paymentStages, type FollowUpKind } from "./reminders";
import { Choice, LanguageField, MessageCard, TextField } from "./ui";
import { parsePhone } from "./whatsapp";
import styles from "./FreeTools.module.css";

type Mode = "payment" | "followup";

/** "in 3 days", "today", "2 days ago". */
function relative(day: string, today: string) {
  const days = Math.round((Date.parse(day) - Date.parse(today)) / 86_400_000);
  return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(days, "day");
}

export function ReminderGenerator() {
  const today = useToday();
  const [language, setLanguage] = useMessageLanguage();
  const [mode, setMode] = useState<Mode>("payment");
  const [customer, setCustomer] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneLeft, setPhoneLeft] = useState(false);
  const [amount, setAmount] = useState("");
  const [invoice, setInvoice] = useState("");
  const [pickedDue, setDue] = useState<string | null>(null);
  const [howToPay, setHowToPay] = useState("");
  const [kind, setKind] = useState<FollowUpKind>("quote");
  const [product, setProduct] = useState("");
  const [offer, setOffer] = useState("");

  const { digits, error } = parsePhone(phone);
  // Starts three days out, so the first reminder is the one to send today.
  const due = pickedDue ?? (today ? addDays(today, 3) : "");

  const reminders = paymentStages.map(({ stage, label, offset }) => {
    const day = due ? addDays(due, offset) : "";
    return {
      label,
      day,
      text: paymentReminder(stage, language, {
        customer,
        business,
        amount,
        invoice,
        howToPay,
        due: due ? dayText(due, language) : "",
        deadline: day ? dayText(addDays(day, 5), language) : "",
      }),
    };
  });
  // The one to send now: the latest whose day has come.
  const now = today ? reminders.findLastIndex((item) => item.day !== "" && item.day <= today) : -1;

  const chosen = followUpKinds.find((item) => item.value === kind) ?? followUpKinds[0];
  const messages = followUps(kind, language, { customer, business, product, offer });

  return (
    <div className={styles.tool}>
      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <Choice
          label="What do you need?"
          value={mode}
          options={[
            { value: "payment", label: "Payment reminder" },
            { value: "followup", label: "Follow-up" },
          ]}
          onChange={setMode}
          look="segmented"
        />
        <div className={styles.row}>
          <TextField label="Customer name" value={customer} onChange={setCustomer} placeholder="Maria" maxLength={60} />
          <TextField label="Business name" value={business} onChange={setBusiness} placeholder="Studio Norte" maxLength={60} />
        </div>

        {mode === "payment" ? (
          <>
            <div className={styles.row}>
              <TextField label="Amount" value={amount} onChange={setAmount} placeholder="$120.00" maxLength={30} />
              <TextField label="Due date" type="date" value={due} onChange={setDue} />
            </div>
            <TextField label="Invoice or order number" optional value={invoice} onChange={setInvoice} placeholder="1042" maxLength={40} />
            <TextField
              label="How to pay"
              optional
              value={howToPay}
              onChange={setHowToPay}
              placeholder="A payment link, Pix key, UPI ID or bank details"
              rows={2}
              maxLength={300}
            />
          </>
        ) : (
          <>
            <Choice label="What happened?" value={kind} options={followUpKinds} onChange={setKind} />
            <TextField label="Product or service" value={product} onChange={setProduct} placeholder="the blue linen dress" maxLength={100} />
            <TextField
              label="Offer or link"
              optional
              value={offer}
              onChange={setOffer}
              placeholder="Free delivery until Friday: example.com/dress"
              hint="Goes in the second and third messages. For a review request, paste your review link."
              maxLength={300}
            />
          </>
        )}

        <div className={styles.row}>
          <LanguageField value={language} onChange={setLanguage} />
          <TextField
            label="Customer's WhatsApp"
            optional
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={setPhone}
            onBlur={() => setPhoneLeft(true)}
            placeholder="+1 555 010 0200"
            error={phoneLeft ? error : undefined}
            hint="Opens the right chat. We don't save it."
          />
        </div>
      </form>

      <section className={styles.result} aria-label="Your messages">
        <h2 className={styles.resultTitle}>{mode === "payment" ? "Five reminders, from polite to firm" : "Three follow-ups, spaced out"}</h2>
        {mode === "payment"
          ? reminders.map((item, index) => (
              <MessageCard
                key={item.label}
                label={item.label}
                note={
                  item.day && today
                    ? index === now
                      ? "Send this one now"
                      : `${dayText(item.day, "en", { weekday: "short", month: "short", day: "numeric" })}, ${relative(item.day, today)}`
                    : undefined
                }
                highlight={index === now}
                text={item.text}
                phone={digits}
              />
            ))
          : messages.map((text, index) => (
              <MessageCard
                key={index}
                label={["First message", "Second message", "Last message"][index]}
                note={`${chosen.days[index]} ${chosen.days[index] === 1 ? "day" : "days"} later`}
                text={text}
                phone={digits}
              />
            ))}
        <p className={styles.hint}>
          {mode === "payment"
            ? "Stop as soon as the customer pays or agrees on a new date."
            : "Stop after the first reply, or after the last message if there's no answer."}
        </p>
      </section>
    </div>
  );
}
