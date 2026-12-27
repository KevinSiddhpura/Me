export const SITE_URL = "https://sh.kevinsidd.dev";
export const EMAIL = "siddhpurakevin@gmail.com";

export const PROFILE_LINKS = [
  { label: "GitHub", href: "https://github.com/KevinSiddhpura" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kevin-siddhpura/" },
  { label: "Discord", href: "https://kevinsidd.dev/dc" },
  { label: "Instagram", href: "https://instagram.com/siddhpura.kevin" },
];

export type ProjectId = "mongoman" | "ski" | "oxygen" | "ncc" | "devdrop" | "djs14";

export type Project = {
  id: ProjectId;
  name: string;
  summary: string;
  details: string[];
  links: { label: string; href: string }[];
  /** Sheet and tile color, and the text color that reads on it. */
  color: string;
  ink: string;
};

// The order here is the order of the sheets and of the tiles on the belt.
export const PROJECTS: Project[] = [
  {
    id: "mongoman",
    name: "MongoMan",
    summary: "A free, open-source Windows app for MongoDB, without the command line.",
    details: [
      "Moves databases between servers with live sync, then checks that everything arrived.",
      "Keeps scheduled backups and watches server health.",
    ],
    links: [
      { label: "Visit the website", href: "https://kevinsiddhpura.github.io/MongoMan/" },
      { label: "Download", href: "https://github.com/KevinSiddhpura/MongoMan/releases/latest" },
      { label: "Source", href: "https://github.com/KevinSiddhpura/MongoMan" },
    ],
    color: "#86aeff",
    ink: "#0f1222",
  },
  {
    id: "ski",
    name: "S.K. Industries",
    summary: "The website and the ERP for a company that makes pipe machinery.",
    details: [
      "The ERP replaced their spreadsheets for stock, orders and GST invoices. The team uses it daily.",
      "The website carries the product catalogue, with an admin panel behind it.",
    ],
    links: [{ label: "Visit the website", href: "https://skindustry.in/" }],
    color: "#f0b429",
    ink: "#0f1222",
  },
  {
    id: "oxygen",
    name: "Oxygen Classes",
    summary: "A site for a coaching institute in Rajkot that its own staff can edit.",
    details: ["Still in progress, with a demo you can open now."],
    links: [{ label: "Open the demo", href: "https://demo.oxygenclasses.com/" }],
    color: "#b4dc4a",
    ink: "#0f1222",
  },
  {
    id: "ncc",
    name: "NCC Attendance",
    summary: "Parade attendance and reports for NCC units.",
    details: ["Officers mark the roll call and export reports. Cadets check their own record without an account."],
    links: [{ label: "Visit the website", href: "https://nccvvp.kevinsidd.dev/" }],
    color: "#c22f33",
    ink: "#ffffff",
  },
  {
    id: "devdrop",
    name: "devdrop",
    summary: "A file server you host yourself. Send it a file, get a link back.",
    details: ["Streams uploads straight to disk, needs no database, and works with ShareX."],
    links: [{ label: "Source", href: "https://github.com/KevinSiddhpura/devdrop" }],
    color: "#ffa3c4",
    ink: "#0f1222",
  },
  {
    id: "djs14",
    name: "djs14",
    summary: "A starting point for Discord bots.",
    details: ["Commands, events and an addon system are already wired up, so you begin with the fun part."],
    links: [{ label: "Source", href: "https://github.com/KevinSiddhpura/djs14" }],
    color: "#4a3fd1",
    ink: "#ffffff",
  },
];

export const SKILL_LINES = [
  ["TypeScript", "Python"],
  ["JavaScript", "Java"],
  ["Node.js", "Express"],
  ["React", "Next.js", "SQL"],
  ["MongoDB", "Docker"],
  ["Linux", "Google Cloud"],
  ["Electron", "Git", "C++"],
  ["Tailwind CSS", "ESP32"],
];
