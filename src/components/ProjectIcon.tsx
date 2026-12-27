import type { ProjectId } from "@/lib/content";

/** The picture on each project's tile. Drawn in currentColor on the project's color. */
const GLYPHS: Record<ProjectId, React.ReactNode> = {
  mongoman: (
    <path d="M12 17h11v11H12zM12 36h11v11H12zM26.500 26.500h11v11h-11zM41 17h11v11H41zM41 36h11v11H41z" />
  ),
  ski: (
    <path
      fillRule="evenodd"
      d="M28 9h8l1.400 6.200 4.200 1.700 5.400-3.400 5.500 5.500-3.400 5.400 1.700 4.200L57 30v8l-6.200 1.400-1.700 4.200 3.400 5.400-5.500 5.500-5.400-3.400-4.200 1.700L36 59h-8l-1.400-6.200-4.200-1.700-5.400 3.400-5.500-5.500 3.400-5.400-1.700-4.200L7 38v-8l6.200-1.400 1.700-4.200-3.400-5.400 5.500-5.500 5.400 3.400 4.200-1.700zM32 23a11 11 0 1 0 0 22 11 11 0 0 0 0-22z"
      transform="translate(0 -2)"
    />
  ),
  oxygen: (
    <>
      <circle cx="27" cy="29" r="13" fill="none" stroke="currentColor" strokeWidth="8" />
      <path d="M44 41.500c0-4 3-6.500 6.500-6.500s6.500 2.300 6.500 5.800c0 4.200-4.400 6-6.700 9.200H57v4.500H43.500V51c0-4.800 7.800-6.600 7.800-10 0-1-.5-1.700-1.300-1.700-.9 0-1.500.8-1.500 2.200z" />
    </>
  ),
  ncc: (
    <path
      d="M13 14v36M23.500 14v36M34 14v36M44.500 14v36M7 45 52 19"
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
    />
  ),
  devdrop: <path d="M27 10h10v18h10L32 43 17 28h10zM11 38h8v9h26v-9h8v17H11z" />,
  djs14: (
    <path fillRule="evenodd" d="M10 12h44v32H33L21 55V44H10zM35.500 18 24 38h5.500L41 18z" />
  ),
};

export default function ProjectIcon({ id }: { id: ProjectId }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      {GLYPHS[id]}
    </svg>
  );
}
