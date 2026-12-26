"use client";

import React from "react";
import { NAV_ITEMS } from "@/lib/terminal-content";
import { useTerminal } from "@/context/TerminalContext";
import { ArrowUpRight } from "lucide-react";

type NavbarProps = {
  onCommand: (cmd: string) => void;
};

const EXTERNAL = [
  { label: "GitHub", href: "https://github.com/KevinSiddhpura" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kevin-siddhpura/" },
];

const Navbar = React.memo(function Navbar({ onCommand }: NavbarProps) {
  const { booted } = useTerminal();

  return (
    <nav className={`shrink-0 border-b border-border ${booted ? "animate-fade" : "opacity-0"}`}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2 whitespace-nowrap text-[15px] font-medium text-foreground">
          <span aria-hidden="true" className="text-primary">$</span>
          Kevin Siddhpura
        </div>

        {/* Each item runs the matching terminal command. Below desktop the
            panel tabs cover this, so the links are hidden there. */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.command}
              onClick={() => onCommand(item.command)}
              className="h-8 rounded-lg px-3 text-[13px] text-secondary-foreground transition-colors duration-150 hover:bg-raised hover:text-foreground"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          {EXTERNAL.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 items-center gap-1 rounded-lg px-2 text-[13px] text-secondary-foreground transition-colors duration-150 hover:bg-raised hover:text-foreground sm:px-3"
            >
              {l.label}
              <ArrowUpRight size={14} strokeWidth={1.5} className="text-muted-foreground" />
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
});

export default Navbar;
