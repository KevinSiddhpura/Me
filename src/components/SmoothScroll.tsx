"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Eased wheel scrolling and in-page links. Touch scrolling stays native. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.12 });
    return () => lenis.destroy();
  }, []);
  return null;
}
