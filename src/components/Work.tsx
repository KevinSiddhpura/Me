"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { PROJECTS, type ProjectId } from "@/lib/content";
import ProjectIcon from "./ProjectIcon";
import MongoScreens from "./MongoScreens";
import DropDemo from "./DropDemo";
import BotDemo from "./BotDemo";

function Screens({ id, name }: { id: string; name: string }) {
  return (
    <div className="screens">
      <Image className="screen-wide" src={`/work/${id}.webp`} alt={`${name} on a computer`} width={1600} height={1000} sizes="(max-width: 900px) 92vw, 56vw" />
      <Image className="screen-phone" src={`/work/${id}-phone.webp`} alt={`${name} on a phone`} width={780} height={1560} sizes="(max-width: 900px) 28vw, 15vw" />
    </div>
  );
}

const VISUALS: Record<ProjectId, React.ReactNode> = {
  mongoman: <MongoScreens />,
  ski: <Screens id="ski" name="The S.K. Industries website" />,
  oxygen: <Screens id="oxygen" name="The Oxygen Classes website" />,
  ncc: <Screens id="ncc" name="The NCC attendance site" />,
  devdrop: <DropDemo />,
  djs14: <BotDemo />,
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Projects as a stack of sheets: each one slides over the last, which sinks back. */
export default function Work() {
  const stack = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sheets = Array.from(stack.current!.querySelectorAll<HTMLElement>(".sheet"));
    let frame = 0;

    const measure = () => {
      const header = document.querySelector<HTMLElement>(".header")!.offsetHeight;
      // A sheet taller than the screen sticks by its bottom edge, so all of it can be read.
      sheets.forEach((s) => {
        s.style.top = `${Math.min(header, window.innerHeight - s.offsetHeight)}px`;
      });
      update();
    };
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const enter = sheets.map((s) => clamp((vh - s.getBoundingClientRect().top) / (vh * 0.9)));
      sheets.forEach((s, i) => {
        s.style.setProperty("--enter", enter[i].toFixed(4));
        s.style.setProperty("--cover", (enter[i + 1] ?? 0).toFixed(4));
      });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };

    measure();
    const observer = new ResizeObserver(measure);
    sheets.forEach((s) => observer.observe(s));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section id="work" aria-label="Work" className="stack" ref={stack}>
      {PROJECTS.map((p) => (
        <div key={p.id} className="contents">
          {/* The link target sits outside the sheet, because a stuck sheet has no fixed place. */}
          <span id={p.id} className="anchor" />
          <article className="sheet" style={{ "--sheet": p.color, "--on-sheet": p.ink } as React.CSSProperties}>
            <div className="sheet-inner">
              <div className="sheet-text">
                <span className="tile sheet-tile">
                  <ProjectIcon id={p.id} />
                </span>
                <h2>{p.name}</h2>
                <p className="sheet-summary">{p.summary}</p>
                {p.details.map((d) => (
                  <p key={d} className="sheet-detail">
                    {d}
                  </p>
                ))}
                <p className="sheet-links">
                  {p.links.map((l, i) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={i ? "link" : "button"}>
                      {l.label}
                    </a>
                  ))}
                </p>
              </div>
              <div className="sheet-visual">{VISUALS[p.id]}</div>
            </div>
          </article>
        </div>
      ))}
    </section>
  );
}
