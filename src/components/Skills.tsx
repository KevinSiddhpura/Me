"use client";

import { useEffect, useRef } from "react";
import { SKILL_LINES } from "@/lib/content";

/** Lines of type that stretch to full width as they cross the middle of the screen. */
export default function Skills() {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lines = Array.from(list.current!.children) as HTMLElement[];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const tops = lines.map((l) => l.getBoundingClientRect());
      lines.forEach((l, i) => {
        const distance = Math.abs(tops[i].top + tops[i].height / 2 - vh * 0.5) / (vh * 0.42);
        const near = Math.max(0, 1 - distance);
        l.style.setProperty("--near", (near * near * (3 - 2 * near)).toFixed(3));
      });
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
    <div className="skill-lines" ref={list}>
      {SKILL_LINES.map((line) => (
        <p key={line[0]}>
          {line.map((s) => (
            <span key={s}>{s} </span>
          ))}
        </p>
      ))}
    </div>
  );
}
