"use client";

import React, { createContext, useContext, useReducer, useCallback, useMemo } from "react";
import {
  WELCOME_MESSAGE,
  WELCOME_MESSAGE_SM,
  HELP_TEXT,
  ABOUT_TEXT,
  SKILLS_TEXT,
  CONTACT_TEXT,
  NEOFETCH_OUTPUT,
  BANNER_TEXT,
  BANNER_TEXT_SM,
} from "@/lib/terminal-content";
import {
  formatProjectsOutput,
  fetchGithubProjects,
  getCachedProjects,
  type TerminalLine,
} from "@/lib/terminal-commands";

export type PanelId = "terminal" | "about" | "skills" | "projects" | "contact";

const GITHUB_URL = "https://github.com/KevinSiddhpura";
const LINKEDIN_URL = "https://www.linkedin.com/in/kevin-siddhpura/";

type TerminalState = {
  lines: TerminalLine[];
  activePanel: PanelId;
  booted: boolean;
  contactModalOpen: boolean;
};

type TerminalAction =
  | { type: "ADD_LINES"; lines: TerminalLine[] }
  | { type: "CLEAR" }
  | { type: "SET_ACTIVE_PANEL"; panel: PanelId }
  | { type: "BOOT_COMPLETE" }
  | { type: "OPEN_CONTACT_MODAL" }
  | { type: "CLOSE_CONTACT_MODAL" };

const initialState: TerminalState = {
  lines: [
    { id: "welcome", type: "output", content: WELCOME_MESSAGE, desktopOnly: true },
    { id: "welcome-sm", type: "output", content: WELCOME_MESSAGE_SM, mobileOnly: true },
  ],
  activePanel: "terminal",
  booted: false,
  contactModalOpen: false,
};

function terminalReducer(state: TerminalState, action: TerminalAction): TerminalState {
  switch (action.type) {
    case "ADD_LINES":
      return { ...state, lines: [...state.lines, ...action.lines] };
    case "CLEAR":
      return { ...state, lines: [] };
    case "SET_ACTIVE_PANEL":
      return { ...state, activePanel: action.panel };
    case "BOOT_COMPLETE":
      return { ...state, booted: true };
    case "OPEN_CONTACT_MODAL":
      return { ...state, contactModalOpen: true };
    case "CLOSE_CONTACT_MODAL":
      return { ...state, contactModalOpen: false };
    default:
      return state;
  }
}

type TerminalContextType = {
  lines: TerminalLine[];
  activePanel: PanelId;
  booted: boolean;
  contactModalOpen: boolean;
  executeCommand: (input: string) => void;
  completeBoot: () => void;
  openContactModal: () => void;
  closeContactModal: () => void;
};

const TerminalContext = createContext<TerminalContextType | null>(null);

// Monotonic line ids. Timestamps collide when two lines are added in the
// same millisecond.
let lineCounter = 0;
const nextLineId = () => String(++lineCounter);

const output = (content: string, extra?: Partial<TerminalLine>): TerminalLine => ({
  id: nextLineId(),
  type: "output",
  content,
  ...extra,
});

// Static replies, keyed by command.
const STATIC_OUTPUT: Record<string, string> = {
  help: HELP_TEXT,
  about: ABOUT_TEXT,
  skills: SKILLS_TEXT,
  neofetch: NEOFETCH_OUTPUT,
  whoami: "guest@kevin-portfolio — Kevin Siddhpura, Developer from Rajkot, India",
  ls: "about.txt  skills.txt  projects.txt  contact.txt  README.md",
  pwd: "/home/guest/portfolio",
  sudo: "Nice try. You're a guest here, not root.\nPermission denied: this is a sandboxed terminal.",
  rm: "Nice try. This terminal is read-only for a reason.\nNothing was deleted (or ever will be).",
  coffee: "Brewing...\nError 418: I'm a teapot.\n(This terminal runs on determination, not caffeine.)",
  "42": "The answer to life, the universe, and everything.\nUnfortunately, I still can't tell you what the question was.",
};

const PANEL_FOR_COMMAND: Partial<Record<string, PanelId>> = {
  about: "about",
  skills: "skills",
  projects: "projects",
  contact: "contact",
};

export function TerminalProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(terminalReducer, initialState);

  const addLines = useCallback((lines: TerminalLine[]) => {
    dispatch({ type: "ADD_LINES", lines });
  }, []);

  const completeBoot = useCallback(() => dispatch({ type: "BOOT_COMPLETE" }), []);
  const openContactModal = useCallback(() => dispatch({ type: "OPEN_CONTACT_MODAL" }), []);
  const closeContactModal = useCallback(() => dispatch({ type: "CLOSE_CONTACT_MODAL" }), []);

  const showProjectsPage = useCallback(
    async (page: number) => {
      let projects = getCachedProjects();
      if (!projects) {
        addLines([output("Fetching projects from GitHub...")]);
        projects = await fetchGithubProjects();
      }
      addLines([output(formatProjectsOutput(projects, page))]);
    },
    [addLines]
  );

  const executeCommand = useCallback(
    (input: string) => {
      const trimmed = input.trim();
      const args = trimmed.split(/\s+/);
      const cmd = args[0]?.toLowerCase() || "";

      if (cmd === "clear") {
        dispatch({ type: "CLEAR" });
        return;
      }

      const lines: TerminalLine[] = [{ id: nextLineId(), type: "input", content: trimmed }];
      const panel = PANEL_FOR_COMMAND[cmd];
      if (panel) dispatch({ type: "SET_ACTIVE_PANEL", panel });

      switch (cmd) {
        case "":
          break;
        case "projects":
          addLines(lines);
          showProjectsPage(Math.max(1, parseInt(args[1]) || 1));
          return;
        case "contact":
          lines.push(output(CONTACT_TEXT + "\nOpening the message form..."));
          dispatch({ type: "OPEN_CONTACT_MODAL" });
          break;
        // Open synchronously: this still runs inside the keypress/click
        // gesture, so popup blockers allow the new tab.
        case "github":
          lines.push(output(`Opening GitHub profile...\n${GITHUB_URL}`));
          window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
          break;
        case "linkedin":
          lines.push(output(`Opening LinkedIn profile...\n${LINKEDIN_URL}`));
          window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer");
          break;
        case "date":
          lines.push(output(new Date().toString()));
          break;
        case "echo":
          lines.push(output(args.slice(1).join(" ") || "echo: nothing to echo"));
          break;
        case "banner":
          lines.push(
            output(BANNER_TEXT_SM, { mobileOnly: true }),
            output(BANNER_TEXT, { desktopOnly: true })
          );
          break;
        default:
          lines.push(
            output(STATIC_OUTPUT[cmd] ?? `bash: ${cmd}: command not found\nType 'help' for available commands.`)
          );
      }

      addLines(lines);
    },
    [addLines, showProjectsPage]
  );

  const value = useMemo(
    () => ({
      lines: state.lines,
      activePanel: state.activePanel,
      booted: state.booted,
      contactModalOpen: state.contactModalOpen,
      executeCommand,
      completeBoot,
      openContactModal,
      closeContactModal,
    }),
    [state, executeCommand, completeBoot, openContactModal, closeContactModal]
  );

  return <TerminalContext.Provider value={value}>{children}</TerminalContext.Provider>;
}

export function useTerminal() {
  const ctx = useContext(TerminalContext);
  if (!ctx) throw new Error("useTerminal must be used within TerminalProvider");
  return ctx;
}
