"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PROJECTS } from "@/lib/content";
import { layoutWheels, makeBelt, type Belt as BeltLine, type Wheel } from "@/lib/belt";
import ProjectArt from "./ProjectArt";

const CRUISE = 46; // px per second
const ENTRANCE = 1500; // ms until the belt starts to run
const TEETH = 12;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Machine = { width: number; height: number; wheels: Wheel[]; tile: number; belt: BeltLine };

/**
 * The hero machine: a belt that carries the projects around a set of wheels.
 * It cruises on its own, speeds up with scrolling, and can be pulled by hand.
 */
export default function Belt() {
  const box = useRef<HTMLDivElement>(null);
  const teethRef = useRef<SVGPathElement>(null);
  const wheelRefs = useRef<(SVGGElement | null)[]>([]);
  const tileRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const travel = useRef(0);
  const extra = useRef(0);
  const running = useRef(true);
  const held = useRef(false);
  const hovered = useRef(false);
  const dragged = useRef(false);

  const [machine, setMachine] = useState<Machine | null>(null);
  const [stopped, setStopped] = useState(false);
  const [drawn, setDrawn] = useState(false);

  useIsoLayoutEffect(() => {
    const el = box.current!;
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      const { wheels, tile } = layoutWheels(width, height);
      setMachine({ width, height, wheels, tile, belt: makeBelt(wheels) });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      running.current = false;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- only known in the browser
      setStopped(true);
    }
  }, []);

  useIsoLayoutEffect(() => {
    if (!machine) return;
    const { length, at } = machine.belt;
    // A whole number of teeth, so the pattern has no seam.
    const pitch = length / Math.round(length / TEETH);
    teethRef.current!.style.strokeDasharray = `3 ${pitch - 3}`;

    const place = () => {
      const s = travel.current;
      teethRef.current!.style.strokeDashoffset = String(-(s % pitch));
      machine.wheels.forEach((w, i) => {
        const deg = ((s * w.turn) / w.r) * (180 / Math.PI);
        wheelRefs.current[i]?.setAttribute("transform", `translate(${w.x} ${w.y}) rotate(${deg % 360})`);
      });
      tileRefs.current.forEach((tile, i) => {
        if (!tile) return;
        const p = at((((s + (length * i) / PROJECTS.length) % length) + length) % length);
        // Lean into slopes without ever turning upside down.
        const lean = Math.sin(p.angle) * 9;
        tile.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) rotate(${lean}deg)`;
      });
    };
    place();

    let frame = 0;
    let last = 0;
    let speed = 0;
    let lastScroll = window.scrollY;
    const born = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const scroll = window.scrollY;
      if (running.current) extra.current += (scroll - lastScroll) * 1.6;
      lastScroll = scroll;
      const cruise = running.current && !hovered.current && !held.current && now - born > ENTRANCE ? CRUISE : 0;
      speed += (cruise - speed) * (1 - Math.exp(-dt * 4));
      extra.current *= Math.exp(-dt * 3);
      const step = (speed + extra.current) * dt;
      if (Math.abs(step) > 0.001) {
        travel.current += step;
        place();
      }
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      lastScroll = window.scrollY;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(box.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [machine]);

  // Pulling the belt sideways. Vertical swipes still scroll the page.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    held.current = true;
    dragged.current = false;
    const middle = box.current!.getBoundingClientRect().top + (machine?.height ?? 0) * 0.55;
    // The lower run travels the other way, so the belt follows the hand on both.
    const way = e.clientY < middle ? 1 : -1;
    const startX = e.clientX;
    let x = e.clientX;
    let time = performance.now();
    let velocity = 0;

    const move = (ev: PointerEvent) => {
      const now = performance.now();
      const dx = (ev.clientX - x) * way;
      if (Math.abs(ev.clientX - startX) > 6) dragged.current = true;
      velocity = dx / Math.max(0.008, (now - time) / 1000);
      x = ev.clientX;
      time = now;
      extra.current = Math.max(-1800, Math.min(1800, velocity));
    };
    const up = () => {
      held.current = false;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const toggle = () => {
    running.current = stopped;
    extra.current = 0;
    setStopped(!stopped);
  };

  return (
    <div className="belt" ref={box} onPointerDown={onPointerDown} data-ready={machine ? "" : undefined}>
      {machine && (
        <svg width={machine.width} height={machine.height} aria-hidden="true">
          {/* Draws the belt in once. It is dropped after that, because a mask makes every frame dearer. */}
          <mask id="belt-draw" maskUnits="userSpaceOnUse" x="-50" y="-50" width={machine.width + 100} height={machine.height + 100}>
            <path className="belt-draw" d={machine.belt.path} pathLength={1} onAnimationEnd={() => setDrawn(true)} />
          </mask>
          {machine.wheels.map((w, i) => (
            <g key={i} ref={(el) => void (wheelRefs.current[i] = el)}>
              <g className="wheel" style={{ animationDelay: `${i * 50}ms` }}>
                <circle r={w.r - 5} />
                <circle r={w.r - 13} />
                {Array.from({ length: w.r > 50 ? 6 : 3 }, (_, k) => {
                  const a = (k * Math.PI * 2) / (w.r > 50 ? 6 : 3);
                  return (
                    <line
                      key={k}
                      x1={(Math.cos(a) * w.r * 0.2).toFixed(2)}
                      y1={(Math.sin(a) * w.r * 0.2).toFixed(2)}
                      x2={(Math.cos(a) * (w.r - 13)).toFixed(2)}
                      y2={(Math.sin(a) * (w.r - 13)).toFixed(2)}
                    />
                  );
                })}
                <circle r={w.r * 0.2} />
                <circle className="axle" r={3.5} />
              </g>
            </g>
          ))}
          <g mask={drawn ? undefined : "url(#belt-draw)"}>
            <path className="belt-edge" d={machine.belt.path} />
            <path className="belt-teeth" d={machine.belt.path} ref={teethRef} />
          </g>
        </svg>
      )}
      <ul className="belt-tiles" aria-label="Projects">
        {PROJECTS.map((p, i) => (
          <li key={p.id}>
            <a
              href={`#${p.id}`}
              ref={(el) => void (tileRefs.current[i] = el)}
              className="belt-tile"
              aria-label={p.name}
              draggable={false}
              style={{ width: machine?.tile, height: machine?.tile }}
              onClick={(e) => dragged.current && e.preventDefault()}
              onMouseEnter={() => (hovered.current = true)}
              onMouseLeave={() => (hovered.current = false)}
              onFocus={() => (hovered.current = true)}
              onBlur={() => (hovered.current = false)}
            >
              <span
                className="tile"
                style={{ "--color": p.color, animationDelay: `${800 + i * 70}ms` } as React.CSSProperties}
              >
                <ProjectArt id={p.id} />
              </span>
              <span className="belt-name">{p.name}</span>
            </a>
          </li>
        ))}
      </ul>
      <button type="button" className="belt-toggle label" onClick={toggle} onPointerDown={(e) => e.stopPropagation()}>
        {stopped ? "Start the belt" : "Stop the belt"}
      </button>
    </div>
  );
}
