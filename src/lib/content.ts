// Structured portfolio data. Single source of truth for anything the
// dashboard panels render as gauges/rows — the terminal's ASCII-art
// equivalents (SKILLS_TEXT, CONTACT_TEXT in terminal-commands.ts) are
// derived from this data via the format* helpers below, so the CLI output
// and the dashboard panels can never drift apart.

export type SkillLevel = "Expert" | "Advanced" | "Intermediate";

export type SkillItem = { name: string; level: SkillLevel; value: number };

export type SkillCategory = { category: string; items: SkillItem[] };

export const SKILLS: SkillCategory[] = [
  {
    category: "Languages",
    items: [
      { name: "TypeScript", level: "Expert", value: 80 },
      { name: "JavaScript", level: "Expert", value: 80 },
      { name: "Java", level: "Advanced", value: 60 },
      { name: "SQL", level: "Advanced", value: 60 },
      { name: "Python", level: "Advanced", value: 60 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: "Expert", value: 80 },
      { name: "Express", level: "Expert", value: 80 },
      { name: "REST APIs", level: "Expert", value: 80 },
    ],
  },
  {
    category: "Tools & DevOps",
    items: [
      { name: "Git/GitHub", level: "Expert", value: 80 },
      { name: "Docker", level: "Advanced", value: 60 },
      { name: "Google Cloud", level: "Advanced", value: 60 },
      { name: "Linux", level: "Advanced", value: 60 },
    ],
  },
];

export const ADDITIONAL_SKILLS = ["MongoDB", "Android App Development", "Discord Bots"];

export const AI_SKILL: SkillItem = { name: "AI-Assisted Development", level: "Expert", value: 80 };

const BAR_WIDTH = 20;

function renderBar(value: number): string {
  const filled = Math.round((value / 100) * BAR_WIDTH);
  return "█".repeat(filled) + "░".repeat(BAR_WIDTH - filled);
}

export function formatSkillsText(): string {
  const sections = SKILLS.map(({ category, items }) => {
    const rows = items
      .map((s) => `  ${s.name.padEnd(14)}${renderBar(s.value)}  ${s.level}`)
      .join("\n");
    return `${category}:\n${rows}`;
  }).join("\n\n");

  return `
╔══════════════════════════╗
║          SKILLS          ║
╚══════════════════════════╝

${sections}

Also experienced with:
  ${ADDITIONAL_SKILLS.join(" · ")}

🤖 AI & Tooling:
  ${renderBar(AI_SKILL.value)}  ${AI_SKILL.name}

  This entire portfolio was built using AI with minimal
  prompts — from concept to deployment. Leveraging AI for
  rapid prototyping, efficient coding, and clean architecture.
`;
}

export type ContactChannel = {
  icon: string;
  label: string;
  value: string;
  href: string;
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  { icon: "📧", label: "Email", value: "Send an email", href: "mailto:siddhpurakevin@gmail.com" },
  { icon: "🔗", label: "GitHub", value: "github.com/KevinSiddhpura", href: "https://github.com/KevinSiddhpura" },
  { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/kevinsiddhpura", href: "https://www.linkedin.com/in/kevinsiddhpura/" },
  { icon: "🌐", label: "Website", value: "sh.kevinsidd.dev", href: "https://sh.kevinsidd.dev" },
  { icon: "💬", label: "Discord", value: "kevinsidd.dev/dc", href: "https://kevinsidd.dev/dc" },
  { icon: "📸", label: "Instagram", value: "@siddhpura.kevin", href: "https://instagram.com/siddhpura.kevin" },
];

export function formatContactText(): string {
  const rows = CONTACT_CHANNELS.map((c) => `${c.icon} ${c.label.padEnd(14)}${c.value}`).join("\n");

  return `
╔══════════════════════════╗
║         CONTACT          ║
╚══════════════════════════╝

${rows}

📍 Based in Rajkot, Gujarat, India 🇮🇳

Feel free to reach out! I'm always open to discussing
new projects, creative ideas, or opportunities.

Type 'github' or 'linkedin' to open profiles in a new tab.
`;
}

export const PROFILE = {
  name: "Kevin Siddhpura",
  handle: "guest@kevin-portfolio",
  email: "siddhpurakevin@gmail.com",
  tagline: "A random Node.js guy in this world of blunder.",
  focusAreas: [
    "AI-assisted development workflows",
    "Prompt engineering & tool use",
    "Shipping faster without cutting corners",
  ],
  quote: "learning to move faster with AI — not just using it, but thinking with it.",
};
