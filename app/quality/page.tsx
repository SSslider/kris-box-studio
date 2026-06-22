import { SiteShell } from "@/components/SiteShell";
import { StaticPageView } from "@/components/StaticPageView";
import { pageMetadata, STATIC_PAGES } from "@/lib/pages";

export const metadata = pageMetadata(STATIC_PAGES.quality.title, STATIC_PAGES.quality.description);

export default function Page() {
  return (
    <SiteShell>
      <StaticPageView pageKey="quality" />
    </SiteShell>
  );
}