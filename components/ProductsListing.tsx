import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PRODUCTS } from "@/lib/content";

export function ProductsListing() {
  return (
    <>
      <PageHero
        title="סוגי אריזה מותאמים"
        subtitle="בחרו את סגנון הקופסה שמתאים למוצר, למשלוח ולתקציב — וצללו לדף מלא עם מפרט, גלריה והצעת מחיר."
        image="/images/hero-poster.jpg"
        eyebrow="קטלוג"
        primaryCta={{ href: "/quote", label: "הצעת מחיר" }}
      />
      <section className="products products--page">
        <div className="container">
          <div className="products__grid">
            {PRODUCTS.map((product) => (
              <article className="product-card reveal" key={product.slug}>
                <Link href={`/products/${product.slug}`} className="product-card__image-link">
                  <Image src={product.image} alt={product.alt} width={330} height={330} />
                </Link>
                <div className="product-card__body">
                  <h3 className="product-card__title">
                    <Link href={`/products/${product.slug}`}>{product.title}</Link>
                  </h3>
                  <p className="product-card__desc">{product.description}</p>
                  <Link href={`/products/${product.slug}`} className="product-card__link">
                    {product.linkLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}