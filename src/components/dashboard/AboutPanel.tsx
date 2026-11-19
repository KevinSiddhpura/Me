"use client";

import { useEffect, useState } from "react";
import PanelFrame from "./PanelFrame";
import { PROFILE } from "@/lib/content";
import { fetchGithubProfile, type GithubProfileStats } from "@/lib/terminal-commands";
import { User } from "lucide-react";

function Stat({ label, value }: { label: string; value: number | undefined }) {
  return (
    <div className="min-w-0">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 text-lg leading-6 font-medium text-foreground tabular-nums">
        {value ?? <span className="text-muted-foreground">–</span>}
      </div>
    </div>
  );
}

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
      icon={<User size={16} strokeWidth={1.5} />}
      active={active}
      className={className}
      bootDelayMs={bootDelayMs}
    >
      <div className="space-y-5">
        <div>
          <p className="text-[15px] leading-6 font-medium text-foreground">{PROFILE.name}</p>
          <p className="text-secondary-foreground">{PROFILE.tagline}</p>
          <a
            href={`mailto:${PROFILE.email}`}
            className="mt-2 inline-block break-all text-foreground underline decoration-muted-foreground/50 underline-offset-4 transition-colors duration-150 hover:text-primary hover:decoration-primary/60"
          >
            {PROFILE.email}
          </a>
        </div>

        <div>
          <h3 className="mb-2 text-xs font-medium text-muted-foreground">Currently focusing on</h3>
          <ul className="space-y-1 text-secondary-foreground">
            {PROFILE.focusAreas.map((f) => (
              <li key={f} className="flex gap-2">
                <span aria-hidden="true" className="text-muted-foreground">·</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-2 text-xs font-medium text-muted-foreground">On GitHub</h3>
          <div className="grid grid-cols-3 gap-4 border-t border-border pt-3">
            <Stat label="Repos" value={stats?.publicRepos} />
            <Stat label="Followers" value={stats?.followers} />
            <Stat label="Since" value={stats?.memberSince} />
          </div>
        </div>

        <p className="border-l border-foreground/15 pl-3 text-secondary-foreground">
          &ldquo;{PROFILE.quote}&rdquo;
        </p>
      </div>
    </PanelFrame>
  );
}
