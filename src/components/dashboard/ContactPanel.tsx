"use client";

import PanelFrame from "./PanelFrame";
import { CONTACT_CHANNELS } from "@/lib/content";
import { useTerminal } from "@/context/TerminalContext";
import { Radio } from "lucide-react";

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
      title="Comms uplink"
      icon={<Radio size={16} strokeWidth={1.5} />}
      active={active}
      className={className}
      bootDelayMs={bootDelayMs}
    >
      <div className="flex h-full flex-col gap-4">
        <ul className="-mt-1">
          {CONTACT_CHANNELS.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group -mx-2 flex h-8 items-center gap-3 rounded-sm px-2 transition-colors duration-150 hover:bg-raised/60"
              >
                <span className="w-20 shrink-0 text-xs text-muted-foreground">{c.label}</span>
                <span className="truncate text-secondary-foreground transition-colors duration-150 group-hover:text-foreground">
                  {c.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <button
          onClick={openContactModal}
          className="mt-auto h-9 w-full rounded-lg bg-primary text-[13px] font-medium text-primary-foreground transition-[background-color,transform] duration-150 hover:bg-primary/90 active:scale-[0.98]"
        >
          Write a message
        </button>
      </div>
    </PanelFrame>
  );
}
