import Image from "next/image";
import Link from "next/link";
import {
  BENEFITS,
  BRAND_LOGOS,
  FAQ_ITEMS,
  FEATURES,
  INSPIRATION,
  MEDIA,
  PRODUCTS,
} from "@/lib/content";
import { QuoteForm } from "@/components/QuoteForm";

export function HomePage() {
  return (
    <>
      <section className="hero" id="hero">
        <div className="hero__media">
          <video
            className="hero__video"
            autoPlay
            muted
            loop
            playsInline
            poster={MEDIA.heroPoster}
          >
            <source src={MEDIA.heroVideo} type="video/mp4" />
          </video>
          <Image
            className="hero__poster"
            src={MEDIA.heroPoster}
            alt="אריזות מותאמות אישית מעוצבות"
            width={1920}
            height={1080}
            priority
          />
          <div className="hero__overlay" />
        </div>
        <div className="container hero__content">
          <h1 className="hero__title">צרו אריזות וקופסאות מותאמות אישית</h1>
          <p className="hero__subtitle">
            אריזות מותאמות הופכות את המותג שלכם לחוויה שלמה — עם התאמה מלאה, הצעת מחיר מיידית וזמני אספקה מהירים.
          </p>
          <Link href="/products" className="btn btn--primary btn--lg">בחרו את סגנון האריזה</Link>
        </div>
      </section>

      <section className="brands" aria-label="מותגים שסומכים עלינו">
        <div className="container">
          <p className="brands__label">מותגים שסומכים עלינו — מעל 25,000 עסקים</p>
          <div className="brands__logos">
            {BRAND_LOGOS.map((logo) => (
              <img key={logo.src} src={logo.src} alt={logo.alt} loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <section className="products" id="products">
        <div className="container">
          <h2 className="section-title">בחרו את סגנון האריזה המותאמת שלכם</h2>
          <div className="products__grid">
            {PRODUCTS.map((product) => (
              <article className="product-card" key={product.title}>
                <Link href={`/products/${product.slug}`} className="product-card__image-link">
                  <Image src={product.image} alt={product.alt} width={330} height={330} loading="lazy" />
                </Link>
                <div className="product-card__body">
                  <h3 className="product-card__title">
                    <Link href={`/products/${product.slug}`}>{product.title}</Link>
                  </h3>
                  <p className="product-card__desc">{product.description}</p>
                  <Link href={`/products/${product.slug}`} className="product-card__link">{product.linkLabel}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="how-it-works" id="how-it-works">
        <div className="container how-it-works__grid">
          <div className="how-it-works__content">
            <h2 className="section-title">איך זה עובד</h2>
            <p className="how-it-works__text">
              בחרו סגנון אריזה, כמות וגודל — מותאם אישית או סטנדרטי — והתחילו לעצב. הוסיפו תמונות, טקסט וצבעים בהתאם למותג שלכם.
              בזמן העיצוב תקבלו הצעת מחיר מיידית, כך שתדעו בדיוק כמה תשלמו.
            </p>
            <div className="how-it-works__actions">
              <Link href="/how-it-works" className="btn btn--outline">
                כל השלבים
              </Link>
              <Link href="/design" className="btn btn--primary">התחילו עכשיו</Link>
            </div>
            <div className="features-row">
              {FEATURES.map((feature) => (
                <div className="feature-mini" key={feature.title}>
                  <div className="feature-mini__icon" aria-hidden="true">{feature.icon}</div>
                  <h4>{feature.title}</h4>
                  <p>{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="how-it-works__video">
            <div className="video-wrapper">
              <video controls autoPlay muted loop playsInline poster={MEDIA.howPoster} preload="metadata">
                <source src={MEDIA.heroVideo} type="video/mp4" />
                הדפדפן שלכם אינו תומך בווידאו.
              </video>
            </div>
          </div>
        </div>
      </section>

      <section className="success-story">
        <div className="container success-story__grid">
          <div className="success-story__media">
            <div
              className="video-wrapper video-wrapper--youtube"
              style={{
                backgroundImage: `url('${MEDIA.successPoster}')`,
                backgroundSize: "cover",
              }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${MEDIA.youtubeId}?rel=0&modestbranding=1`}
                title="סיפור הצלחה — Father Time Bread ואריזות מותאמות"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
          <div className="success-story__content">
            <span className="eyebrow">סיפור הצלחה</span>
            <h2 className="section-title">איך להצליח עם אריזות מותאמות</h2>
            <p>
              צפו כיצד עסקי מזון משדרגים את חוויית ה-Unboxing שלהם — לחם טרי שנשלח ישירות ללקוחות בקופסאות מודפסות בהתאמה אישית.
              אריזה יפה היא לא רק עטיפה — היא חלק מהמוצר.
            </p>
            <div className="success-story__images">
              <Image src="/images/inspiration-bread-1.jpg" alt="אריזת לחם מותאמת אישית" width={400} height={300} loading="lazy" />
              <Image src="/images/inspiration-bread-2.jpg" alt="קופסת משלוח מעוצבת" width={400} height={300} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="inspiration" id="inspiration">
        <div className="container">
          <h2 className="section-title">עיצובי קופסאות שמעוררים השראה</h2>
          <p className="section-subtitle">
            אנחנו כאן לעזור עם פתרונות אריזה לכל סוג עסק — בין אם אתם מעצבים אריזת קמעונאות עם הלוגו שלכם
            או קופסאות גלופן לאיקומרס, תמצאו כאן השראה לעיצוב האריזה המושלם.
          </p>
          <div className="inspiration__grid">
            {INSPIRATION.map((item) => (
              <Link href={`/inspiration/${item.slug}`} className="inspiration__item" key={item.image}>
                <Image src={item.image} alt={item.alt} width={600} height={450} loading="lazy" />
                <div className="inspiration__overlay">
                  <span>{item.label}</span>
                  <span className="inspiration__cta">למידע נוסף</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="more-than">
        <div className="container more-than__grid">
          <div className="more-than__content">
            <h2 className="section-title">יותר מסתם אריזה יפה</h2>
            <p>
              כל קופסה שאנחנו יוצרים מותאמת אישית — מבפנים ומבחוץ, עם הלקוחות שלכם בראש סדר העדיפויות.
              צרו חוויית Unboxing בלתי נשכחת — בדואר או על המדף.
            </p>
            <p>
              המוצרים שלכם ראויים לאריזות מחומרים ברי קיימא, איכות הדפסה מושלמת ועיצוב מדויק.
              צרו אריזה שמרשימה — ללא קשר לתעשייה או לגודל העסק.
            </p>
            <Link href="/quality" className="btn btn--outline">גלה מה הופך את הקופסאות שלנו למיוחדות</Link>
          </div>
          <div className="more-than__media">
            <Image
              src={MEDIA.howPoster}
              alt="אריזות מותאמות אישית באיכות פרימיום"
              width={800}
              height={600}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="benefits-strip" aria-label="יתרונות">
        <div className="container benefits-strip__grid">
          {BENEFITS.map((benefit) => (
            <div className="benefit-block" key={benefit.title}>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="container">
          <h2 className="section-title">שאלות נפוצות</h2>
          <p className="section-subtitle">
            תשובות לשאלות נפוצות על יצירת קופסאות מותאמות. לכל השאלות —
            <Link href="/faq"> דף השאלות הנפוצות</Link>. לכל שאלה נוספת —
            <Link href="/quote"> צרו קשר</Link>.
          </p>
          <div className="faq__list" role="list">
            {FAQ_ITEMS.map((item) => (
              <details className="faq__item" key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="quote-cta" id="quote">
        <div className="container quote-cta__inner">
          <div className="quote-cta__text">
            <h2>בקשו הצעת מחיר</h2>
            <p>קבלו הצעת מחיר מותאמת לקופסאות ואריזות שלכם.</p>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
