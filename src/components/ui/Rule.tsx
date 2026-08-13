import clsx from "clsx";

/** 1px hairline — the site's structural element. */
export function Rule({
  className,
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={clsx(
        "h-px w-full",
        dark ? "bg-[rgba(255,255,255,0.18)]" : "bg-[var(--ludus-border)]",
        className,
      )}
    />
  );
}
