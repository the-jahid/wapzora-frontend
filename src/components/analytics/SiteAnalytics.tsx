"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

// A shared menu's address holds the whole menu after "#" (see free-tools/menuData.ts).
// It stays out of the page-view reports, which only need the path.
const withoutHash = (event: BeforeSendEvent) => ({ ...event, url: event.url.split("#")[0] });

export function SiteAnalytics() {
  return <Analytics beforeSend={withoutHash} />;
}
