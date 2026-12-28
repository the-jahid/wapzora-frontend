import { ReminderGenerator } from "@/components/free-tools/ReminderGenerator";
import { ToolPage, toolMetadata } from "../ToolPage";

const slug = "whatsapp-payment-reminder-generator";

export const metadata = toolMetadata(slug);

export default function Page() {
  return (
    <ToolPage slug={slug}>
      <ReminderGenerator />
    </ToolPage>
  );
}
