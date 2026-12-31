import { PricingCalculator } from "@/components/free-tools/PricingCalculator";
import { ToolPage, toolMetadata } from "../ToolPage";

const slug = "whatsapp-api-pricing-calculator";

export const metadata = toolMetadata(slug);

export default function Page() {
  return (
    <ToolPage slug={slug}>
      <PricingCalculator />
    </ToolPage>
  );
}
