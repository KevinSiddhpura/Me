"use client";

import { useEffect, useState } from "react";
import PanelFrame from "./PanelFrame";
import StatusLED from "./StatusLED";
import { fetchGithubProjects, getProjectsPage, type Project } from "@/lib/terminal-commands";
import { languageColor } from "@/lib/language-colors";
import { FolderGit2, Star, ChevronLeft, ChevronRight } from "lucide-react";

const PER_PAGE = 2;

const pagerButton =
  "flex size-7 items-center justify-center rounded-md border border-border text-secondary-foreground transition-colors duration-150 hover:bg-raised hover:text-foreground disabled:pointer-events-none disabled:opacity-30";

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
  const { projects: pageProjects, totalPages, page: currentPage } = getProjectsPage(projects ?? [], page, PER_PAGE);

  const meta = loading ? (
    <span className="flex items-center gap-2">
      <StatusLED status="caution" live />
      Fetching
    </span>
  ) : (
    <span className="tabular-nums">{projects.length} repos</span>
  );

  return (
    <PanelFrame
      id="panel-projects"
      title="Open-source feed"
      icon={<FolderGit2 size={16} strokeWidth={1.5} />}
      meta={meta}
      active={active}
      className={className}
      bootDelayMs={bootDelayMs}
    >
      {loading ? (
        <p className="text-muted-foreground">Fetching repositories from GitHub</p>
      ) : pageProjects.length === 0 ? (
        <p className="text-muted-foreground">No public repositories found</p>
      ) : (
        <div className="flex h-full flex-col">
          <ul className="-mt-1 divide-y divide-border">
            {pageProjects.map((p) => {
              const topics = p.tech.filter((t) => t.toLowerCase() !== p.language.toLowerCase());
              return (
                <li key={p.name}>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-2 block rounded-sm px-2 py-3 transition-colors duration-150 hover:bg-raised/60"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate font-medium text-foreground group-hover:text-primary transition-colors duration-150">
                        {p.name}
                      </span>
                      <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground tabular-nums">
                        <Star size={12} strokeWidth={1.5} />
                        {p.stars ?? 0}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-secondary-foreground">{p.description}</p>
                    <div className="mt-2 flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
                      {p.language !== "N/A" && (
                        <span className="flex shrink-0 items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="size-2 rounded-full"
                            style={{ backgroundColor: languageColor(p.language) }}
                          />
                          {p.language}
                        </span>
                      )}
                      {topics.length > 0 && <span className="truncate">{topics.join(" · ")}</span>}
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>

          {totalPages > 1 && (
            <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
                aria-label="Previous page"
                className={pagerButton}
              >
                <ChevronLeft size={16} strokeWidth={1.5} />
              </button>
              <span className="text-xs text-muted-foreground tabular-nums">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage >= totalPages}
                aria-label="Next page"
                className={pagerButton}
              >
                <ChevronRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
      )}
    </PanelFrame>
  );
}
