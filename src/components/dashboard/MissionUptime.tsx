"use client";

import { useEffect, useState } from "react";
import { useTerminal } from "@/context/TerminalContext";

function formatElapsed(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

export default function MissionUptime() {
  const { booted } = useTerminal();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!booted) return;

    const start = Date.now();
    const id = setInterval(() => setElapsed(Date.now() - start), 1000);
    return () => clearInterval(id);
  }, [booted]);

  return <span className="tabular-nums">T+{formatElapsed(elapsed)}</span>;
}
