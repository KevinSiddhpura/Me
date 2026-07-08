"use client";

import PanelFrame from "./PanelFrame";
import { CONTACT_CHANNELS } from "@/lib/content";
import { useTerminal } from "@/context/TerminalContext";
import { Radio, Mail } from "lucide-react";

export default function ContactPanel({
  active,
  className,
  bootDelayMs,
}: {
  active?: boolean;
  className?: string;
  bootDelayMs?: number;
}) {
  const { openContactModal } = useTerminal();

  return (
    <PanelFrame
      id="panel-contact"
      title="Comms Uplink"
      icon={<Radio size={14} className="text-primary" />}
      active={active}
      className={className}
      bootDelayMs={bootDelayMs}
    >
      <div className="space-y-3">
        <ul className="space-y-1.5">
          {CONTACT_CHANNELS.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2 text-foreground hover:text-accent transition-colors"
              >
                <span aria-hidden="true">{c.icon}</span>
                <span className="w-16 sm:w-20 shrink-0 text-muted-foreground uppercase tracking-wide text-[10px]">
                  {c.label}
                </span>
                <span className="truncate">{c.value}</span>
              </a>
            </li>
          ))}
        </ul>
        <button
          onClick={openContactModal}
          className="flex w-full items-center justify-center gap-1.5 rounded-md border border-primary/60 bg-primary/10 py-2 font-semibold tracking-widest text-primary hover:bg-primary/20 transition-colors text-[10px] sm:text-[11px]"
        >
          <Mail size={12} /> EMAIL ME
        </button>
      </div>
    </PanelFrame>
  );
}
