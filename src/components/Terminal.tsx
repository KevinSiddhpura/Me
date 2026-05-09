"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useTerminal } from "@/context/TerminalContext";
import { PROMPT, PROMPT_SHORT, AUTOCOMPLETE_COMMANDS } from "@/lib/terminal-commands";
import { Card } from "@/components/ui/card";
import { Terminal as TerminalIcon, ChevronLeft, ChevronRight } from "lucide-react";

function LinkifyText({ text }: { text: string }) {
  // Match full URLs (https://...) and bare domains like github.com/User/Repo
  const urlRegex = /(https?:\/\/[^\s<>"'`]+|(?:github\.com|linkedin\.com|kevinsidd\.dev)\/[^\s<>"'`]*)/gi;
  const parts = text.split(urlRegex);
  const matches = text.match(urlRegex) || [];

  if (matches.length === 0) return <>{text}</>;

  const result: React.ReactNode[] = [];
  let matchIndex = 0;

  parts.forEach((part, i) => {
    if (i > 0 && matchIndex < matches.length && part === matches[matchIndex]) {
      const href = part.startsWith("http") ? part : `https://${part}`;
      result.push(
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#58a6ff] underline hover:text-[#79c0ff] transition-colors cursor-pointer"
          onClick={(e) => e.stopPropagation()}
        >
          {part}
        </a>
      );
      matchIndex++;
    } else {
      result.push(<span key={i}>{part}</span>);
    }
  });

  return <>{result}</>;
}

function parseOutput(content: string): React.ReactNode {
  const lines = content.split("\n");
  return lines.map((line, i) => {
    // Pure box-drawing border lines (╔═══╗ / ╚═══╝ style) — may contain long runs of ═
    if (line.startsWith("╔") || line.startsWith("╚")) {
      return (
        <div key={i} className="overflow-x-auto whitespace-nowrap text-[#a371f7]">
          {line}
        </div>
      );
    }
    // Box content lines and corner chars
    if (line.startsWith("║") || line.startsWith("╰") || line.startsWith("╭") || line.startsWith("├")) {
      return (
        <div key={i} className="text-[#a371f7]">
          <LinkifyText text={line} />
        </div>
      );
    }
    // Card border-only lines (┌ / └ — may contain long runs of ─)
    if (line.startsWith("┌") || line.startsWith("└")) {
      return (
        <div key={i} className="overflow-x-auto whitespace-nowrap text-[#8b949e]">
          {line}
        </div>
      );
    }
    // Card content lines
    if (line.startsWith("│")) {
      return (
        <div key={i} className="text-[#8b949e] break-all">
          <LinkifyText text={line} />
        </div>
      );
    }
    // URL/link lines
    if (line.includes("https://") || line.includes("github.com") || line.includes("linkedin.com")) {
      return (
        <div key={i} className="text-[#58a6ff] break-all">
          <LinkifyText text={line} />
        </div>
      );
    }
    // Contact items
    if (line.startsWith("📧") || line.startsWith("💬") || line.startsWith("📸") || line.startsWith("🌐")) {
      return (
        <div key={i} className="text-[#d29922] break-all">
          <LinkifyText text={line} />
        </div>
      );
    }
    // LinkedIn/GitHub contact
    if (line.startsWith("🔗") || line.startsWith("💼")) {
      return (
        <div key={i} className="text-[#58a6ff] break-all">
          <LinkifyText text={line} />
        </div>
      );
    }
    // Skill bars — preserve spacing via whitespace-pre, scroll horizontally if too wide
    if (line.includes("████") || line.includes("░░░░")) {
      return (
        <div key={i} className="overflow-x-auto">
          <div className="whitespace-pre text-[#3fb950]">{line}</div>
        </div>
      );
    }
    // Separator lines
    if (line.startsWith("━━━") || line.startsWith("───") || line.startsWith("──") || line.startsWith("─────")) {
      return (
        <div key={i} className="overflow-x-auto whitespace-nowrap text-[#484f58]">
          {line}
        </div>
      );
    }
    // Section headers (ALL CAPS or with special chars)
    if (line.match(/^[A-Z][a-z]+:/) || line.match(/^[A-Z\s&]+$/)) {
      return (
        <div key={i} className="text-[#a371f7] font-semibold mt-1">
          {line}
        </div>
      );
    }
    // Error messages
    if (line.includes("command not found") || line.includes("Permission denied")) {
      return (
        <div key={i} className="text-[#f85149]">
          {line}
        </div>
      );
    }
    // Tips / muted text
    if (line.startsWith("Tip:") || line.startsWith("→") || line.startsWith("←") || line.startsWith("Page ")) {
      return (
        <div key={i} className="text-[#8b949e] text-xs mt-1">
          {line}
        </div>
      );
    }
    return (
      <div key={i}>
        <LinkifyText text={line} />
      </div>
    );
  });
}

export default function Terminal() {
  const { lines, interactiveMode, executeCommand, scrollRef, navToProjectsPage } = useTerminal();
  const [input, setInput] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyPos, setHistoryPos] = useState(-1);

  const focusInput = useCallback(() => { inputRef.current?.focus(); }, []);

  useEffect(() => { focusInput(); }, [focusInput]);

  const handleSubmit = useCallback(
    (cmd: string) => {
      if (cmd.trim()) setCommandHistory((prev) => [...prev, cmd.trim()]);
      executeCommand(cmd);
      setInput(""); setSuggestion(""); setHistoryPos(-1);
    },
    [executeCommand]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const match = AUTOCOMPLETE_COMMANDS.find((c) => c.startsWith(input));
        if (match) { setInput(match); setSuggestion(""); }
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (commandHistory.length > 0) {
          const np = historyPos < commandHistory.length - 1 ? historyPos + 1 : historyPos;
          setHistoryPos(np);
          setInput(commandHistory[commandHistory.length - 1 - np] || "");
        }
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyPos > 0) {
          const np = historyPos - 1;
          setHistoryPos(np);
          setInput(commandHistory[commandHistory.length - 1 - np] || "");
        } else { setHistoryPos(-1); setInput(""); }
        return;
      }
      if (e.key === "l" && e.ctrlKey) { e.preventDefault(); executeCommand("clear"); return; }
    },
    [input, historyPos, commandHistory, executeCommand]
  );

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInput(val);
    if (val.length > 0) {
      const match = AUTOCOMPLETE_COMMANDS.find((c) => c.startsWith(val) && c !== val);
      setSuggestion(match || "");
    } else { setSuggestion(""); }
  }, []);

  const inContact = interactiveMode === "contact";

  return (
    <div className="flex flex-col items-center px-1.5 sm:px-4 pt-[84px] sm:pt-24 pb-[76px] sm:pb-24 min-h-screen" onClick={focusInput}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-4xl h-[calc(100vh-10rem)] sm:h-[calc(100vh-12rem)]"
      >
        <Card className="h-full flex flex-col bg-[#0d1117]/95 backdrop-blur-md border-[#30363d] shadow-2xl shadow-black/50 overflow-hidden">
          {/* Terminal Header */}
          <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 bg-[#161b22] border-b border-[#30363d] select-none">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="flex gap-1 sm:gap-1.5">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#f85149]" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#d29922]" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#3fb950]" />
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 text-[#8b949e] text-[11px] sm:text-xs">
              <TerminalIcon size={12} className="sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">guest@kevin-portfolio: ~</span>
            </div>
            <span className="hidden sm:inline-flex items-center rounded-full border border-[#30363d] px-2 py-0 text-[10px] text-[#8b949e]">
              v1.0
            </span>
          </div>

          {/* Terminal Body */}
          <div ref={scrollRef} className="flex-1 p-2.5 sm:p-4 overflow-y-auto overflow-x-hidden">
            <div className="font-mono terminal-body-text text-xs sm:text-sm leading-relaxed break-words">
              {lines.map((line) => (
                <div
                  key={line.id}
                  className={`animate-fade-in${line.mobileOnly ? " sm:hidden" : line.desktopOnly ? " hidden sm:block" : ""}`}
                >
                  {line.type === "input" ? (
                    <div className="text-[#3fb950]">
                      <span className="text-[#58a6ff]">{PROMPT}</span>{" "}
                      <span className="text-[#c9d1d9]">
                        {typeof line.content === "string" ? line.content.replace(PROMPT + " ", "") : ""}
                      </span>
                    </div>
                  ) : (
                    <div className={`${line.type === "error" ? "text-[#f85149]" : "text-[#c9d1d9]"} mb-1`}>
                      {typeof line.content === "string" ? parseOutput(line.content) : null}
                    </div>
                  )}

                  {/* Projects pagination buttons */}
                  {line.projectsButtons && line.projectsButtons.totalPages > 1 && (
                    <div className="flex items-center gap-1.5 sm:gap-2 mt-2 mb-3">
                      <button
                        onClick={(e) => { e.stopPropagation(); navToProjectsPage(line.projectsButtons!.page - 1); }}
                        disabled={line.projectsButtons.page <= 1}
                        className="flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 rounded-md text-[11px] sm:text-xs font-medium
                          bg-[#21262d] border border-[#30363d] text-[#c9d1d9]
                          hover:bg-[#30363d] hover:text-white
                          disabled:opacity-30 disabled:cursor-not-allowed
                          transition-all duration-150"
                      >
                        <ChevronLeft size={10} className="sm:w-3 sm:h-3" /> Prev
                      </button>
                      <span className="text-[11px] sm:text-xs text-[#8b949e] px-1 sm:px-2">
                        {line.projectsButtons.page} / {line.projectsButtons.totalPages}
                      </span>
                      <button
                        onClick={(e) => { e.stopPropagation(); navToProjectsPage(line.projectsButtons!.page + 1); }}
                        disabled={line.projectsButtons.page >= line.projectsButtons.totalPages}
                        className="flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 rounded-md text-[11px] sm:text-xs font-medium
                          bg-[#21262d] border border-[#30363d] text-[#c9d1d9]
                          hover:bg-[#30363d] hover:text-white
                          disabled:opacity-30 disabled:cursor-not-allowed
                          transition-all duration-150"
                      >
                        Next <ChevronRight size={10} className="sm:w-3 sm:h-3" />
                      </button>
                    </div>
                  )}
                </div>
              ))}

              {/* Current Input Line */}
              <div className="flex items-center mt-1">
                <span className="text-[#58a6ff] mr-1.5 sm:mr-2 whitespace-nowrap text-xs sm:text-sm">
                  {inContact ? "msg>" : (
                    <>
                      <span className="hidden sm:inline">{PROMPT}</span>
                      <span className="sm:hidden">{PROMPT_SHORT}</span>
                    </>
                  )}
                </span>
                <div className="relative flex-1 min-w-0">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={handleChange}
                    onKeyDown={(e) => { if (e.key === "Enter") handleSubmit(input); else handleKeyDown(e); }}
                    className={`w-full bg-transparent border-none outline-none font-mono text-xs sm:text-sm caret-[#3fb950] ${inContact ? "text-[#d29922]" : "text-[#c9d1d9]"}`}
                    placeholder={inContact ? "Message ('cancel' to exit)..." : "Type a command..."}
                    spellCheck={false}
                    autoComplete="off"
                    aria-label="Terminal input"
                  />
                  {suggestion && !inContact && (
                    <span className="absolute left-0 top-0 text-[#8b949e]/40 font-mono text-xs sm:text-sm pointer-events-none truncate">
                      {input}<span className="opacity-40">{suggestion.slice(input.length)}</span>
                    </span>
                  )}
                </div>
                <span className="terminal-cursor ml-0.5" />
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
