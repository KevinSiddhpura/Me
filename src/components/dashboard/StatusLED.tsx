export type PanelStatus = "nominal" | "caution" | "alert" | "idle";

const STATUS_DOT: Record<PanelStatus, string> = {
  nominal: "bg-primary",
  caution: "bg-caution",
  alert: "bg-destructive",
  idle: "bg-muted-foreground",
};

const STATUS_LABEL: Record<PanelStatus, string> = {
  nominal: "Online",
  caution: "In progress",
  alert: "Alert",
  idle: "Idle",
};

/**
 * A small status dot. It only pulses when `live` is set, which is reserved
 * for work that is actually in flight (a fetch, a send).
 */
export default function StatusLED({
  status,
  live = false,
}: {
  status: PanelStatus;
  live?: boolean;
}) {
  return (
    <span className="inline-flex items-center">
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${STATUS_DOT[status]} ${live ? "animate-live" : ""}`}
      />
      <span className="sr-only">{STATUS_LABEL[status]}</span>
    </span>
  );
}
