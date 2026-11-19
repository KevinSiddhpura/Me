import React from "react";

// Full URLs, or bare github.com / linkedin.com / kevinsidd.dev paths. The
// capture group makes String.split keep each match at an odd index.
const URL_SPLIT = /(https?:\/\/[^\s<>"'`]+|(?:github\.com|linkedin\.com|kevinsidd\.dev)\/[^\s<>"'`]*)/i;

const LINK_CLASS =
  "text-foreground underline decoration-muted-foreground/50 underline-offset-4 hover:text-primary hover:decoration-primary/60 transition-colors duration-150";

/** Linkifies URLs and known bare domains in a line of text. */
export function LinkifyText({ text }: { text: string }) {
  const parts = text.split(URL_SPLIT);
  if (parts.length === 1) return <>{text}</>;

  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <a
            key={i}
            href={part.startsWith("http") ? part : `https://${part}`}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
            onClick={(e) => e.stopPropagation()}
          >
            {part}
          </a>
        ) : (
          part
        )
      )}
    </>
  );
}

// Block-letter art: only block/box glyphs and spaces, and either a solid
// block or inner spacing (so plain ╔════╗ frame lines don't match).
const ART_LINE = /^[█╗╔╝╚║═\s]+$/;
function isArtLine(line: string) {
  return line.trim().length > 0 && ART_LINE.test(line) && (line.includes("█") || /\s/.test(line.trim()));
}

// Skill bars: filled run in the prompt green, empty run in the muted step.
function SkillBarLine({ line }: { line: string }) {
  const parts = line.split(/(█+|░+)/);
  return (
    <div className="overflow-x-auto scrollbar-hide">
      <div className="whitespace-pre text-foreground">
        {parts.map((p, i) =>
          p.startsWith("█") ? (
            <span key={i} className="text-primary">{p}</span>
          ) : p.startsWith("░") ? (
            <span key={i} className="text-raised">{p}</span>
          ) : (
            <span key={i}>{p}</span>
          )
        )}
      </div>
    </div>
  );
}

/**
 * Parses terminal output and applies styling based on content patterns.
 * Body text uses the secondary role; headings step up to primary text;
 * frames and meta step down to muted. Green is reserved for the banner
 * art and skill-bar fills.
 */
export function parseOutput(content: string): React.ReactNode {
  const lines = content.split("\n");
  return lines.map((line, i) => {
    if (isArtLine(line)) {
      // Solid blocks in full green, the box-drawn shadow a dim step behind.
      return (
        <div key={i} className="overflow-x-auto scrollbar-hide whitespace-pre leading-[1.1] text-primary/30">
          {line.split(/(█+)/).map((p, j) =>
            p.startsWith("█") ? (
              <span key={j} className="text-primary">{p}</span>
            ) : (
              <span key={j}>{p}</span>
            )
          )}
        </div>
      );
    }
    // Box frames (╔═══╗ / ╚═══╝) and their content lines
    if (line.startsWith("╔") || line.startsWith("╚")) {
      return (
        <div key={i} className="overflow-x-auto scrollbar-hide whitespace-nowrap text-muted-foreground">
          {line}
        </div>
      );
    }
    if (line.startsWith("║")) {
      return (
        <div key={i} className="whitespace-pre text-foreground">
          {line}
        </div>
      );
    }
    if (line.startsWith("╰") || line.startsWith("╭") || line.startsWith("├")) {
      return (
        <div key={i} className="text-muted-foreground">
          <LinkifyText text={line} />
        </div>
      );
    }
    // Card frames (┌ / └) and card content
    if (line.startsWith("┌") || line.startsWith("└")) {
      return (
        <div key={i} className="overflow-x-auto scrollbar-hide whitespace-nowrap text-muted-foreground">
          {line}
        </div>
      );
    }
    if (line.startsWith("│")) {
      return (
        <div key={i} className="wrap-break-word">
          <LinkifyText text={line} />
        </div>
      );
    }
    if (line.includes("█") || line.includes("░")) {
      return <SkillBarLine key={i} line={line} />;
    }
    if (line.startsWith("─")) {
      return (
        <div key={i} className="overflow-x-auto scrollbar-hide whitespace-nowrap text-muted-foreground">
          {line}
        </div>
      );
    }
    if (line.includes("command not found") || line.includes("Permission denied") || line.startsWith("Error ")) {
      return (
        <div key={i} className="text-destructive">
          {line}
        </div>
      );
    }
    // Section headers: a short line ending in a colon, or all caps
    if (/^[A-Z][\w &]*:$/.test(line) || /^[A-Z][A-Z\s&]+$/.test(line)) {
      return (
        <div key={i} className="mt-1 font-medium text-foreground">
          {line}
        </div>
      );
    }
    if (line.startsWith("Tip:") || line.startsWith("Type ") || line.trimStart().startsWith("Page ")) {
      return (
        <div key={i} className="text-muted-foreground">
          {line}
        </div>
      );
    }
    return (
      <div key={i} className="whitespace-pre-wrap">
        <LinkifyText text={line} />
      </div>
    );
  });
}
