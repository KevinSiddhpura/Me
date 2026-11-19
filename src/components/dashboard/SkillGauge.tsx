import { SkillItem } from "@/lib/content";

// Expert skills carry the accent; everything else sits in a neutral step,
// so the bars read as a ranking instead of a wall of green.
export default function SkillGauge({ skill }: { skill: SkillItem }) {
  const expert = skill.level === "Expert";
  return (
    <div className="flex h-6 items-center gap-3">
      <span className="w-24 shrink-0 truncate text-foreground">{skill.name}</span>
      <div
        role="progressbar"
        aria-valuenow={skill.value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} proficiency`}
        className="relative h-1 flex-1 overflow-hidden rounded-full bg-raised"
      >
        <div
          className={`h-full rounded-full ${expert ? "bg-primary" : "bg-muted-foreground/60"}`}
          style={{ width: `${skill.value}%` }}
        />
      </div>
      <span className={`w-[72px] shrink-0 text-right text-xs ${expert ? "text-secondary-foreground" : "text-muted-foreground"}`}>
        {skill.level}
      </span>
    </div>
  );
}
