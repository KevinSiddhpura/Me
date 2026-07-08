"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { useTerminal } from "@/context/TerminalContext";
import { PROMPT, PROMPT_SHORT, AUTOCOMPLETE_COMMANDS } from "@/lib/terminal-commands";
import { Card } from "@/components/ui/card";
import { Terminal as TerminalIcon } from "lucide-react";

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
          className="text-accent underline hover:text-accent/80 transition-colors cursor-pointer"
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
        <div key={i} className="overflow-x-auto whitespace-nowrap text-purple">
          {line}
        </div>
      );
    }
    // Box content lines and corner chars
    if (line.startsWith("║") || line.startsWith("╰") || line.startsWith("╭") || line.startsWith("├")) {
      return (
        <div key={i} className="text-purple">
          <LinkifyText text={line} />
        </div>
      );
    }
    // Card border-only lines (┌ / └ — may contain long runs of ─)
    if (line.startsWith("┌") || line.startsWith("└")) {
      return (
        <div key={i} className="overflow-x-auto whitespace-nowrap text-muted-foreground">
          {line}
        </div>
      );
    }
    // Card content lines
    if (line.startsWith("│")) {
      return (
        <div key={i} className="text-muted-foreground break-all">
          <LinkifyText text={line} />
        </div>
      );
    }
    // URL/link lines
    if (line.includes("https://") || line.includes("github.com") || line.includes("linkedin.com")) {
      return (
        <div key={i} className="text-accent break-all">
          <LinkifyText text={line} />
        </div>
      );
    }
    // Contact items
    if (line.startsWith("📧") || line.startsWith("💬") || line.startsWith("📸") || line.startsWith("🌐")) {
      return (
        <div key={i} className="text-caution break-all">
          <LinkifyText text={line} />
        </div>
      );
    }
    // LinkedIn/GitHub contact
    if (line.startsWith("🔗") || line.startsWith("💼")) {
      return (
        <div key={i} className="text-accent break-all">
          <LinkifyText text={line} />
        </div>
      );
    }
    // Skill bars — preserve spacing via whitespace-pre, scroll horizontally if too wide
    if (line.includes("████") || line.includes("░░░░")) {
      return (
        <div key={i} className="overflow-x-auto">
          <div className="whitespace-pre text-primary">{line}</div>
        </div>
      );
    }
    // Separator lines
    if (line.startsWith("━━━") || line.startsWith("───") || line.startsWith("──") || line.startsWith("─────")) {
      return (
        <div key={i} className="overflow-x-auto whitespace-nowrap text-muted-foreground/50">
          {line}
        </div>
      );
    }
    // Section headers (ALL CAPS or with special chars)
    if (line.match(/^[A-Z][a-z]+:/) || line.match(/^[A-Z\s&]+$/)) {
      return (
        <div key={i} className="text-purple font-semibold mt-1">
          {line}
        </div>
      );
    }
    // Error messages
    if (line.includes("command not found") || line.includes("Permission denied")) {
      return (
        <div key={i} className="text-destructive">
          {line}
        </div>
      );
    }
    // Tips / muted text
    if (line.startsWith("Tip:") || line.startsWith("→") || line.startsWith("←") || line.startsWith("Page ")) {
      return (
        <div key={i} className="text-muted-foreground text-xs mt-1">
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
  const { lines, executeCommand, scrollRef, booted } = useTerminal();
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

  return (
    <div className={`h-full w-full ${booted ? "animate-scale-in" : "opacity-0"}`} onClick={focusInput}>
      <Card className="h-full flex flex-col bg-background/95 backdrop-blur-md border-border shadow-2xl shadow-black/50 overflow-hidden">
          {/* Terminal Header */}
          <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 bg-card border-b border-border select-none">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="flex gap-1 sm:gap-1.5">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-destructive" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-caution" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-primary" />
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 text-muted-foreground text-[11px] sm:text-xs">
              <TerminalIcon size={12} className="sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">guest@kevin-portfolio: ~</span>
            </div>
            <span className="hidden sm:inline-flex items-center rounded-full border border-border px-2 py-0 text-[10px] text-muted-foreground">
              v1.0
            </span>
          </div>

          {/* Terminal Body */}
          <div
            ref={scrollRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label="Interactive command terminal"
            className="flex-1 p-2.5 sm:p-4 overflow-y-auto overflow-x-hidden"
          >
            <div className="font-mono terminal-body-text text-xs sm:text-sm leading-relaxed wrap-break-word">
              {lines.map((line) => (
                <div
                  key={line.id}
                  className={`animate-fade-in${line.mobileOnly ? " sm:hidden" : line.desktopOnly ? " hidden sm:block" : ""}`}
                >
                  {line.type === "input" ? (
                    <div className="text-primary">
                      <span className="text-accent">{PROMPT}</span>{" "}
                      <span className="text-foreground">
                        {typeof line.content === "string" ? line.content.replace(PROMPT + " ", "") : ""}
                      </span>
                    </div>
                  ) : (
                    <div className={`${line.type === "error" ? "text-destructive" : "text-foreground"} mb-1`}>
                      {typeof line.content === "string" ? parseOutput(line.content) : null}
                    </div>
                  )}
                </div>
              ))}

              {/* Current Input Line */}
              <div className="flex items-center mt-1">
                <span className="text-accent mr-1.5 sm:mr-2 whitespace-nowrap text-xs sm:text-sm">
                  <span className="hidden sm:inline">{PROMPT}</span>
                  <span className="sm:hidden">{PROMPT_SHORT}</span>
                </span>
                <div className="relative flex-1 min-w-0">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={handleChange}
                    onKeyDown={(e) => { if (e.key === "Enter") handleSubmit(input); else handleKeyDown(e); }}
                    className="w-full bg-transparent border-none outline-none font-mono text-xs sm:text-sm caret-primary text-foreground"
                    placeholder="Type a command..."
                    spellCheck={false}
                    autoComplete="off"
                    aria-label="Terminal input"
                  />
                  {suggestion && (
                    <span className="absolute left-0 top-0 text-muted-foreground/40 font-mono text-xs sm:text-sm pointer-events-none truncate">
                      {input}<span className="opacity-40">{suggestion.slice(input.length)}</span>
                    </span>
                  )}
                </div>
                <span className="terminal-cursor ml-0.5" />
              </div>
            </div>
          </div>
      </Card>
    </div>
  );
}
