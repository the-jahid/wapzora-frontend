import { AutoReplyGenerator } from "@/components/free-tools/AutoReplyGenerator";
import { ToolPage, toolMetadata } from "../ToolPage";

const slug = "whatsapp-auto-reply-generator";

export const metadata = toolMetadata(slug);

export default function Page() {
  return (
    <ToolPage slug={slug}>
      <AutoReplyGenerator />
    </ToolPage>
  );
}
