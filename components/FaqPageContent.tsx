import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FAQ_ITEMS } from "@/lib/content";

export function FaqPageContent() {
  return (
    <>
      <PageHero
        title="שאלות נפוצות"
        subtitle="תשובות על הזמנה, עיצוב, חומרים וזמני אספקה. לא מצאתם? אנחנו בטופס הצעת המחיר."
        image="/images/inspiration-corrugated.png"
        primaryCta={{ href: "/quote", label: "צרו קשר" }}
      />
      <section className="faq faq--page">
        <div className="container">
          <div className="faq__list" role="list">
            {FAQ_ITEMS.map((item) => (
              <details className="faq__item reveal" key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p className="faq-page__more reveal">
            עדיין יש שאלה? <Link href="/help">מרכז העזרה</Link> או <Link href="/contact">צור קשר</Link>.
          </p>
        </div>
      </section>
    </>
  );
}