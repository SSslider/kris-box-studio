import { SiteShell } from "@/components/SiteShell";
import { HowItWorksPageContent } from "@/components/HowItWorksPageContent";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("איך זה עובד", "תהליך ההזמנה, העיצוב והייצור — שלב אחר שלב עם וידאו.");

export default function Page() {
  return (
    <SiteShell>
      <HowItWorksPageContent />
    </SiteShell>
  );
}