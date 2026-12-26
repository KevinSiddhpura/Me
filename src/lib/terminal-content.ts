/**
 * Terminal content messages and constants
 * Separated for better maintainability and code organization
 */

import { formatSkillsText, formatContactText } from "@/lib/content";

export const PROMPT = "guest@kevin-portfolio:~$";
export const PROMPT_SHORT = "$";

// Block-letter name. Rendered in the prompt green by the output parser,
// which treats lines made only of block and box characters as art.
export const BANNER_ART = `
██╗  ██╗███████╗██╗   ██╗██╗███╗   ██╗
██║ ██╔╝██╔════╝██║   ██║██║████╗  ██║
█████╔╝ █████╗  ██║   ██║██║██╔██╗ ██║
██╔═██╗ ██╔══╝  ╚██╗ ██╔╝██║██║╚██╗██║
██║  ██╗███████╗ ╚████╔╝ ██║██║ ╚████║
╚═╝  ╚═╝╚══════╝  ╚═══╝  ╚═╝╚═╝  ╚═══╝`;

const INTRO = `Kevin Siddhpura · Node.js and TypeScript developer, Rajkot, India`;

export const WELCOME_MESSAGE = `${BANNER_ART}

${INTRO}

Type help to list commands. Tab completes, ↑ ↓ walk history.
`;

export const WELCOME_MESSAGE_SM = `
Kevin Siddhpura
Node.js and TypeScript developer
Rajkot, India

Type help to list commands.
`;

export const BANNER_TEXT = `${BANNER_ART}

${INTRO}
github.com/KevinSiddhpura · siddhpurakevin@gmail.com
`;

export const BANNER_TEXT_SM = `
Kevin Siddhpura
Developer · Builder · Creator
Rajkot, India
github.com/KevinSiddhpura
`;

export const HELP_TEXT = `
Available commands:

  sudo          - Try to get superuser (good luck)
  rm            - Try to delete something (don't)
  coffee        - Brew a cup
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
The panels mirror about, skills, projects and contact.
`;

export const ABOUT_TEXT = `
╔══════════════════════════╗
║         ABOUT ME         ║
╚══════════════════════════╝

Kevin Siddhpura
Rajkot, Gujarat, India
siddhpurakevin@gmail.com
sh.kevinsidd.dev

A random Node.js guy in this world of blunder. I love
building things and get a unique satisfaction watching
them actually work. One commit at a time.

Currently focusing on:
  · AI-assisted development workflows
  · Prompt engineering and tool use
  · Shipping faster without cutting corners

Achievements:   YOLO, Pull Shark, Quickdraw
Contributions:  120+ in the last year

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

// Tab-completion candidates, in the order they're offered.
export const AUTOCOMPLETE_COMMANDS = [
  "help", "about", "skills", "projects", "contact", "github", "linkedin",
  "neofetch", "clear", "whoami", "date", "banner", "ls", "pwd", "echo",
  "sudo", "rm", "coffee", "42",
];

export const NAV_ITEMS = [
  { label: "About", command: "about" },
  { label: "Skills", command: "skills" },
  { label: "Projects", command: "projects" },
  { label: "Contact", command: "contact" },
];
