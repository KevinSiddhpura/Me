import { formatSkillsText, formatContactText } from "@/lib/content";

export type TerminalLine = {
  id: string;
  type: "input" | "output" | "error";
  content: string;
  prompt?: string;
  projectsButtons?: { page: number; totalPages: number };
  mobileOnly?: boolean;
  desktopOnly?: boolean;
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

export type GithubProfileStats = {
  publicRepos: number;
  followers: number;
  memberSince: number;
};

type GithubUserResponse = {
  public_repos: number;
  followers: number;
  created_at: string;
};

const GITHUB_USERNAME = "KevinSiddhpura";
const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`;
const GITHUB_PROFILE_API = `https://api.github.com/users/${GITHUB_USERNAME}`;

let cachedProjects: Project[] | null = null;
let fetchPromise: Promise<Project[]> | null = null;

let cachedProfile: GithubProfileStats | null = null;
let profileFetchPromise: Promise<GithubProfileStats | null> | null = null;

// GitHub's public REST API doesn't expose contribution/commit counts
// without an authenticated GraphQL call — this app has no server/API-key
// infra, so only what the unauthenticated REST endpoint actually returns
// is surfaced (public repos, followers, account age).
export async function fetchGithubProfile(): Promise<GithubProfileStats | null> {
  if (cachedProfile) return cachedProfile;
  if (profileFetchPromise) return profileFetchPromise;

  profileFetchPromise = (async () => {
    try {
      const res = await fetch(GITHUB_PROFILE_API, {
        headers: { Accept: "application/vnd.github.v3+json" },
      });
      if (!res.ok) throw new Error(`GitHub API: ${res.status}`);
      const user: GithubUserResponse = await res.json();

      cachedProfile = {
        publicRepos: user.public_repos,
        followers: user.followers,
        memberSince: new Date(user.created_at).getFullYear(),
      };
      return cachedProfile;
    } catch {
      return null;
    }
  })();

  return profileFetchPromise;
}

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

  const pageLabel = `PROJECTS  (${currentPage}/${totalPages})`;
  const padded = pageLabel.padEnd(24).slice(0, 24);
  let header = `\n╔══════════════════════════╗\n`;
  header += `║ ${padded} ║\n`;
  header += `╚══════════════════════════╝\n\n`;

  const projectCards = pageProjects
    .map((p) => {
      const nameSlice = p.name.slice(0, 22);
      const dashes = "─".repeat(Math.max(1, 34 - nameSlice.length));
      return (
        `┌─ ${nameSlice} ${dashes}\n` +
        `│  ${p.language}  ·  ★ ${p.stars ?? 0}\n` +
        `│\n` +
        `│  ${p.description}\n` +
        `│\n` +
        `│  Topics: ${p.tech.length ? p.tech.join(", ") : "none"}\n` +
        `│  🔗 ${p.github}\n` +
        `└${"─".repeat(37)}`
      );
    })
    .join("\n\n");

  let nav = "";
  if (totalPages > 1) {
    nav += `\n\n  Page ${currentPage} of ${totalPages}  —  use buttons below`;
  }

  return header + projectCards + nav;
}

export const PROMPT = "guest@kevin-portfolio:~$";
export const PROMPT_SHORT = "$";

export const WELCOME_MESSAGE = `
╭──────────────────────────────────╮
│  ◉ ◎ ○   $ ~/KevinSiddhpura
├──────────────────────────────────╯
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

export const BANNER_TEXT_SM = `
╭──────────────────────────────────╮
│  ▶ KEVIN SIDDHPURA
│
│  Dev · Builder · Creator
│  📍 Rajkot, India
│  🐙 github.com/KevinSiddhpura
╰──────────────────────────────────╯
`;

export const HELP_TEXT = `
Available commands:

  sudo          - Try to get superuser (good luck!)
  rm            - Try to delete something (don't)
  coffee        - Brew a cup ☕
  42            - The answer to everything
  about         - Learn about me
  skills        - View my technical skills
  projects      - See my projects (paginated)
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
╔══════════════════════════╗
║         ABOUT ME         ║
╚══════════════════════════╝

👋 Hi! I'm Kevin Siddhpura

📍  From Rajkot, Gujarat, India 🇮🇳
📧  siddhpurakevin@gmail.com
🌐  sh.kevinsidd.dev

A random Node.js guy in this world of blunder. I love
building things and get a unique satisfaction watching
them actually work. One commit at a time.

🔭 Currently focusing on:
  • AI-assisted development workflows
  • Prompt engineering & tool use
  • Shipping faster without cutting corners

🏆 YOLO, Pull Shark, Quickdraw
📊 120+ contributions in the last year

"learning to move faster with AI — not just using it,
 but thinking with it."
`;

export const SKILLS_TEXT = formatSkillsText();

export const CONTACT_TEXT = formatContactText();

export const NEOFETCH_OUTPUT = `
guest@kevin-portfolio
─────────────────────
OS:       Web Developer v26.04
Shell:    Portfolio Terminal v2.0
Uptime:   21 years
Packages: Node.js · React · Next.js
DE:       Tailwind CSS + shadcn/ui
WM:       CSS Animations
Terminal: xterm-256color

Location: Rajkot, Gujarat, India
GitHub:   120+ contributions/year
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
  rm: "rm",
  coffee: "coffee",
  "42": "42",
};

export const NAV_ITEMS = [
  { label: "About", command: "about", icon: "👤" },
  { label: "Skills", command: "skills", icon: "⚡" },
  { label: "Projects", command: "projects", icon: "📁" },
  { label: "Contact", command: "contact", icon: "📬" },
];

export const AUTOCOMPLETE_COMMANDS = Object.keys(COMMANDS);
