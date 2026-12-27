export const SITE_URL = "https://sh.kevinsidd.dev";
export const EMAIL = "siddhpurakevin@gmail.com";

export const PROFILE_LINKS = {
  github: "https://github.com/KevinSiddhpura",
  linkedin: "https://www.linkedin.com/in/kevin-siddhpura/",
  discord: "https://kevinsidd.dev/dc",
  instagram: "https://instagram.com/siddhpura.kevin",
};

/** The page's sections, in order. `index` is the name in the scroll index. */
export const SECTIONS = [
  { id: "top", index: "Kevinsidd", nav: "Home" },
  { id: "projects", index: "Projects", nav: "Projects" },
  { id: "lineup", index: "Lineup", nav: "Lineup" },
  { id: "skills", index: "Skills", nav: "Skills" },
  { id: "about", index: "About", nav: "About" },
  { id: "contact", index: "Contact", nav: "Contact" },
];

export type ProjectId =
  | "mongoman"
  | "sk-erp"
  | "sk-industries"
  | "oxygen-classes"
  | "ncc-attendance"
  | "devdrop"
  | "djs14"
  | "rollcall"
  | "passcrypt"
  | "urban-mobility";

export type Project = {
  id: ProjectId;
  /** Two halves: the second is set in the project's color. */
  name: [string, string];
  kind: string;
  summary: string;
  status: string;
  tags: string[];
  color: string;
  link?: { label: string; href: string };
  image?: { src: string; alt: string; fit?: "contain" };
};

export const PROJECTS: Project[] = [
  {
    id: "mongoman",
    name: ["Mongo", "Man"],
    kind: "Database app",
    summary: "A free Windows app for MongoDB. Move databases with live sync, keep backups and watch server health.",
    status: "Open source",
    tags: ["Electron", "Node.js", "MongoDB"],
    color: "#3b82f6",
    link: { label: "Visit MongoMan", href: "https://kevinsiddhpura.github.io/MongoMan/" },
    image: { src: "/work/mongoman-explore.webp", alt: "MongoMan showing open orders in a table" },
  },
  {
    id: "sk-erp",
    name: ["S.K. ", "ERP"],
    kind: "Client work",
    summary: "Replaced a manufacturer's spreadsheets for stock, orders and GST invoices. The team uses it daily.",
    status: "In daily use",
    tags: ["Private"],
    color: "#ee5a3a",
  },
  {
    id: "sk-industries",
    name: ["S.K. ", "Industries"],
    kind: "Client work",
    summary: "Company site and product catalogue for a maker of pipe machinery, with an admin panel.",
    status: "Live",
    tags: ["Website", "Admin panel"],
    color: "#f5a71b",
    link: { label: "Visit S.K. Industries", href: "https://skindustry.in/" },
    image: { src: "/work/ski.webp", alt: "The S.K. Industries home page" },
  },
  {
    id: "oxygen-classes",
    name: ["Oxygen ", "Classes"],
    kind: "Client work",
    summary: "A site for a coaching institute in Rajkot that its own staff can edit.",
    status: "In progress",
    tags: ["Website", "Editable"],
    color: "#7cb518",
    link: { label: "Open the demo", href: "https://demo.oxygenclasses.com/" },
    image: { src: "/work/oxygen.webp", alt: "The Oxygen Classes home page" },
  },
  {
    id: "ncc-attendance",
    name: ["NCC ", "Attendance"],
    kind: "Web app",
    summary: "Parade attendance and reports for NCC units. Cadets can check their own record.",
    status: "Live",
    tags: ["Reports", "Roll call"],
    color: "#d11a43",
    link: { label: "Visit NCC Attendance", href: "https://nccvvp.kevinsidd.dev/" },
    image: { src: "/work/ncc.webp", alt: "The NCC attendance sign-in page" },
  },
  {
    id: "devdrop",
    name: ["dev", "drop"],
    kind: "File server",
    summary: "A file server you host yourself. Streams uploads straight to disk and works with ShareX.",
    status: "Open source",
    tags: ["Node.js", "Express"],
    color: "#ec3f96",
    link: { label: "View devdrop", href: "https://github.com/KevinSiddhpura/devdrop" },
  },
  {
    id: "djs14",
    name: ["djs", "14"],
    kind: "Bot template",
    summary: "A starting point for Discord bots, with commands, events and an addon system.",
    status: "Open source",
    tags: ["discord.js", "Node.js"],
    color: "#6d5df6",
    link: { label: "View djs14", href: "https://github.com/KevinSiddhpura/djs14" },
  },
  {
    id: "rollcall",
    name: ["Roll", "Call"],
    kind: "Mobile app",
    summary: "Attendance for classrooms that works offline and syncs when you sign in. A college project.",
    status: "Open source",
    tags: ["React Native", "SQLite"],
    color: "#10b981",
    link: { label: "View RollCall", href: "https://github.com/KevinSiddhpura/RollCall" },
  },
  {
    id: "passcrypt",
    name: ["Pass", "crypt"],
    kind: "Desktop app",
    summary: "An offline password manager with an encrypted vault. A college project built by a team of three.",
    status: "Open source",
    tags: ["Java", "JavaFX"],
    color: "#8b2fa8",
    link: { label: "View Passcrypt", href: "https://github.com/KevinSiddhpura/passcrypt" },
    image: { src: "/work/passcrypt.webp", alt: "The password generator in Passcrypt" },
  },
  {
    id: "urban-mobility",
    name: ["Urban ", "Mobility"],
    kind: "Data analysis",
    summary: "What two years of bike-sharing data say about when and how people ride.",
    status: "Open source",
    tags: ["Python", "Pandas"],
    color: "#12a5c4",
    link: { label: "Read the analysis", href: "https://github.com/KevinSiddhpura/urban-mobility-data-analysis" },
    image: { src: "/work/urban.webp", alt: "Average bike rentals by hour, peaking at 5 pm" },
  },
];

export const SKILLS = [
  { icon: "code", title: "Languages", text: "TypeScript, JavaScript, Python, Java and C++." },
  { icon: "server", title: "Backend and data", text: "Node.js and Express, with MongoDB and SQL behind them." },
  { icon: "window", title: "Front end", text: "React, Next.js and Tailwind CSS." },
  { icon: "device", title: "Beyond the browser", text: "Electron desktop apps, Android apps, Discord bots and ESP32 boards." },
  { icon: "ship", title: "Shipping", text: "Git, Docker, Linux and Google Cloud." },
  { icon: "shield", title: "Exploring now", text: "More cloud technologies, and cybersecurity." },
] as const;
