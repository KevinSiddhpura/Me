import Belt from "@/components/Belt";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Skills from "@/components/Skills";
import SmoothScroll from "@/components/SmoothScroll";
import Work from "@/components/Work";
import { EMAIL } from "@/lib/content";
import { getOtherRepos } from "@/lib/github";

export const revalidate = 86400;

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

export default async function Home() {
  const repos = await getOtherRepos();
  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="top">
        <section className="hero">
          <Belt />
          <div className="hero-text">
            <h1 aria-label="Kevin Siddhpura">
              <StretchedWord delay={0}>Kevin</StretchedWord>
              <StretchedWord delay={120}>Siddhpura</StretchedWord>
            </h1>
            <div className="hero-intro">
              <p className="hero-line">I love building things that actually work.</p>
              <p>Computer Engineering student in Rajkot, India. Open to internships and freelance work.</p>
              <p className="hero-actions">
                <a href="#work" className="button">
                  See my work
                </a>
                <a href={`mailto:${EMAIL}`} className="link">
                  Email me
                </a>
              </p>
            </div>
          </div>
        </section>

        <Work />

        <section className="more" aria-labelledby="more-title">
          <h2 id="more-title">More on GitHub</h2>
          <ul>
            {repos.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer">
                  <span className="more-name">{r.name}</span>
                  <span className="more-about">{r.description}</span>
                  <span className="more-language">{r.language}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="skills" aria-labelledby="skills-title">
          <div className="skills-text">
            <h2 id="skills-title">What I build with</h2>
            <p>
              Mostly Node.js and TypeScript, from the database to the screen. Lately I&apos;m learning to move faster
              with AI: not just using it, but thinking with it.
            </p>
          </div>
          <Skills />
        </section>
      </main>
      <Contact />
    </>
  );
}
