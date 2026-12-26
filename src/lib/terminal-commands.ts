/**
 * Terminal command execution: GitHub API integration and project formatting
 * For terminal content messages and prompts, see terminal-content.ts
 */

export type TerminalLine = {
  id: string;
  /** "input" lines hold the command as typed; the prompt is rendered separately. */
  type: "input" | "output";
  content: string;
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
};

type GithubRepo = {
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

const GITHUB_USERNAME = "siddhpurakevin";
const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`;
const GITHUB_PROFILE_API = `https://api.github.com/users/${GITHUB_USERNAME}`;

let cachedProjects: Project[] | null = null;
let fetchPromise: Promise<Project[]> | null = null;

let cachedProfile: GithubProfileStats | null = null;
let profileFetchPromise: Promise<GithubProfileStats | null> | null = null;

/**
 * Fetch GitHub profile statistics with error handling and caching
 * GitHub's public REST API doesn't expose contribution/commit counts
 * without an authenticated GraphQL call — this app has no server/API-key
 * infra, so only what the unauthenticated REST endpoint actually returns
 * is surfaced (public repos, followers, account age).
 */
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
    } catch (error) {
      console.error("Failed to fetch GitHub profile:", error);
      profileFetchPromise = null; // allow a retry on the next call
      return null;
    }
  })();

  return profileFetchPromise;
}

/** Synchronous peek at the cache, so callers can skip a "fetching" message. */
export function getCachedProjects(): Project[] | null {
  return cachedProjects;
}

/**
 * Fetch GitHub projects with caching and deduplication
 * Filters out forks and sorts by stars
 */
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
        }));

      return cachedProjects;
    } catch (error) {
      console.error("Failed to fetch GitHub projects:", error);
      fetchPromise = null; // don't pin the failure; the next call retries
      return [];
    }
  })();

  return fetchPromise;
}

export const PROJECTS_PER_PAGE = 2;

/**
 * Pagination helper for projects display
 */
export function getProjectsPage(projects: Project[], page: number, perPage = PROJECTS_PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(projects.length / perPage));
  const clampedPage = Math.min(Math.max(1, page), totalPages);
  const start = (clampedPage - 1) * perPage;
  const pageProjects = projects.slice(start, start + perPage);
  return { projects: pageProjects, totalPages, page: clampedPage };
}

/**
 * Format projects as terminal output with box drawing
 */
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
        `│  ${p.github}\n` +
        `└${"─".repeat(37)}`
      );
    })
    .join("\n\n");

  let nav = "";
  if (totalPages > 1) {
    nav += `\n\n  Page ${currentPage} of ${totalPages}  —  type projects ${currentPage < totalPages ? currentPage + 1 : 1} for more`;
  }

  return header + projectCards + nav;
}

