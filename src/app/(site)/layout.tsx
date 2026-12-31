import { SiteDocument } from "../site-document";

export { metadata, viewport } from "../site-document";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteDocument>{children}</SiteDocument>;
}
