import type { ReactNode } from "react";
import {
  Clock3,
  Lightbulb,
  MessageCircleReply,
  MessagesSquare,
  QrCode,
  ReceiptText,
  ShoppingBag,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { handwriting } from "./handwriting";
import paper from "./paper.module.css";
import styles from "./page-intro.module.css";

/**
 * The sky panel at the top of the blog, About and tools pages, like the landing
 * page's hero. `art` fills the space beside the text on wide screens and is only
 * decoration.
 */
export function PageIntro({ icon, art, overlap = false, children }: { icon?: ReactNode; art: ReactNode; overlap?: boolean; children: ReactNode }) {
  return (
    <div className={`${paper.panel} ${paper.dots} ${styles.intro}`} data-overlap={overlap}>
      <div className={styles.collage} aria-hidden="true" data-nosnippet="">
        {art}
      </div>
      {icon && (
        <div className={`${paper.tile} ${styles.mark}`} aria-hidden="true">
          {icon}
        </div>
      )}
      {children}
    </div>
  );
}

export function BlogArt() {
  return (
    <>
      <div className={`${styles.prop} ${styles.left}`}>
        <div className={`${paper.sticky} ${styles.sticky} ${handwriting.className}`}>
          <span className={paper.pin} />
          What do I reply when we’re closed? And on holidays?
        </div>
        <div className={`${paper.tile} ${styles.leftTile}`}>
          <MessageCircleReply color="#057958" />
        </div>
      </div>
      <div className={`${styles.prop} ${styles.right}`}>
        <div className={`${paper.folder} ${styles.folder}`}>
          <strong>Guides</strong>
          {(
            [
              [MessagesSquare, "Auto replies", "#2c60af", "#d3eaff"],
              [ShoppingBag, "Taking orders", "#925100", "#fff1d4"],
              [Clock3, "Follow-ups", "#057958", "#dcf4ea"],
            ] satisfies [LucideIcon, string, string, string][]
          ).map(([Icon, label, color, background]) => (
            <span className={styles.row} key={label}>
              <i style={{ color, background }}>
                <Icon />
              </i>
              {label}
            </span>
          ))}
        </div>
        <div className={`${paper.tile} ${styles.rightTile}`}>
          <Lightbulb color="#b86a00" />
        </div>
      </div>
    </>
  );
}

export function ToolsArt() {
  return (
    <>
      <div className={`${styles.prop} ${styles.left}`}>
        <div className={styles.receipt}>
          <div>
            <strong>Quote</strong>
            <span>
              Everyday Tote <b>$45</b>
            </span>
            <span>
              Gift wrap <b>$4</b>
            </span>
            <span>
              Delivery <b>$6</b>
            </span>
            <span>
              Total <b>$55</b>
            </span>
          </div>
        </div>
        <div className={`${paper.tile} ${styles.leftTile}`}>
          <ReceiptText color="#b86a00" />
        </div>
      </div>
      <div className={`${styles.prop} ${styles.right}`}>
        <div className={`${paper.folder} ${styles.folder}`}>
          <strong>Scan to chat</strong>
          <span className={styles.code}>
            <QrCode strokeWidth={1.6} />
          </span>
        </div>
        <div className={`${paper.tile} ${styles.rightTile}`}>
          <Sparkles color="#6947c5" />
        </div>
      </div>
    </>
  );
}

const colors = ["#057958", "#2c60af", "#b86a00", "#6947c5"];

/** Four app tiles, two on each side. They hold no words, so they suit pages in any language. */
export function TilesArt({ icons = [MessagesSquare, ShoppingBag, Clock3, Sparkles] }: { icons?: LucideIcon[] }) {
  return icons.map((Icon, index) => (
    <div key={index} className={`${paper.tile} ${styles.floating}`}>
      <Icon color={colors[index]} strokeWidth={1.8} />
    </div>
  ));
}
