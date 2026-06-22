import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <SiteShell>
      <PageHero
        title="הדף לא נמצא"
        subtitle="הקישור שבחרתם לא מוביל לדף קיים. אפשר לחזור אחורה, לעבור לדף הבית או לבחור יעד אחר."
        image="/images/hero-poster.jpg"
        primaryCta={{ href: "/", label: "חזרה לדף הבית" }}
        secondaryCta={{ href: "/products", label: "כל המוצרים" }}
      />
      <section className="page-section">
        <div className="container" style={{ textAlign: "center", paddingBottom: "3rem" }}>
          <p className="page-lead">
            השתמשו בלחצן «חזרה» למעלה, או עברו ל
            <Link href="/products"> קטלוג המוצרים</Link>, <Link href="/inspiration"> גלריית ההשראה</Link> או{" "}
            <Link href="/faq">שאלות נפוצות</Link>.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
