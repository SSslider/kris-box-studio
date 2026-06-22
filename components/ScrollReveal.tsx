"use client";

import { useEffect } from "react";

const DEFAULT_SELECTOR = ".reveal, .feature-mini, .benefit-block, .faq__item";

type ScrollRevealProps = {
  selector?: string;
  enableFaqSingleOpen?: boolean;
};

export function ScrollReveal({
  selector = DEFAULT_SELECTOR,
  enableFaqSingleOpen = true,
}: ScrollRevealProps) {
  useEffect(() => {
    if (enableFaqSingleOpen) {
      document.querySelectorAll<HTMLDetailsElement>(".faq__item").forEach((item) => {
        item.addEventListener("toggle", () => {
          if (!item.open) return;
          document.querySelectorAll<HTMLDetailsElement>(".faq__item").forEach((other) => {
            if (other !== item) other.open = false;
          });
        });
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.unobserve(el);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      if (el.style.opacity === "1") return;
      el.style.opacity = "0";
      el.style.transform = "translateY(24px)";
      el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [selector, enableFaqSingleOpen]);

  return null;
}