export const SITE_URL = "https://sh.kevinsidd.dev";
export const EMAIL = "siddhpurakevin@gmail.com";

export const PROFILE_LINKS = {
  github: "https://github.com/KevinSiddhpura",
  linkedin: "https://www.linkedin.com/in/kevin-siddhpura/",
  discord: "https://kevinsidd.dev/dc",
  instagram: "https://instagram.com/siddhpura.kevin",
};

/** The page's sections, in order. */
export const SECTIONS = [
  { id: "top", nav: "Home" },
  { id: "projects", nav: "Projects" },
  { id: "skills", nav: "Skills" },
  { id: "about", nav: "About" },
  { id: "contact", nav: "Contact" },
];

export type ProjectId =
  | "mongoman"
  | "sk-erp"
  | "sk-industries"
  | "bhojani-prachi"
  | "oxygen-classes"
  | "ncc-attendance"
  | "djs14"
  | "devdrop"
  | "rollcall"
  | "passcrypt"
  | "urban-mobility";

export type Project = {
  id: ProjectId;
  name: string;
  kind: string;
  summary: string;
  status: string;
  tags: string[];
  color: string;
  /** Takes two columns in the grid. */
  wide?: boolean;
  link?: { label: string; href: string };
  image?: { src: string; alt: string };
};

export const PROJECTS: Project[] = [
  {
    id: "mongoman",
    wide: true,
    name: "MongoMan",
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
    name: "S.K.I ERP",
    kind: "Client work",
    summary: "Replaced a manufacturer's spreadsheets for stock, orders and GST invoices. The team uses it daily.",
    status: "In daily use",
    tags: ["Private"],
    color: "#ee5a3a",
  },
  {
    id: "sk-industries",
    name: "S.K.Industries",
    kind: "Client work",
    summary: "Company site and product catalogue for a maker of pipe machinery, with an admin panel.",
    status: "Live",
    tags: ["Website", "Admin panel"],
    color: "#f5a71b",
    link: { label: "Visit S.K.Industries", href: "https://skindustry.in/" },
    image: { src: "/work/ski.webp", alt: "The S.K.Industries home page" },
  },
  {
    id: "bhojani-prachi",
    wide: true,
    name: "Bhojani Prachi",
    kind: "Client work",
    summary: "A portfolio site for an artist. One inked line runs through the pages, past the paintings and exhibitions.",
    status: "Handed over",
    tags: ["Website", "Astro"],
    color: "#f4dc3c",
    link: { label: "Visit Bhojani Prachi", href: "https://www.bhojaniprachi.com/" },
    image: {
      src: "/work/bhojani-prachi-home.webp",
      alt: "The Bhojani Prachi home page, with an inked line running from the logo to a photo of the artist painting",
    },
  },
  {
    id: "oxygen-classes",
    name: "Oxygen Classes",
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
    name: "NCC Attendance",
    kind: "Web app",
    summary: "Parade attendance and reports for NCC units. Cadets can check their own record.",
    status: "Live",
    tags: ["Reports", "Roll call"],
    color: "#d11a43",
    link: { label: "Visit NCC Attendance", href: "https://nccvvp.kevinsidd.dev/" },
    image: { src: "/work/ncc.webp", alt: "The NCC attendance sign-in page" },
  },
  {
    id: "djs14",
    wide: true,
    name: "djs14",
    kind: "Bot template",
    summary: "A starting point for Discord bots, with slash commands, buttons, menus, pop-up forms and an addon system.",
    status: "Open source",
    tags: ["discord.js", "Node.js", "SQLite"],
    color: "#6d5df6",
    link: { label: "View djs14", href: "https://github.com/KevinSiddhpura/djs14" },
  },
  {
    id: "devdrop",
    wide: true,
    name: "DevDrop",
    kind: "File manager",
    summary: "A free Windows app for Google Drive, OneDrive and your own servers. Edit documents, capture your screen and share files behind a password.",
    status: "In testing",
    tags: ["Open source", "Electron", "React"],
    color: "#ec3f96",
    link: { label: "Visit DevDrop", href: "https://devdrop.kevinsidd.dev/" },
    image: {
      src: "/work/devdrop.webp",
      alt: "The DevDrop home page, with a server, Google Drive and OneDrive side by side",
    },
  },
  {
    id: "rollcall",
    name: "RollCall",
    kind: "Mobile app",
    summary: "Attendance for classrooms that works offline and syncs when you sign in. A college project.",
    status: "Open source",
    tags: ["React Native", "SQLite"],
    color: "#10b981",
    link: { label: "View RollCall", href: "https://github.com/KevinSiddhpura/RollCall" },
  },
  {
    id: "passcrypt",
    name: "Passcrypt",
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
    wide: true,
    name: "Urban Mobility",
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
  {
    icon: "bot",
    title: "Discord bots",
    text: "discord.js bots for moderation, tickets and giveaways, run with slash commands, buttons, menus and pop-up forms.",
  },
  { icon: "server", title: "Backend", text: "Node.js, Bun and Express." },
  { icon: "database", title: "Databases", text: "MongoDB, MySQL and PostgreSQL." },
  { icon: "window", title: "Front end", text: "React, Next.js and Tailwind CSS." },
  { icon: "device", title: "Beyond the browser", text: "Electron desktop apps, Android apps and ESP32 boards." },
  { icon: "ship", title: "Shipping", text: "Git, Docker, Linux and Google Cloud." },
  { icon: "shield", title: "Exploring now", text: "More cloud technologies, and cybersecurity." },
] as const;
