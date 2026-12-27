"use client";

import { useEffect, useState } from "react";
import { EMAIL, PROFILE_LINKS, SECTIONS } from "@/lib/content";
import { Close, Discord, GitHub, LinkedIn, Mark, Menu, Moon } from "./icons";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked; the theme then lasts until the page closes.
  }
}

export default function Nav() {
  const [current, setCurrent] = useState("top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.45;
      let found = "top";
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) found = id;
      }
      setCurrent(found);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = SECTIONS.map((s) => (
    <a
      key={s.id}
      href={`#${s.id}`}
      className="nav-link"
      aria-current={current === s.id ? "true" : undefined}
      onClick={() => setOpen(false)}
    >
      <span>{s.nav}</span>
    </a>
  ));

  return (
    <header className="nav">
      <a href="#top" className="nav-mark" aria-label="Kevin Siddhpura, back to top" onClick={() => setOpen(false)}>
        <Mark size={26} />
      </a>
      <nav className="nav-links" aria-label="Sections">
        {links}
      </nav>
      <div className="nav-end">
        <a className="nav-box wide-only" href={PROFILE_LINKS.discord} target="_blank" rel="noopener noreferrer" aria-label="Discord">
          <Discord />
        </a>
        <a className="nav-box wide-only" href={PROFILE_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <LinkedIn />
        </a>
        <a className="nav-box wide-only" href={PROFILE_LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <GitHub />
        </a>
        <button type="button" className="nav-box" onClick={toggleTheme} aria-label="Switch between light and dark">
          <Moon />
        </button>
        <button
          type="button"
          className="nav-box narrow-only"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <Close /> : <Menu />}
        </button>
        <a className="button nav-cta wide-only" href={`mailto:${EMAIL}`}>
          Email me
        </a>
      </div>
      <nav id="menu" className="menu" aria-label="Menu" hidden={!open}>
        {links}
        <a className="button" href={`mailto:${EMAIL}`}>
          Email me
        </a>
      </nav>
    </header>
  );
}
