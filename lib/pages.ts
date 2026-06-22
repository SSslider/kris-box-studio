import type { Metadata } from "next";

export const MAIN_NAV = [
  { href: "/products", label: "סוגי אריזה" },
  { href: "/how-it-works", label: "איך זה עובד" },
  { href: "/inspiration", label: "השראה" },
  { href: "/faq", label: "שאלות נפוצות" },
  { href: "/quote", label: "הצעת מחיר", cta: true as const },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "מוצרים",
    links: [
      { href: "/products", label: "כל האריזות" },
      { href: "/products/mailer", label: "קופסת מיילר" },
      { href: "/products/product-box", label: "קופסת מוצר" },
      { href: "/products/shipping", label: "קופסת משלוח" },
      { href: "/products/econoflex", label: "אקונופלקס" },
    ],
  },
  {
    title: "חברה",
    links: [
      { href: "/about", label: "אודות" },
      { href: "/blog", label: "בלוג" },
      { href: "/careers", label: "קריירה" },
      { href: "/contact", label: "צור קשר" },
    ],
  },
  {
    title: "עזרה",
    links: [
      { href: "/help", label: "מרכז עזרה" },
      { href: "/faq", label: "שאלות נפוצות" },
      { href: "/privacy", label: "פרטיות" },
      { href: "/terms", label: "תנאי שימוש" },
    ],
  },
] as const;

export const SOCIAL_LINKS = [
  { href: "/contact", label: "IG", aria: "אינסטגרם — צרו קשר" },
  { href: "/contact", label: "FB", aria: "פייסבוק — צרו קשר" },
  { href: "/contact", label: "IN", aria: "לינקדאין — צרו קשר" },
] as const;

export type StaticPageKey =
  | "about"
  | "blog"
  | "careers"
  | "contact"
  | "help"
  | "privacy"
  | "terms"
  | "quality"
  | "design";

export const STATIC_PAGES: Record<
  StaticPageKey,
  {
    title: string;
    description: string;
    heroImage: string;
    eyebrow?: string;
    sections: { heading: string; body: string }[];
    cta?: { label: string; href: string };
  }
> = {
  about: {
    title: "אודות אריזון",
    description: "מי אנחנו, מה אנחנו מאמינים ואיך אנחנו עוזרים למותגים לבלוט באריזה.",
    heroImage: "/images/hero-poster.jpg",
    eyebrow: "הסיפור שלנו",
    sections: [
      {
        heading: "אריזה כחוויה, לא כעלות",
        body: "אריזון נולדה מתוך אמונה שכל מותג — קטן או גדול — ראוי לאריזה שמספרת סיפור. אנחנו משלבים ייצור מקצועי, עיצוב גמיש והצעות מחיר שקופות כדי שתוכלו להתמקד במוצר.",
      },
      {
        heading: "טכנולוגיה ואנושיות",
        body: "כלי העיצוב וההצעות המיידיות שלנו חוסכים זמן, אבל מאחורי כל הזמנה עומד צוות Prepress שבודק קבצים, מידות וחומרים. השילוב נותן לכם מהירות בלי לוותר על איכות.",
      },
      {
        heading: "קיימות בפרקטיקה",
        body: "אנחנו מציעים קראפט ממוחזר, הדפסה יעילה ומינימום הזמנה נמוך — כדי להפחית בזבוז ולהתאים את הייצור לצמיחה שלכם.",
      },
    ],
    cta: { label: "התחילו לעצב", href: "/design" },
  },
  blog: {
    title: "בלוג אריזון",
    description: "טיפים לעיצוב אריזה, מגמות Unboxing וסיפורי מותגים.",
    heroImage: "/images/inspiration-folding-cartons.png",
    eyebrow: "תובנות",
    sections: [
      {
        heading: "5 עקרונות ל-Unboxing בלתי נשכח",
        body: "פתיחה נוחה, הדפסה פנימית, מסר אישי ועקביות צבעים — ארבעה מרכיבים שהופכים חבילה רגילה לרגע שמצטלם ומשותף.",
      },
      {
        heading: "מתי לבחור קראפט ומתי לבחור לבן",
        body: "קראפט מעביר אות ידידותי לסביבה ואותנטיות; מקרטון לבן מתאים להדפסה צבעונית ולמוצרי פרימיום. ההחלטה תלויה במוצר, בקהל ובתקציב.",
      },
      {
        heading: "מיתוג עקבי בין קמעונאות לאיקומרס",
        body: "אותה שפה גרפית על קופסת מוצר ועל קופסת משלוח בונה זיהוי מיידי — הלקוח יודע שזה אתם גם בדואר וגם על המדף.",
      },
    ],
    cta: { label: "גלו השראה", href: "/inspiration" },
  },
  careers: {
    title: "קריירה באריזון",
    description: "הצטרפו לצוות שמשנה את פני האריזה המותאמת בישראל.",
    heroImage: "/images/how-it-works-poster.jpg",
    eyebrow: "אנשים",
    sections: [
      {
        heading: "איך אנחנו עובדים",
        body: "צוותים קטנים, אחריות גדולה ותרבות של בעלות על התוצאה. אנחנו מחפשים אנשים שאוהבים מוצר, עיצוב ושירות לקוחות.",
      },
      {
        heading: "תחומים פתוחים",
        body: "תמיד שמחים לשמוע ממעצבי Prepress, מנהלי לקוחות, מפתחים ואנשי תפעול. גם אם אין משרה מדויקת — שלחו קורות חיים.",
      },
      {
        heading: "מה אנחנו מציעים",
        body: "סביבה יצירתית, למידה מתמשכת, גמישות היברידית ופרויקטים עם מותגים מגוונים מכל הענפים.",
      },
    ],
    cta: { label: "דברו איתנו", href: "/contact" },
  },
  contact: {
    title: "צור קשר",
    description: "שאלות, הזמנות גדולות או ייעוץ חומרים — אנחנו כאן.",
    heroImage: "/images/success-story-poster.jpg",
    eyebrow: "שירות",
    sections: [
      {
        heading: "שעות מענה",
        body: "ימים א׳–ה׳, 09:00–18:00. מענה לפניות דחופות בנושא ייצור בתיאום מראש.",
      },
      {
        heading: "דוא״ל וטלפון",
        body: "hello@arizon-pack.demo · 03-555-0199 (מספר הדגמה). לפרויקטים גדולים מומלץ לצרף מידות וכמויות בטופס הצעת המחיר.",
      },
      {
        heading: "רשתות חברתיות",
        body: "עקבו אחרינו לאחר עדכון בערוצים הרשמיים — בינתיים כל פנייה דרך טופס הצעת המחיר או דוא״ל מגיעה ישירות לצוות.",
      },
    ],
    cta: { label: "בקשו הצעת מחיר", href: "/quote" },
  },
  help: {
    title: "מרכז עזרה",
    description: "מדריכים מהירים להזמנה, עיצוב קבצים ומשלוחים.",
    heroImage: "/images/inspiration-shipper.png",
    eyebrow: "עזרה",
    sections: [
      {
        heading: "התחלת הזמנה",
        body: "בחרו סוג אריזה, הגדירו מידות וכמות, העלו עיצון או עצבו בכלי המקוון — ותקבלו מחיר מיידי לפני האישור.",
      },
      {
        heading: "הכנת קבצים",
        body: "השתמשו בקווי גזירה (Dieline) שאנחנו מספקים, השאירו שוליים להדפסה והמריצו PDF באיכות גבוהה. צוות Prepress יחזור אליכם אם נדרש תיקון.",
      },
      {
        heading: "מעקב משלוח",
        body: "לאחר ייצור תקבלו עדכון עם מספר מעקב. זמני אספקה תלויים בסוג האריזה ובכמות — פירוט מלא בשאלות הנפוצות.",
      },
    ],
    cta: { label: "לשאלות נפוצות", href: "/faq" },
  },
  privacy: {
    title: "מדיניות פרטיות",
    description: "כיצד אנחנו אוספים, משתמשים ושומרים על המידע שלכם.",
    heroImage: "/images/inspiration-corrugated.png",
    sections: [
      {
        heading: "מידע שאנחנו אוספים",
        body: "פרטי קשר מהטפסים, פרטי הזמנה וקבצי עיצון — רק לצורך מתן שירות, הצעות מחיר וייצור.",
      },
      {
        heading: "שימוש במידע",
        body: "לא מוכרים מידע לצדדים שלישיים. נתונים משמשים לתמיכה, שיפור השירות ועמידה בדרישות חוק רלוונטיות.",
      },
      {
        heading: "זכויותיכם",
        body: "ניתן לבקש עדכון או מחיקת פרטים על ידי פנייה לכתובת הדוא״ל שלנו. אנחנו שומרים מידע רק כל עוד נדרש לשירות או לחובות משפטיות.",
      },
    ],
  },
  terms: {
    title: "תנאי שימוש",
    description: "תנאים כלליים לשימוש באתר ובשירותי אריזון.",
    heroImage: "/images/mailer-box.jpg",
    sections: [
      {
        heading: "שימוש באתר",
        body: "האתר מיועד לקבלת מידע והזמנות עסקיות. תוכן להמחשה — מחירים וזמנים סופיים מאושרים בהצעה חתומה.",
      },
      {
        heading: "קניין רוחני",
        body: "עיצובים שאתם מעלים נשארים בבעלותכם. תבניות האתר, הטקסטים והמותג אריזון שייכים לבעלי האתר.",
      },
      {
        heading: "אחריות",
        body: "אנחנו פועלים לייצור מדויק לפי האישורים שלכם. שינויים לאחר אישור סופי כפופים לבדיקה מחדש ולעלויות נוספות אם יידרשו.",
      },
    ],
  },
  quality: {
    title: "מה הופך את הקופסאות שלנו למיוחדות",
    description: "איכות חומרים, דיוק ייצור והדפסה שמבליטה את המותג.",
    heroImage: "/images/how-it-works-poster.jpg",
    eyebrow: "איכות",
    sections: [
      {
        heading: "חומרים שנבחרים בקפידה",
        body: "גלופן, SBS וקראפט ממוחזר — כל חומר נבדק לעמידות, להדפסה ולחוויית פתיחה.",
      },
      {
        heading: "בקרת איכות",
        body: "בדיקת צבע, גזירה והרכבה לפני משלוח. דגימות זמינות בפרויקטים גדולים לפי תיאום.",
      },
      {
        heading: "הדפסה שמדברת",
        body: "ציוד CMYK מודרני, לכות מגוונות וגימורים — כדי שהלוגו שלכם ייראה זהה בכל הזמנה.",
      },
    ],
    cta: { label: "בחרו אריזה", href: "/products" },
  },
  design: {
    title: "התחילו לעצב את האריזה",
    description: "תהליך פשוט — בחירת סגנון, עיצוב והצעת מחיר מיידית.",
    heroImage: "/images/hero-poster.jpg",
    eyebrow: "עיצוב",
    sections: [
      {
        heading: "שלב 1 — בחרו סוג ומידה",
        body: "מיילר, מוצר, משלוח או אקונופלקס. הגדירו מידות מותאמות או בחרו מתבנית.",
      },
      {
        heading: "שלב 2 — עיצוב",
        body: "העלו קובץ מוכן או השתמשו בכלי המקוון להוספת לוגו, טקסט ורקעים. המחיר מתעדכן בזמן אמת.",
      },
      {
        heading: "שלב 3 — אישור וייצור",
        body: "אחרי אישור Prepress מתחיל הייצור. תקבלו עדכון כשההזמנה יוצאת לדרך.",
      },
    ],
    cta: { label: "בקשו הצעת מחיר", href: "/quote" },
  },
};

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title: `${title} | אריזון`,
    description,
  };
}