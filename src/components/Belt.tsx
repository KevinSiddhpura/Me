"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PROJECTS } from "@/lib/content";
import { layoutWheels, makeBelt, type Belt as BeltLine, type Wheel } from "@/lib/belt";
import ProjectArt from "./ProjectArt";

const CRUISE = 46; // px per second
const ENTRANCE = 1500; // ms until the belt starts to run
const TEETH = 12;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Machine = {
  width: number;
  height: number;
  wheels: Wheel[];
  tile: number;
  belt: BeltLine;
  motor: Wheel;
  cable: string;
};

/** The cable from the switch at x, y to the motor: in at its base from below, at its top from above. */
function cablePath(motor: Wheel, x: number, y: number) {
  const below = y > motor.y;
  const end = motor.y + motor.r * (below ? 0.6 : -0.6);
  const bend = Math.abs(y - end) * 0.7;
  const way = below ? -1 : 1;
  return `M${x} ${y}C${x} ${y + way * bend} ${motor.x} ${end - way * bend} ${motor.x} ${end}`;
}

/** An electric motor seen from the front, drawn for a wheel of radius 100. */
function Motor({ wheel }: { wheel: Wheel }) {
  return (
    <g transform={`translate(${wheel.x} ${wheel.y}) scale(${wheel.r / 100})`}>
      <g className="motor">
        <path className="motor-dark" d="M-50 66v-9h13l8-22h58l8 22h13v9z" />
        <circle className="motor-body" r="48" />
        <circle className="motor-fins" r="41" pathLength={48} />
        <rect className="motor-plate" x="-21" y="-68" width="42" height="28" rx="5" />
        <path className="motor-bolt" d="M4-65-9-52h7l-3 9 13-13H1z" />
        <circle className="motor-plate" r="25" />
      </g>
    </g>
  );
}

/**
 * The hero machine: a belt that carries the projects around a set of wheels.
 * A motor drives it. It speeds up with scrolling, can be pulled by hand in any
 * direction, and stops when the motor is switched off.
 */
export default function Belt() {
  const box = useRef<HTMLDivElement>(null);
  const socket = useRef<HTMLSpanElement>(null);
  const teethRef = useRef<SVGPathElement>(null);
  const wheelRefs = useRef<(SVGGElement | null)[]>([]);
  const tileRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const travel = useRef(0);
  const extra = useRef(0);
  const running = useRef(true);
  const held = useRef(false);
  const upright = useRef(false);
  const pull = useRef(0);
  const hovered = useRef(false);
  const dragged = useRef(false);

  const [machine, setMachine] = useState<Machine | null>(null);
  const [stopped, setStopped] = useState(false);
  const [drawn, setDrawn] = useState(false);

  useIsoLayoutEffect(() => {
    const el = box.current!;
    const measure = () => {
      const { width, height, left, top } = el.getBoundingClientRect();
      if (!width || !height) return;
      const { wheels, tile, drive } = layoutWheels(width, height, PROJECTS.length);
      const motor = wheels[drive];
      const plug = socket.current!.getBoundingClientRect();
      const cable = cablePath(motor, plug.left - left + plug.width / 2, plug.top - top + plug.height / 2);
      setMachine({ width, height, wheels, tile, belt: makeBelt(wheels), motor, cable });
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
      if (running.current && !held.current) extra.current += (scroll - lastScroll) * 1.6;
      lastScroll = scroll;
      const cruise = running.current && !hovered.current && !held.current && now - born > ENTRANCE ? CRUISE : 0;
      speed += (cruise - speed) * (1 - Math.exp(-dt * 4));
      extra.current *= Math.exp(-dt * 3);
      const step = (speed + extra.current) * dt + pull.current;
      pull.current = 0;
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

  // Pulling the belt. The spot under the hand stays as close to it as the belt
  // allows, so a pull works in whichever direction the belt runs there.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || held.current || !machine) return;
    const { belt } = machine;
    const rect = box.current!.getBoundingClientRect();
    const handX = e.clientX - rect.left;
    const handY = e.clientY - rect.top;
    let s = belt.nearest(handX, handY);
    const grabbed = belt.at(s);
    const offX = grabbed.x - handX;
    const offY = grabbed.y - handY;
    held.current = true;
    dragged.current = false;
    extra.current = 0;
    // A touch on a steep part of the belt pulls it. Anywhere else, a vertical
    // swipe still scrolls the page.
    upright.current = Math.abs(Math.sin(grabbed.angle)) > 0.7 && Math.hypot(offX, offY) < machine.tile * 0.7;

    const { pointerId, clientX: startX, clientY: startY } = e;
    let time = performance.now();
    let velocity = 0;

    const move = (ev: PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 6) dragged.current = true;
      const x = handX + ev.clientX - startX + offX;
      const y = handY + ev.clientY - startY + offY;
      let moved = 0;
      for (let i = 0; i < 8; i++) {
        const p = belt.at((((s + moved) % belt.length) + belt.length) % belt.length);
        const step = (x - p.x) * Math.cos(p.angle) + (y - p.y) * Math.sin(p.angle);
        moved += Math.max(-30, Math.min(30, step));
        if (Math.abs(step) < 0.5) break;
      }
      s += moved;
      pull.current += moved;
      const now = performance.now();
      velocity = velocity * 0.6 + (moved / Math.max(0.008, (now - time) / 1000)) * 0.4;
      time = now;
    };
    const up = (ev: PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      held.current = false;
      upright.current = false;
      // Let go while moving and the belt keeps some of the speed.
      if (performance.now() - time < 80) extra.current = Math.max(-1800, Math.min(1800, velocity));
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  useEffect(() => {
    const el = box.current!;
    const keepPage = (e: TouchEvent) => {
      if (upright.current && e.cancelable) e.preventDefault();
    };
    // Added by hand because React's own touch listeners can't stop scrolling.
    el.addEventListener("touchmove", keepPage, { passive: false });
    return () => el.removeEventListener("touchmove", keepPage);
  }, []);

  // On a phone part of the belt is off the screen. A tile focused there is
  // carried to the middle of the top run.
  const bringIntoView = (i: number) => {
    hovered.current = true;
    if (!machine) return;
    const { belt, width } = machine;
    const now = travel.current + (belt.length * i) / PROJECTS.length;
    const { x } = belt.at(((now % belt.length) + belt.length) % belt.length);
    if (x >= 0 && x <= width) return;
    pull.current += belt.nearest(width / 2, 0) - (((now % belt.length) + belt.length) % belt.length);
  };

  const toggle = () => {
    running.current = stopped;
    extra.current = 0;
    setStopped(!stopped);
  };

  return (
    <div className="belt" ref={box} onPointerDown={onPointerDown} data-ready={machine ? "" : undefined} data-power={stopped ? "off" : "on"}>
      {machine && (
        <svg width={machine.width} height={machine.height} aria-hidden="true">
          {/* Draws the belt in once. It is dropped after that, because a mask makes every frame dearer. */}
          <mask id="belt-draw" maskUnits="userSpaceOnUse" x="-50" y="-50" width={machine.width + 100} height={machine.height + 100}>
            <path className="belt-draw" d={machine.belt.path} pathLength={1} onAnimationEnd={() => setDrawn(true)} />
          </mask>
          <path className="cable" d={machine.cable} />
          <path className="cable-current" d={machine.cable} />
          <Motor wheel={machine.motor} />
          {machine.wheels.map((w, i) => (
            <g key={i} ref={(el) => void (wheelRefs.current[i] = el)}>
              <g className={w === machine.motor ? "wheel wheel-driven" : "wheel"} style={{ animationDelay: `${i * 50}ms` }}>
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
              onClick={(e) => {
                if (!dragged.current) return;
                // Letting go of a pulled tile isn't a click. Lenis must not see it either.
                e.preventDefault();
                e.stopPropagation();
              }}
              onMouseEnter={() => (hovered.current = true)}
              onMouseLeave={() => (hovered.current = false)}
              onFocus={() => bringIntoView(i)}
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
      <button
        type="button"
        role="switch"
        aria-checked={!stopped}
        aria-label="Motor"
        className="belt-toggle label"
        onClick={toggle}
        onPointerDown={(e) => e.stopPropagation()}
      >
        <span className="switch" ref={socket} />
        {stopped ? "Motor off" : "Motor on"}
      </button>
    </div>
  );
}
