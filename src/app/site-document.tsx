import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import { siteConfig } from "@/lib/site";
import { InlineScript } from "@/components/theme/InlineScript";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { themeInitScript } from "@/components/theme/theme-constants";
import { AutoTranslate } from "@/components/translate/AutoTranslate";
import { SiteAnalytics } from "@/components/analytics/SiteAnalytics";
import { VisitBeacon } from "@/components/analytics/VisitBeacon";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

/**
 * The <html> of every page. There are two root layouts, because only the one inside
 * blog/[slug] can see which post it wraps: (site) is English, and a post uses the
 * language it is written in. Links between the two load the page in full.
 */
export function SiteDocument({ children, lang = "en" }: Readonly<{ children: React.ReactNode; lang?: string }>) {
  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs during HTML parsing so `data-theme` is set before first paint. */}
        <InlineScript html={themeInitScript} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
        <AutoTranslate />
        <SiteAnalytics />
        <VisitBeacon />
      </body>
    </html>
  );
}
