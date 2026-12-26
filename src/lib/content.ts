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

AI and tooling:
  ${renderBar(AI_SKILL.value)}  ${AI_SKILL.name}

  This portfolio was built with AI-assisted development,
  from first sketch to deployment.
`;
}

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  { label: "Email", value: "siddhpurakevin@gmail.com", href: "mailto:siddhpurakevin@gmail.com" },
  { label: "GitHub", value: "github.com/KevinSiddhpura", href: "https://github.com/KevinSiddhpura" },
  { label: "LinkedIn", value: "linkedin.com/in/kevin-siddhpura", href: "https://www.linkedin.com/in/kevin-siddhpura/" },
  { label: "Website", value: "sh.kevinsidd.dev", href: "https://sh.kevinsidd.dev" },
  { label: "Discord", value: "kevinsidd.dev/dc", href: "https://kevinsidd.dev/dc" },
  { label: "Instagram", value: "@siddhpura.kevin", href: "https://instagram.com/siddhpura.kevin" },
];

export function formatContactText(): string {
  const rows = CONTACT_CHANNELS.map((c) => `  ${c.label.padEnd(12)}${c.value}`).join("\n");

  return `
╔══════════════════════════╗
║         CONTACT          ║
╚══════════════════════════╝

${rows}

Based in Rajkot, Gujarat, India.
Open to new projects, ideas and work.

Type github or linkedin to open a profile in a new tab.
`;
}

export const PROFILE = {
  name: "Kevin Siddhpura",
  email: "siddhpurakevin@gmail.com",
  tagline: "A random Node.js guy in this world of blunder.",
  focusAreas: [
    "AI-assisted development workflows",
    "Prompt engineering and tool use",
    "Shipping faster without cutting corners",
  ],
  quote: "learning to move faster with AI — not just using it, but thinking with it.",
};
