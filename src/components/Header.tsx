"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let found: string | null = null;
      for (const { id } of LINKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) found = id;
      }
      setCurrent(found);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="header">
      <a href="#top" className="header-name">
        Kevin Siddhpura
      </a>
      <nav aria-label="Sections">
        {LINKS.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? "true" : undefined}>
            {label}
            {current === id && (
              <motion.span
                layoutId="nav-mark"
                className="nav-mark"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
          </a>
        ))}
      </nav>
    </header>
  );
}
