import { SiteShell } from "@/components/SiteShell";
import { QuotePageContent } from "@/components/QuotePageContent";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("הצעת מחיר", "בקשו הצעת מחיר מותאמת לאריזות וקופסאות שלכם.");

export default function Page() {
  return (
    <SiteShell>
      <QuotePageContent />
    </SiteShell>
  );
}