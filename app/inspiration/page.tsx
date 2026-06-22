import { SiteShell } from "@/components/SiteShell";
import { InspirationListing } from "@/components/InspirationListing";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("השראה לעיצוב", "גלריית עיצובי אריזה עם דפי השראה מפורטים לכל קטגוריה.");

export default function Page() {
  return (
    <SiteShell>
      <InspirationListing />
    </SiteShell>
  );
}