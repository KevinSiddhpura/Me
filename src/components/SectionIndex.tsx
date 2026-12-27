"use client";

import { useEffect, useRef } from "react";
import { SECTIONS } from "@/lib/content";

const BIG = 36; // px, the size letters are set at; smaller states scale down
const SMALL = 17;
const TOP = 62;
const ROW = 20;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Section names on the right. Upcoming ones wait at the bottom; as a section
 * arrives, its letters fly up one by one, turning, and settle as the title.
 */
export default function SectionIndex() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1180px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(root.current!.querySelectorAll<HTMLElement>("a"));
    const letters = items.map((a) => Array.from(a.querySelectorAll<HTMLElement>("i")));
    let offsets: number[][] = []; // distance of each letter's left edge from the right end
    let frame = 0;

    const measure = () => {
      offsets = letters.map((row) => {
        let sum = 0;
        const out: number[] = [];
        for (let j = row.length - 1; j >= 0; j--) {
          sum += row[j].offsetWidth;
          out[j] = sum;
        }
        return out;
      });
      update();
    };

    const update = () => {
      frame = 0;
      if (!wide.matches || !offsets.length) return;
      const vh = window.innerHeight;
      const arrive = SECTIONS.map(({ id }, i) => {
        // The first name is already the hero, so it only shows once that scrolls away.
        if (!i) return clamp((window.scrollY - vh * 0.2) / (vh * 0.25));
        const top = document.getElementById(id)!.getBoundingClientRect().top;
        const p = clamp((vh * 0.82 - top) / (vh * 0.55));
        return still ? Math.round(p) : p;
      });
      // The last section can't scroll all the way up, so the end of the page counts as arrival.
      const left = document.documentElement.scrollHeight - vh - window.scrollY;
      const n = SECTIONS.length;
      arrive[n - 1] = Math.max(arrive[n - 1], still ? Number(left < 40) : clamp(1 - left / (vh * 0.4)));

      const small = SMALL / BIG;
      items.forEach((a, i) => {
        const gone = i + 1 < n ? arrive[i + 1] : 0;
        const title = TOP + i * ROW + 14;
        const wait = i ? vh - 40 - (n - 1 - i) * ROW : title;
        const past = TOP + i * ROW;
        letters[i].forEach((el, j) => {
          const count = letters[i].length;
          const lag = (count - 1 - j) / count;
          const up = ease(clamp(arrive[i] * 1.7 - lag * 0.7));
          const off = ease(clamp(gone * 1.4));
          const size = mix(mix(small, 1, up), small, off);
          const y = mix(mix(wait, title, up), past, off);
          const arc = Math.sin(up * Math.PI);
          const x = -offsets[i][j] * size - arc * 34;
          el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(-arc * 70).toFixed(1)}deg) scale(${size.toFixed(3)})`;
          el.style.opacity = mix(mix(i ? 0.42 : 0, 1, up), 0.42, off).toFixed(2);
        });
        a.style.setProperty("--hit-y", `${mix(mix(wait, title, arrive[i]), past, gone)}px`);
      });
      root.current!.style.setProperty("--shade", arrive[0].toFixed(2));
      root.current!.dataset.ready = "";
    };

    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    document.fonts.ready.then(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div className="index" ref={root} aria-hidden="true">
      {SECTIONS.map((s) => (
        <a key={s.id} href={`#${s.id}`} tabIndex={-1}>
          {Array.from(s.index).map((letter, j) => (
            <i key={j}>{letter}</i>
          ))}
        </a>
      ))}
    </div>
  );
}
