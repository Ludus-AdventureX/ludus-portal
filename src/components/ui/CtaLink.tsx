import clsx from "clsx";

/**
 * Palantir-style text CTA: label left, arrow right, sitting on a 1px rule.
 * On hover the rule sweeps out to the right and redraws from the left
 * while the label nudges 6px.
 */
export function CtaLink({
  label,
  href = "#",
  className,
}: {
  label: string;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={clsx(
        "group relative inline-flex min-w-[220px] items-center justify-between gap-8 pb-3",
        "text-[15px] font-bold tracking-wide text-[var(--ludus-ink)]",
        className,
      )}
    >
      <span className="transition-transform duration-250 ease-out group-hover:translate-x-1.5">
        {label}
      </span>
      <span aria-hidden className="font-mono-ludus text-[14px]">
        →
      </span>
      {/* base rule: sweeps out to the right on hover */}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-100 bg-current transition-transform duration-250 ease-out group-hover:scale-x-0"
      />
      {/* sweep rule: redraws from the left, slightly delayed */}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-250 ease-out delay-200 group-hover:scale-x-100"
      />
    </a>
  );
}
