import PanelFrame from "./PanelFrame";
import SkillGauge from "./SkillGauge";
import { SKILLS, ADDITIONAL_SKILLS, AI_SKILL } from "@/lib/content";
import { Zap } from "lucide-react";

function GroupLabel({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-1 text-xs font-medium text-muted-foreground">{children}</h3>;
}

export default function SkillsPanel({
  active,
  className,
  bootDelayMs,
}: {
  active?: boolean;
  className?: string;
  bootDelayMs?: number;
}) {
  return (
    <PanelFrame
      id="panel-skills"
      title="Skills telemetry"
      icon={<Zap size={16} strokeWidth={1.5} />}
      active={active}
      className={className}
      bootDelayMs={bootDelayMs}
    >
      <div className="space-y-5">
        {SKILLS.map((cat) => (
          <div key={cat.category}>
            <GroupLabel>{cat.category}</GroupLabel>
            <div>
              {cat.items.map((s) => (
                <SkillGauge key={s.name} skill={s} />
              ))}
            </div>
          </div>
        ))}

        <div>
          <GroupLabel>Also experienced with</GroupLabel>
          <p className="text-secondary-foreground">{ADDITIONAL_SKILLS.join(" · ")}</p>
        </div>

        <div>
          <GroupLabel>AI and tooling</GroupLabel>
          <SkillGauge skill={AI_SKILL} />
        </div>
      </div>
    </PanelFrame>
  );
}
