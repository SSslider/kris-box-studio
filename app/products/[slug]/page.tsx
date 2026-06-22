import { SiteShell } from "@/components/SiteShell";
import { ProductDetailView } from "@/components/ProductDetailView";
import { PRODUCT_SLUGS, getProductBySlug } from "@/lib/content";
import { pageMetadata } from "@/lib/pages";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return pageMetadata(product.title, product.description);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getProductBySlug(slug)) notFound();
  return (
    <SiteShell>
      <ProductDetailView slug={slug} />
    </SiteShell>
  );
}