export type PanelStatus = "nominal" | "caution" | "alert" | "idle";

const STATUS_DOT: Record<PanelStatus, string> = {
  nominal: "bg-primary shadow-[0_0_6px_var(--primary)]",
  caution: "bg-caution shadow-[0_0_6px_var(--caution)]",
  alert: "bg-destructive shadow-[0_0_6px_var(--destructive)]",
  idle: "bg-muted-foreground",
};

const STATUS_LABEL: Record<PanelStatus, string> = {
  nominal: "NOMINAL",
  caution: "CAUTION",
  alert: "ALERT",
  idle: "IDLE",
};

export default function StatusLED({
  status,
  showLabel = false,
}: {
  status: PanelStatus;
  showLabel?: boolean;
}) {
  return (
    <span className="flex items-center gap-1.5">
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full animate-pulse ${STATUS_DOT[status]}`}
      />
      {showLabel && (
        <span className="text-[9px] sm:text-[10px] tracking-widest text-muted-foreground">
          {STATUS_LABEL[status]}
        </span>
      )}
      <span className="sr-only">{STATUS_LABEL[status]}</span>
    </span>
  );
}
