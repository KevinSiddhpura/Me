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

  // First tick right away (no 1s "--:--:--" gap), then on each second
  // boundary so the readout changes in step with the wall clock.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      setNow(new Date());
      timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    timer = setTimeout(tick, 0);
    return () => clearTimeout(timer);
  }, []);

  const time = now ? formatTime(now, zone) : "--:--:--";

  return (
    <span className="tabular-nums">
      {label} {time}
    </span>
  );
}
