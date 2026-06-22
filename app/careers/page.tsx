import { SiteShell } from "@/components/SiteShell";
import { StaticPageView } from "@/components/StaticPageView";
import { pageMetadata, STATIC_PAGES } from "@/lib/pages";

export const metadata = pageMetadata(STATIC_PAGES.careers.title, STATIC_PAGES.careers.description);

export default function Page() {
  return (
    <SiteShell>
      <StaticPageView pageKey="careers" />
    </SiteShell>
  );
}