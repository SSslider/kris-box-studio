import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { INSPIRATION, INSPIRATION_DETAILS, getInspirationBySlug } from "@/lib/content";

export function InspirationDetailView({ slug }: { slug: string }) {
  const item = getInspirationBySlug(slug);
  if (!item) notFound();
  const details = INSPIRATION_DETAILS[item.slug];

  return (
    <>
      <PageHero
        title={item.label}
        subtitle={details.intro}
        image={item.image}
        eyebrow="השראה לעיצוב"
        primaryCta={{ href: `/products/${details.relatedProduct}`, label: "לסוג האריזה המתאים" }}
        secondaryCta={{ href: "/inspiration", label: "חזרה לגלריה" }}
      />

      <section className="page-split">
        <div className="container page-split__grid">
          <div className="page-split__media">
            <Image src={item.image} alt={item.alt} width={640} height={480} className="page-split__img" priority />
          </div>
          <div className="page-split__content">
            <h2 className="section-title">הסיפור מאחורי העיצוב</h2>
            <p className="page-lead">{details.story}</p>
          </div>
        </div>
      </section>

      <section className="page-tips">
        <div className="container">
          <h2 className="section-title reveal">טיפים ליישום</h2>
          <ul className="tips-list">
            {details.tips.map((tip, i) => (
              <li className="tips-list__item reveal" key={tip} style={{ transitionDelay: `${i * 80}ms` }}>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-gallery">
        <div className="container">
          <h2 className="section-title reveal">עוד מהגלריה</h2>
          <div className="page-gallery__grid">
            {INSPIRATION.filter((x) => x.slug !== item.slug)
              .slice(0, 3)
              .map((x) => (
                <Link href={`/inspiration/${x.slug}`} className="page-gallery__link" key={x.slug}>
                  <Image src={x.image} alt={x.alt} width={400} height={300} />
                  <span>{x.label}</span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}