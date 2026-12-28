import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  Check,
  Clock3,
  FileText,
  Headphones,
  Mic,
  Sheet,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import type { Feature } from "./WorkspacePreview";
import paper from "./paper.module.css";
import styles from "./showcase.module.css";

const highlights = [
  {
    feature: "Knowledge Base",
    title: "Answers from your catalog",
    text: "Your WhatsApp AI agent uses the product details, prices and store policies you add to its knowledge base.",
    example: (
      <div className={styles.sources}>
        <span>
          <Sheet /> Product catalog.csv <Check />
        </span>
        <span>
          <FileText /> Return policy.docx <Check />
        </span>
      </div>
    ),
  },
  {
    feature: "Chat Agents",
    title: "Voice notes and photos",
    text: "Your agent can transcribe voice notes, understand photos and reply in text.",
    example: (
      <div className={styles.audio}>
        <span>
          <Mic size={20} />
          <span className={styles.wave}>
            {[8, 16, 10, 22, 11, 27, 19, 9, 12, 22, 7, 8, 18, 12, 25, 16, 9, 5, 17, 24, 12, 20, 15, 8, 13, 6].map(
              (height, i) => (
                <i key={i} style={{ height, "--i": i } as CSSProperties} />
              ),
            )}
          </span>
          0:04
        </span>
        <span>“Is the black tote still available?”</span>
      </div>
    ),
  },
  {
    feature: "Orders",
    title: "Take orders on WhatsApp",
    text: "Collect the item, quantity and delivery details in WhatsApp. Track the order in your dashboard.",
    example: (
      <div className={styles.receipt}>
        <span>
          <ShoppingBag size={19} /> Order #1042 <b>New</b>
        </span>
        <span>
          Everyday Tote · Black <strong>× 1</strong>
        </span>
        <span>
          <Clock3 size={15} /> Pickup today at 2 PM
        </span>
      </div>
    ),
  },
  {
    feature: "Conversations",
    title: "A teammate can take over",
    text: "Set rules for when to alert your team. Pause AI replies for that customer while a person steps in.",
    example: (
      <div className={styles.handoff}>
        <span>
          <Sparkles size={20} /> AI agent
        </span>
        <i />
        <span>
          <Headphones size={20} /> Your team
        </span>
      </div>
    ),
  },
] satisfies { feature: Feature; title: string; text: string; example: React.ReactNode }[];

export function FeatureShowcase({ open }: { open: (feature: Feature) => void }) {
  return (
    <section id="features" className={styles.showcase}>
      <h2>
        WhatsApp automation for <em>sales and support</em>
      </h2>
      <div className={styles.tiles}>
        {highlights.map(({ feature, title, text, example }) => (
          <article key={feature} className={paper.folder}>
            <div aria-hidden="true" className={styles.art}>
              {example}
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
            <button onClick={() => open(feature)}>
              Explore {feature} <ArrowUpRight size={16} />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
