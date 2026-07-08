"use client";

import { useEffect, useState } from "react";
import PanelFrame from "./PanelFrame";
import { fetchGithubProjects, getProjectsPage, type Project } from "@/lib/terminal-commands";
import { FolderGit2, Star, ChevronLeft, ChevronRight } from "lucide-react";

export default function ProjectsPanel({
  active,
  className,
  bootDelayMs,
}: {
  active?: boolean;
  className?: string;
  bootDelayMs?: number;
}) {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    fetchGithubProjects().then((result) => {
      if (!cancelled) setProjects(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const loading = projects === null;
  const { projects: pageProjects, totalPages, page: currentPage } = getProjectsPage(projects ?? [], page);

  return (
    <PanelFrame
      id="panel-projects"
      title="Open-Source Feed"
      icon={<FolderGit2 size={14} className="text-primary" />}
      status={loading ? "caution" : "nominal"}
      active={active}
      className={className}
      bootDelayMs={bootDelayMs}
    >
      {loading ? (
        <p className="text-caution">◍ ACQUIRING SIGNAL... fetching repositories from GitHub</p>
      ) : pageProjects.length === 0 ? (
        <p className="text-muted-foreground">No repositories found.</p>
      ) : (
        <div className="space-y-3">
          {pageProjects.map((p) => (
            <a
              key={p.name}
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-md border border-border p-2.5 hover:border-primary/60 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-foreground truncate">{p.name}</span>
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground shrink-0">
                  <Star size={10} /> {p.stars ?? 0}
                </span>
              </div>
              <p className="mt-1 text-muted-foreground line-clamp-2">{p.description}</p>
              {p.tech.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded border border-border px-1.5 py-0.5 text-[9px] text-accent">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </a>
          ))}

          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
                className="flex items-center gap-1 rounded-md border border-border px-2 py-1 text-foreground hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={12} /> Prev
              </button>
              <span className="text-[10px] text-muted-foreground">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage >= totalPages}
                className="flex items-center gap-1 rounded-md border border-border px-2 py-1 text-foreground hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                Next <ChevronRight size={12} />
              </button>
            </div>
          )}
        </div>
      )}
    </PanelFrame>
  );
}
