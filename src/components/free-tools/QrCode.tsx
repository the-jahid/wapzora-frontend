"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { qrPngDataUrl, sizedSvg, type QrImage } from "./qrSvg";
import { downloadHref, downloadText } from "./whatsapp";
import styles from "./FreeTools.module.css";

const WIDTH = 1200;

/** A QR code with its PNG and SVG downloads. */
export function QrCode({ image, label, filename }: { image: QrImage; label: string; filename: string }) {
  const [failed, setFailed] = useState(false);

  async function downloadPng() {
    try {
      downloadHref(await qrPngDataUrl(image, WIDTH), `${filename}.png`);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }

  return (
    <>
      <div className={styles.qr}>
        {/* qrSvg.ts builds the SVG from checked colors and escaped text. */}
        <div role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: image.svg }} />
      </div>
      <div className={styles.actions} style={{ justifyContent: "center" }}>
        <button type="button" className={styles.button} onClick={downloadPng}>
          <Download size={16} aria-hidden="true" /> PNG
        </button>
        <button type="button" className={styles.button} onClick={() => downloadText(sizedSvg(image, WIDTH), "image/svg+xml", `${filename}.svg`)}>
          <Download size={16} aria-hidden="true" /> SVG for print
        </button>
      </div>
      {failed && <p className={styles.error}>This browser couldn&rsquo;t make the PNG. Download the SVG instead.</p>}
    </>
  );
}
