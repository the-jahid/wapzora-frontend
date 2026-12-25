import { SUPPORT_WHATSAPP_NUMBER } from "@/components/nav/supportWhatsApp";
import { siteConfig } from "@/lib/site";
import { whatIsWapzora } from "./landing-content";

const { name, url } = siteConfig;

export const aboutUrl = new URL("/about", url).href;
export const organizationRef = { "@id": `${url}#organization` };
export const websiteRef = { "@id": `${url}#website` };

export const organization = {
  "@type": "Organization",
  ...organizationRef,
  name,
  url,
  logo: new URL("/brand/icon-512.png", url).href,
  description: whatIsWapzora,
  // In December 2026 Google's AI Overview took "Wapzora" for a typo of these names.
  disambiguatingDescription:
    "The WhatsApp AI chatbot maker at wapzora.com. Not Zapora (WhatsApp links and QR codes) or WPZora (a WordPress site).",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    telephone: `+${SUPPORT_WHATSAPP_NUMBER}`,
  },
};

export const website = {
  "@type": "WebSite",
  ...websiteRef,
  name,
  url,
  publisher: organizationRef,
  inLanguage: "en",
};
