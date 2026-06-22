import { SiteShell } from "@/components/SiteShell";
import { StaticPageView } from "@/components/StaticPageView";
import { pageMetadata, STATIC_PAGES } from "@/lib/pages";

export const metadata = pageMetadata(STATIC_PAGES.help.title, STATIC_PAGES.help.description);

export default function Page() {
  return (
    <SiteShell>
      <StaticPageView pageKey="help" />
    </SiteShell>
  );
}