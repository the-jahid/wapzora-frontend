import { MenuMaker } from "@/components/free-tools/MenuMaker";
import { ToolPage, toolMetadata } from "../ToolPage";

const slug = "whatsapp-menu-maker";

export const metadata = toolMetadata(slug);

export default function Page() {
  return (
    <ToolPage slug={slug}>
      <MenuMaker />
    </ToolPage>
  );
}
