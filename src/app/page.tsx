import CopyEmail from "@/components/CopyEmail";
import Dust from "@/components/Dust";
import Effects from "@/components/Effects";
import Nav from "@/components/Nav";
import ProjectArt from "@/components/ProjectArt";
import ProjectCard from "@/components/ProjectCard";
import Ruler from "@/components/Ruler";
import SectionIndex from "@/components/SectionIndex";
import Spiral from "@/components/Spiral";
import { Discord, GitHub, Grid, LinkedIn, Mail, Mark, SkillIcon } from "@/components/icons";
import { EMAIL, PROFILE_LINKS, PROJECTS, SECTIONS, SKILLS } from "@/lib/content";

const WORDMARK = "KEVINSIDD";

function Socials() {
  const links = [
    { label: "Discord", href: PROFILE_LINKS.discord, icon: <Discord /> },
    { label: "LinkedIn", href: PROFILE_LINKS.linkedin, icon: <LinkedIn /> },
    { label: "GitHub", href: PROFILE_LINKS.github, icon: <GitHub /> },
  ];
  return (
    <div className="socials">
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label}>
          {l.icon}
        </a>
      ))}
    </div>
  );
}

function SectionBar({ number, name, note }: { number: string; name: string; note: string }) {
  return (
    <div className="bar label">
      <span>
        <span className="faint">{number} /</span> {name}
      </span>
      <span className="faint bar-note">{note}</span>
    </div>
  );
}

export default function Home() {
  return (
    <div className="page">
      <Effects />
      <Dust />
      <Nav />
      <SectionIndex />
      <Ruler />

      <main>
        <section id="top" className="hero">
          <Spiral />
          <div className="hero-text">
            <p className="wordmark" aria-hidden="true">
              {Array.from(WORDMARK).map((letter, i) => (
                <span key={i} style={{ animationDelay: `${120 + i * 70}ms` }}>
                  {letter}
                </span>
              ))}
            </p>
            <h1>Things that actually work.</h1>
            <p className="lead">
              I&apos;m Kevin Siddhpura, a Computer Engineering student in Rajkot, India. I build apps, websites and
              tools.
            </p>
            <div className="actions">
              <a className="button" href="#projects">
                <Grid size={15} /> See my projects
              </a>
              <a className="button ghost" href={`mailto:${EMAIL}`}>
                <Mail size={15} /> Email me
              </a>
            </div>
            <Socials />
            <p className="hero-notes label">
              <span>Open to internships</span>
              <span>Freelance work</span>
            </p>
          </div>
        </section>

        <div className="frame">
          <section id="projects">
            <SectionBar number="01" name="Projects" note="Apps, client work, open source" />
            <div className="intro">
              <div>
                <h2>
                  Ten projects.
                  <br />
                  One <em>builder</em>.
                </h2>
                <p className="lead">
                  A MongoDB app for Windows, an ERP that a factory runs on, sites for clients, attendance tools, a file
                  server and a Discord bot template. Some are open source, some are used at work every day.
                </p>
                <div className="actions start">
                  <a className="button" href="#lineup">
                    <Grid size={15} /> Browse the lineup
                  </a>
                  <Socials />
                </div>
              </div>
              <ul className="shelf">
                {PROJECTS.map((p) => (
                  <li key={p.id}>
                    <a href={`#${p.id}`}>
                      <span className="tile" style={{ "--color": p.color } as React.CSSProperties}>
                        <ProjectArt id={p.id} />
                      </span>
                      {p.name.join("")}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="lineup">
            <SectionBar number="02" name="The lineup" note="Pick one to explore" />
            <h2 className="sr-only">The lineup</h2>
            <div className="cards">
              {PROJECTS.map((p, i) => (
                <ProjectCard key={p.id} project={p} number={i + 1} />
              ))}
              <div className="next">
                <p className="label faint">Next up</p>
                <p className="next-title">
                  Yours could be <em>number eleven</em>.
                </p>
                <p>Tell me what you need built, or what your team is still doing in a spreadsheet.</p>
                <a className="button" href={`mailto:${EMAIL}`}>
                  <Mail size={15} /> Email me
                </a>
              </div>
            </div>
          </section>

          <section id="skills">
            <SectionBar number="03" name="Skills" note="What I build with" />
            <div className="intro single">
              <h2>
                Mostly <em>Node.js</em> and TypeScript.
              </h2>
              <p className="lead">And whatever else the job needs, from the database to the screen.</p>
            </div>
            <ul className="cells">
              {SKILLS.map((s) => (
                <li key={s.title}>
                  <span className="cell-icon">
                    <SkillIcon name={s.icon} />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="about">
            <SectionBar number="04" name="About" note="Rajkot, India" />
            <div className="plate">
              <h2>
                Going deeper into cloud and <span className="serif">cybersecurity</span>.
              </h2>
              <p className="lead">
                I love building things and watching them work. Right now I&apos;m exploring more cloud technologies and
                getting into security, so what I build runs well and stays safe.
              </p>
            </div>
          </section>

          <section id="contact">
            <SectionBar number="05" name="Contact" note="Internships and freelance" />
            <div className="closing">
              <h2>
                Build it <em>with me</em>.
              </h2>
              <p className="lead">I&apos;m open to internships and freelance work. Email is the quickest way to reach me.</p>
              <div className="actions">
                <a className="button" href={`mailto:${EMAIL}`}>
                  <Mail size={15} /> Email me
                </a>
                <CopyEmail />
              </div>
              <p className="closing-mail">{EMAIL}</p>
            </div>
          </section>

          <footer>
            <div className="foot">
              <div className="foot-about">
                <Mark size={30} />
                <p>Kevin Siddhpura builds apps, websites and tools that actually work.</p>
              </div>
              <div>
                <p className="label faint">This site</p>
                {SECTIONS.map((s) => (
                  <a key={s.id} href={`#${s.id}`}>
                    {s.nav}
                  </a>
                ))}
              </div>
              <div>
                <p className="label faint">Projects</p>
                {PROJECTS.map((p) => (
                  <a key={p.id} href={`#${p.id}`}>
                    {p.name.join("")}
                  </a>
                ))}
              </div>
              <div>
                <p className="label faint">Elsewhere</p>
                <a href={PROFILE_LINKS.github}>GitHub</a>
                <a href={PROFILE_LINKS.linkedin}>LinkedIn</a>
                <a href={PROFILE_LINKS.discord}>Discord</a>
                <a href={PROFILE_LINKS.instagram}>Instagram</a>
              </div>
            </div>
            <p className="legal label faint">
              <span>© 2026 Kevin Siddhpura</span>
              <span>Rajkot, India</span>
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
