export type Repo = { name: string; description: string; url: string; language: string | null };

// Shown as full sections of their own, so they are left out of the list.
const FEATURED = ["mongoman", "devdrop", "djs14"];
const USER = "KevinSiddhpura";

// Used when GitHub can't be reached or its hourly limit is spent.
const FALLBACK: Repo[] = [
  {
    name: "RollCall",
    description: "Attendance app that works offline, built with Expo and SQLite.",
    url: "https://github.com/KevinSiddhpura/RollCall",
    language: "TypeScript",
  },
  {
    name: "urban-mobility-data-analysis",
    description: "What two years of bike-sharing data say about how people move.",
    url: "https://github.com/KevinSiddhpura/urban-mobility-data-analysis",
    language: "Jupyter Notebook",
  },
  {
    name: "passcrypt",
    description: "Offline password manager for the desktop, made with JavaFX.",
    url: "https://github.com/KevinSiddhpura/passcrypt",
    language: "Java",
  },
];

type GithubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  fork: boolean;
  archived: boolean;
};

/** Public repositories that have a description, refreshed once a day. */
export async function getOtherRepos(): Promise<Repo[]> {
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=30`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return FALLBACK;
    const repos: GithubRepo[] = await res.json();
    const others = repos
      .filter((r) => !r.fork && !r.archived && r.description && r.name !== USER)
      .filter((r) => !FEATURED.includes(r.name.toLowerCase()))
      .slice(0, 5)
      .map((r) => ({ name: r.name, description: r.description!, url: r.html_url, language: r.language }));
    return others.length ? others : FALLBACK;
  } catch {
    return FALLBACK;
  }
}
