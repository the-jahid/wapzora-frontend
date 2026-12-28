import { ButtonGenerator } from "@/components/free-tools/ButtonGenerator";
import { ToolPage, toolMetadata } from "../ToolPage";

const slug = "whatsapp-button-generator";

export const metadata = toolMetadata(slug);

export default function Page() {
  return (
    <ToolPage slug={slug}>
      <ButtonGenerator />
    </ToolPage>
  );
}
