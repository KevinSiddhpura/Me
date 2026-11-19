"use client";

import React from "react";
import { useTerminal } from "@/context/TerminalContext";

type PanelFrameProps = {
  id: string;
  title: string;
  icon?: React.ReactNode;
  /** Quiet meta on the right of the header, like a count or a live status. */
  meta?: React.ReactNode;
  active?: boolean;
  className?: string;
  bootDelayMs?: number;
  children: React.ReactNode;
};

export default function PanelFrame({
  id,
  title,
  icon,
  meta,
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
      className={`relative flex flex-col overflow-hidden rounded-xl border bg-card transition-colors duration-300 ease-out ${
        active ? "border-foreground/20" : "border-border"
      } ${booted ? "animate-rise" : "opacity-0"} ${className}`}
    >
      <header className="flex h-10 shrink-0 items-center justify-between gap-3 border-b border-border px-4 select-none">
        <div className="flex min-w-0 items-center gap-2 text-muted-foreground">
          {icon}
          <h2
            id={`${id}-title`}
            className={`truncate text-[13px] font-medium transition-colors duration-300 ${
              active ? "text-foreground" : "text-secondary-foreground"
            }`}
          >
            {title}
          </h2>
        </div>
        {meta && <div className="shrink-0 text-xs text-muted-foreground">{meta}</div>}
      </header>

      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 text-[13px] leading-5">
        {children}
      </div>
    </section>
  );
}
