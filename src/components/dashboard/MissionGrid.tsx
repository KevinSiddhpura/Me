"use client";

import React, { useState, useSyncExternalStore } from "react";
import Terminal from "@/components/Terminal";
import AboutPanel from "./AboutPanel";
import SkillsPanel from "./SkillsPanel";
import ProjectsPanel from "./ProjectsPanel";
import ContactPanel from "./ContactPanel";
import { useTerminal, type PanelId } from "@/context/TerminalContext";
import { User, Zap, FolderGit2, Radio, SquareTerminal } from "lucide-react";

const DESKTOP_QUERY = "(min-width: 1024px)";

const TABS: { id: PanelId; label: string; icon: React.ReactNode }[] = [
  { id: "terminal", label: "Terminal", icon: <SquareTerminal size={16} strokeWidth={1.5} /> },
  { id: "about", label: "About", icon: <User size={16} strokeWidth={1.5} /> },
  { id: "skills", label: "Skills", icon: <Zap size={16} strokeWidth={1.5} /> },
  { id: "projects", label: "Projects", icon: <FolderGit2 size={16} strokeWidth={1.5} /> },
  { id: "contact", label: "Contact", icon: <Radio size={16} strokeWidth={1.5} /> },
];

function subscribeToDesktopQuery(callback: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getIsDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getIsDesktopServerSnapshot() {
  return false;
}

function useIsDesktop() {
  return useSyncExternalStore(subscribeToDesktopQuery, getIsDesktopSnapshot, getIsDesktopServerSnapshot);
}

export default function MissionGrid() {
  const { activePanel } = useTerminal();
  const [mobileTab, setMobileTab] = useState<PanelId>("terminal");
  const isDesktop = useIsDesktop();

  if (isDesktop) {
    return (
      <div className="grid h-full w-full max-w-7xl grid-cols-2 gap-4">
        <Terminal />
        <div className="grid h-full min-h-0 grid-cols-2 grid-rows-[1.2fr_1fr] gap-4">
          <AboutPanel active={activePanel === "about"} className="min-h-0" bootDelayMs={50} />
          <SkillsPanel active={activePanel === "skills"} className="min-h-0" bootDelayMs={100} />
          <ProjectsPanel active={activePanel === "projects"} className="min-h-0" bootDelayMs={150} />
          <ContactPanel active={activePanel === "contact"} className="min-h-0" bootDelayMs={200} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full max-w-5xl flex-col">
      <div
        role="tablist"
        aria-label="Dashboard panels"
        className="-mx-4 flex shrink-0 items-center gap-1 overflow-x-auto px-4 pb-3 scrollbar-hide"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={mobileTab === tab.id}
            onClick={() => setMobileTab(tab.id)}
            className={`flex h-8 shrink-0 items-center gap-2 rounded-lg border px-3 text-[13px] transition-colors duration-150 ${
              mobileTab === tab.id
                ? "border-border bg-raised text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]"
                : "border-transparent text-secondary-foreground hover:text-foreground"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0">
        {mobileTab === "terminal" && <Terminal />}
        {mobileTab === "about" && <AboutPanel active className="h-full" />}
        {mobileTab === "skills" && <SkillsPanel active className="h-full" />}
        {mobileTab === "projects" && <ProjectsPanel active className="h-full" />}
        {mobileTab === "contact" && <ContactPanel active className="h-full" />}
      </div>
    </div>
  );
}
