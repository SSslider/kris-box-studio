import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FEATURES, MEDIA } from "@/lib/content";

const STEPS = [
  {
    title: "בוחרים סגנון",
    text: "מיילר, מוצר, משלוח או אקונופלקס — מידה מותאמת או סטנדרטית.",
    image: "/images/mailer-box.jpg",
  },
  {
    title: "מעצבים ומקבלים מחיר",
    text: "מוסיפים לוגו, צבעים וטקסט. המחיר מתעדכן בזמן אמת.",
    image: "/images/product-box.jpg",
  },
  {
    title: "מאשרים ומייצרים",
    text: "צוות Prepress בודק, הייצור מתחיל ואתם מקבלים עדכון משלוח.",
    image: "/images/shipping-box.jpg",
  },
] as const;

export function HowItWorksPageContent() {
  return (
    <>
      <PageHero
        title="איך זה עובד"
        subtitle="משלב הבחירה ועד החבילה אצל הלקוח — תהליך שקוף, מהיר וממותג."
        image={MEDIA.howPoster}
        primaryCta={{ href: "/design", label: "התחילו עכשיו" }}
        secondaryCta={{ href: "/products", label: "סוגי אריזה" }}
      />

      <section className="steps-band">
        <div className="container steps-band__grid">
          {STEPS.map((step, i) => (
            <article className="step-card" key={step.title}>
              <div className="step-card__media">
                <Image src={step.image} alt="" width={320} height={240} />
              </div>
              <span className="step-card__index">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="how-it-works how-it-works--page">
        <div className="container how-it-works__grid">
          <div className="how-it-works__content reveal">
            <h2 className="section-title">צפו בתהליך</h2>
            <p className="how-it-works__text">
              סרטון קצר על בחירת אריזה, עיצוב והזמנה — אותו תהליך שתעברו גם באתר.
            </p>
            <div className="features-row">
              {FEATURES.map((feature) => (
                <div className="feature-mini" key={feature.title}>
                  <div className="feature-mini__icon" aria-hidden="true">
                    {feature.icon}
                  </div>
                  <h4>{feature.title}</h4>
                  <p>{feature.text}</p>
                </div>
              ))}
            </div>
            <Link href="/quote" className="btn btn--primary">
              קבלו הצעת מחיר
            </Link>
          </div>
          <div className="how-it-works__video reveal">
            <div className="video-wrapper">
              <video controls muted playsInline poster={MEDIA.howPoster} preload="metadata">
                <source src={MEDIA.heroVideo} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}