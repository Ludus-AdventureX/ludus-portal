import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { StatusDot } from "./ui/StatusDot";
import { activityLedger, versions } from "../data/case";
import clsx from "clsx";

const TABS = ["CURRENT", "EVIDENCE", "DOSSIER", "VERSIONS", "SETTINGS"] as const;

export function Record() {
  return (
    <Section
      id="record"
      eyebrow="System of Record"
      title="The reasoning stays with the decision."
      lede="Every step of the reasoning is versioned and kept with the decision — ready to be reviewed, replayed, or challenged later."
    >
      <div>
        <Reveal>
          {/* GUI tab strip */}
          <div className="flex flex-wrap gap-x-6 border-b border-[var(--ludus-border)] pb-3">
            {TABS.map((t, i) => (
              <span
                key={t}
                className={clsx(
                  "relative font-mono-ludus text-[11px] tracking-[0.08em]",
                  i === 0 ? "text-[var(--ludus-ink)]" : "text-[var(--ludus-ink-3)]",
                )}
              >
                {t}
                {i === 0 && (
                  <span
                    aria-hidden
                    className="absolute -bottom-[13px] left-0 h-px w-full bg-[var(--ludus-ink)]"
                  />
                )}
              </span>
            ))}
          </div>
        </Reveal>

        {/* activity ledger */}
        <div className="mt-2">
          {activityLedger.map((a, i) => (
            <Reveal key={a.time} delay={i * 50}>
              <div className="flex items-baseline gap-5 border-b border-[var(--ludus-border)] py-3.5">
                <span className="w-12 shrink-0 font-mono-ludus text-[11px] text-[var(--ludus-ink-3)]">
                  {a.time}
                </span>
                <span className="mt-0.5 self-center">
                  <StatusDot state={a.state} />
                </span>
                <span
                  className={clsx(
                    "text-[15px]",
                    a.state === "pending"
                      ? "text-[var(--ludus-ink-3)]"
                      : "text-[var(--ludus-ink)]",
                  )}
                >
                  {a.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* versions metadata */}
        <Reveal delay={activityLedger.length * 50}>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-mono-ludus text-[11px]">
            {versions.map(([k, v]) => (
              <span key={k}>
                <span className="text-[var(--ludus-ink-3)]">{k}</span>{" "}
                <span className="text-[var(--ludus-ink)]">{v}</span>
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
