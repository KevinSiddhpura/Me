import { SkillItem } from "@/lib/content";

export default function SkillGauge({ skill }: { skill: SkillItem }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-24 sm:w-28 shrink-0 truncate text-foreground">{skill.name}</span>
      <div
        role="progressbar"
        aria-valuenow={skill.value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} proficiency`}
        className="relative h-1.5 flex-1 rounded-full bg-secondary overflow-hidden"
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-700 ease-out"
          style={{ width: `${skill.value}%` }}
        />
      </div>
      <span className="w-14 sm:w-20 shrink-0 text-right text-[10px] sm:text-[11px] text-muted-foreground">
        {skill.level}
      </span>
    </div>
  );
}
