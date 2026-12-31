import Link from "next/link";
import {
  ChartColumn,
  Code,
  HandCoins,
  MessageCircleReply,
  QrCode,
  ReceiptText,
  Sparkles,
  Store,
  Type,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { smart } from "@/content/blog";
import { toolPath, type Tool } from "@/content/tools";
import paper from "../../paper.module.css";
import styles from "./tools.module.css";

export const toolIcons: Record<string, LucideIcon> = {
  "whatsapp-auto-reply-generator": MessageCircleReply,
  "whatsapp-payment-reminder-generator": HandCoins,
  "ai-whatsapp-template-generator": Sparkles,
  "whatsapp-text-formatter": Type,
  "whatsapp-quote-generator": ReceiptText,
  "whatsapp-menu-maker": Store,
  "whatsapp-link-generator": QrCode,
  "whatsapp-button-generator": Code,
  "whatsapp-chat-analyzer": ChartColumn,
  "whatsapp-api-pricing-calculator": Wallet,
};

export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = toolIcons[tool.slug] ?? Sparkles;
  return (
    <li className={styles.card} data-group={tool.group}>
      <span className={`${paper.tile} ${styles.icon}`}>
        <Icon size={27} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <h3>
        <Link href={toolPath(tool.slug)} prefetch={false}>
          {smart(tool.name)}
        </Link>
      </h3>
      <p>{smart(tool.intro)}</p>
    </li>
  );
}
