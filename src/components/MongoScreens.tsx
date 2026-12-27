"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";

const SCREENS = [
  { id: "explore", label: "Explore", alt: "A table of open orders, found with a search" },
  { id: "sync", label: "Move", alt: "A database being copied to another server with live sync" },
  { id: "health", label: "Health", alt: "Memory, connections and load of a server" },
  { id: "backup", label: "Back up", alt: "The backup screen" },
];

export default function MongoScreens() {
  const [index, setIndex] = useState(0);
  return (
    <div className="screens">
      <div className="mongo-frame">
        {SCREENS.map((s, i) => (
          <motion.div
            key={s.id}
            className="mongo-screen"
            initial={false}
            animate={{ x: `${(i - index) * 100}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
            aria-hidden={i !== index}
          >
            <Image src={`/work/mongoman-${s.id}.webp`} alt={s.alt} width={1600} height={1000} sizes="(max-width: 900px) 92vw, 56vw" />
          </motion.div>
        ))}
      </div>
      <div className="switch" role="group" aria-label="MongoMan screens">
        {SCREENS.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
            {i === index && (
              <motion.span layoutId="mongo-switch" className="switch-mark" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
            )}
            <span>{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
