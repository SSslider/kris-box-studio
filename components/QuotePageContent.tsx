import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";

export function QuotePageContent() {
  return (
    <>
      <PageHero
        title="בקשו הצעת מחיר"
        subtitle="מלאו פרטים ונחזור אליכם עם הצעה מותאמת — או התחילו מדף המוצר לפרטים מלאים."
        image="/images/success-story-poster.jpg"
        eyebrow="ייעוץ חינם"
      />
      <section className="quote-cta quote-cta--page">
        <div className="container quote-cta__inner">
          <div className="quote-cta__text reveal">
            <h2>פרטי הפרויקט</h2>
            <p>סוג אריזה, כמות משוערת ומידות — ככל שתפרטו יותר, כך ההצעה מדויקת יותר.</p>
          </div>
          <div className="reveal">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}