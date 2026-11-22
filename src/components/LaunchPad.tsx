import { useEffect } from "react";
import { GITHUB_URL } from "../data/case";

/**
 * Palantir-style LaunchPad: full-screen dark menu, white links at
 * display size separated by 1px white rules, mono earmark groups.
 */
const GROUPS: { earmark: string; items: [string, string][] }[] = [
  {
    earmark: "Platform",
    items: [
      ["Gray Architecture", "/ontology/index.html"],
      ["Narrative", "#"],
      ["Solutions", "#"],
      ["Pricing", "#pricing"],
      ["Contact", "#"],
    ],
  },
  {
    earmark: "Project",
    items: [
      ["GitHub", GITHUB_URL],
      ["Issues", `${GITHUB_URL}/issues`],
      ["Contribute", GITHUB_URL],
      ["License", `${GITHUB_URL}/blob/main/LICENSE`],
    ],
  },
];

export function LaunchPad({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="menu-fade fixed inset-0 z-[90] bg-[#1a1a1a] text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="mx-auto flex h-full max-w-[1440px] flex-col px-5 md:px-[30px]">
        {/* top bar mirrors the nav */}
        <div className="flex h-[72px] shrink-0 items-center justify-between md:h-[81px]">
          <span className="font-title text-[18px] font-bold tracking-tight">LUDUS</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center border border-[rgba(255,255,255,0.4)] text-[18px] leading-none transition-colors duration-250 hover:bg-white hover:text-[#1a1a1a]"
          >
            ×
          </button>
        </div>

        {/* link groups */}
        <div className="grid flex-1 grid-cols-12 content-start gap-x-[30px] overflow-y-auto pt-8 md:pt-14">
          {GROUPS.map((g, gi) => (
            <div
              key={g.earmark}
              className={
                gi === 0
                  ? "col-span-12 lg:col-span-7"
                  : "col-span-12 mt-12 lg:col-span-4 lg:col-start-9 lg:mt-0"
              }
            >
              <div className="font-mono-ludus text-[11px] uppercase tracking-[0.12em] text-[#a6a6a6]">
                {g.earmark}
              </div>
              <ul className="mt-4">
                {g.items.map(([label, href], i) => (
                  <li key={label}>
                    <a
                      href={href}
                      onClick={onClose}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="menu-item group flex items-baseline gap-5 border-t border-[rgba(255,255,255,0.18)] py-4 md:py-5"
                      style={{ animationDelay: `${(gi * 7 + i) * 45 + 80}ms` }}
                    >
                      <span className="font-mono-ludus text-[11px] text-[#a6a6a6]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[24px] leading-none tracking-[-0.01em] transition-transform duration-250 ease-out group-hover:translate-x-2 md:text-[34px]">
                        {label}
                      </span>
                      <span
                        aria-hidden
                        className="ml-auto font-mono-ludus text-[14px] text-[#a6a6a6] opacity-0 transition-opacity duration-250 group-hover:opacity-100"
                      >
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* bottom strip */}
        <div className="flex shrink-0 items-center justify-between border-t border-[rgba(255,255,255,0.18)] py-5 font-mono-ludus text-[11px] text-[#a6a6a6]">
          <span>LUDUS — DECISION INTELLIGENCE SYSTEM</span>
          <span className="hidden md:block">BUILT AT ADVENTUREX26</span>
        </div>
      </div>
    </div>
  );
}
