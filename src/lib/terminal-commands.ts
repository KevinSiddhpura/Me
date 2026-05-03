export type CommandOutput = {
  type: "text" | "html" | "component";
  content: string;
  id: string;
};

export type TerminalLine = {
  id: string;
  type: "input" | "output" | "error";
  content: string | CommandOutput[];
  prompt?: string;
  projectsButtons?: { page: number; totalPages: number };
};

export type Project = {
  name: string;
  description: string;
  tech: string[];
  github: string;
  stars?: number;
  language: string;
  fork: boolean;
};

export type GithubRepo = {
  name: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  html_url: string;
  topics: string[];
  fork: boolean;
  updated_at: string;
};

const GITHUB_USERNAME = "KevinSiddhpura";
const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`;

let cachedProjects: Project[] | null = null;
let fetchPromise: Promise<Project[]> | null = null;

export async function fetchGithubProjects(): Promise<Project[]> {
  if (cachedProjects) return cachedProjects;
  if (fetchPromise) return fetchPromise;

  fetchPromise = (async () => {
    try {
      const res = await fetch(GITHUB_API, {
        headers: { Accept: "application/vnd.github.v3+json" },
      });
      if (!res.ok) throw new Error(`GitHub API: ${res.status}`);
      const repos: GithubRepo[] = await res.json();

      cachedProjects = repos
        .filter((r) => !r.fork && r.name !== GITHUB_USERNAME)
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .map((r) => ({
          name: r.name,
          description: r.description || "No description provided.",
          tech: r.topics?.length ? r.topics.slice(0, 5) : (r.language ? [r.language] : []),
          github: r.html_url,
          stars: r.stargazers_count,
          language: r.language || "N/A",
          fork: r.fork,
        }));

      return cachedProjects;
    } catch {
      // Fallback: return empty so UI can show error
      cachedProjects = [];
      return [];
    }
  })();

  return fetchPromise;
}

export function resetProjectCache() {
  cachedProjects = null;
  fetchPromise = null;
}

export const PROJECTS_PER_PAGE = 2;

export function getProjectsPage(projects: Project[], page: number) {
  const totalPages = Math.max(1, Math.ceil(projects.length / PROJECTS_PER_PAGE));
  const clampedPage = Math.min(Math.max(1, page), totalPages);
  const start = (clampedPage - 1) * PROJECTS_PER_PAGE;
  const pageProjects = projects.slice(start, start + PROJECTS_PER_PAGE);
  return { projects: pageProjects, totalPages, page: clampedPage };
}

export function formatProjectsOutput(projects: Project[], page: number) {
  const { projects: pageProjects, totalPages, page: currentPage } = getProjectsPage(projects, page);

  if (projects.length === 0) {
    return `\n  No repositories found. Check github.com/${GITHUB_USERNAME}\n`;
  }

  let header = `\n╔══════════════════════════════════════════════════════════╗\n`;
  header += `║              PROJECTS  (page ${currentPage}/${totalPages})                          ║\n`;
  header += `╚══════════════════════════════════════════════════════════╝\n\n`;

  const projectCards = pageProjects
    .map(
      (p) =>
        `┌─ ${p.name} ─────────────────────────────────────────────\n` +
        `│  ${p.language}  ·  ★ ${p.stars ?? 0}\n` +
        `│\n` +
        `│  ${p.description}\n` +
        `│\n` +
        `│  Topics: ${p.tech.length ? p.tech.join(" · ") : "none"}\n` +
        `│  🔗 ${p.github}\n` +
        `└──────────────────────────────────────────────────────────`
    )
    .join("\n\n");

  let nav = "";
  if (totalPages > 1) {
    nav += `\n\n  Page ${currentPage} of ${totalPages}  —  use the buttons below to navigate`;
  }

  return header + projectCards + nav;
}

export const PROMPT = "guest@kevin-portfolio:~$";

export const WELCOME_MESSAGE = `
╭──────────────────────────────────────────────────────────╮
│  ◉ ◎ ○   $ ~/KevinSiddhpura
├──────────────────────────────────────────────────────────╯
│  Kevin Codes  (kwin-codes-1.1)
│  ✓ cwd: ~/KevinSiddhpura
╰─

Developer · Builder · Creator — India

Welcome to my interactive portfolio terminal!
Type 'help' to see available commands, or use the navbar above.
`;

export const BANNER_TEXT = `
╔══════════════════════════════════════════════════════════╗
║
║     ██╗  ██╗███████╗██╗   ██╗██╗███╗   ██╗
║     ██║ ██╔╝██╔════╝██║   ██║██║████╗  ██║
║     █████╔╝ █████╗  ██║   ██║██║██╔██╗ ██║
║     ██╔═██╗ ██╔══╝  ╚██╗ ██╔╝██║██║╚██╗██║
║     ██║  ██╗███████╗ ╚████╔╝ ██║██║ ╚████║
║     ╚═╝  ╚═╝╚══════╝  ╚═══╝  ╚═╝╚═╝  ╚═══╝
║
║     Developer · Builder · Creator
║     📍 Rajkot, India  |  📧 siddhpurakevin@gmail.com
║     🐙 github.com/KevinSiddhpura
╚══════════════════════════════════════════════════════════╝
`;

export const HELP_TEXT = `
Available commands:

  sudo          - Try to get superuser (good luck!)
  about         - Learn about me
  skills        - View my technical skills
  projects      - See my projects (paginated)
  projects      - Go to projects
  contact       - Get my contact information
  github        - Open my GitHub profile
  linkedin      - Open my LinkedIn profile
  neofetch      - Display system & profile info
  clear         - Clear the terminal
  help          - Show this help message
  whoami        - Who am I?
  date          - Display current date and time
  banner        - Display the welcome banner
  ls            - List directory contents
  pwd           - Print working directory
  echo          - Echo a message

Tip: Use Tab for autocomplete, Ctrl+L to clear, ↑/↓ for command history.
Use the navbar above to quickly navigate sections!
`;

export const ABOUT_TEXT = `
╔══════════════════════════════════════════════════════════╗
║                     ABOUT ME
╚══════════════════════════════════════════════════════════╝

👋 Hi! I'm Kevin Siddhpura

📍  From Rajkot, Gujarat, India 🇮🇳
📧  siddhpurakevin@gmail.com
🌐  sh.kevinsidd.dev

A random Node.js guy in this world of blunder. I love building
things and get a unique satisfaction watching them actually work.
One commit at a time.

🔭 Currently focusing on:
  • AI-assisted development workflows
  • Prompt engineering & tool use
  • Shipping faster without cutting corners

🏆 GitHub Achievements: YOLO · Pull Shark · Quickdraw
📊 120+ contributions in the last year

"learning to move faster with AI — not just using it,
 but thinking with it."
`;

export const SKILLS_TEXT = `
╔══════════════════════════════════════════════════════════╗
║                     SKILLS
╚══════════════════════════════════════════════════════════╝

Languages:
  TypeScript    ████████████████░░░░  Expert
  JavaScript    ████████████████░░░░  Expert
  Java          ████████████░░░░░░░░  Advanced
  SQL           ████████████░░░░░░░░  Advanced
  Python        ████████████░░░░░░░░  Advanced

Backend:
  Node.js       ████████████████░░░░  Expert
  Express       ████████████████░░░░  Expert
  REST APIs     ████████████████░░░░  Expert

Tools & DevOps:
  Git/GitHub    ████████████████░░░░  Expert
  Docker        ████████████░░░░░░░░  Advanced
  Google Cloud  ████████████░░░░░░░░  Advanced
  Linux         ████████████░░░░░░░░  Advanced

Also experienced with:
  MongoDB · Android App Development · Discord Bots

🤖 AI & Tooling:
  ████████████████░░░░  AI-Assisted Development

  This entire portfolio was built using AI with minimal
  prompts — from concept to deployment. Leveraging AI for
  rapid prototyping, efficient coding, and clean architecture.
`;

export const CONTACT_TEXT = `
╔══════════════════════════════════════════════════════════╗
║                     CONTACT
╚══════════════════════════════════════════════════════════╝

📧 Email         siddhpurakevin@gmail.com
🔗 GitHub        github.com/KevinSiddhpura
💼 LinkedIn      linkedin.com/in/kevinsiddhpura
🌐 Website       sh.kevinsidd.dev
💬 Discord       kevinsidd.dev/dc
📸 Instagram     @siddhpura.kevin

📍 Based in Rajkot, Gujarat, India 🇮🇳

Feel free to reach out! I'm always open to discussing
new projects, creative ideas, or opportunities.

Type 'github' or 'linkedin' to open profiles in a new tab.
`;

export const NEOFETCH_OUTPUT = `
      ............        guest@kevin-portfolio
   .;::::::::::::::::;.    -----------------------------
  ';:::::::::::::::::::'   OS: Web Developer v26.04
  ';:::::::::::::::::::'   Shell: Portfolio Terminal v2.0
  ';:::::::::::::::::::'   Uptime: 21 years
  ';:::::::::::::::::::'   Packages: Node.js, React, Next.js
   ';::::::::::::::::;'    DE: Tailwind CSS + shadcn/ui
     ';::::::::::::;'      WM: Framer Motion
        ''::::::::'        Terminal: Custom xterm-256color
           ''''
                            Location: Rajkot, Gujarat, India
                            GitHub: 120+ contributions/year
`;

export const COMMANDS: Record<string, string> = {
  help: "help",
  about: "about",
  skills: "skills",
  projects: "projects",
  contact: "contact",
  github: "github",
  linkedin: "linkedin",
  neofetch: "neofetch",
  clear: "clear",
  whoami: "whoami",
  date: "date",
  banner: "banner",
  ls: "ls",
  pwd: "pwd",
  echo: "echo",
  sudo: "sudo",
};

export const NAV_ITEMS = [
  { label: "About", command: "about", icon: "👤" },
  { label: "Skills", command: "skills", icon: "⚡" },
  { label: "Projects", command: "projects", icon: "📁" },
  { label: "Contact", command: "contact", icon: "📬" },
  { label: "GitHub", command: "github", icon: "🔗" },
  { label: "LinkedIn", command: "linkedin", icon: "💼" },
];

export const AUTOCOMPLETE_COMMANDS = Object.keys(COMMANDS);
