"use client";

import { useEffect, useRef, useState } from "react";
import { useTerminal } from "@/context/TerminalContext";
import StatusLED from "./StatusLED";
import { Radio, X } from "lucide-react";

type SendStep = { delay: number; text: string };

// Cosmetic only — there's no backend/email service wired up, so nothing is
// actually transmitted. This mirrors the same fake progress sequence the
// old in-terminal contact flow used, just rendered in the modal instead.
const SEND_STEPS: SendStep[] = [
  { delay: 0, text: "[░░░░░░░░░░░░░░░░░░░░] 0%  Connecting..." },
  { delay: 400, text: "[██░░░░░░░░░░░░░░░░░░] 10%  Encrypting..." },
  { delay: 800, text: "[██████░░░░░░░░░░░░░░] 30%  Sending..." },
  { delay: 1200, text: "[████████████░░░░░░░░] 60%  Transmitting..." },
  { delay: 1600, text: "[██████████████████░░] 90%  Delivered..." },
  { delay: 2000, text: "[████████████████████] 100%  POSTED ✓" },
];

type Phase = "form" | "sending" | "sent";

export default function ContactModal() {
  const { closeContactModal } = useTerminal();
  const [phase, setPhase] = useState<Phase>("form");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [visibleSteps, setVisibleSteps] = useState(0);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeContactModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeContactModal]);

  useEffect(() => {
    if (phase !== "sending") return;

    const timers = SEND_STEPS.map((step, i) => setTimeout(() => setVisibleSteps(i + 1), step.delay));
    const finish = setTimeout(() => setPhase("sent"), SEND_STEPS[SEND_STEPS.length - 1].delay + 500);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(finish);
    };
  }, [phase]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setPhase("sending");
  };

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-background/80 backdrop-blur-sm px-4"
      onClick={closeContactModal}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm bg-background border border-primary overflow-hidden rounded-md shadow-2xl animate-scale-in"
      >
        <span className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-primary/70" />
        <span className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-primary/70" />
        <span className="pointer-events-none absolute left-0 bottom-0 h-3 w-3 border-l-2 border-b-2 border-primary/70" />
        <span className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-primary/70" />

        <header className="flex items-center justify-between px-4 py-2.5 bg-card border-b border-border select-none">
          <div className="flex items-center gap-2">
            <Radio size={14} className="text-primary" />
            <h2 id="contact-modal-title" className="text-xs font-semibold tracking-widest text-foreground uppercase">
              New Transmission
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <StatusLED status={phase === "sent" ? "nominal" : phase === "sending" ? "caution" : "idle"} />
            <button
              onClick={closeContactModal}
              aria-label="Close"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        </header>

        <div className="p-4 text-xs sm:text-sm font-mono">
          {phase === "form" && (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label htmlFor="contact-name" className="mb-1 block text-[10px] uppercase tracking-wide text-muted-foreground">
                  Name
                </label>
                <input
                  id="contact-name"
                  ref={nameRef}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-md border border-border bg-secondary/40 px-2.5 py-1.5 text-foreground outline-none focus:border-primary transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1 block text-[10px] uppercase tracking-wide text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={4}
                  className="w-full resize-none rounded-md border border-border bg-secondary/40 px-2.5 py-1.5 text-foreground outline-none focus:border-primary transition-colors"
                  placeholder="Say hello..."
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-md border border-primary/60 bg-primary/10 py-2 font-semibold tracking-widest text-primary hover:bg-primary/20 transition-colors text-[10px] sm:text-[11px]"
              >
                ▲ TRANSMIT
              </button>
            </form>
          )}

          {phase === "sending" && (
            <div className="space-y-1 text-primary" aria-live="polite">
              {SEND_STEPS.slice(0, visibleSteps).map((step) => (
                <div key={step.text} className="animate-fade-in whitespace-pre">
                  {step.text}
                </div>
              ))}
            </div>
          )}

          {phase === "sent" && (
            <div className="space-y-3 text-center">
              <p className="text-primary">✓ Message sent! Kevin will get back to you soon.</p>
              <button
                onClick={closeContactModal}
                className="w-full rounded-md border border-border py-2 font-semibold tracking-widest text-foreground hover:bg-secondary transition-colors text-[10px] sm:text-[11px]"
              >
                CLOSE
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
