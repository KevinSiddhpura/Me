/**
 * Terminal content messages and constants
 * Separated for better maintainability and code organization
 */

import { formatSkillsText, formatContactText } from "@/lib/content";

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
