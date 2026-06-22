import { SiteShell } from "@/components/SiteShell";
import { InspirationDetailView } from "@/components/InspirationDetailView";
import { INSPIRATION, getInspirationBySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/pages";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return INSPIRATION.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = getInspirationBySlug(slug);
  if (!item) return {};
  return pageMetadata(item.label, item.alt);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getInspirationBySlug(slug)) notFound();
  return (
    <SiteShell>
      <InspirationDetailView slug={slug} />
    </SiteShell>
  );
}