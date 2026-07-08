"use client";

import React, { createContext, useContext, useReducer, useCallback, useRef, useState } from "react";
import { TerminalLine } from "@/lib/terminal-commands";
import { PROMPT, WELCOME_MESSAGE, HELP_TEXT, ABOUT_TEXT, SKILLS_TEXT, CONTACT_TEXT, NEOFETCH_OUTPUT, BANNER_TEXT, BANNER_TEXT_SM } from "@/lib/terminal-content";
import { formatProjectsOutput, getProjectsPage, fetchGithubProjects, Project } from "@/lib/terminal-commands";

export type ProjectsButtons = { page: number; totalPages: number };

export type PanelId = "terminal" | "about" | "skills" | "projects" | "contact";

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
  lines: [{ id: "welcome", type: "error", content: WELCOME_MESSAGE }],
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
  setActivePanel: (panel: PanelId) => void;
  completeBoot: () => void;
  openContactModal: () => void;
  closeContactModal: () => void;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  navToProjectsPage: (page: number) => void;
};

const TerminalContext = createContext<TerminalContextType | null>(null);

export function TerminalProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(terminalReducer, initialState);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [, setProjectsPage] = useState(1);
  const [projects, setProjects] = useState<Project[] | null>(null);

  const addLines = useCallback((lines: TerminalLine[]) => {
    dispatch({ type: "ADD_LINES", lines });
  }, []);

  const setActivePanel = useCallback((panel: PanelId) => {
    dispatch({ type: "SET_ACTIVE_PANEL", panel });
  }, []);

  const completeBoot = useCallback(() => {
    dispatch({ type: "BOOT_COMPLETE" });
  }, []);

  const openContactModal = useCallback(() => {
    dispatch({ type: "OPEN_CONTACT_MODAL" });
  }, []);

  const closeContactModal = useCallback(() => {
    dispatch({ type: "CLOSE_CONTACT_MODAL" });
  }, []);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 50);
  }, []);

  const showProjectsPage = useCallback(async (page: number) => {
    setProjectsPage(page);

    // Fetch if not yet loaded
    let currentProjects = projects;
    if (!currentProjects) {
      addLines([{ id: `load-${Date.now()}`, type: "output", content: "Fetching projects from GitHub..." }]);
      scrollToBottom();
      currentProjects = await fetchGithubProjects();
      setProjects(currentProjects);
    }

    const { totalPages } = getProjectsPage(currentProjects, page);
    const inputLine: TerminalLine = {
      id: `input-${Date.now()}`, type: "input",
      content: `${PROMPT} projects ${page}`,
    };
    const outLine: TerminalLine = {
      id: `proj-${Date.now()}`, type: "output",
      content: formatProjectsOutput(currentProjects, page),
      projectsButtons: { page, totalPages },
    };
    addLines([inputLine, outLine]);
    scrollToBottom();
  }, [projects, addLines, scrollToBottom]);

  const navToProjectsPage = useCallback((page: number) => {
    showProjectsPage(page);
  }, [showProjectsPage]);

  const executeCommand = useCallback(
    (input: string) => {
      const trimmed = input.trim();

      const args = trimmed.split(/\s+/);
      const cmd = args[0]?.toLowerCase() || "";

      const inputLine: TerminalLine = { id: `input-${Date.now()}`, type: "input", content: `${PROMPT} ${trimmed}` };
      const newLines: TerminalLine[] = [inputLine];
      let outputContent = "";

      switch (cmd) {
        case "": break;
        case "help": outputContent = HELP_TEXT; break;
        case "about": outputContent = ABOUT_TEXT; dispatch({ type: "SET_ACTIVE_PANEL", panel: "about" }); break;
        case "skills": outputContent = SKILLS_TEXT; dispatch({ type: "SET_ACTIVE_PANEL", panel: "skills" }); break;

        case "projects": {
          const page = Math.max(1, parseInt(args[1]) || 1);
          const inputLine: TerminalLine = { id: `input-${Date.now()}`, type: "input", content: `${PROMPT} ${trimmed}` };
          addLines([inputLine]);
          dispatch({ type: "SET_ACTIVE_PANEL", panel: "projects" });
          scrollToBottom();
          showProjectsPage(page);
          return;
        }

        case "contact": {
          newLines.push({
            id: `cp-${Date.now()}`, type: "output",
            content: CONTACT_TEXT + "\n\n💬 Opening comms uplink...",
          });
          addLines(newLines);
          dispatch({ type: "SET_ACTIVE_PANEL", panel: "contact" });
          dispatch({ type: "OPEN_CONTACT_MODAL" });
          scrollToBottom();
          return;
        }

        case "github":
          outputContent = "Opening GitHub profile...\nhttps://github.com/KevinSiddhpura";
          setTimeout(() => window.open("https://github.com/KevinSiddhpura", "_blank"), 500);
          break;
        case "linkedin":
          outputContent = "Opening LinkedIn profile...\nhttps://www.linkedin.com/in/kevinsiddhpura/";
          setTimeout(() => window.open("https://www.linkedin.com/in/kevinsiddhpura/", "_blank"), 500);
          break;
        case "neofetch": outputContent = NEOFETCH_OUTPUT; break;
        case "clear": dispatch({ type: "CLEAR" }); return;
        case "whoami": outputContent = "guest@kevin-portfolio — Kevin Siddhpura, Developer from Rajkot, India"; break;
        case "date": outputContent = new Date().toString(); break;
        case "banner":
          newLines.push(
            { id: `bm-${Date.now()}`, type: "output", content: BANNER_TEXT_SM, mobileOnly: true },
            { id: `bd-${Date.now()}`, type: "output", content: BANNER_TEXT, desktopOnly: true }
          );
          addLines(newLines);
          scrollToBottom();
          return;
        case "ls": outputContent = "about.txt  skills.txt  projects.txt  contact.txt  README.md"; break;
        case "pwd": outputContent = "/home/guest/portfolio"; break;
        case "echo": outputContent = args.slice(1).join(" ") || "echo: nothing to echo"; break;
        case "sudo": outputContent = "Nice try! But I'm already root here 😎\nPermission denied: this is a sandboxed terminal."; break;
        case "rm": outputContent = "Nice try! This terminal is read-only for a reason 😅\nNothing was deleted (or ever will be)."; break;
        case "coffee": outputContent = "☕ Brewing...\nError 418: I'm a teapot.\n(This terminal runs on determination, not caffeine.)"; break;
        case "42": outputContent = "The answer to life, the universe, and everything.\nUnfortunately, I still can't tell you what the question was."; break;
        default: outputContent = `bash: ${cmd}: command not found\nType 'help' for available commands.`; break;
      }

      if (outputContent) {
        newLines.push({ id: `output-${Date.now()}`, type: "output", content: outputContent });
      }

      addLines(newLines);
      scrollToBottom();
    },
    [addLines, scrollToBottom, showProjectsPage]
  );

  return (
    <TerminalContext.Provider
      value={{
        lines: state.lines,
        activePanel: state.activePanel,
        booted: state.booted,
        contactModalOpen: state.contactModalOpen,
        executeCommand,
        setActivePanel,
        completeBoot,
        openContactModal,
        closeContactModal,
        scrollRef,
        navToProjectsPage,
      }}
    >
      {children}
    </TerminalContext.Provider>
  );
}

export function useTerminal() {
  const ctx = useContext(TerminalContext);
  if (!ctx) throw new Error("useTerminal must be used within TerminalProvider");
  return ctx;
}
