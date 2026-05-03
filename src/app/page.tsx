"use client";

import { TerminalProvider } from "@/context/TerminalContext";
import PortfolioShell from "@/components/PortfolioShell";

export default function Home() {
  return (
    <TerminalProvider>
      <PortfolioShell />
    </TerminalProvider>
  );
}
