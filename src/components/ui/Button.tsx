import clsx from "clsx";

/**
 * Palantir-style button: square (2–3px radius), 1px outline,
 * uppercase, inverts on hover. `solid` starts inverted.
 */
export function Button({
  label,
  href = "#",
  solid = false,
  className,
}: {
  label: string;
  href?: string;
  solid?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className={clsx(
        "inline-flex min-w-[180px] items-center justify-center rounded-[3px] border px-7 py-3",
        "text-[12px] font-bold uppercase tracking-[0.12em] transition-colors duration-250 ease-in-out",
        solid
          ? "border-[var(--ludus-ink)] bg-[var(--ludus-ink)] text-white hover:bg-transparent hover:text-[var(--ludus-ink)]"
          : "border-[var(--ludus-ink)] bg-transparent text-[var(--ludus-ink)] hover:bg-[var(--ludus-ink)] hover:text-white",
        className,
      )}
    >
      {label}
    </a>
  );
}
