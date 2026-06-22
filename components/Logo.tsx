import Link from "next/link";

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" className={`logo${footer ? " logo--footer" : ""}`} aria-label="אריזון — דף הבית">
      <svg className="logo__icon" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="2" y="8" width="28" height="20" rx="2" fill="currentColor" opacity="0.15" />
        <path d="M2 12 L16 6 L30 12" stroke="currentColor" strokeWidth="2" fill="none" />
        <rect x="6" y="14" width="20" height="12" rx="1" fill="currentColor" />
      </svg>
      <span className="logo__text">אריזון</span>
    </Link>
  );
}
