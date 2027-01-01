import type { ProjectId } from "@/lib/content";

const INK = "#101014";
const CREAM = "#f6f0e2";

/** Stamp-like drawings: cream shapes, heavy ink outlines, a little hatching. */
const ART: Record<ProjectId, React.ReactNode> = {
  mongoman: (
    <>
      <path d="M14 17v30c0 4.500 8 8 18 8s18-3.500 18-8V17" fill={CREAM} />
      <ellipse cx="32" cy="17" rx="18" ry="7.500" fill={CREAM} />
      <path d="M14 27c0 4.500 8 8 18 8s18-3.500 18-8M14 37c0 4.500 8 8 18 8s18-3.500 18-8" />
      <path d="M43 28.500v5M46.500 26.500v5M43 38.500v5M46.500 36.500v5M43 48.500v5M46.500 46.500v5" strokeWidth="1.500" />
      <path d="M20 31.500h3M20 41.500h3M20 51h3" />
    </>
  ),
  "sk-erp": (
    <>
      <path d="M10 22 32 11l22 11v23L32 56 10 45z" fill={CREAM} />
      <path d="M32 33v23l22-11V22z" fill={INK} />
      <path d="M10 22l22 11 22-11M21 16.500l22 11" />
      <path d="M43 27.500v9l-5 2.500v-9z" fill={CREAM} />
      <path d="M14 29l6 3M14 34l6 3M14 39l6 3" strokeWidth="1.800" />
    </>
  ),
  "sk-industries": (
    <>
      <path
        d="M28 7h8l1.500 6 4.500 1.800 5.300-3.200 5.600 5.600-3.200 5.300L51.500 27l6 1.500v8l-6 1.500-1.800 4.500 3.200 5.300-5.600 5.600-5.300-3.200-4.500 1.800-1.500 6h-8l-1.500-6-4.500-1.800-5.300 3.200-5.600-5.600 3.200-5.300L12.500 38l-6-1.500v-8l6-1.500 1.800-4.500-3.200-5.300 5.600-5.600 5.300 3.200 4.500-1.800z"
        fill={CREAM}
      />
      <circle cx="32" cy="32.500" r="12" fill={INK} />
      <circle cx="32" cy="32.500" r="6" fill="#f5a71b" />
      <path d="M46 24l3-1.500M47.500 28l3-.8M48 32.500h3.500M47.500 37l3 .8" strokeWidth="1.500" />
    </>
  ),
  "bhojani-prachi": (
    <>
      <path d="M22 48l-5 10M42 48l5 10M32 48v7" />
      <rect x="9" y="9" width="46" height="39" rx="2" fill={CREAM} />
      <path d="M15 20c7-7 13-4 11 3s-9 12-3 15 9-6 15-8" strokeWidth="3.500" />
      <path d="M38 30l3-6 5 4z" fill={INK} />
      <path d="M43.500 26 57 9" strokeWidth="5" />
      <path d="M44 42h6M47 38.500h3" strokeWidth="1.500" />
    </>
  ),
  "oxygen-classes": (
    <>
      <path d="M17 30v13c0 4 7 8 15 8s15-4 15-8V30" fill={CREAM} />
      <path d="M4 25 32 12l28 13-28 13z" fill={INK} />
      <path d="M32 25l21 5v13" stroke={CREAM} strokeWidth="2.500" />
      <path d="M53 40v4" stroke={INK} strokeWidth="6" />
      <path d="M37 45v4.500M41 43.500V48M45 41v4" strokeWidth="1.500" />
    </>
  ),
  "ncc-attendance": (
    <>
      <rect x="13" y="12" width="38" height="45" rx="3" fill={CREAM} />
      <rect x="23" y="7" width="18" height="10" rx="2" fill={INK} />
      <path d="M19 27l3 3 5-6M19 38l3 3 5-6M19 49l3 3 5-6" />
      <path d="M32 28h13M32 39h13M32 50h8" />
    </>
  ),
  devdrop: (
    <>
      <path d="M20 6h17l8 8v24H20z" fill={CREAM} />
      <path d="M37 6v8h8" />
      <path d="M26 20h13M26 26h13" strokeWidth="2" />
      <path d="M8 36h10l3 7h22l3-7h10v20H8z" fill={INK} />
      <path d="M14 50h14" stroke={CREAM} strokeWidth="2.500" />
      <circle cx="47" cy="50" r="2" fill="#ec3f96" stroke="none" />
    </>
  ),
  djs14: (
    <>
      <path d="M32 14V7" />
      <circle cx="32" cy="7" r="3" fill={CREAM} />
      <path d="M6 30v10M58 30v10" strokeWidth="5" />
      <rect x="11" y="15" width="42" height="35" rx="8" fill={CREAM} />
      <rect x="17" y="22" width="30" height="14" rx="6" fill={INK} />
      <circle cx="25" cy="29" r="2.800" fill="#9d92ff" stroke="none" />
      <circle cx="39" cy="29" r="2.800" fill="#9d92ff" stroke="none" />
      <path d="M24 43h16M29 41v4M35 41v4" strokeWidth="2" />
      <path d="M22 50v7M42 50v7" />
    </>
  ),
  rollcall: (
    <>
      <rect x="15" y="6" width="34" height="52" rx="6" fill={CREAM} />
      <path d="M27 11h10" strokeWidth="2" />
      <circle cx="32" cy="26" r="6.500" fill={INK} />
      <path d="M21 43c0-7 5-9.500 11-9.500S43 36 43 43z" fill={INK} />
      <circle cx="47" cy="47" r="9.500" fill={INK} />
      <path d="M42.500 47l3.200 3.200 5.600-6" stroke={CREAM} />
    </>
  ),
  passcrypt: (
    <>
      <path d="M20 30V20a12 12 0 0 1 24 0v10" strokeWidth="6" />
      <rect x="11" y="28" width="42" height="28" rx="4" fill={CREAM} />
      <circle cx="32" cy="39" r="4.500" fill={INK} />
      <path d="M32 41v8" strokeWidth="4.500" />
      <path d="M44 34v16M47.500 34v16M41 45v5" strokeWidth="1.500" />
    </>
  ),
  "urban-mobility": (
    <>
      <circle cx="16" cy="42" r="11" fill={CREAM} />
      <circle cx="48" cy="42" r="11" fill={CREAM} />
      <path d="M16 42l9-19h15l8 19M16 42h15l9-19M31 42l-7-19M20 21h9M40 23l-2-7h7" />
      <circle cx="31" cy="42" r="3.500" fill={INK} />
    </>
  ),
};

export default function ProjectArt({ id }: { id: ProjectId }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke={INK}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ART[id]}
    </svg>
  );
}
