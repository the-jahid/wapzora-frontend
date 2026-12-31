import { ChatAnalyzer } from "@/components/free-tools/ChatAnalyzer";
import { ToolPage, toolMetadata } from "../ToolPage";

const slug = "whatsapp-chat-analyzer";

export const metadata = toolMetadata(slug);

export default function Page() {
  return (
    <ToolPage slug={slug}>
      <ChatAnalyzer />
    </ToolPage>
  );
}
