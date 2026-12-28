"use client";

import { useState } from "react";
import { useToday } from "./messageLanguage";
import { billingCurrencies, cardOn, cards, countryOptions, currencyFor, estimate, FREE_SERVICE_MESSAGES, marketName, ratesChecked, type Category } from "./pricing";
import { readNumber } from "./quote";
import { Choice, SelectField, TextField } from "./ui";
import styles from "./FreeTools.module.css";

const names: Record<Category, { label: string; hint: string }> = {
  marketing: { label: "Marketing messages", hint: "Offers, news, abandoned carts" },
  utility: { label: "Utility messages", hint: "Order updates, payment and booking reminders" },
  authentication: { label: "Login codes", hint: "One-time passwords" },
  service: { label: "Replies to customers", hint: "Free-form answers, by people or a chatbot" },
};

const cardDate = (day: string) => new Date(`${day}T00:00:00Z`).toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const whole = (raw: string) => Math.min(1e9, Math.max(0, Math.round(readNumber(raw))));

export function PricingCalculator() {
  const today = useToday() ?? ratesChecked;
  const [country, setCountry] = useState("US");
  const [pickedCurrency, setCurrency] = useState<string | null>(null);
  const [pickedCard, setCard] = useState<string | null>(null);
  const [sent, setSent] = useState<Record<Category, string>>({ marketing: "2000", utility: "1500", authentication: "0", service: "4000" });
  const [numbers, setNumbers] = useState("1");
  const [fee, setFee] = useState("");
  const [markup, setMarkup] = useState("");

  const currency = pickedCurrency ?? currencyFor(country);
  const current = cardOn(today);
  const card = cards.find((item) => item.effective === pickedCard) ?? current;
  const upcoming = cards.filter((item) => item.effective > today);
  const amounts = { marketing: whole(sent.marketing), utility: whole(sent.utility), authentication: whole(sent.authentication), service: whole(sent.service) };
  const { lines, total } = estimate(card, currency, country, amounts, Math.max(1, whole(numbers)));
  const messages = lines.reduce((sum, line) => sum + line.sent, 0);
  const provider = Math.max(0, readNumber(fee)) + Math.max(0, readNumber(markup)) * messages;
  const group = marketName(country);

  const money = (value: number) => new Intl.NumberFormat("en", { style: "currency", currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
  const rate = (value: number) => new Intl.NumberFormat("en", { style: "currency", currency, minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(value);

  return (
    <div className={styles.tool}>
      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <div className={styles.row}>
          <SelectField
            label="Your customers are in"
            value={country}
            options={countryOptions}
            onChange={setCountry}
            hint={group ? `Meta prices it as “${group}”.` : undefined}
          />
          <SelectField
            label="Billing currency"
            value={currency}
            options={billingCurrencies.map((code) => ({ value: code, label: code }))}
            onChange={setCurrency}
            notranslate
          />
        </div>
        {upcoming.length > 0 && (
          <Choice
            label="Rates"
            value={card.effective}
            options={[current, ...upcoming].map((item) => ({ value: item.effective, label: item === current ? "Today" : `From ${cardDate(item.effective)}` }))}
            onChange={setCard}
            look="segmented"
          />
        )}
        <div className={styles.group}>
          <h3 className={styles.groupTitle}>Messages you send each month</h3>
          <div className={styles.row}>
            {lines.map(({ category }) => (
              <TextField
                key={category}
                label={names[category].label}
                hint={names[category].hint}
                value={sent[category]}
                onChange={(value) => setSent({ ...sent, [category]: value })}
                inputMode="numeric"
                maxLength={13}
              />
            ))}
          </div>
        </div>
        <TextField
          label="Business phone numbers"
          value={numbers}
          onChange={setNumbers}
          inputMode="numeric"
          maxLength={5}
          hint={`Each one gets ${FREE_SERVICE_MESSAGES.toLocaleString("en")} free replies a month.`}
        />
        <div className={styles.group}>
          <h3 className={styles.groupTitle}>Your provider&rsquo;s charges</h3>
          <div className={styles.row}>
            <TextField label="Monthly fee" optional value={fee} onChange={setFee} inputMode="decimal" placeholder="49" maxLength={12} />
            <TextField label="Extra per message" optional value={markup} onChange={setMarkup} inputMode="decimal" placeholder="0.005" maxLength={12} />
          </div>
          <p className={styles.hint}>In {currency}. Meta doesn&rsquo;t set these, so check your provider&rsquo;s price list.</p>
        </div>
      </form>

      <section className={styles.result} aria-label="Estimated cost">
        <div className={styles.sticky}>
          <h2 className={styles.resultTitle}>Estimated cost per month</h2>
          <div>
            <output className={`${styles.big} notranslate`}>{money(total + provider)}</output>
            <p>
              {provider > 0 ? `${money(total)} to Meta and ${money(provider)} to your provider` : "Meta's message charges, before tax and provider fees"}
            </p>
          </div>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Message</th>
                  <th scope="col">Rate</th>
                  <th scope="col">Cost</th>
                </tr>
              </thead>
              <tbody>
                {lines.map((line) => (
                  <tr key={line.category}>
                    <th scope="row">
                      {names[line.category].label}
                      <small>
                        {line.sent.toLocaleString("en")} sent{line.free > 0 && `, ${line.free.toLocaleString("en")} free`}
                      </small>
                    </th>
                    <td className="notranslate">
                      {rate(line.rate)}
                      {line.tiered && <small>less at volume</small>}
                    </td>
                    <td className="notranslate">{money(line.cost)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.hint}>
            Meta&rsquo;s rate card effective {cardDate(card.effective)}, checked {cardDate(ratesChecked)}. Meta charges for delivered messages only. Messages in the free window after a
            click-to-WhatsApp ad aren&rsquo;t charged.
          </p>
        </div>
      </section>
    </div>
  );
}
