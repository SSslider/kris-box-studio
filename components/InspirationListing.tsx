import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { INSPIRATION } from "@/lib/content";

export function InspirationListing() {
  return (
    <>
      <PageHero
        title="עיצובי קופסאות שמעוררים השראה"
        subtitle="דוגמאות אמיתיות לפי תעשייה — לחצו לדף מלא עם סיפור, טיפים וקישור למוצר המתאים."
        image="/images/inspiration-bread-2.jpg"
        primaryCta={{ href: "/products", label: "בחרו אריזה" }}
      />
      <section className="inspiration inspiration--page">
        <div className="container">
          <div className="inspiration__grid">
            {INSPIRATION.map((item) => (
              <Link href={`/inspiration/${item.slug}`} className="inspiration__item reveal" key={item.slug}>
                <Image src={item.image} alt={item.alt} width={600} height={450} />
                <div className="inspiration__overlay">
                  <span>{item.label}</span>
                  <span className="inspiration__cta">למידע נוסף</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}