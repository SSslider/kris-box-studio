import Image from "next/image";
import Link from "next/link";
import type { StaticPageKey } from "@/lib/pages";
import { STATIC_PAGES } from "@/lib/pages";
import { PageHero } from "@/components/PageHero";

export function StaticPageView({ pageKey }: { pageKey: StaticPageKey }) {
  const page = STATIC_PAGES[pageKey];

  return (
    <>
      <PageHero
        title={page.title}
        subtitle={page.description}
        image={page.heroImage}
        eyebrow={page.eyebrow}
        primaryCta={page.cta}
      />
      <section className="page-sections">
        <div className="container page-sections__grid">
          {page.sections.map((section, index) => (
            <article className="page-block reveal" key={section.heading} style={{ transitionDelay: `${index * 80}ms` }}>
              <div className="page-block__num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div className="page-block__body">
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      {pageKey === "blog" ? (
        <section className="page-gallery">
          <div className="container">
            <h2 className="section-title reveal">מהמדף שלנו</h2>
            <div className="page-gallery__grid">
              {[
                { href: "/inspiration/welcome-kit", src: "/images/inspiration-welcome-kit.png", label: "ערכת קבלת פנים" },
                { href: "/inspiration/food-packaging", src: "/images/inspiration-bread-1.jpg", label: "אריזת מזון" },
                { href: "/products/product-box", src: "/images/product-box.jpg", label: "קופסת מוצר" },
              ].map((item) => (
                <Link href={item.href} className="page-gallery__link" key={item.href}>
                  <Image src={item.src} alt="" width={400} height={300} />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {page.cta ? (
        <section className="page-cta-band">
          <div className="container page-cta-band__inner reveal">
            <p>מוכנים להמשיך?</p>
            <Link href={page.cta.href} className="btn btn--primary">
              {page.cta.label}
            </Link>
          </div>
        </section>
      ) : null}
    </>
  );
}