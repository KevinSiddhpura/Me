"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL, PROFILE_LINKS } from "@/lib/content";

function RajkotTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const update = () => setTime(format.format(new Date()));
    update();
    const id = setInterval(update, 10_000);
    return () => clearInterval(id);
  }, []);
  return <p className="contact-time">{time ? `It's ${time} in Rajkot, India.` : "Rajkot, India."}</p>;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer id="contact" className="contact">
      <h2>Have something that needs building?</h2>
      <p className="contact-lead">I&apos;m open to internships and freelance work.</p>
      <div className="contact-mail">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <button type="button" className="button" onClick={copy}>
          <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
        </button>
      </div>
      <div className="contact-foot">
        <ul>
          {PROFILE_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="link">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <RajkotTime />
      </div>
    </footer>
  );
}
