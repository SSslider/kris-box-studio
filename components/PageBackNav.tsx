"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

function parentPath(pathname: string): string | null {
  if (!pathname || pathname === "/") return null;
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length <= 1) return "/";
  parts.pop();
  return `/${parts.join("/")}`;
}

export function PageBackNav() {
  const pathname = usePathname();
  const router = useRouter();

  if (!pathname || pathname === "/") return null;

  const parent = parentPath(pathname);

  return (
    <nav className="page-back-nav container" aria-label="ניווט חזרה">
      <button
        type="button"
        className="page-back-nav__btn"
        onClick={() => {
          if (typeof window !== "undefined" && window.history.length > 1) {
            router.back();
            return;
          }
          router.push(parent ?? "/");
        }}
      >
        ← חזרה
      </button>
      {parent && parent !== pathname ? (
        <Link href={parent} className="page-back-nav__link">
          לדף הקודם
        </Link>
      ) : null}
      <Link href="/" className="page-back-nav__link page-back-nav__link--home">
        דף הבית
      </Link>
    </nav>
  );
}
