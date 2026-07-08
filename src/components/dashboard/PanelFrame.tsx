"use client";

import React from "react";
import StatusLED, { PanelStatus } from "./StatusLED";
import { useTerminal } from "@/context/TerminalContext";

type PanelFrameProps = {
  id: string;
  title: string;
  icon?: React.ReactNode;
  status?: PanelStatus;
  active?: boolean;
  className?: string;
  bootDelayMs?: number;
  children: React.ReactNode;
};

export default function PanelFrame({
  id,
  title,
  icon,
  status = "nominal",
  active = false,
  className = "",
  bootDelayMs = 0,
  children,
}: PanelFrameProps) {
  const { booted } = useTerminal();

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      style={booted ? { animationDelay: `${bootDelayMs}ms` } : undefined}
      className={`relative flex flex-col bg-background/95 backdrop-blur-md border overflow-hidden transition-colors duration-300 ${
        active ? "border-primary" : "border-border"
      } ${booted ? "animate-panel-in" : "opacity-0"} ${className}`}
    >
      <span className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-primary/70" />
      <span className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-primary/70" />
      <span className="pointer-events-none absolute left-0 bottom-0 h-3 w-3 border-l-2 border-b-2 border-primary/70" />
      <span className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-primary/70" />

      <header className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 bg-card border-b border-border select-none">
        <div className="flex items-center gap-2 min-w-0">
          {icon}
          <h2
            id={`${id}-title`}
            className="text-[11px] sm:text-xs font-semibold tracking-widest text-foreground uppercase truncate"
          >
            {title}
          </h2>
        </div>
        <StatusLED status={status} />
      </header>

      <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4 text-[11px] sm:text-xs leading-relaxed">
        {children}
      </div>
    </section>
  );
}
