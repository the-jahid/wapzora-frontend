import type { Metadata } from "next";
import { SharedMenu } from "@/components/free-tools/SharedMenu";

// Shops share menus made with /tools/whatsapp-menu-maker as /menu#<menu>. Every
// menu is this one page to a search engine, so it stays out of the index.
export const metadata: Metadata = {
  title: { absolute: "Order on WhatsApp" },
  description: "See the menu and send your order on WhatsApp.",
  robots: { index: false, follow: false },
};

export default function MenuPage() {
  // The shop picks the menu's language, so the site translator leaves the page alone.
  return (
    <div lang="en" translate="no">
      <SharedMenu />
    </div>
  );
}
