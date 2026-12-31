import { QuoteGenerator } from "@/components/free-tools/QuoteGenerator";
import { ToolPage, toolMetadata } from "../ToolPage";

const slug = "whatsapp-quote-generator";

export const metadata = toolMetadata(slug);

export default function Page() {
  return (
    <ToolPage slug={slug}>
      <QuoteGenerator />
    </ToolPage>
  );
}
