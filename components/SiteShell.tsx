import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageBackNav } from "@/components/PageBackNav";
import { ScrollReveal } from "@/components/ScrollReveal";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <PageBackNav />
      <main className="site-main">{children}</main>
      <Footer />
      <ScrollReveal />
    </>
  );
}