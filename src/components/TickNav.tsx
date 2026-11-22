import { useEffect, useState } from "react";
import clsx from "clsx";

/**
 * Palantir-signature in-page nav: fixed bottom-left 1px ticks,
 * mix-blend-difference (inverts over the dark band), scroll-spy active
 * state, mono earmark labels on hover/active.
 */
const TICKS = [
  { id: "context", num: "01", label: "System" },
  { id: "agents", num: "02", label: "Agents" },
  { id: "lineage", num: "03", label: "Lineage" },
  { id: "challenge", num: "04", label: "Challenge" },
  { id: "simulation", num: "05", label: "Simulation" },
  { id: "signoff", num: "06", label: "Signoff" },
  { id: "record", num: "07", label: "Record" },
  { id: "pricing", num: "08", label: "Access" },
] as const;

export function TickNav() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const t of TICKS) {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className="fixed bottom-8 left-5 z-40 hidden flex-col gap-2.5 text-white mix-blend-difference lg:flex"
    >
      {TICKS.map((t, i) => {
        const isActive = active === t.id;
        return (
          <a
            key={t.id}
            href={`#${t.id}`}
            className="group flex items-center gap-3"
            style={{ transform: `translateX(${i * 3}px)` }}
            aria-current={isActive ? "true" : undefined}
          >
            <span
              aria-hidden
              className={clsx(
                "w-px bg-current transition-all duration-250",
                isActive ? "h-8 opacity-100" : "h-5 opacity-40 group-hover:opacity-90",
              )}
            />
            <span
              className={clsx(
                "font-mono-ludus text-[10px] tracking-[0.08em] uppercase transition-opacity duration-250",
                isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100",
              )}
            >
              {t.num} / {t.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
