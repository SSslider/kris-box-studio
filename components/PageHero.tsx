import Image from "next/image";
import Link from "next/link";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  image: string;
  eyebrow?: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
};

export function PageHero({
  title,
  subtitle,
  image,
  eyebrow,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero__media">
        <Image src={image} alt="" fill priority className="page-hero__img" sizes="100vw" />
        <div className="page-hero__overlay" />
      </div>
      <div className="container page-hero__content reveal">
        {eyebrow ? <span className="eyebrow page-hero__eyebrow">{eyebrow}</span> : null}
        <h1 className="page-hero__title">{title}</h1>
        {subtitle ? <p className="page-hero__subtitle">{subtitle}</p> : null}
        {(primaryCta || secondaryCta) && (
          <div className="page-hero__actions">
            {primaryCta ? (
              <Link href={primaryCta.href} className="btn btn--primary btn--lg">
                {primaryCta.label}
              </Link>
            ) : null}
            {secondaryCta ? (
              <Link href={secondaryCta.href} className="btn btn--outline btn--lg page-hero__btn-outline">
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}