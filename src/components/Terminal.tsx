"use client";

import React, { memo, useState, useRef, useEffect, useLayoutEffect, useCallback } from "react";
import { useTerminal } from "@/context/TerminalContext";
import { PROMPT, PROMPT_SHORT, AUTOCOMPLETE_COMMANDS } from "@/lib/terminal-content";
import { parseOutput } from "@/lib/terminal-output-parser";
import type { TerminalLine } from "@/lib/terminal-commands";
import { Terminal as TerminalIcon } from "lucide-react";

const KEYCAP =
  "inline-flex h-5 min-w-5 items-center justify-center rounded-[4px] border border-border bg-raised px-1.5 font-mono text-[11px] leading-none text-secondary-foreground";

// Memoized so typing in the prompt doesn't re-parse the whole scrollback.
const Line = memo(function Line({ line }: { line: TerminalLine }) {
  const visibility = line.mobileOnly ? " sm:hidden" : line.desktopOnly ? " hidden sm:block" : "";
  return (
    <div className={`animate-line${visibility}`}>
      {line.type === "input" ? (
        <div className="mt-2">
          <span className="text-primary">{PROMPT}</span>{" "}
          <span className="text-foreground">{line.content}</span>
        </div>
      ) : (
        <div className="mb-1">{parseOutput(line.content)}</div>
      )}
    </div>
  );
});

export default function Terminal() {
  const { lines, executeCommand, booted } = useTerminal();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyPos, setHistoryPos] = useState(-1);

  const focusInput = useCallback(() => { inputRef.current?.focus(); }, []);

  useEffect(() => { focusInput(); }, [focusInput]);

  // Keep the newest output in view.
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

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
    <section
      aria-label="Terminal"
      onClick={focusInput}
      className={`flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-deep ${
        booted ? "animate-rise" : "opacity-0"
      }`}
    >
      {/* Window bar */}
      <div className="grid h-10 shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-border bg-card px-4 select-none">
        <div className="flex gap-2" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-raised" />
          <span className="size-2.5 rounded-full bg-raised" />
          <span className="size-2.5 rounded-full bg-raised" />
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <TerminalIcon size={16} strokeWidth={1.5} />
          <span className="hidden sm:inline">guest@kevin-portfolio: ~</span>
        </div>
        <div className="hidden items-center justify-end gap-3 text-xs text-muted-foreground sm:flex">
          <span className="flex items-center gap-1.5">
            <kbd className={KEYCAP}>Tab</kbd> complete
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className={KEYCAP}>⌃L</kbd> clear
          </span>
        </div>
      </div>

      {/* Screen */}
      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Interactive command terminal"
        className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:px-6 sm:py-5"
      >
        <div className="wrap-break-word font-mono text-[13px] leading-6 text-secondary-foreground sm:text-sm">
          {lines.map((line) => (
            <Line key={line.id} line={line} />
          ))}

          {/* Current input line */}
          <div className="mt-2 flex items-center">
            <span className="mr-2 whitespace-nowrap text-primary">
              <span className="hidden sm:inline">{PROMPT}</span>
              <span className="sm:hidden">{PROMPT_SHORT}</span>
            </span>
            <div className="relative min-w-0 flex-1">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={handleChange}
                onKeyDown={(e) => { if (e.key === "Enter") handleSubmit(input); else handleKeyDown(e); }}
                className="w-full border-none bg-transparent font-mono text-[13px] text-foreground caret-primary outline-none placeholder:text-muted-foreground/70 sm:text-sm"
                placeholder="help"
                spellCheck={false}
                autoComplete="off"
                aria-label="Terminal input"
              />
              {suggestion && (
                <span className="pointer-events-none absolute left-0 top-0 truncate font-mono text-[13px] text-transparent sm:text-sm">
                  {input}<span className="text-muted-foreground/60">{suggestion.slice(input.length)}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
