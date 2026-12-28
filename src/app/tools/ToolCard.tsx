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
import styles from "./tools.module.css";

const icons: Record<string, LucideIcon> = {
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
  const Icon = icons[tool.slug] ?? Sparkles;
  return (
    <li className={styles.card}>
      <span className={styles.icon}>
        <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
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
