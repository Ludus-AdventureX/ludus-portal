import clsx from "clsx";

const LINKS = [
  { label: "Gray Architecture", href: "/ontology/index.html" },
  { label: "Narrative", href: "#" },
  { label: "Solutions", href: "#" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#" },
] as const;

/**
 * Page-content nav band — the Palantir foundryNav, scaled up:
 * 166px white band (not sticky, scrolls away), links row at the bottom
 * at 24px, 18px gap, #1e2124. The product name ("Gray") is the static
 * active item with a fixed 50px 1px #333 underline — same as the
 * foundry page's underlined page title. All links are placeholders (#)
 * until the target pages exist.
 */
export function SubNav() {
  return (
    <nav
      aria-label="Sections"
      className="sticky top-0 z-[580] hidden bg-white lg:block"
    >
      <div className="mx-auto flex h-[156px] max-w-[1440px] items-end gap-[32px] pb-[18px]">
        {LINKS.map((l, i) => {
          const isActive = i === 0;
          return (
            <a
              key={l.label}
              href={l.href}
              aria-current={isActive ? "true" : undefined}
              className={clsx(
                "relative py-[9px] text-[18px] leading-[1.43] text-[#1e2124] transition-colors duration-500",
              )}
            >
              {l.label}
              {isActive && (
                <span aria-hidden className="absolute bottom-0 left-0 h-px w-[50px] bg-[#333333]" />
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
