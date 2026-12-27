"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Eased wheel scrolling, and a one-time reveal for elements marked data-reveal. */
export default function Effects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.12 });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-reveal", "in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll('[data-reveal=""]').forEach((el) => {
      // Only hide what is still below the screen, so nothing blinks out.
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.setAttribute("data-reveal", "wait");
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      lenis.destroy();
    };
  }, []);
  return null;
}
