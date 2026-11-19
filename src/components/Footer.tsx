"use client";

import React from "react";
import MissionClock from "@/components/dashboard/MissionClock";
import MissionUptime from "@/components/dashboard/MissionUptime";
import StatusLED from "@/components/dashboard/StatusLED";
import { useTerminal } from "@/context/TerminalContext";

const Sep = () => (
  <span aria-hidden="true" className="text-muted-foreground/40">
    ·
  </span>
);

const Footer = React.memo(function Footer() {
  const { booted } = useTerminal();

  return (
    <footer className={`shrink-0 border-t border-border ${booted ? "animate-fade" : "opacity-0"}`}>
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-4 px-4 text-xs text-muted-foreground sm:px-6">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span>© 2026 Kevin Siddhpura</span>
          <span className="hidden items-center gap-2 sm:flex">
            <Sep />
            Rajkot, India
          </span>
        </div>

        {/* Live telemetry. The clocks tick, so the status dot stays still. */}
        <div className="flex items-center gap-2 whitespace-nowrap tabular-nums">
          <span className="hidden items-center gap-2 md:flex">
            <StatusLED status="nominal" />
            <span className="text-secondary-foreground">Online</span>
            <Sep />
            <MissionClock zone="UTC" label="UTC" />
            <Sep />
          </span>
          <MissionClock zone="Asia/Kolkata" label="IST" />
          <span className="hidden items-center gap-2 lg:flex">
            <Sep />
            <MissionUptime />
          </span>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
