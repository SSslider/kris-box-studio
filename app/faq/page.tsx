import { SiteShell } from "@/components/SiteShell";
import { FaqPageContent } from "@/components/FaqPageContent";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("שאלות נפוצות", "תשובות על הזמנות, קבצים, חומרים ומשלוחים.");

export default function Page() {
  return (
    <SiteShell>
      <FaqPageContent />
    </SiteShell>
  );
}