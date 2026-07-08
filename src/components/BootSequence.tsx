"use client";

import { useEffect, useState } from "react";
import { useTerminal } from "@/context/TerminalContext";

const BOOT_LINES = [
  "INITIALIZING KERNEL......................ok",
  "MOUNTING TELEMETRY ARRAY.................ok",
  "CALIBRATING SKILL SENSORS................ok",
  "ESTABLISHING COMMS UPLINK................ok",
  "LOADING PROJECT FEED.....................ok",
  "ALL SYSTEMS NOMINAL",
];

const LINE_INTERVAL_MS = 220;
const HOLD_AFTER_LAST_MS = 300;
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
      className={`fixed inset-0 z-100 flex items-center justify-center bg-background transition-opacity ease-out ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-[min(420px,86vw)] font-mono text-[11px] sm:text-xs">
        <div className="mb-3 flex items-center gap-2 text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <span className="tracking-widest">MISSION CONTROL OS</span>
        </div>
        <div className="space-y-1 text-muted-foreground">
          {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
            <div
              key={line}
              className={i === BOOT_LINES.length - 1 ? "text-primary" : ""}
            >
              {line}
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full bg-primary transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="w-8 shrink-0 text-right tabular-nums text-[10px] text-muted-foreground">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
