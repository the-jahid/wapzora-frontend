import { TextFormatter } from "@/components/free-tools/TextFormatter";
import { ToolPage, toolMetadata } from "../ToolPage";

const slug = "whatsapp-text-formatter";

export const metadata = toolMetadata(slug);

export default function Page() {
  return (
    <ToolPage slug={slug}>
      <TextFormatter />
    </ToolPage>
  );
}
