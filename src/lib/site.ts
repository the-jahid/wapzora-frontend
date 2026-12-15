export const siteConfig = {
  name: "Wapzora",
  url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://wapzora.com").origin + "/",
  description: "Manage your WhatsApp AI chat agents, conversations, orders and follow-ups.",
} as const;
