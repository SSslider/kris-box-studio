import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import type { ProductSlug } from "@/lib/content";
import { PRODUCT_DETAILS, PRODUCTS, getProductBySlug } from "@/lib/content";
import { notFound } from "next/navigation";

export function ProductDetailView({ slug }: { slug: string }) {
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const details = PRODUCT_DETAILS[product.slug as ProductSlug];

  return (
    <>
      <PageHero
        title={product.title}
        subtitle={details.heroSubtitle}
        image={product.image}
        eyebrow={details.tagline}
        primaryCta={{ href: "/quote", label: "בקשו הצעת מחיר" }}
        secondaryCta={{ href: "/design", label: "התחילו לעצב" }}
      />

      <section className="page-split">
        <div className="container page-split__grid">
          <div className="page-split__media reveal">
            <Image src={product.image} alt={product.alt} width={640} height={640} className="page-split__img" priority />
          </div>
          <div className="page-split__content reveal">
            <h2 className="section-title">למה {product.title}?</h2>
            <p className="page-lead">{product.description}</p>
            <ul className="tag-list">
              {details.useCases.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="page-highlights">
        <div className="container highlights__grid">
          {details.highlights.map((item, i) => (
            <article className="highlight-card reveal" key={item.title} style={{ transitionDelay: `${i * 100}ms` }}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-specs">
        <div className="container">
          <h2 className="section-title reveal">מפרט מהיר</h2>
          <dl className="specs-table reveal">
            {details.specs.map((row) => (
              <div className="specs-table__row" key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="page-gallery">
        <div className="container">
          <h2 className="section-title reveal">גלריה</h2>
          <div className="page-gallery__grid">
            {details.gallery.map((src, index) => (
              <div className="page-gallery__item" key={src}>
                <Image
                  src={src}
                  alt={`${product.title} — תמונה ${index + 1}`}
                  width={400}
                  height={300}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-related">
        <div className="container">
          <h2 className="section-title reveal">אריזות נוספות</h2>
          <div className="related-products">
            {PRODUCTS.filter((p) => p.slug !== product.slug).map((p) => (
              <Link href={`/products/${p.slug}`} className="related-card" key={p.slug}>
                <Image src={p.image} alt={p.alt} width={200} height={200} />
                <span>{p.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}