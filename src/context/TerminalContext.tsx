"use client";

import React, { createContext, useContext, useReducer, useCallback, useRef, useState } from "react";
import { TerminalLine, PROMPT, WELCOME_MESSAGE, HELP_TEXT, ABOUT_TEXT, SKILLS_TEXT, CONTACT_TEXT, NEOFETCH_OUTPUT, BANNER_TEXT, BANNER_TEXT_SM, formatProjectsOutput, getProjectsPage, fetchGithubProjects, Project } from "@/lib/terminal-commands";

export type ProjectsButtons = { page: number; totalPages: number };

type InteractiveMode = "normal" | "contact";

type TerminalState = {
  lines: TerminalLine[];
  interactiveMode: InteractiveMode;
};

type TerminalAction =
  | { type: "ADD_LINES"; lines: TerminalLine[] }
  | { type: "CLEAR" }
  | { type: "SET_MODE"; mode: InteractiveMode };

const initialState: TerminalState = {
  lines: [{ id: "welcome", type: "error", content: WELCOME_MESSAGE }],
  interactiveMode: "normal",
};

function terminalReducer(state: TerminalState, action: TerminalAction): TerminalState {
  switch (action.type) {
    case "ADD_LINES":
      return { ...state, lines: [...state.lines, ...action.lines] };
    case "CLEAR":
      return { ...state, lines: [] };
    case "SET_MODE":
      return { ...state, interactiveMode: action.mode };
    default:
      return state;
  }
}

type TerminalContextType = {
  lines: TerminalLine[];
  interactiveMode: InteractiveMode;
  executeCommand: (input: string) => void;
  setMode: (mode: InteractiveMode) => void;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  navToProjectsPage: (page: number) => void;
  cancelAndExecute: (cmd: string) => void;
};

const TerminalContext = createContext<TerminalContextType | null>(null);

export function TerminalProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(terminalReducer, initialState);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [projectsPage, setProjectsPage] = useState(1);
  const [projects, setProjects] = useState<Project[] | null>(null);
  const modeRef = useRef<InteractiveMode>("normal");

  const addLines = useCallback((lines: TerminalLine[]) => {
    dispatch({ type: "ADD_LINES", lines });
  }, []);

  const setMode = useCallback((mode: InteractiveMode) => {
    modeRef.current = mode;
    dispatch({ type: "SET_MODE", mode });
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
      const cmdLower = trimmed.toLowerCase();

      // === CONTACT MODE ===
      if (modeRef.current === "contact") {
        if (cmdLower === "cancel" || cmdLower === "exit" || cmdLower === "quit") {
          addLines([
            { id: `ci-${Date.now()}`, type: "input", content: `${PROMPT} ${trimmed}` },
            { id: `co-${Date.now()}`, type: "output", content: "✗ Message cancelled. Returning to normal mode." },
          ]);
          setMode("normal");
          scrollToBottom();
          return;
        }
        // Send the message
        const msgs: TerminalLine[] = [
          { id: `mi-${Date.now()}`, type: "input", content: `${PROMPT} ${trimmed}` },
          { id: `mo-${Date.now()}`, type: "output", content: "[░░░░░░░░░░░░░░░░░░░░] 0%  Connecting..." },
        ];
        addLines(msgs);
        scrollToBottom();

        const steps = [
          { delay: 400, text: "[██░░░░░░░░░░░░░░░░░░] 10%  Encrypting..." },
          { delay: 800, text: "[██████░░░░░░░░░░░░░░] 30%  Sending..." },
          { delay: 1200, text: "[████████████░░░░░░░░] 60%  Transmitting..." },
          { delay: 1600, text: "[██████████████████░░] 90%  Delivered..." },
        ];
        steps.forEach(({ delay, text }) => {
          setTimeout(() => {
            addLines([{ id: `p-${Date.now()}-${delay}`, type: "output", content: text }]);
            scrollToBottom();
          }, delay);
        });
        setTimeout(() => {
          addLines([
            { id: `pd-${Date.now()}`, type: "output", content: "[████████████████████] 100%  POSTED ✓" },
            { id: `ok-${Date.now()}`, type: "output", content: "\n✓ Message sent! Kevin will get back to you soon.\n" },
          ]);
          setMode("normal");
          scrollToBottom();
        }, 2000);
        return;
      }

      // === NORMAL MODE ===
      const args = trimmed.split(/\s+/);
      const cmd = args[0]?.toLowerCase() || "";

      const inputLine: TerminalLine = { id: `input-${Date.now()}`, type: "input", content: `${PROMPT} ${trimmed}` };
      const newLines: TerminalLine[] = [inputLine];
      let outputContent = "";

      switch (cmd) {
        case "": break;
        case "help": outputContent = HELP_TEXT; break;
        case "about": outputContent = ABOUT_TEXT; break;
        case "skills": outputContent = SKILLS_TEXT; break;

        case "projects": {
          const page = Math.max(1, parseInt(args[1]) || 1);
          const inputLine: TerminalLine = { id: `input-${Date.now()}`, type: "input", content: `${PROMPT} ${trimmed}` };
          addLines([inputLine]);
          scrollToBottom();
          showProjectsPage(page);
          return;
        }

        case "contact": {
          newLines.push({
            id: `cp-${Date.now()}`, type: "output",
            content: CONTACT_TEXT + "\n\n💬 Would you like to send me a message?\n   Type your message below, or type 'cancel' to exit:\n",
          });
          addLines(newLines);
          setMode("contact");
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
        default: outputContent = `bash: ${cmd}: command not found\nType 'help' for available commands.`; break;
      }

      if (outputContent) {
        newLines.push({ id: `output-${Date.now()}`, type: "output", content: outputContent });
      }

      addLines(newLines);
      scrollToBottom();
    },
    [addLines, setMode, scrollToBottom, showProjectsPage]
  );

  const cancelAndExecute = useCallback((cmd: string) => {
    if (modeRef.current === "contact") {
      modeRef.current = "normal";
      dispatch({ type: "SET_MODE", mode: "normal" });
      addLines([{ id: `cancel-${Date.now()}`, type: "output", content: "✗ Contact message cancelled. Executing command..." }]);
    }
    executeCommand(cmd);
  }, [addLines, executeCommand]);

  return (
    <TerminalContext.Provider
      value={{
        lines: state.lines,
        interactiveMode: state.interactiveMode,
        executeCommand,
        setMode,
        scrollRef,
        navToProjectsPage,
        cancelAndExecute,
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
