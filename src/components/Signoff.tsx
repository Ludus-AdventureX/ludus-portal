import { Eyebrow } from "./ui/Eyebrow";
import { Reveal } from "./ui/Reveal";
import { Typewriter } from "./ui/Typewriter";
import { Button } from "./ui/Button";
import { decisionDraft, GITHUB_URL } from "../data/case";

/**
 * The dark band. The system's still point — the `still` class freezes
 * every ambient animation inside this section.
 */
export function Signoff() {
  return (
    <section
      id="signoff"
      aria-label="Human signoff"
      className="still bg-[#1a1a1a] text-white"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-[30px]">
        <div className="grid grid-cols-12 gap-x-[30px] py-[80px] md:py-[120px] lg:py-[140px]">
          <div className="col-span-12 text-center">
            <Reveal>
              <Eyebrow className="!text-[#a6a6a6]">
                <span className="font-mono-ludus font-normal">STAGE 05 — </span>Human Signoff
              </Eyebrow>
            </Reveal>
            <h2 className="display mx-auto mt-6 max-w-[860px] text-[38px] leading-[1.05] text-white md:text-[64px] xl:text-[72px]">
              <Typewriter text="System judgment ≠ human decision." />
            </h2>
          </div>

          {/* Decision Draft — GUI artifact, cinematic scale */}
          <Reveal className="col-span-12" delay={120}>
            <div className="mx-auto mt-16 max-w-[560px] rounded-[4px] border border-[var(--ludus-border)] bg-white text-left text-[var(--ludus-ink)]">
              <header className="flex flex-wrap items-center gap-3 border-b border-[var(--ludus-border)] px-5 py-4">
                <span className="text-[13px] font-bold uppercase tracking-[0.1em]">
                  {decisionDraft.title}
                </span>
                <span className="rounded-[2px] border border-[var(--ludus-warn)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--ludus-warn)]">
                  {decisionDraft.status}
                </span>
              </header>
              <div className="px-5 pb-5">
                <p className="font-title text-[24px] font-bold">{decisionDraft.verdict}</p>

                <div className="mt-4 text-[11px] font-bold tracking-[0.18em] text-[var(--ludus-ink-3)]">
                  CONDITIONS
                </div>
                <ul className="mt-1.5 space-y-1 text-[13px]">
                  {decisionDraft.conditions.map((c) => (
                    <li key={c}>· {c}</li>
                  ))}
                </ul>

                <div className="mt-4 text-[11px] font-bold tracking-[0.18em] text-[var(--ludus-ink-3)]">
                  EXIT CRITERIA
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed">
                  {decisionDraft.exitCriteria}
                </p>

                <div className="mt-4 text-[11px] font-bold tracking-[0.18em] text-[var(--ludus-ink-3)]">
                  REVIEW DATE
                </div>
                <p className="mt-1.5 text-[13px]">{decisionDraft.reviewDate}</p>

                <div className="mt-6">
                  <Button label="Review Decision" href={GITHUB_URL} solid className="min-w-0" />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="col-span-12" delay={200}>
            <p className="mt-10 text-center font-mono-ludus text-[11px] leading-relaxed tracking-[0.06em] text-[#a6a6a6]">
              SIGNOFF — A HUMAN ACTION. IT CANNOT BE AUTOMATED.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
