"use client";

import { useEffect, useRef, useState } from "react";
import { useTerminal } from "@/context/TerminalContext";
import { PROFILE } from "@/lib/content";
import { X } from "lucide-react";

const field =
  "w-full rounded-lg border border-border bg-raised px-3 text-[13px] text-foreground placeholder:text-muted-foreground outline-none transition-colors duration-150 focus:border-primary/60";

export default function ContactModal() {
  const { closeContactModal } = useTerminal();
  const [handedOff, setHandedOff] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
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

  // There is no mail backend, so the message is handed to the visitor's
  // own mail app, ready to send.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`Hello from ${name.trim()}`);
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setHandedOff(true);
  };

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-deep/80 px-4 animate-fade"
      onClick={closeContactModal}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card shadow-[0_16px_48px_rgb(0_0_0/0.4)] animate-dialog"
      >
        <header className="flex h-12 items-center justify-between border-b border-border pl-4 pr-2">
          <h2 id="contact-modal-title" className="text-[13px] font-medium text-foreground">
            Message Kevin
          </h2>
          <button
            onClick={closeContactModal}
            aria-label="Close"
            className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-raised hover:text-foreground"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </header>

        <div className="p-4">
          {!handedOff ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs text-muted-foreground">
                  Name
                </label>
                <input
                  id="contact-name"
                  ref={nameRef}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className={`${field} h-9`}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-xs text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={4}
                  className={`${field} resize-none py-2`}
                  placeholder="Say hello"
                />
              </div>
              <button
                type="submit"
                className="h-9 w-full rounded-lg bg-primary text-[13px] font-medium text-primary-foreground transition-[background-color,transform] duration-150 hover:bg-primary/90 active:scale-[0.98]"
              >
                Open in mail app
              </button>
              <p className="text-xs text-muted-foreground">
                Goes to {PROFILE.email} from your own mail app
              </p>
            </form>
          ) : (
            <div className="space-y-4" aria-live="polite">
              <p className="text-[13px] text-secondary-foreground">
                Your mail app should now have the message ready to send. If nothing opened, write to{" "}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-foreground underline decoration-muted-foreground/50 underline-offset-4 hover:text-primary"
                >
                  {PROFILE.email}
                </a>
                .
              </p>
              <button
                onClick={closeContactModal}
                className="h-9 w-full rounded-lg border border-border bg-raised text-[13px] font-medium text-foreground transition-colors duration-150 hover:bg-raised/70"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
