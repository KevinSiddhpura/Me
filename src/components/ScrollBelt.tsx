"use client";

import { useEffect, useRef } from "react";

const RADIUS = 17;

/** A small wheel that rolls down a belt in the right margin as the page scrolls. */
export default function ScrollBelt() {
  const wheel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const at = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      const y = at * (window.innerHeight - 130);
      // Turned by the distance it has covered, so it rolls without slipping.
      wheel.current!.style.transform = `translateY(${y}px) rotate(${y / RADIUS}rad)`;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="scroll-belt" aria-hidden="true">
      <div className="scroll-wheel" ref={wheel}>
        <svg viewBox="-18 -18 36 36" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle r="16.500" fill="var(--bg)" />
          <circle r="12" />
          <path d="M0-4V-12M3.500 2 10.400 6M-3.500 2-10.400 6" />
          <circle r="4" fill="var(--accent)" stroke="none" />
        </svg>
      </div>
    </div>
  );
}
