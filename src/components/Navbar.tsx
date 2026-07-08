"use client";

import React from "react";
import { NAV_ITEMS } from "@/lib/terminal-commands";
import { useTerminal } from "@/context/TerminalContext";
import { Terminal as TerminalIcon, ExternalLink } from "lucide-react";

type NavbarProps = {
  onCommand: (cmd: string) => void;
};

const Navbar = React.memo(function Navbar({ onCommand }: NavbarProps) {
  const { booted } = useTerminal();

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${booted ? "animate-slide-down" : "opacity-0"}`}>
      <div className="mx-2 sm:mx-4 mt-2 sm:mt-3">
        <div className="max-w-5xl mx-auto bg-background/90 backdrop-blur-md border border-border rounded-lg px-2.5 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between shadow-lg shadow-black/30 gap-1 overflow-hidden">
          {/* Left: Logo / Name */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 min-w-0">
            <div className="flex items-center gap-1 sm:gap-1.5">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary animate-pulse" />
              <TerminalIcon size={14} className="text-primary hidden sm:block" />
            </div>
            <span className="text-foreground font-semibold text-xs sm:text-sm tracking-tight whitespace-nowrap">
              <span className="sm:hidden">K<span className="text-accent">S</span></span>
              <span className="hidden sm:inline">Kevin<span className="text-accent">Siddhpura</span></span>
            </span>
          </div>

          {/* Center: Nav Items - Desktop */}
          <div className="hidden sm:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.command}
                onClick={() => onCommand(item.command)}
                className="px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-all duration-150 font-medium flex items-center gap-1.5"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Right: Social Links */}
          <div className="flex items-center gap-0.5 shrink-0 min-w-0">
            {/* Mobile nav items (compact) */}
            <div className="flex sm:hidden items-center gap-0 overflow-hidden">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.command}
                  onClick={() => onCommand(item.command)}
                  className="px-1 py-1 text-[10px] text-muted-foreground hover:text-foreground hover:bg-secondary rounded transition-all duration-150 font-medium whitespace-nowrap"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="w-px h-4 bg-border mx-0.5 hidden sm:block" />

            <button
              onClick={() => onCommand("github")}
              className="p-1 sm:p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-all duration-150"
              title="GitHub"
            >
              <ExternalLink size={14} className="sm:w-4 sm:h-4" />
            </button>
            <button
              onClick={() => onCommand("linkedin")}
              className="p-1 sm:p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-all duration-150"
              title="LinkedIn"
            >
              <ExternalLink size={14} className="sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
});

export default Navbar;
