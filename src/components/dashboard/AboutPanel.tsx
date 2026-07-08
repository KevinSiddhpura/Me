"use client";

import { useEffect, useState } from "react";
import PanelFrame from "./PanelFrame";
import { PROFILE } from "@/lib/content";
import { fetchGithubProfile, type GithubProfileStats } from "@/lib/terminal-commands";
import { User } from "lucide-react";

export default function AboutPanel({
  active,
  className,
  bootDelayMs,
}: {
  active?: boolean;
  className?: string;
  bootDelayMs?: number;
}) {
  const [stats, setStats] = useState<GithubProfileStats | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchGithubProfile().then((result) => {
      if (!cancelled) setStats(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <PanelFrame
      id="panel-about"
      title="Identity"
      icon={<User size={14} className="text-primary" />}
      active={active}
      className={className}
      bootDelayMs={bootDelayMs}
    >
      <div className="space-y-3">
        <div>
          <p className="text-foreground font-semibold text-sm">{PROFILE.name}</p>
          <p className="text-muted-foreground">{PROFILE.handle}</p>
        </div>
        <p className="text-foreground">{PROFILE.tagline}</p>

        <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
          <span className="text-muted-foreground uppercase tracking-wide">Email</span>
          <span className="text-accent break-all">{PROFILE.email}</span>
        </div>

        <div>
          <h3 className="mb-1 font-semibold tracking-widest text-purple uppercase text-[10px]">
            Currently Focusing On
          </h3>
          <ul className="space-y-0.5 text-foreground">
            {PROFILE.focusAreas.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-1 font-semibold tracking-widest text-purple uppercase text-[10px]">
            GitHub Telemetry
          </h3>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="rounded-md border border-border px-1.5 py-1.5 text-center">
              <div className="font-mono text-sm text-primary tabular-nums">
                {stats ? stats.publicRepos : "···"}
              </div>
              <div className="text-[9px] uppercase tracking-wide text-muted-foreground">Repos</div>
            </div>
            <div className="rounded-md border border-border px-1.5 py-1.5 text-center">
              <div className="font-mono text-sm text-primary tabular-nums">
                {stats ? stats.followers : "···"}
              </div>
              <div className="text-[9px] uppercase tracking-wide text-muted-foreground">Followers</div>
            </div>
            <div className="rounded-md border border-border px-1.5 py-1.5 text-center">
              <div className="font-mono text-sm text-primary tabular-nums">
                {stats ? stats.memberSince : "···"}
              </div>
              <div className="text-[9px] uppercase tracking-wide text-muted-foreground">Since</div>
            </div>
          </div>
        </div>

        <p className="italic text-muted-foreground border-l-2 border-primary/50 pl-2">
          &ldquo;{PROFILE.quote}&rdquo;
        </p>
      </div>
    </PanelFrame>
  );
}
