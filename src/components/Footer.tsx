"use client";

import React from "react";
import { GitBranch, ExternalLink } from "lucide-react";
import MissionClock from "@/components/dashboard/MissionClock";
import MissionUptime from "@/components/dashboard/MissionUptime";
import StatusLED from "@/components/dashboard/StatusLED";
import { useTerminal } from "@/context/TerminalContext";

const Footer = React.memo(function Footer() {
  const { booted } = useTerminal();

  return (
    <footer className={`fixed bottom-0 left-0 right-0 z-40 ${booted ? "animate-slide-up" : "opacity-0"}`}>
      <div className="mx-2 sm:mx-4 mb-2 sm:mb-3">
        <div className="max-w-5xl mx-auto bg-background/85 backdrop-blur-md border border-border rounded-lg px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between text-[11px] sm:text-xs shadow-lg shadow-black/20">
          {/* Left */}
          <div className="flex items-center gap-2 sm:gap-3 text-muted-foreground">
            <span className="hidden sm:inline">© 2026 Kevin Siddhpura</span>
            <span className="sm:hidden">© 2026 Kevin</span>
            <span className="text-border hidden sm:inline">|</span>
            <span className="hidden sm:inline">Rajkot, India</span>
          </div>

          {/* Center - mission status */}
          <div className="hidden sm:flex items-center gap-3 text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <StatusLED status="nominal" />
              <span className="tracking-widest text-[10px]">ONLINE</span>
            </span>
            <span className="text-border">|</span>
            <MissionClock zone="UTC" label="UTC" />
            <span className="text-border hidden md:inline">|</span>
            <span className="hidden md:inline">
              <MissionClock zone="Asia/Kolkata" label="IST" />
            </span>
            <span className="text-border hidden lg:inline">|</span>
            <span className="hidden lg:inline">
              <MissionUptime />
            </span>
          </div>

          {/* Right - links */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href="https://github.com/KevinSiddhpura"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <GitBranch size={12} className="sm:w-3.5 sm:h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/kevinsiddhpura/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ExternalLink size={12} className="sm:w-3.5 sm:h-3.5" />
              <span>LinkedIn</span>
            </a>
            <span className="text-border hidden sm:inline">|</span>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
