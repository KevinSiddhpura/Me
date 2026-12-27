"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const FILES = ["screenshot.png", "build.zip", "notes.txt"];

/** A sketch of what devdrop does: a file goes in, a link comes out. */
export default function DropDemo() {
  const [sent, setSent] = useState(0);
  const [phase, setPhase] = useState<"idle" | "sending" | "done">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const file = FILES[sent % FILES.length];
  const send = () => {
    if (phase === "done") setSent((n) => n + 1);
    setPhase("sending");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPhase("done"), 900);
  };

  return (
    <div className="drop">
      <div className="drop-lane">
        <motion.span
          key={sent}
          className="drop-file"
          initial={{ y: -40, opacity: 0 }}
          animate={phase === "idle" ? { y: 0, opacity: 1 } : { y: 190, opacity: [1, 1, 0], scale: 0.9 }}
          transition={phase === "idle" ? { type: "spring", stiffness: 300, damping: 22 } : { duration: 0.8, ease: [0.6, 0, 0.8, 0.4], opacity: { times: [0, 0.75, 1], duration: 0.8 } }}
        >
          {file}
        </motion.span>
      </div>
      <motion.div
        className="drop-server"
        animate={phase === "done" ? { y: [0, 7, 0] } : { y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <span className="drop-slot" />
        <span className="drop-link" aria-live="polite">
          <AnimatePresence mode="wait">
            {phase === "done" ? (
              <motion.span key={file} initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 0.45 }}>
                your-domain.com/files/{file}
              </motion.span>
            ) : (
              <span key="wait">{phase === "sending" ? "Writing to disk" : "Waiting for a file"}</span>
            )}
          </AnimatePresence>
        </span>
      </motion.div>
      <button type="button" className="button" onClick={send} disabled={phase === "sending"}>
        {phase === "done" ? "Send another file" : "Send a file"}
      </button>
    </div>
  );
}
