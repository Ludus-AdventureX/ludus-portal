import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { challenges } from "../data/case";

export function Challenge() {
  return (
    <Section
      id="challenge"
      eyebrow="Adversarial Review"
      stage="03"
      title="The system argues against itself."
      lede="Before synthesis, a dedicated skeptic tries to break the thesis — and its objections stay attached to the case."
    >
      <div>
        <Reveal>
          <div className="grid grid-cols-2 gap-x-[30px]">
            <div>
              <div className="eyebrow">Current Thesis</div>
              <p className="font-title mt-3 text-[26px] font-medium leading-tight md:text-[34px]">
                Move upmarket.
              </p>
            </div>
            <div>
              <div className="eyebrow">Skeptic Review</div>
              <p className="mt-3 flex items-baseline gap-3">
                <span className="font-title text-[56px] leading-none tracking-[-0.02em] md:text-[72px]">
                  03
                </span>
                <span className="font-mono-ludus text-[11px] text-[var(--ludus-ink-3)]">
                  CONTRADICTIONS FOUND
                </span>
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12">
          {challenges.map((c, i) => (
            <Reveal key={c.id} delay={i * 80}>
              <div className="flex items-baseline gap-6 border-t border-[var(--ludus-border)] py-6">
                <span className="font-mono-ludus text-[12px] text-[var(--ludus-ink-3)]">
                  {c.id}
                </span>
                <span className="w-28 shrink-0 text-[13px] font-bold tracking-[0.16em]">
                  {c.label.toUpperCase()}
                </span>
                <span className="text-[17px] leading-snug text-[var(--ludus-ink)]">
                  {c.text}
                </span>
              </div>
            </Reveal>
          ))}
          <Reveal delay={challenges.length * 80}>
            <div className="border-t border-[var(--ludus-border)]" />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
