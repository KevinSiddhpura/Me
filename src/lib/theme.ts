// Mirrors the CSS custom properties in globals.css. Kept as plain JS
// constants because three.js materials (ThreeBackground.tsx) can't read
// CSS custom properties — this is the one place tokens must be duplicated.
export const THEME_COLORS = {
  background: "#0d1117",
  card: "#161b22",
  foreground: "#c9d1d9",
  mutedForeground: "#8b949e",
  primary: "#3fb950",
  accent: "#58a6ff",
  caution: "#d29922",
  purple: "#a371f7",
  destructive: "#f85149",
  border: "#30363d",
  gridLine: "#1a2332",
} as const;
