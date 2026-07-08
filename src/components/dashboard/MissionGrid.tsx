"use client";

import React, { useState, useSyncExternalStore } from "react";
import Terminal from "@/components/Terminal";
import AboutPanel from "./AboutPanel";
import SkillsPanel from "./SkillsPanel";
import ProjectsPanel from "./ProjectsPanel";
import ContactPanel from "./ContactPanel";
import { useTerminal, type PanelId } from "@/context/TerminalContext";
import { User, Zap, FolderGit2, Radio, SquareTerminal } from "lucide-react";

const CONTENT_HEIGHT = "h-[calc(100vh-11rem)] sm:h-[calc(100vh-12rem)]";
const DESKTOP_QUERY = "(min-width: 1024px)";

const TABS: { id: PanelId; label: string; icon: React.ReactNode }[] = [
  { id: "terminal", label: "Terminal", icon: <SquareTerminal size={13} /> },
  { id: "about", label: "About", icon: <User size={13} /> },
  { id: "skills", label: "Skills", icon: <Zap size={13} /> },
  { id: "projects", label: "Projects", icon: <FolderGit2 size={13} /> },
  { id: "contact", label: "Contact", icon: <Radio size={13} /> },
];

// Mirrors Tailwind's `lg` breakpoint so exactly one layout branch mounts —
// CSS-only hidden/visible toggling would keep both branches (including two
// Terminal + two ProjectsPanel instances) mounted at once.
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
      <div className={`grid w-full max-w-7xl gap-4 grid-cols-[1.3fr_1fr] grid-rows-1 ${CONTENT_HEIGHT}`}>
        <Terminal />
        <div className="grid grid-cols-2 grid-rows-2 gap-4 h-full min-h-0">
          <AboutPanel active={activePanel === "about"} className="min-h-0" bootDelayMs={150} />
          <SkillsPanel active={activePanel === "skills"} className="min-h-0" bootDelayMs={230} />
          <ProjectsPanel active={activePanel === "projects"} className="min-h-0" bootDelayMs={310} />
          <ContactPanel active={activePanel === "contact"} className="min-h-0" bootDelayMs={390} />
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full max-w-5xl flex flex-col ${CONTENT_HEIGHT}`}>
      <div
        role="tablist"
        aria-label="Dashboard panels"
        className="flex items-center gap-1 overflow-x-auto scrollbar-hide px-0.5 pb-2 shrink-0"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={mobileTab === tab.id}
            onClick={() => setMobileTab(tab.id)}
            className={`flex items-center gap-1 shrink-0 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
              mobileTab === tab.id
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:text-foreground"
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
