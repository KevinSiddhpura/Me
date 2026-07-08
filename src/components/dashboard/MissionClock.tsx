"use client";

import { useEffect, useState } from "react";

type MissionClockProps = {
  zone: string;
  label: string;
};

function formatTime(date: Date, zone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

export default function MissionClock({ zone, label }: MissionClockProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = now ? formatTime(now, zone) : "--:--:--";

  return (
    <span className="tabular-nums">
      {label} {time}
    </span>
  );
}
