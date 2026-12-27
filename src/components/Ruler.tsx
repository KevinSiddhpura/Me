"use client";

import { useEffect, useRef } from "react";

/** A tape measure down the page's right edge: one mark for each percent of the page. */
export default function Ruler() {
  const marker = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const at = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      marker.current!.style.transform = `translateY(${48 + at * (window.innerHeight - 66)}px)`;
      label.current!.textContent = `${String(Math.round(at * 100)).padStart(3, "0")}%`;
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
    <div aria-hidden="true">
      <div className="ruler">
        {Array.from({ length: 100 }, (_, i) => (
          <span key={i} style={{ top: `${i}%` }} data-major={i % 5 === 0 ? i : undefined} />
        ))}
      </div>
      <div className="ruler-marker" ref={marker}>
        <span ref={label}>000%</span>
      </div>
    </div>
  );
}
