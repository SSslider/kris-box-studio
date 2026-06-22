"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  return (
    <div className="error-fallback">
      <div className="container error-fallback__inner">
        <h1>משהו השתבש בטעינת הדף</h1>
        <p>אפשר לנסות שוב, לחזור לדף הקודם או לעבור לדף הבית.</p>
        <div className="error-fallback__actions">
          <button type="button" className="btn btn--primary" onClick={() => reset()}>
            נסו שוב
          </button>
          <button
            type="button"
            className="btn btn--outline"
            onClick={() => {
              if (typeof window !== "undefined" && window.history.length > 1) router.back();
              else router.push("/");
            }}
          >
            חזרה
          </button>
          <Link href="/" className="btn btn--outline">
            דף הבית
          </Link>
        </div>
      </div>
    </div>
  );
}
