import { LinkGenerator } from "@/components/free-tools/LinkGenerator";
import { ToolPage, toolMetadata } from "../ToolPage";

const slug = "whatsapp-link-generator";

export const metadata = toolMetadata(slug);

export default function Page() {
  return (
    <ToolPage slug={slug}>
      <LinkGenerator />
    </ToolPage>
  );
}
