import { Clock3, ShoppingBag } from "lucide-react";
import { handwriting } from "./handwriting";
import paper from "./paper.module.css";
import styles from "./hero.module.css";
import { bubble, handset, handsetTransform } from "./whatsappPaths";

export function WhatsAppIcon() {
  return (
    <span className={styles.whatsapp}>
      <svg viewBox="0 0 32 32" fill="currentColor">
        <path fillRule="evenodd" d={bubble} />
        <path d={handset} transform={handsetTransform} />
      </svg>
    </span>
  );
}

function Stopwatch() {
  return (
    <svg className={styles.stopwatch} viewBox="0 0 100 100">
      <g className={styles.watchCase}>
        <rect x="43" y="3" width="14" height="8" rx="2.5" />
        <rect x="47" y="8" width="6" height="9" />
        <rect x="76" y="17" width="12" height="7" rx="2.5" transform="rotate(45 82 20.5)" />
        <circle cx="50" cy="56" r="40" />
      </g>
      <circle className={styles.watchFace} cx="50" cy="56" r="34" />
      <g className={styles.watchTicks}>
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={i % 3 ? "M50 26v4" : "M50 26v7"} transform={`rotate(${i * 30} 50 56)`} />
        ))}
      </g>
      <path className={styles.watchHand} d="M50 56 38 45" />
      <path className={styles.watchHand} d="M50 56V34" />
      <path className={styles.watchSecond} d="M50 64V29" />
      <circle className={styles.watchPivot} cx="50" cy="56" r="3" />
    </svg>
  );
}

function FileIcon({ type }: { type: "CSV" | "DOCX" | "PDF" }) {
  return (
    <svg className={styles.file} data-type={type} viewBox="0 0 48 56">
      <path d="M8 0h22l18 18v30a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8Z" />
      <path className={styles.fileFold} d="M30 0l18 18H36a6 6 0 0 1-6-6Z" />
      <text x="24" y="43" textAnchor="middle" fontSize={type === "DOCX" ? 13.5 : 16}>
        {type}
      </text>
    </svg>
  );
}

// The same fictional shop as the demo: Sarah's tote is order #1042 and Alex's
// wallet #1041. `face` is the portrait's spot in contacts.webp.
const orders = [
  { item: "Everyday Tote", number: "#1042", status: "New", progress: "28%", face: "0% 0%" },
  { item: "Slim Wallet", number: "#1041", status: "Confirmed", progress: "62%", face: "100% 100%" },
];

/** The paper props in the corners of the hero. Decoration only: the demo below shows the same data for real. */
export function HeroCollage() {
  return (
    <div className={styles.collage} aria-hidden="true" data-nosnippet="">
      <div className={`${styles.prop} ${styles.note}`}>
        <div className={`${paper.sticky} ${styles.sticky} ${handwriting.className}`}>
          <span className={paper.pin} />
          Sarah wants the black tote. She’ll pick it up today at 2 PM!
        </div>
        <div className={styles.glass} />
        <div className={`${paper.tile} ${styles.tile}`}>
          <WhatsAppIcon />
        </div>
      </div>

      <div className={`${styles.prop} ${styles.followUp}`}>
        <div className={`${paper.folder} ${styles.folder}`}>
          <strong>Follow-ups</strong>
          <div className={styles.reminder}>
            <b>Emily Chen</b>
            <span>Asked about the olive backpack</span>
            <small>Check in</small>
            <i>
              <Clock3 /> after 24 hours
            </i>
          </div>
        </div>
        <div className={styles.glass} />
        <div className={`${paper.tile} ${styles.tile}`}>
          <Stopwatch />
        </div>
      </div>

      <div className={`${styles.prop} ${styles.orders}`}>
        <div className={`${paper.folder} ${styles.folder}`}>
          <strong>Today’s orders</strong>
          {orders.map(({ item, number, status, progress, face }) => (
            <div className={styles.order} key={number} data-status={status}>
              <span className={styles.bag}>
                <ShoppingBag />
              </span>
              <b>{item}</b>
              <span className={styles.face} style={{ backgroundPosition: face }} />
              <small>{number}</small>
              <span className={styles.bar}>
                <span style={{ width: progress }} />
              </span>
              <small>{status}</small>
            </div>
          ))}
        </div>
      </div>

      <div className={`${styles.prop} ${styles.files}`}>
        <div className={`${paper.folder} ${styles.folder}`}>
          <strong>Answers from your files</strong>
          <div className={styles.fan}>
            {(["CSV", "PDF", "DOCX"] as const).map((type) => (
              <div className={paper.tile} key={type}>
                <FileIcon type={type} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
