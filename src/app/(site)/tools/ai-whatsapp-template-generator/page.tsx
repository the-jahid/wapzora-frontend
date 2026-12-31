import { AiTemplateGenerator } from "@/components/free-tools/AiTemplateGenerator";
import { ToolPage, toolMetadata } from "../ToolPage";

const slug = "ai-whatsapp-template-generator";

export const metadata = toolMetadata(slug);

export default function Page() {
  return (
    <ToolPage slug={slug}>
      <AiTemplateGenerator />
    </ToolPage>
  );
}
