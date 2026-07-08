import PanelFrame from "./PanelFrame";
import SkillGauge from "./SkillGauge";
import { SKILLS, ADDITIONAL_SKILLS, AI_SKILL } from "@/lib/content";
import { Zap } from "lucide-react";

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
      title="Skills Telemetry"
      icon={<Zap size={14} className="text-primary" />}
      active={active}
      className={className}
      bootDelayMs={bootDelayMs}
    >
      <div className="space-y-4">
        {SKILLS.map((cat) => (
          <div key={cat.category}>
            <h3 className="mb-1.5 font-semibold tracking-widest text-purple uppercase text-[10px]">
              {cat.category}
            </h3>
            <div className="space-y-1.5">
              {cat.items.map((s) => (
                <SkillGauge key={s.name} skill={s} />
              ))}
            </div>
          </div>
        ))}

        <div>
          <h3 className="mb-1.5 font-semibold tracking-widest text-purple uppercase text-[10px]">
            Also Experienced With
          </h3>
          <p className="text-muted-foreground">{ADDITIONAL_SKILLS.join(" · ")}</p>
        </div>

        <div>
          <h3 className="mb-1.5 font-semibold tracking-widest text-purple uppercase text-[10px]">
            AI &amp; Tooling
          </h3>
          <SkillGauge skill={AI_SKILL} />
        </div>
      </div>
    </PanelFrame>
  );
}
