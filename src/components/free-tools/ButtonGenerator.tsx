"use client";

import { useMemo, useState } from "react";
import { buttonSnippet, previewDocument, type ButtonOptions } from "./buttonSnippet";
import { PhoneField } from "./PhoneField";
import { CheckField, Choice, ColorField, CopyButton, TextField } from "./ui";
import { parsePhone, waLink } from "./whatsapp";
import styles from "./FreeTools.module.css";

const colors = [
  { name: "WhatsApp green", value: "#25D366" },
  { name: "Teal", value: "#128C7E" },
  { name: "Dark green", value: "#075E54" },
  { name: "Blue", value: "#2563EB" },
  { name: "Black", value: "#111B21" },
];

// Stands in until a number is typed, so the design can be tried straight away.
const EXAMPLE_NUMBER = "15550100200";

export function ButtonGenerator() {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [shape, setShape] = useState<ButtonOptions["shape"]>("label");
  const [label, setLabel] = useState("Chat with us");
  const [side, setSide] = useState<ButtonOptions["side"]>("right");
  const [color, setColor] = useState(colors[0].value);
  const [popup, setPopup] = useState(true);
  const [popupName, setPopupName] = useState("");
  const [popupStatus, setPopupStatus] = useState("");
  const [popupMessage, setPopupMessage] = useState("Hi there 👋\nHow can we help you?");
  const [popupButton, setPopupButton] = useState("Start chat");
  const [credit, setCredit] = useState(true);
  const [dark, setDark] = useState(false);

  const { digits } = parsePhone(phone);
  const link = waLink(digits || EXAMPLE_NUMBER, message);
  const snippet = useMemo(
    () => buttonSnippet({ link, shape, label, side, color, popup, popupName, popupStatus, popupMessage, popupButton, credit }),
    [link, shape, label, side, color, popup, popupName, popupStatus, popupMessage, popupButton, credit],
  );

  return (
    <div className={styles.tool}>
      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <PhoneField value={phone} onChange={setPhone} />
        <TextField
          label="First message"
          optional
          value={message}
          onChange={setMessage}
          rows={2}
          maxLength={500}
          placeholder="Hi! I'm on your website and have a question."
          hint="Customers see it ready to send and can change it."
        />

        <div className={styles.group}>
          <h3 className={styles.groupTitle}>Button</h3>
          <Choice
            label="Style"
            value={shape}
            options={[
              { value: "label", label: "Icon and text" },
              { value: "round", label: "Icon only" },
            ]}
            onChange={setShape}
            look="segmented"
          />
          {shape === "label" && <TextField label="Button text" value={label} onChange={setLabel} maxLength={30} />}
          <Choice
            label="Position"
            value={side}
            options={[
              { value: "left", label: "Bottom left" },
              { value: "right", label: "Bottom right" },
            ]}
            onChange={setSide}
            look="segmented"
          />
          <ColorField label="Color" value={color} swatches={colors} onChange={setColor} />
        </div>

        <div className={styles.group}>
          <h3 className={styles.groupTitle}>Welcome box</h3>
          <CheckField checked={popup} onChange={setPopup}>
            Show a welcome box before WhatsApp opens
          </CheckField>
          {popup && (
            <>
              <div className={styles.row}>
                <TextField label="Business or team name" value={popupName} onChange={setPopupName} placeholder="Chat with us" maxLength={40} />
                <TextField label="Line under the name" optional value={popupStatus} onChange={setPopupStatus} placeholder="Open 9 am–6 pm" maxLength={50} />
              </div>
              <TextField label="Welcome message" value={popupMessage} onChange={setPopupMessage} rows={2} maxLength={200} />
              <TextField label="Text on the chat button" value={popupButton} onChange={setPopupButton} maxLength={30} />
              <CheckField checked={credit} onChange={setCredit}>
                Show a small &ldquo;Free WhatsApp button by Wapzora&rdquo; link in the box
              </CheckField>
            </>
          )}
        </div>
      </form>

      <section className={styles.result} aria-label="Your button">
        <div className={styles.sticky}>
          <h2 className={styles.resultTitle}>Live preview</h2>
          <iframe
            className={styles.webPreview}
            title="The WhatsApp button on a sample web page"
            srcDoc={previewDocument(snippet, dark)}
            sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
          />
          <CheckField checked={dark} onChange={setDark}>
            Preview on a dark page
          </CheckField>
          <textarea
            className={`${styles.input} ${styles.link} ${styles.code} notranslate`}
            value={snippet}
            readOnly
            aria-label="Button code"
            onFocus={(event) => event.target.select()}
          />
          <div className={styles.actions}>
            <CopyButton text={snippet} primary disabled={!digits}>
              Copy code
            </CopyButton>
          </div>
          <p className={styles.hint}>
            {digits ? (
              <>
                Paste it just before <code>&lt;/body&gt;</code>, or into your site builder&rsquo;s custom code box.
              </>
            ) : (
              "Type your WhatsApp number to copy the code. The preview uses an example number until then."
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
