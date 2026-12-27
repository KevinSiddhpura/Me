import Belt from "@/components/Belt";
import CopyEmail from "@/components/CopyEmail";
import Effects from "@/components/Effects";
import Nav from "@/components/Nav";
import ProjectCard from "@/components/ProjectCard";
import ScrollBelt from "@/components/ScrollBelt";
import { Discord, GitHub, LinkedIn, Mail, Mark, SkillIcon } from "@/components/icons";
import { EMAIL, PROFILE_LINKS, PROJECTS, SECTIONS, SKILLS } from "@/lib/content";

function Socials() {
  const links = [
    { label: "Discord", href: PROFILE_LINKS.discord, icon: <Discord size={18} /> },
    { label: "LinkedIn", href: PROFILE_LINKS.linkedin, icon: <LinkedIn size={18} /> },
    { label: "GitHub", href: PROFILE_LINKS.github, icon: <GitHub size={18} /> },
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

function StretchedWord({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="hero-word" aria-hidden="true">
      {Array.from(children).map((letter, i) => (
        <span key={i} style={{ animationDelay: `${delay + i * 35}ms` }}>
          {letter}
        </span>
      ))}
    </span>
  );
}

export default function Home() {
  return (
    <div className="page">
      <Effects />
      <Nav />
      <ScrollBelt />

      <main>
        <section id="top" className="hero">
          <Belt />
          <div className="hero-text">
            <h1 aria-label="Kevin Siddhpura">
              <StretchedWord delay={0}>Kevin</StretchedWord>
              <StretchedWord delay={120}>Siddhpura</StretchedWord>
            </h1>
            <p className="hero-line">I build things that actually work.</p>
            <p className="lead">
              Computer Engineering student in Rajkot, India. Open to internships and freelance work.
            </p>
            <div className="actions">
              <a className="button" href="#projects">
                See my projects
              </a>
              <a className="button ghost" href={`mailto:${EMAIL}`}>
                <Mail size={16} /> Email me
              </a>
              <Socials />
            </div>
          </div>
        </section>

        <div className="frame">
          <section id="projects">
            <div className="intro">
              <h2>What I&apos;ve built so far</h2>
              <p className="lead">
                Software for clients who use it at work, Discord bots, open-source tools, and a few college projects.
              </p>
            </div>
            <div className="cards">
              {PROJECTS.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
              <div className="next">
                <h3>Room for one more</h3>
                <p>Tell me what you need built, or what your team is still doing in a spreadsheet.</p>
                <a className="button" href={`mailto:${EMAIL}`}>
                  <Mail size={16} /> Email me
                </a>
              </div>
            </div>
          </section>

          <section id="skills">
            <div className="intro">
              <h2>Mostly Node.js and TypeScript</h2>
              <p className="lead">From Discord bots to business software, and the databases behind them.</p>
            </div>
            <ul className="skills">
              {SKILLS.map((s) => (
                <li key={s.title}>
                  <SkillIcon name={s.icon} />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="about" className="about">
            <h2>Next, I&apos;m going deeper into cloud and cybersecurity</h2>
            <p className="lead">
              I love building things and watching them work. Right now I&apos;m exploring more cloud technologies and
              getting into security, so what I build runs well and stays safe.
            </p>
          </section>
        </div>
      </main>

      <footer id="contact" className="contact">
        <h2>Have something that needs building?</h2>
        <div className="contact-mail">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <CopyEmail />
          <a className="button on-band" href={PROFILE_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedIn size={18} /> Connect on LinkedIn
          </a>
        </div>
        <div className="foot">
          <Mark size={30} />
          <nav aria-label="Footer">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.nav}
              </a>
            ))}
          </nav>
          <nav aria-label="Profiles">
            <a href={PROFILE_LINKS.github}>GitHub</a>
            <a href={PROFILE_LINKS.linkedin}>LinkedIn</a>
            <a href={PROFILE_LINKS.discord}>Discord</a>
            <a href={PROFILE_LINKS.instagram}>Instagram</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
