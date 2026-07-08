import React from "react";

/**
 * Linkifies URLs and specific domains in text
 * Matches: full URLs (https://...) and bare domains (github.com/User/Repo)
 */
export function LinkifyText({ text }: { text: string }) {
  // Match full URLs (https://...) and bare domains like github.com/User/Repo
  const urlRegex = /(https?:\/\/[^\s<>"'`]+|(?:github\.com|linkedin\.com|kevinsidd\.dev)\/[^\s<>"'`]*)/gi;
  const parts = text.split(urlRegex);
  const matches = text.match(urlRegex) || [];

  if (matches.length === 0) return <>{text}</>;

  const result: React.ReactNode[] = [];
  let matchIndex = 0;

  parts.forEach((part, i) => {
    if (i > 0 && matchIndex < matches.length && part === matches[matchIndex]) {
      const href = part.startsWith("http") ? part : `https://${part}`;
      result.push(
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline hover:text-accent/80 transition-colors cursor-pointer"
          onClick={(e) => e.stopPropagation()}
        >
          {part}
        </a>
      );
      matchIndex++;
    } else {
      result.push(<span key={i}>{part}</span>);
    }
  });

  return <>{result}</>;
}

/**
 * Parses terminal output and applies styling based on content patterns
 */
export function parseOutput(content: string): React.ReactNode {
  const lines = content.split("\n");
  return lines.map((line, i) => {
    // Pure box-drawing border lines (╔═══╗ / ╚═══╝ style) — may contain long runs of ═
    if (line.startsWith("╔") || line.startsWith("╚")) {
      return (
        <div key={i} className="overflow-x-auto whitespace-nowrap text-purple">
          {line}
        </div>
      );
    }
    // Box content lines and corner chars
    if (line.startsWith("║") || line.startsWith("╰") || line.startsWith("╭") || line.startsWith("├")) {
      return (
        <div key={i} className="text-purple">
          <LinkifyText text={line} />
        </div>
      );
    }
    // Card border-only lines (┌ / └ — may contain long runs of ─)
    if (line.startsWith("┌") || line.startsWith("└")) {
      return (
        <div key={i} className="overflow-x-auto whitespace-nowrap text-muted-foreground">
          {line}
        </div>
      );
    }
    // Card content lines
    if (line.startsWith("│")) {
      return (
        <div key={i} className="text-muted-foreground break-all">
          <LinkifyText text={line} />
        </div>
      );
    }
    // URL/link lines
    if (line.includes("https://") || line.includes("github.com") || line.includes("linkedin.com")) {
      return (
        <div key={i} className="text-accent break-all">
          <LinkifyText text={line} />
        </div>
      );
    }
    // Contact items
    if (line.startsWith("📧") || line.startsWith("💬") || line.startsWith("📸") || line.startsWith("🌐")) {
      return (
        <div key={i} className="text-caution break-all">
          <LinkifyText text={line} />
        </div>
      );
    }
    // LinkedIn/GitHub contact
    if (line.startsWith("🔗") || line.startsWith("💼")) {
      return (
        <div key={i} className="text-accent break-all">
          <LinkifyText text={line} />
        </div>
      );
    }
    // Skill bars — preserve spacing via whitespace-pre, scroll horizontally if too wide
    if (line.includes("████") || line.includes("░░░░")) {
      return (
        <div key={i} className="overflow-x-auto">
          <div className="whitespace-pre text-primary">{line}</div>
        </div>
      );
    }
    // Separator lines
    if (line.startsWith("━━━") || line.startsWith("───") || line.startsWith("──") || line.startsWith("─────")) {
      return (
        <div key={i} className="overflow-x-auto whitespace-nowrap text-muted-foreground/50">
          {line}
        </div>
      );
    }
    // Section headers (ALL CAPS or with special chars)
    if (line.match(/^[A-Z][a-z]+:/) || line.match(/^[A-Z\s&]+$/)) {
      return (
        <div key={i} className="text-purple font-semibold mt-1">
          {line}
        </div>
      );
    }
    // Error messages
    if (line.includes("command not found") || line.includes("Permission denied")) {
      return (
        <div key={i} className="text-destructive">
          {line}
        </div>
      );
    }
    // Tips / muted text
    if (line.startsWith("Tip:") || line.startsWith("→") || line.startsWith("←") || line.startsWith("Page ")) {
      return (
        <div key={i} className="text-muted-foreground text-xs mt-1">
          {line}
        </div>
      );
    }
    return (
      <div key={i}>
        <LinkifyText text={line} />
      </div>
    );
  });
}
