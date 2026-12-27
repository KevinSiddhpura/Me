"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const COMMANDS = {
  ping: { title: "Pong", fields: [["Round trip", "38ms"], ["WebSocket", "21ms"]] },
  server: { title: "Your server", fields: [["Members", "128"], ["Channels", "14"], ["Roles", "9"]] },
  help: { title: "Commands", fields: [["General", "ping, server, feedback"], ["Admin", "addon-manager"]] },
} as const;

type Command = keyof typeof COMMANDS;

/** Sample replies from the commands that ship with the template. */
export default function BotDemo() {
  const [command, setCommand] = useState<Command>("ping");
  const reply = COMMANDS[command];
  return (
    <div className="bot">
      <div className="bot-reply" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={command}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.12 } }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
          >
            <p className="bot-asked">You used /{command}</p>
            <div className="bot-card">
              <p className="bot-title">{reply.title}</p>
              <dl>
                {reply.fields.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="bot-input" role="group" aria-label="Try a command">
        {(Object.keys(COMMANDS) as Command[]).map((c) => (
          <button key={c} type="button" aria-pressed={c === command} onClick={() => setCommand(c)}>
            /{c}
          </button>
        ))}
      </div>
    </div>
  );
}
