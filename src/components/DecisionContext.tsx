import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { dossierCounts } from "../data/case";

export function DecisionContext() {
  return (
    <Section
      id="context"
      eyebrow="The Decision Context"
      stage="01"
      title="Every decision begins with what is known."
      lede="Facts, constraints, assumptions, unknowns and options are structured — and confirmed by you — before any agent runs."
    >
      <div>
        {dossierCounts.map((row, i) => (
          <Reveal key={row.label} delay={i * 60}>
            <div className="flex items-baseline justify-between gap-6 border-t border-[var(--ludus-border)] py-6">
              <span className="w-40 shrink-0 text-[14px] font-bold tracking-[0.14em]">
                {row.label.toUpperCase()}
              </span>
              <span className="font-title text-[44px] leading-none tracking-[-0.02em] md:text-[64px]">
                {row.count}
              </span>
              <span className="w-28 text-right font-mono-ludus text-[11px] text-[var(--ludus-ink-3)]">
                {row.note.toUpperCase()}
              </span>
            </div>
          </Reveal>
        ))}
        <Reveal delay={dossierCounts.length * 60}>
          <div className="border-t border-[var(--ludus-border)] pt-6">
            <p className="text-[16px] leading-relaxed text-[var(--ludus-ink-2)]">
              AI proposes. You confirm. The dossier is frozen before analysis begins.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
