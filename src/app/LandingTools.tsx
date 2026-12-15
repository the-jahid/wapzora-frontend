"use client";

import { useRef, useState } from "react";
import { Check, Copy, RotateCcw, Sparkles } from "lucide-react";
import styles from "./showcase.module.css";

const shops = [
  {
    title: "Florist",
    request: "My sister loves sunflowers. What can I get for $30?",
    response: "Our $28 sunshine bouquet has sunflowers and daisies. Would you like to add a note for her?",
    reply: "Yes! Please write “Happy birthday, Ana!”",
    prompt:
      "You’re a florist’s WhatsApp assistant. Ask about the occasion, favorite flowers and budget. Suggest a bouquet from our catalog within that budget. Offer a gift note, then ask about pickup or delivery. If availability is unclear, ask the florist to check.",
  },
  {
    title: "Bakery",
    request: "I need breakfast for 12 people tomorrow. Can I pick it up at 9?",
    response: "We open at 8 AM. How about a dozen pastries with six butter croissants and six chocolate twists?",
    reply: "Sounds good. Could you pack them in two boxes?",
    prompt:
      "You’re our bakery’s WhatsApp assistant. Ask about group size, products and pickup time. Use our menu and opening hours to suggest a suitable order. Refer allergy questions and special requests to the baker. Confirm quantities with the customer before taking an order.",
  },
  {
    title: "Boutique",
    request: "I’m between sizes in the yellow dress. Does it stretch?",
    response:
      "The cotton fabric has no stretch, but the waist ties are adjustable. Which two sizes are you considering?",
    reply: "Small and medium. Can I see the size chart?",
    prompt:
      "Help shoppers choose clothing over WhatsApp. Use the product description and size guide to explain fit, fabric and colors. Ask which size they usually wear. If the guide is missing, ask a teammate to confirm measurements. Check the item, size and color before taking an order.",
  },
];

export function BusinessExamples() {
  const [selected, setSelected] = useState(0);
  const [drafts, setDrafts] = useState(() => shops.map((shop) => shop.prompt));
  const [feedback, setFeedback] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);

  function edit(text: string) {
    setFeedback("");
    setDrafts(drafts.map((draft, index) => (index === selected ? text : draft)));
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(drafts[selected]);
      setFeedback("Copied");
    } catch {
      field.current?.select();
      setFeedback("Select Copy on your device to copy the highlighted text.");
    }
  }

  return (
    <section id="use-cases" className={styles.examples}>
      <h2>
        Chatbot examples for <em>your shop</em>
      </h2>
      <p>Try a sample WhatsApp conversation and customize the starter prompt for your business.</p>
      <div className={styles.shops} role="group" aria-label="Business examples">
        {shops.map(({ title }, index) => (
          <button
            key={title}
            aria-pressed={selected === index}
            aria-controls={`example-${title.toLowerCase()}`}
            onClick={() => {
              setSelected(index);
              setFeedback("");
            }}
          >
            <span className={styles.storefront} style={{ backgroundPosition: `${index * 50}% center` }} />
            <span>
              {title}
              {selected === index && <Check aria-hidden="true" size={17} />}
            </span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {shops.map((shop, index) => {
          const id = shop.title.toLowerCase();
          const active = index === selected;
          return (
            <div key={id} id={`example-${id}`} className={styles.exampleBody} data-selected={active}>
              <div className={styles.exchange} data-nosnippet="">
                <h3>{shop.title} conversation</h3>
                <p>{shop.request}</p>
                <p className={styles.agentReply}>
                  <span>
                    <Sparkles size={14} /> AI agent
                  </span>
                  {shop.response}
                </p>
                <p>{shop.reply}</p>
              </div>
              <div className={styles.prompt}>
                <h3>
                  <label htmlFor={`prompt-${id}`}>Your starter prompt</label>
                </h3>
                <textarea
                  id={`prompt-${id}`}
                  className="notranslate"
                  ref={active ? field : null}
                  value={drafts[index]}
                  onChange={(e) => edit(e.target.value)}
                />
                <div>
                  <button disabled={!drafts[index].trim()} onClick={copyPrompt}>
                    {feedback === "Copied" && active ? (
                      <>
                        <Check size={16} /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={16} /> Copy prompt
                      </>
                    )}
                  </button>
                  <button disabled={drafts[index] === shop.prompt} onClick={() => edit(shop.prompt)}>
                    <RotateCcw size={15} /> Reset
                  </button>
                </div>
                <p role="status">
                  {active && feedback && feedback !== "Copied"
                    ? feedback
                    : "Paste this into the System prompt field in Chat Agents."}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const controls = [
  { label: "Chats per day", min: 1, max: 500, unit: "" },
  { label: "Time spent per chat", min: 1, max: 15, unit: " min" },
  { label: "Chats fully handled by AI", min: 0, max: 100, unit: "%" },
];

export function TimeCalculator() {
  const [values, setValues] = useState([40, 3, 50]);
  const [chats, minutes, share] = values;
  const savedMinutes = chats * minutes * (share / 100) * 30;
  const showMinutes = savedMinutes > 0 && savedMinutes < 60;
  const estimate = Number((showMinutes ? savedMinutes : savedMinutes / 60).toFixed(1));
  const unit = showMinutes ? "minute" : "hour";

  return (
    <section id="calculator" className={styles.calculator}>
      <div>
        <h2>
          How much time could you <em>save?</em>
        </h2>
        <p>Adjust the sliders to estimate how much time your team could spend on other work.</p>
        <output aria-live="polite">
          <strong>{estimate}</strong>
          {unit}
          {estimate === 1 ? "" : "s"} per month
        </output>
      </div>
      <div className={styles.sliders}>
        {controls.map(({ label, min, max, unit }, index) => (
          <label key={label}>
            <span>
              {label}{" "}
              <b>
                {values[index]}
                {unit}
              </b>
            </span>
            <input
              type="range"
              min={min}
              max={max}
              value={values[index]}
              aria-label={label}
              aria-valuetext={`${values[index]}${unit}`}
              onChange={(event) => setValues(values.map((v, i) => (i === index ? event.target.valueAsNumber : v)))}
            />
          </label>
        ))}
        <p>
          Based on your inputs over 30 days. Actual savings depend on how often your team reviews chats and how
          long setup takes.
        </p>
      </div>
    </section>
  );
}
