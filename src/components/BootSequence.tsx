"use client";

import { useEffect, useState } from "react";
import { useTerminal } from "@/context/TerminalContext";

const BOOT_LINES = [
  "initializing kernel",
  "mounting telemetry array",
  "calibrating skill sensors",
  "establishing comms uplink",
  "loading project feed",
];

const LINE_INTERVAL_MS = 180;
const HOLD_AFTER_LAST_MS = 360;
const FADE_MS = 350;

export default function BootSequence() {
  const { completeBoot } = useTerminal();
  const [visibleLines, setVisibleLines] = useState(0);
  const [fading, setFading] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      const t = setTimeout(() => {
        completeBoot();
        setDismissed(true);
      }, 0);
      return () => clearTimeout(t);
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    BOOT_LINES.forEach((_, i) => {
      timers.push(setTimeout(() => setVisibleLines(i + 1), i * LINE_INTERVAL_MS));
    });

    const total = BOOT_LINES.length * LINE_INTERVAL_MS + HOLD_AFTER_LAST_MS;
    timers.push(
      setTimeout(() => {
        completeBoot();
        setFading(true);
      }, total)
    );
    timers.push(setTimeout(() => setDismissed(true), total + FADE_MS));

    return () => timers.forEach(clearTimeout);
  }, [completeBoot]);

  if (dismissed) return null;

  const progress = Math.round((visibleLines / BOOT_LINES.length) * 100);

  return (
    <div
      aria-hidden="true"
      style={{ transitionDuration: `${FADE_MS}ms` }}
      className={`fixed inset-0 z-100 flex items-center justify-center bg-deep transition-opacity ease-out ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-[min(400px,calc(100vw-32px))] font-mono text-xs leading-6">
        <div className="mb-3 text-secondary-foreground">Mission control</div>
        <div className="text-muted-foreground">
          {BOOT_LINES.slice(0, visibleLines).map((line) => (
            <div key={line} className="flex items-baseline gap-2">
              <span>{line}</span>
              <span aria-hidden="true" className="flex-1 overflow-hidden whitespace-nowrap text-muted-foreground/30">
                {".".repeat(60)}
              </span>
              <span className="text-primary">ok</span>
            </div>
          ))}
          {visibleLines >= BOOT_LINES.length && <div className="text-foreground">all systems nominal</div>}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-raised">
            <div
              className="h-full origin-left bg-primary transition-transform duration-200 ease-out"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <span className="w-10 shrink-0 text-right tabular-nums text-muted-foreground">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
