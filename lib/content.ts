export const MEDIA = {
  heroPoster: "/images/hero-poster.jpg",
  heroVideo: "https://s1-ecp-packlane.s3.us-west-1.amazonaws.com/PKLN_Order_Process_Video_2.1.mp4",
  howPoster: "/images/how-it-works-poster.jpg",
  youtubeId: "HZwD5SX7a1Q",
  successPoster: "/images/success-story-poster.jpg",
} as const;

export const BRAND_LOGOS = [
  { src: "/images/brands/redbull.svg", alt: "Red Bull" },
  { src: "/images/brands/loreal.svg", alt: "L'Oreal" },
  { src: "/images/brands/hp.svg", alt: "HP" },
  { src: "/images/brands/shopify.svg", alt: "Shopify" },
  { src: "/images/brands/benefit.svg", alt: "Benefit" },
  { src: "/images/brands/seatgeek.svg", alt: "SeatGeek" },
  { src: "/images/brands/google.svg", alt: "Google" },
  { src: "/images/brands/times.svg", alt: "The New York Times" },
] as const;

export const PRODUCT_SLUGS = ["mailer", "product-box", "shipping", "econoflex"] as const;
export type ProductSlug = (typeof PRODUCT_SLUGS)[number];

export const PRODUCTS = [
  {
    slug: "mailer" as const,
    title: "קופסת מיילר",
    image: "/images/mailer-box.jpg",
    alt: "קופסת מיילר מותאמת אישית",
    description:
      "קופסת גלופן עמידה ואלגנטית, מושלמת למשלוחים. אידיאלית לקופסאות מנוי, מתנות ואריזות איקומרס.",
    linkLabel: "הכירו את קופסת המיילר ←",
  },
  {
    slug: "product-box" as const,
    title: "קופסת מוצר",
    image: "/images/product-box.jpg",
    alt: "קופסת מוצר מותאמת אישית",
    description:
      "בלטו על מדפי הקמעונאות עם קופסאות מקרטון SBS. מושלמות לאריזות יופי, תוספי תזונה ושוקולד.",
    linkLabel: "הכירו את קופסת המוצר ←",
  },
  {
    slug: "shipping" as const,
    title: "קופסת משלוח",
    image: "/images/shipping-box.jpg",
    alt: "קופסת משלוח מותאמת אישית",
    description:
      "קופסאות גלופן חזקות ועמידות במיוחד. מושלמות לפריטים גדולים או כבדים, וגם להגנה על פריטים שבירים.",
    linkLabel: "הכירו את קופסת המשלוח ←",
  },
  {
    slug: "econoflex" as const,
    title: "קופסת אקונופלקס",
    image: "/images/econoflex-box.jpg",
    alt: "קופסת משלוח אקונופלקס ידידותית לסביבה",
    description:
      "משתלמת וידידותית לסביבה. עשויה מ-100% קראפט ממוחזר, עם איכות הדפסה מרשימה. חזקה ומתאימה לכל תקציב.",
    linkLabel: "הכירו את אקונופלקס ←",
  },
] as const;

export const FEATURES = [
  { icon: "📦", title: "מינימום קטן. ללא מקסימום.", text: "בכל גודל הזמנה — האיכות הטובה ביותר במחירים תחרותיים." },
  { icon: "⚡", title: "הצעת מחיר מיידית", text: "בחרו סגנון, עצבו את הקופסה וקבלו מחיר בזמן אמת." },
  { icon: "🚀", title: "אספקה מהירה", text: "הזמנות זכאיות נשלחות תוך 10 ימי עסקים או פחות." },
] as const;

export const INSPIRATION = [
  {
    slug: "welcome-kit",
    image: "/images/inspiration-welcome-kit.png",
    alt: "קיט קבלת עובדים מעוצב",
    label: "קיט ברוכים הבאים",
  },
  {
    slug: "folding-cartons",
    image: "/images/inspiration-folding-cartons.png",
    alt: "קופסאות מוצר מודפסות",
    label: "קופסאות מוצר",
  },
  {
    slug: "shipper",
    image: "/images/inspiration-shipper.png",
    alt: "קופסת משלוח גדולה",
    label: "קופסת שילוח",
  },
  {
    slug: "corrugated",
    image: "/images/inspiration-corrugated.png",
    alt: "קופסאות גלופן מודפסות",
    label: "גלופן מודפס",
  },
  {
    slug: "food-packaging",
    image: "/images/inspiration-bread-1.jpg",
    alt: "אריזת לחם אומנותי",
    label: "אריזת מזון",
  },
  {
    slug: "bakery-brand",
    image: "/images/inspiration-bread-2.jpg",
    alt: "מגוון אריזות לחם",
    label: "מותג בית מאפה",
  },
] as const;

export type InspirationSlug = (typeof INSPIRATION)[number]["slug"];

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getInspirationBySlug(slug: string) {
  return INSPIRATION.find((i) => i.slug === slug);
}

export const PRODUCT_DETAILS: Record<
  ProductSlug,
  {
    tagline: string;
    heroSubtitle: string;
    highlights: { title: string; text: string }[];
    specs: { label: string; value: string }[];
    useCases: string[];
    gallery: string[];
  }
> = {
  mailer: {
    tagline: "אריזת מנוי ואיקומרס שמושכת את העין",
    heroSubtitle:
      "קופסת מיילר מודפסת בגלופן איכותי — קלה להרכבה, חזקה במשלוח ומושלמת לחוויית Unboxing בלתי נשכחת.",
    highlights: [
      { title: "הדפסה מלאה", text: "CMYK על כל הפאנלים — לוגו, גרפיקה וטקסט בחדות גבוהה." },
      { title: "מידות מותאמות", text: "בחרו גודל מדויק למוצר שלכם בלי להתפשר על נפח או עלות." },
      { title: "מינימום נמוך", text: "התחילו בהזמנות קטנות ובנו מלאי בהדרגה." },
    ],
    specs: [
      { label: "חומר", value: "גלופן E / B" },
      { label: "הדפסה", value: "CMYK + לכה מבריקה" },
      { label: "זמן אספקה", value: "7–14 ימי עסקים" },
      { label: "מינימום הזמנה", value: "מ-25 יחידות" },
    ],
    useCases: ["מנוי חודשי", "מתנות ללקוחות", "חנויות אונליין", "קמפיינים מוגבלים"],
    gallery: [
      "/images/mailer-box.jpg",
      "/images/mailer-box.png",
      "/images/mailer-detail-2.jpg",
      "/images/mailer-detail-3.jpg",
      "/images/inspiration-welcome-kit.png",
    ],
  },
  "product-box": {
    tagline: "בליטה על המדף עם קופסת מוצר פרימיום",
    heroSubtitle:
      "מקרטון SBS חלק לתחושת יוקרה — אידיאלי ליופי, מזון פרימיום, תוספים ומוצרי קמעונאות.",
    highlights: [
      { title: "משטח חלק", text: "הדפסה חדה וצבעים עשירים על מקרטון לבן איכותי." },
      { title: "עיצוב גמיש", text: "חלונות, הטבעות וגימורים מיוחדים לפי צורך." },
      { title: "מותג חזק", text: "הקופסה היא חלק מהמוצר — לא רק עטיפה." },
    ],
    specs: [
      { label: "חומר", value: "SBS מצופה" },
      { label: "הדפסה", value: "CMYK + Spot אופציונלי" },
      { label: "זמן אספקה", value: "10–18 ימי עסקים" },
      { label: "מינימום הזמנה", value: "מ-50 יחידות" },
    ],
    useCases: ["קוסמטיקה", "שוקולד וממתקים", "תוספי תזונה", "מוצרי טיפוח"],
    gallery: [
      "/images/product-box.jpg",
      "/images/product-box.png",
      "/images/product-box-detail-2.jpg",
      "/images/product-box-detail-3.jpg",
      "/images/inspiration-folding-cartons.png",
    ],
  },
  shipping: {
    tagline: "הגנה מקסימלית למשלוחים כבדים ושבירים",
    heroSubtitle:
      "קופסת משלוח מחוזקת בגלופן כפול — עמידות גבוהה, הדפסה מלאה ומראה מקצועי בכל נקודת מגע.",
    highlights: [
      { title: "עמידות", text: "מבנה מחוזק לפריטים כבדים ולמסלולי שילוח ארוכים." },
      { title: "הגנה", text: "מתאים לזכוכית, אלקטרוניקה ומוצרים רגישים." },
      { title: "מיתוג", text: "הלוגו שלכם על כל צד — גם בדרך ללקוח." },
    ],
    specs: [
      { label: "חומר", value: "גלופן BC / EB" },
      { label: "הדפסה", value: "CMYK חיצוני" },
      { label: "זמן אספקה", value: "8–15 ימי עסקים" },
      { label: "מינימום הזמנה", value: "מ-30 יחידות" },
    ],
    useCases: ["איקומרס", "ציוד טכני", "משלוח B2B", "מוצרים שבירים"],
    gallery: [
      "/images/shipping-box.jpg",
      "/images/shipping-box.png",
      "/images/shipping-detail-2.jpg",
      "/images/shipping-detail-3.jpg",
      "/images/inspiration-shipper.png",
    ],
  },
  econoflex: {
    tagline: "מיתוג ירוק במחיר חכם",
    heroSubtitle:
      "אקונופלקס — קראפט ממוחזר, הדפסה איכותית ועלות נמוכה. הפתרון המושלם לסטארטאפים ולמותגים צומחים.",
    highlights: [
      { title: "ידידותי לסביבה", text: "100% קראפט ממוחזר — מסר מותגי ברור ללקוחות." },
      { title: "משתלם", text: "איכות הדפסה גבוהה בלי לשבור את התקציב." },
      { title: "גמיש", text: "מתאים למגוון מידות ולקמפיינים מהירים." },
    ],
    specs: [
      { label: "חומר", value: "קראפט ממוחזר" },
      { label: "הדפסה", value: "CMYK על קראפט" },
      { label: "זמן אספקה", value: "6–12 ימי עסקים" },
      { label: "מינימום הזמנה", value: "מ-20 יחידות" },
    ],
    useCases: ["סטארטאפים", "מותגי D2C", "משלוחי מזון", "קמפיינים עונתיים"],
    gallery: [
      "/images/econoflex-box.jpg",
      "/images/econoflex-box.png",
      "/images/econoflex-detail-2.jpg",
      "/images/econoflex-detail-3.jpg",
      "/images/inspiration-corrugated.png",
    ],
  },
};

export const INSPIRATION_DETAILS: Record<
  InspirationSlug,
  {
    intro: string;
    story: string;
    tips: string[];
    relatedProduct: ProductSlug;
  }
> = {
  "welcome-kit": {
    intro: "קיט קבלת פנים מעוצב יוצר רושם ראשוני חזק לעובדים ולשותפים.",
    story:
      "שילוב של קופסת מיילר מודפסת, חומרים פנימיים מסודרים ומיתוג עקבי הופך כל חבילה לאירוע. מותגים טכנולוגיים וסוכנויות משתמשים בקיטים כדי להעביר ערכים מהיום הראשון.",
    tips: ["הדגישו לוגו על המכסה", "הוסיפו הדפסה פנימית עם מסר ברכה", "בחרו מידה שמתאימה לתוכן בלי ריק"],
    relatedProduct: "mailer",
  },
  "folding-cartons": {
    intro: "קופסאות מוצר מקופלות מעניקות מראה פרימיום על מדפי הקמעונאות.",
    story:
      "מבנה נקי, קצוות חדים והדפסה חלקה — אידיאלי למוצרי יופי ומזון יוקרתי. הלקוח מרגיש את האיכות עוד לפני שפותח את הקופסה.",
    tips: ["השתמשו בצבעי מותג בולטים", "שקלו חלון שקוף לחשיפת המוצר", "התאימו גימור מט או מבריק"],
    relatedProduct: "product-box",
  },
  shipper: {
    intro: "קופסאות שילוח גדולות עם מיתוג מלא לאורך שרשרת האספקה.",
    story:
      "מותגים ששולחים ציוד, טקסטיל או מארזים משפחתיים בוחרים בקופסת שילוח מחוזקת. ההדפסה על הגלופן הופכת את המשלוח לשגריר מותג נייד.",
    tips: ["בדקו עמידות ללחות", "תכננו פנים עם מחיצות", "הדפיסו הוראות פתיחה בצד"],
    relatedProduct: "shipping",
  },
  corrugated: {
    intro: "גלופן מודפס משלב חוזק מבני עם גמישות עיצובית.",
    story:
      "מותגי איקומרס ו-B2B משתמשים בגלופן להזמנות חוזרות — אותה זהות ויזואלית בכל משלוח, עם עלות יחידה משתלמת בכמויות.",
    tips: ["שלבו קראפט טבעי עם דיו כהה", "הדגישו קווי גזירה ברורים", "בחרו עובי לפי משקל המוצר"],
    relatedProduct: "shipping",
  },
  "food-packaging": {
    intro: "אריזות מזון ששומרות על טריות ומספרות סיפור אומנותי.",
    story:
      "בתי מאפה ומותגי מזון artisan משדרגים את חוויית הלקוח עם קופסאות מותאמות. הדפסה על קראפט או לבן יוצרת תחושת טריות ואמינות.",
    tips: ["ציינו אלרגנים בפאנל פנימי", "השתמשו בציפוי מתאים למגע מזון", "תכננו פתיחה נוחה בדרך"],
    relatedProduct: "econoflex",
  },
  "bakery-brand": {
    intro: "מותג בית מאפה שלם — מקו הריח ועד הקופסה ביד הלקוח.",
    story:
      "סדרת עיצובים אחידה על מגוון מידות יוצרת זיהוי מיידי. לקוחות מצלמים את החבילה ומשתפים — אריזה הופכת לשיווק אורגני.",
    tips: ["שמרו על פלטת צבעים חמה", "הדפיסו סיפור המותג בפנים", "התאימו מידות לסוגי מוצרים שונים"],
    relatedProduct: "mailer",
  },
};

export const BENEFITS = [
  { title: "מותגים מבריקים ראויים לקופסאות מבריקות", text: "הדפסה ב-CMYK מלאה עם הציוד המתקדם ביותר." },
  { title: "מידות לכל מוצר", text: "אל תסתפקו במידות סטנדרטיות — התאימו את הגודל בדיוק למוצר שלכם." },
  { title: "איכות ללא פשרות", text: "חומרים מעולים ותהליך ייצור מדויק — הרכבה קלה תוך שניות." },
  { title: "בחרו חומר", text: "מקרטון דק ועד גלופן עבה — לבן בהיר או קראפט טבעי." },
] as const;

export const FAQ_ITEMS = [
  { q: "האם אפשר לקבל הצעת מחיר מיידית?", a: "כן. בחרו גודל, חומר וכמות בכלי העיצוב התלת-ממדי שלנו וקבלו הצעת מחיר מיידית. בזמן העלאת עיצובים, הוספת טקסט או צביעת רקע — המחיר מתעדכן בזמן אמת." },
  { q: "אילו מוצרי אריזה אפשר להזמין?", a: "אנו מציעים קופסאות משלוח, קופסאות מיילר וקופסאות מוצר — במידות סטנדרטיות ומותאמות אישית, עם מינימום הזמנה נמוך. קופסאות המיילר והמשלוח מתאימות לשליחה בדואר, וקופסאות המוצר מיועדות לתצוגה." },
  { q: "מה אם אני מעצב ב-Adobe Illustrator?", a: "העלו את הקובץ שלכם בכלי העלאת Dieline וקבלו הצעת מחיר בהקדם. ניתן גם לשלוח את הקובץ לצוות התמיכה. אם אין עדיין עיצוב, קבלו הערכת מחיר על ידי צביעת פאנלים בכלי העיצוב התלת-ממדי." },
  { q: "איך עובד כלי העיצוב התלת-ממדי?", a: "העלו לוגו, תמונות או טקסט, התאימו מפרטים וקבלו מחיר בזמן אמת. לאחר סיום העיצוב — עברו לתשלום, שמרו לשלב מאוחר יותר, או שתפו עם עמיתים." },
  { q: "מה זמן האספקה?", a: "אספקה סטנדרטית: כ-10 ימי עסקים. אספקה מהירה: 7 ימי עסקים. זמני המשלוח אינם כוללים זמן תחבורה (1–7 ימי עסקים). להזמנות דחופות מומלץ לבחור אספקה מהירה ומשלוח מואץ." },
  { q: "האם אקבל אישור לפני הדפסה?", a: "כן. לאחר התשלום, צוות ה-Prepress בודק את העיצוב ושולח הוכחה דיגיטלית תוך 24 שעות. ניתן לבקש שינויים ישירות דרך דף ההוכחה." },
  { q: "האם אפשר להדפיס בפנים הקופסה?", a: "כן! ניתן להדפיס בפנים כל קופסאות הגלופן — מיילר, משלוח ו-Tuck Top. קופסאות מוצר מוגבלות להדפסה חיצונית בלבד. ניתן לעצב את הפנים בכלי העיצוב המקוון." },
  { q: "מה משפיע על המחיר?", a: "חמישה גורמים עיקריים: מידות, סגנון קופסה, כיסוי דיו, חומר וכמות. הזמנות מעל 5,000 יחידות זכאיות להנחות כמות. צוות התמיכה שמח לעזור בכל שאלה." },
] as const;
