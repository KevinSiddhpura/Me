"use client";

import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/lib/content";
import ProjectArt from "./ProjectArt";

const ARMS = 3;
const TAU = Math.PI * 2;
const TURN = 0.05; // radians per second
const FLOW = 26; // px per second, outward along the arms

const smooth = (from: number, to: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/**
 * The hero backdrop: a slowly turning spiral drawn on a canvas, with the
 * project tiles travelling outward along its arms. Scrolling speeds it up.
 */
export default function Spiral() {
  const box = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tiles = useRef<(HTMLAnchorElement | null)[]>([]);
  const running = useRef(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = box.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      running.current = false;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- only known in the browser
      setPaused(true);
    }

    let width = 0;
    let height = 0;
    let pitch = 0; // distance between two turns of one arm
    let reach = 0; // radius at which a tile has left the screen
    let clear = { x: 0, y: 0 }; // half size of the text area that tiles stay out of
    let ink = "";
    let time = still ? 6 : 0;
    let speed = 1;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      pitch = width < 700 ? 210 : 276;
      reach = Math.hypot(width, height) / 2 + 60;
      const text = document.querySelector(".hero-text")!.getBoundingClientRect();
      clear = { x: text.width / 2 + 40, y: text.height / 2 + (width < 700 ? 8 : 24) };
      ink = getComputedStyle(el).color;
      draw();
    };

    const draw = () => {
      const cx = width / 2;
      const cy = height / 2;
      const a = pitch / TAU;
      const spin = time * TURN;
      const intro = still ? 1 : smooth(0.2, 2.4, time);
      const limit = reach * intro;
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = ink;
      ctx.fillStyle = ink;

      for (let k = 0; k < ARMS; k++) {
        const phase = spin + (k * TAU) / ARMS;
        const at = (r: number): [number, number] => {
          const angle = phase + r / a;
          return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
        };

        // The thin line, lighter toward the middle where the text sits.
        for (let r0 = 40; r0 < limit; r0 += pitch / 3) {
          const r1 = Math.min(limit, r0 + pitch / 3);
          ctx.globalAlpha = 0.05 + 0.2 * smooth(60, 420, r0);
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let r = r0; r <= r1; r += 2.5) ctx.lineTo(...at(r));
          ctx.lineTo(...at(r1));
          ctx.stroke();
        }

        // Ticks across the line, like marks on a tape measure.
        ctx.globalAlpha = 0.16;
        for (let step = 9; step < 80; step++) {
          const r = Math.sqrt(step * 2 * a * 92);
          if (r > limit) break;
          const angle = phase + r / a;
          const tilt = angle + 0.35;
          const [x, y] = at(r);
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(tilt) * 6, y - Math.sin(tilt) * 6);
          ctx.lineTo(x + Math.cos(tilt) * 6, y + Math.sin(tilt) * 6);
          ctx.stroke();
        }

        // Two brush strokes per arm that travel outward and swell in the middle.
        for (let s = 0; s < 2; s++) {
          const span = pitch * 0.42;
          const head = 90 + ((time * FLOW * 1.7 + (s * reach) / 2 + k * 210) % reach);
          if (head + span > limit) continue;
          const parts = 40;
          const edge = (side: 1 | -1, i: number) => {
            const r = head + (i / parts) * span;
            const half = (side * 3.6 * Math.sin((i / parts) * Math.PI)) / 2;
            const angle = phase + r / a;
            ctx.lineTo(cx + Math.cos(angle) * (r + half), cy + Math.sin(angle) * (r + half));
          };
          ctx.globalAlpha = 0.6 * smooth(60, 240, head) * smooth(reach, reach - 160, head + span);
          ctx.beginPath();
          for (let i = 0; i <= parts; i++) edge(1, i);
          for (let i = parts; i >= 0; i--) edge(-1, i);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      const small = width < 700;
      // Tiles live between these two circles. On a phone the text fills the width,
      // so they keep to the bands above and below it.
      const inner = small ? clear.y : Math.min(clear.x, clear.y) * 0.8;
      const outer = small ? Math.hypot(width, height) / 2 + 20 : reach;
      tiles.current.forEach((tile, i) => {
        if (!tile) return;
        const r = inner + ((time * FLOW * (small ? 0.6 : 1) + (i * (outer - inner)) / PROJECTS.length) % (outer - inner));
        // Stepping backward through the arms keeps neighbouring tiles apart.
        const angle = spin - ((i % ARMS) * TAU) / ARMS + r / a;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        const outside = Math.hypot(x / clear.x, y / clear.y);
        // A rounded box, so the corners of the text stay clear too.
        const beyond = Math.max(Math.abs(x) / clear.x, Math.abs(y) / clear.y);
        const show = smooth(0.98, small ? 1.12 : 1.22, Math.max(beyond, outside * 0.86)) * (still ? 1 : smooth(1, 2.2, time));
        const scale = (small ? 0.72 : 0.86) + 0.3 * smooth(150, reach, r);
        tile.style.transform = `translate(${cx + x}px, ${cy + y}px) translate(-50%, -50%) scale(${scale}) rotate(${Math.sin(angle) * 5}deg)`;
        tile.style.opacity = show.toFixed(3);
        tile.style.filter = show < 0.98 ? `blur(${((1 - show) * 7).toFixed(1)}px)` : "";
        tile.style.visibility = show < 0.02 ? "hidden" : "visible";
      });
    };

    let frame = 0;
    let last = 0;
    let lastScroll = window.scrollY;
    let boost = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      boost = Math.min(14, boost * Math.exp(-dt * 3) + Math.abs(window.scrollY - lastScroll) * 0.05);
      lastScroll = window.scrollY;
      speed += ((running.current ? 1 : 0) - speed) * (1 - Math.exp(-dt * 5));
      if (!running.current && speed < 0.01) speed = 0;
      const step = dt * (speed + (running.current ? boost : 0));
      if (step > 0) {
        time += step;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    const theme = new MutationObserver(measure);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      lastScroll = window.scrollY;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <>
      <div className="spiral" ref={box}>
        <canvas ref={canvasRef} aria-hidden="true" />
        {PROJECTS.map((p, i) => (
          <a
            key={p.id}
            ref={(el) => void (tiles.current[i] = el)}
            href={`#${p.id}`}
            className="spiral-tile"
            aria-label={p.name.join("")}
            tabIndex={-1}
          >
            <span className="tile" style={{ "--color": p.color } as React.CSSProperties}>
              <ProjectArt id={p.id} />
            </span>
          </a>
        ))}
      </div>
      <button
        type="button"
        className="spiral-toggle label"
        onClick={() => {
          running.current = paused;
          setPaused(!paused);
        }}
      >
        {paused ? "Play motion" : "Pause motion"}
      </button>
    </>
  );
}
