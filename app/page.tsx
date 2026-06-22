import { HomeClient } from "@/components/HomeClient";
import { HomePage } from "@/components/HomePage";
import { SiteShell } from "@/components/SiteShell";

export default function Page() {
  return (
    <SiteShell>
      <HomePage />
      <HomeClient />
    </SiteShell>
  );
}
