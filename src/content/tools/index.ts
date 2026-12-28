import { aiWhatsappTemplateGenerator } from "./ai-whatsapp-template-generator";
import type { Tool, ToolGroup } from "./types";
import { whatsappApiPricingCalculator } from "./whatsapp-api-pricing-calculator";
import { whatsappAutoReplyGenerator } from "./whatsapp-auto-reply-generator";
import { whatsappButtonGenerator } from "./whatsapp-button-generator";
import { whatsappChatAnalyzer } from "./whatsapp-chat-analyzer";
import { whatsappLinkGenerator } from "./whatsapp-link-generator";
import { whatsappMenuMaker } from "./whatsapp-menu-maker";
import { whatsappPaymentReminderGenerator } from "./whatsapp-payment-reminder-generator";
import { whatsappQuoteGenerator } from "./whatsapp-quote-generator";
import { whatsappTextFormatter } from "./whatsapp-text-formatter";

export type { Tool, ToolGroup } from "./types";

// Listed in this order on /tools, the sitemap and /llms.txt.
export const tools: Tool[] = [
  whatsappAutoReplyGenerator,
  whatsappPaymentReminderGenerator,
  aiWhatsappTemplateGenerator,
  whatsappTextFormatter,
  whatsappQuoteGenerator,
  whatsappMenuMaker,
  whatsappLinkGenerator,
  whatsappButtonGenerator,
  whatsappChatAnalyzer,
  whatsappApiPricingCalculator,
];

/** The headings on /tools, in order. */
export const toolGroups: { group: ToolGroup; heading: string }[] = [
  { group: "Messages", heading: "Write better messages" },
  { group: "Sales", heading: "Quote and take orders" },
  { group: "Links", heading: "Get more chats" },
  { group: "Insights", heading: "Know your numbers" },
];

export const toolsTitle = "Free WhatsApp Tools for Business";
export const toolsDescription =
  "Ten free WhatsApp tools for small businesses: auto-replies, payment reminders, quotes, menus, links, QR codes, chat reports and API costs. No sign-up.";

export function getTool(slug: string): Tool {
  const tool = tools.find((item) => item.slug === slug);
  if (!tool) throw new Error(`No free tool called ${slug}`);
  return tool;
}

export function toolPath(slug: string) {
  return `/tools/${slug}`;
}

export function latestToolUpdate() {
  return tools.map((tool) => tool.updated).sort().at(-1)!;
}
