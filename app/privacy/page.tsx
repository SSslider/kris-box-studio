import { SiteShell } from "@/components/SiteShell";
import { StaticPageView } from "@/components/StaticPageView";
import { pageMetadata, STATIC_PAGES } from "@/lib/pages";

export const metadata = pageMetadata(STATIC_PAGES.privacy.title, STATIC_PAGES.privacy.description);

export default function Page() {
  return (
    <SiteShell>
      <StaticPageView pageKey="privacy" />
    </SiteShell>
  );
}