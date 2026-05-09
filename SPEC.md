## §G — Goal
Fix terminal portfolio responsiveness on sm/mm devices (≤640px): text wraps correctly, font scales, wide ASCII art adapts, no horizontal scroll. Add visible breathing gap between fixed Navbar and Terminal card, and between Terminal card and fixed Footer.

---

## §C — Constraints
- Preserve terminal/hacker aesthetic and existing color scheme
- No changes to command logic or output semantics
- Tailwind v4 + shadcn/ui (no new CSS frameworks)
- Must work from 320px (iPhone SE) up; existing lg layout unchanged
- `overflow-x-hidden` on terminal body stays; no horizontal scrollbar

---

## §I — Interfaces
- `src/components/Terminal.tsx` — renders lines, input row, pagination
- `src/lib/terminal-commands.ts` — all output strings (BANNER_TEXT, HELP_TEXT, SKILLS_TEXT, ABOUT_TEXT, CONTACT_TEXT, NEOFETCH_OUTPUT, WELCOME_MESSAGE, formatProjectsOutput)
- `src/components/Navbar.tsx` — top nav bar
- `src/app/globals.css` — base font, scrollbar, cursor styles

---

## §V — Invariants
| # | Invariant |
|---|-----------|
| V1 | Terminal body must have `overflow-x-hidden` + `break-words` on all line wrappers; no child sets `whitespace-pre` without a horizontal scroll container or sm-specific override |
| V2 | Skill-bar lines (`████`) use `overflow-x-auto` wrapper on sm so bars stay intact but scroll rather than overflow or clip |
| V3 | BANNER_TEXT ASCII art must have a sm variant ≤36 chars wide OR be hidden/replaced with plain text on sm; the wide version (60-char) only shown on md+ |
| V4 | PROMPT string shown in the input line uses short form `$` or `kevin:~$` on sm (≤640px) — full `guest@kevin-portfolio:~$` on md+ |
| V5 | Project card box-drawing lines must not exceed terminal container width on sm; use shorter borders or truncate with `overflow-x-auto` on the card wrapper |
| V6 | All monospace font sizes: `text-[10px]` minimum on sm, `text-xs` on md — never smaller than 10px to stay readable |
| V7 | Navbar must lay out without overflow at 320px; if nav item labels don't fit, show icon-only on xs |
| V8 | Terminal card top edge must be ≥16px below Navbar card bottom on all screen sizes (visible gap, not just padding that the navbar covers) |
| V9 | Terminal card bottom edge must be ≥16px above Footer card top on all screen sizes |
| V10 | Terminal card height must remain ≥ 55vh on sm+; height calc must be consistent with outer padding so card never clips into navbar or footer |
| V11 | Navbar logo on mobile (< sm) shows "KS" abbreviation; full "KevinSiddhpura" only on sm+ |
| V12 | Footer location ("Rajkot, India") hidden on mobile (< sm); copyright and links remain visible |
| V13 | Footer GitHub and LinkedIn link labels ("GitHub", "LinkedIn" text) visible on all screen sizes including mobile |
| V14 | Terminal outer wrapper must never mix `p-*` shorthand with `pt-*/pb-*` on the same element; use `px-*` for horizontal + `pt-*/pb-*` for vertical to prevent Tailwind v4 cascade collapsing padding-top |
| V15 | Top gap (Navbar→terminal card) and bottom gap (terminal card→Footer) must be equal within ±8px; since Navbar pill (~48px from top) is taller than Footer pill (~42px from bottom), `pt` must be ~6px greater than `pb` on mobile to compensate |

---

## §T — Tasks
| id | status | task | cites |
|----|--------|------|-------|
| T1 | x | Add sm-width variant of BANNER_TEXT (≤36 chars) and render conditionally in Terminal via CSS `hidden sm:block` / `sm:hidden` wrapper divs, or replace banner with plain-text header on sm | V3,I.terminal-commands |
| T2 | x | Wrap skill-bar output lines in `overflow-x-auto` scroll div on sm; remove `whitespace-pre` from the outer line div, apply it only to an inner scroll-child | V1,V2,I.Terminal |
| T3 | x | Export `PROMPT_SHORT = "kevin:~$"` from terminal-commands; in Terminal.tsx use `PROMPT_SHORT` for the visible prompt span on sm via conditional class or responsive hidden/visible spans | V4,I.Terminal,I.terminal-commands |
| T4 | x | Fix project card borders in `formatProjectsOutput` — shorten border lines to ≤40 chars for sm, or wrap each card's output in `overflow-x-auto` in the line renderer | V5,I.terminal-commands,I.Terminal |
| T5 | x | Audit every `parseOutput` branch in Terminal.tsx for `whitespace-pre`; replace with `whitespace-pre-wrap break-all` or move pre into a horizontal-scroll child | V1,I.Terminal |
| T6 | x | Set `font-size: clamp(10px, 2.5vw, 13px)` on the terminal body `.font-mono` div for sub-380px screens via a CSS media query in globals.css | V6,I.globals-css |
| T7 | x | Verify Navbar does not overflow at 320px — add `overflow-hidden` + `min-w-0` guards on flex children; test nav item text truncation on xs | V7,I.Navbar |
| T8 | x | In Terminal.tsx outer div increase top/bottom padding so a ≥16px visual gap separates the floating terminal card from the floating navbar/footer cards; update `h-[calc(100vh-Nrem)]` to match so the card height stays consistent | V8,V9,V10,I.Terminal |
| T9 | x | Navbar.tsx: on mobile render `K<blue>S</blue>` in place of `Kevin<blue>Siddhpura</blue>`; use `sm:hidden` / `hidden sm:inline` pair on two spans sharing the same parent | V11,I.Navbar |
| T10 | x | Footer.tsx: (a) add `hidden sm:inline` to the `Rajkot, India` span and its separator pipe; (b) remove `hidden sm:inline` from the GitHub and LinkedIn text label spans so they show on mobile | V12,V13,I.Footer |
| T11 | x | Terminal.tsx: replace `flex items-center justify-center p-1.5 sm:p-4 pt-20 sm:pt-24 pb-20 sm:pb-24` with `flex flex-col items-center px-1.5 sm:px-4 pt-20 sm:pt-24 pb-20 sm:pb-24` — eliminates `p-*` shorthand conflict (V14) and anchors card top to padding-top unambiguously | V8,V14,I.Terminal |
| T12 | x | Terminal.tsx: on mobile change `pt-20 pb-20` (symmetric 80px each) to `pt-[84px] pb-[76px]` (total stays 160px = 10rem, card height calc unchanged); top gap ~36px, bottom gap ~34px — within V15's ±8px tolerance; sm stays `sm:pt-24 sm:pb-24` (only 3px asymmetry there) | V15,I.Terminal |

---

## §B — Bugs
| id | date | cause | fix |
|----|------|-------|-----|
| B1 | 2026-05-09 | `p-1.5` shorthand in T8 overrides `pt-20` in Tailwind v4 cascade (last-declared `padding:` resets padding-top to 6px), terminal card overlaps Navbar on mobile | V14 |
