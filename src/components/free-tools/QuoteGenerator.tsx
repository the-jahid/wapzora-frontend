"use client";

import { useState } from "react";
import { Plus, Printer, Trash2 } from "lucide-react";
import { addDays, dayText, useMessageLanguage, useToday } from "./messageLanguage";
import { currencies, moneyFormat, quoteMessage, quotePage, quoteTotals, type QuoteInput, type QuoteItem } from "./quote";
import { Bubble, Choice, CopyButton, LanguageField, SelectField, SendLink, TextField } from "./ui";
import { parsePhone, printHtml } from "./whatsapp";
import styles from "./FreeTools.module.css";

const MAX_ITEMS = 40;
const longDay = { day: "numeric", month: "long", year: "numeric" } as const;
const homeCurrency = { en: "USD", pt: "BRL", es: "MXN", it: "EUR" } as const;

export function QuoteGenerator() {
  const today = useToday();
  const [language, setLanguage] = useMessageLanguage();
  const [pickedCurrency, setCurrency] = useState<string | null>(null);
  const [business, setBusiness] = useState("");
  const [customer, setCustomer] = useState("");
  const [number, setNumber] = useState("");
  const [items, setItems] = useState<QuoteItem[]>([
    { id: 1, name: "", quantity: "1", price: "" },
    { id: 2, name: "", quantity: "1", price: "" },
  ]);
  const [discount, setDiscount] = useState("");
  const [discountKind, setDiscountKind] = useState<"percent" | "amount">("percent");
  const [delivery, setDelivery] = useState("");
  const [tax, setTax] = useState("");
  const [deposit, setDeposit] = useState("");
  const [pickedValid, setValid] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneLeft, setPhoneLeft] = useState(false);

  const currency = pickedCurrency ?? homeCurrency[language];
  const valid = pickedValid ?? (today ? addDays(today, 7) : "");
  const { digits, error } = parsePhone(phone);
  const input: QuoteInput = {
    language,
    currency,
    business,
    customer,
    number,
    items,
    discount,
    discountKind,
    delivery,
    tax,
    deposit,
    validUntil: valid ? dayText(valid, language, longDay) : "",
    notes,
  };
  const totals = quoteTotals(input);
  const money = moneyFormat(currency, "en").text;
  const message = quoteMessage(input);

  function change(id: number, field: "name" | "quantity" | "price", value: string) {
    setItems(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  }

  return (
    <div className={styles.tool}>
      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <div className={styles.row}>
          <TextField label="Business name" value={business} onChange={setBusiness} placeholder="Studio Norte" maxLength={60} />
          <TextField label="Customer name" value={customer} onChange={setCustomer} placeholder="Maria" maxLength={60} />
        </div>
        <div className={styles.row}>
          <LanguageField value={language} onChange={setLanguage} label="Quote language" />
          <SelectField
            label="Currency"
            value={currency}
            options={currencies.map((code) => ({ value: code, label: code }))}
            onChange={setCurrency}
            notranslate
          />
        </div>

        <fieldset className={`${styles.field} ${styles.items}`}>
          <legend>Items</legend>
          {items.map((item, index) => (
            <div key={item.id} className={styles.quoteItem}>
              <label>
                <span>Product or service</span>
                <input
                  className={styles.input}
                  value={item.name}
                  maxLength={100}
                  placeholder={index === 0 ? "Logo design" : ""}
                  onChange={(event) => change(item.id, "name", event.target.value)}
                />
              </label>
              <label>
                <span>Quantity</span>
                <input
                  className={styles.input}
                  value={item.quantity}
                  inputMode="decimal"
                  maxLength={8}
                  onChange={(event) => change(item.id, "quantity", event.target.value)}
                />
              </label>
              <label>
                <span>Price each</span>
                <input
                  className={styles.input}
                  value={item.price}
                  inputMode="decimal"
                  maxLength={14}
                  placeholder={index === 0 ? "250" : ""}
                  onChange={(event) => change(item.id, "price", event.target.value)}
                />
              </label>
              <button
                type="button"
                className={styles.iconButton}
                aria-label={`Remove item ${index + 1}`}
                disabled={items.length === 1}
                onClick={() => setItems(items.filter((other) => other.id !== item.id))}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <div>
            <button
              type="button"
              className={styles.textButton}
              disabled={items.length >= MAX_ITEMS}
              onClick={() => setItems([...items, { id: Math.max(...items.map((item) => item.id)) + 1, name: "", quantity: "1", price: "" }])}
            >
              <Plus size={16} aria-hidden="true" /> Add an item
            </button>
          </div>
        </fieldset>

        <div className={styles.row}>
          <TextField label="Discount" optional value={discount} onChange={setDiscount} inputMode="decimal" placeholder="10" maxLength={14} />
          <Choice
            label="Discount in"
            value={discountKind}
            options={[
              { value: "percent", label: "%" },
              { value: "amount", label: currency },
            ]}
            onChange={setDiscountKind}
            look="segmented"
          />
        </div>
        <div className={styles.row}>
          <TextField label="Delivery fee" optional value={delivery} onChange={setDelivery} inputMode="decimal" placeholder="15" maxLength={14} />
          <TextField label="Tax %" optional value={tax} onChange={setTax} inputMode="decimal" placeholder="8.5" maxLength={6} hint="Leave empty if prices include tax." />
        </div>
        <div className={styles.row}>
          <TextField label="Deposit %" optional value={deposit} onChange={setDeposit} inputMode="decimal" placeholder="50" maxLength={6} />
          <TextField label="Valid until" type="date" value={valid} onChange={setValid} />
        </div>
        <TextField label="Notes" optional value={notes} onChange={setNotes} rows={3} maxLength={600} placeholder="Two rounds of changes included. Ready in 10 days." />
        <div className={styles.row}>
          <TextField label="Quote number" optional value={number} onChange={setNumber} placeholder="2027-014" maxLength={20} />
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
          />
        </div>
      </form>

      <section className={styles.result} aria-label="Your quote">
        <div className={styles.sticky}>
          <h2 className={styles.resultTitle}>Your quote</h2>
          <Bubble text={message} />
          <dl className={styles.totals}>
            <div className={styles.grand}>
              <dt>Total</dt>
              <dd className="notranslate">{money(totals.total)}</dd>
            </div>
          </dl>
          <div className={styles.actions}>
            <CopyButton text={message} primary>
              Copy quote
            </CopyButton>
            <SendLink text={message} phone={digits} />
            <button type="button" className={styles.button} onClick={() => printHtml(quotePage(input, today ? dayText(today, language, longDay) : ""))}>
              <Printer size={16} aria-hidden="true" /> Print or save as PDF
            </button>
          </div>
          <p className={styles.hint}>Tax is worked out on the items after the discount, plus delivery. Check what applies in your country before you send it.</p>
        </div>
      </section>
    </div>
  );
}
