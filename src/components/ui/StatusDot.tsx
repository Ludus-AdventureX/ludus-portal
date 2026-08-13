import clsx from "clsx";

export type StatusDotState = "done" | "running" | "pending" | "warn";

/** GUI status dot: green complete / black pulsing active / gray pending / amber human action. */
export function StatusDot({ state }: { state: StatusDotState }) {
  return (
    <span
      aria-hidden
      className={clsx(
        "inline-block h-1.5 w-1.5 rounded-full",
        state === "done" && "bg-[var(--ludus-accent)]",
        state === "running" && "bg-[#1a1a1a] animate-ludus-pulse",
        state === "pending" && "bg-[var(--ludus-border)]",
        state === "warn" && "bg-[var(--ludus-warn)]",
      )}
    />
  );
}
