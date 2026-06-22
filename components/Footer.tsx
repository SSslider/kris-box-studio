import Link from "next/link";
import { Logo } from "@/components/Logo";
import { FOOTER_COLUMNS, SOCIAL_LINKS } from "@/lib/pages";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo footer />
          <p>אריזות מותאמות אישית וקופסאות מעוצבות — איכות, מחיר ומשלוח מהיר.</p>
        </div>
        {FOOTER_COLUMNS.map((column) => (
          <div className="footer__links" key={column.title}>
            <h4>{column.title}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="footer__links">
          <h4>עקבו אחרינו</h4>
          <div className="footer__social">
            {SOCIAL_LINKS.map((social) => (
              <Link key={social.label} href={social.href} aria-label={social.aria}>
                {social.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <p className="footer__owner">
          בעלת העסק: <strong>קריס רז</strong>
        </p>
        <p>© 2026 אריזון. כל הזכויות שמורות. אתר הדגמה בהשראת Packlane.</p>
      </div>
    </footer>
  );
}