// GitHub linguist colors for the languages likely to show up in the feed.
// These are the only multi-hue marks in the dashboard: each one names a
// language, the same way GitHub's own repo lists do.
const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Java: "#b07219",
  Python: "#3572a5",
  Kotlin: "#a97bff",
  HTML: "#e34c26",
  CSS: "#663399",
  Shell: "#89e051",
  Go: "#00add8",
  "C++": "#f34b7d",
  C: "#a8b9cc",
  "C#": "#178600",
  Dart: "#00b4ab",
  Lua: "#5a6fd6",
  Rust: "#dea584",
  PHP: "#4f5d95",
};

export function languageColor(language: string): string {
  return LANGUAGE_COLORS[language] ?? "#85858b";
}
