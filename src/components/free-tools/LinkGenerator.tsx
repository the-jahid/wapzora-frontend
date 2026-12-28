"use client";

import { useId, useMemo, useState, type ChangeEvent } from "react";
import { ExternalLink, QrCode as QrIcon, TriangleAlert, X } from "lucide-react";
import { PhoneField } from "./PhoneField";
import { QrCode } from "./QrCode";
import { buildQrSvg, contrastWarning, defaultQrDesign, type QrLogo, type QrStyle } from "./qrSvg";
import { Choice, ColorField, CopyButton, TextField } from "./ui";
import { MAX_MESSAGE, parsePhone, waLink } from "./whatsapp";
import styles from "./FreeTools.module.css";

const openers = ["Hi! I'd like to know more.", "Hi, can you send me your prices?", "Hello, I have a question about my order."];

const colors = [
  { name: "Black", value: "#10131a" },
  { name: "Dark green", value: "#075e54" },
  { name: "Green", value: "#057958" },
  { name: "Blue", value: "#1d4ed8" },
  { name: "Purple", value: "#6d28d9" },
];

const MAX_LOGO_MB = 2;

export function LinkGenerator() {
  const id = useId();
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [color, setColor] = useState(defaultQrDesign.fg);
  const [style, setStyle] = useState<QrStyle>("square");
  const [center, setCenter] = useState<QrLogo["kind"]>("none");
  const [image, setImage] = useState("");
  const [imageError, setImageError] = useState("");
  const [caption, setCaption] = useState("");

  const { digits } = parsePhone(phone);
  const link = digits ? waLink(digits, message) : "";
  const qr = useMemo(() => {
    if (!link) return null;
    const logo: QrLogo = center === "image" ? (image ? { kind: "image", href: image } : { kind: "none" }) : { kind: center };
    return buildQrSvg(link, { fg: color, bg: "#ffffff", style, logo, caption });
  }, [link, color, style, center, image, caption]);
  const contrast = contrastWarning(color, "#ffffff");

  function pickImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type)) return setImageError("Choose a PNG, JPG, WebP or SVG image.");
    if (file.size > MAX_LOGO_MB * 1024 * 1024) return setImageError(`Choose an image under ${MAX_LOGO_MB} MB.`);
    const reader = new FileReader();
    reader.onload = () => {
      setImage(String(reader.result));
      setImageError("");
    };
    reader.onerror = () => setImageError("That image couldn't be read. Try another one.");
    reader.readAsDataURL(file);
  }

  return (
    <div className={styles.tool}>
      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <PhoneField value={phone} onChange={setPhone} />
        <div className={styles.field}>
          <TextField
            label="First message"
            optional
            counter
            rows={3}
            maxLength={MAX_MESSAGE}
            value={message}
            onChange={setMessage}
            placeholder="Hi! I'd like to know more."
            hint="Customers see it ready to send and can change it."
          />
          <div className={`${styles.chips} notranslate`}>
            {openers.map((opener) => (
              <button key={opener} type="button" className={styles.chipButton} aria-pressed={message === opener} onClick={() => setMessage(opener)}>
                {opener}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.group}>
          <h3 className={styles.groupTitle}>QR code design</h3>
          <ColorField label="Color" value={color} swatches={colors} onChange={setColor} />
          {contrast && (
            <p className={styles.warning}>
              <TriangleAlert size={16} aria-hidden="true" /> {contrast}
            </p>
          )}
          <Choice
            label="Shape"
            value={style}
            options={[
              { value: "square", label: "Squares" },
              { value: "rounded", label: "Dots" },
            ]}
            onChange={setStyle}
            look="segmented"
          />
          <Choice
            label="In the middle"
            value={center}
            options={[
              { value: "none", label: "Nothing" },
              { value: "chat", label: "Chat icon" },
              { value: "image", label: "Your logo" },
            ]}
            onChange={setCenter}
            look="segmented"
          />
          {center === "image" && (
            <div className={styles.field}>
              <div className={styles.actions}>
                <label className={styles.button} htmlFor={`${id}-logo`}>
                  {image ? "Change logo" : "Choose logo"}
                </label>
                {image && (
                  <button type="button" className={styles.button} onClick={() => setImage("")}>
                    <X size={16} aria-hidden="true" /> Remove
                  </button>
                )}
              </div>
              <input id={`${id}-logo`} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="sr-only" onChange={pickImage} />
              <p className={imageError ? styles.error : styles.hint}>{imageError || "The image stays on your device."}</p>
            </div>
          )}
          <TextField label="Text under the code" optional value={caption} onChange={setCaption} placeholder="Scan to order" maxLength={24} />
        </div>
      </form>

      <section className={styles.result} aria-label="Your link and QR code">
        <div className={styles.sticky}>
          <h2 className={styles.resultTitle}>Your WhatsApp link</h2>
          {link ? (
            <>
              <input
                className={`${styles.input} ${styles.link} notranslate`}
                value={link}
                readOnly
                aria-label="Your WhatsApp link"
                onFocus={(event) => event.target.select()}
              />
              <div className={styles.actions}>
                <CopyButton text={link} primary>
                  Copy link
                </CopyButton>
                <a className={styles.button} href={link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={16} aria-hidden="true" /> Test it
                </a>
              </div>
              {qr ? (
                <QrCode image={qr} label={`QR code that opens a WhatsApp chat with +${digits}`} filename={`whatsapp-qr-${digits}`} />
              ) : (
                <p className={styles.warning}>
                  <TriangleAlert size={16} aria-hidden="true" /> That message is too long for a QR code. Shorten it, or remove the logo.
                </p>
              )}
              <p className={styles.hint}>Scan the code with your phone before you print it. It never expires, and it works as long as the number is on WhatsApp.</p>
            </>
          ) : (
            <div className={styles.empty}>
              <QrIcon size={32} strokeWidth={1.5} aria-hidden="true" />
              <p>Type your WhatsApp number to get your link and QR code.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
