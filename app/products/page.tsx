import { SiteShell } from "@/components/SiteShell";
import { ProductsListing } from "@/components/ProductsListing";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("סוגי אריזה", "קטלוג קופסאות מיילר, מוצר, משלוח ואקונופלקס עם דפי מוצר מלאים.");

export default function Page() {
  return (
    <SiteShell>
      <ProductsListing />
    </SiteShell>
  );
}