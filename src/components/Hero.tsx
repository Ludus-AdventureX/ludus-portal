import { AgentSystem } from "./AgentSystem";
import { CtaLink } from "./ui/CtaLink";
import { Reveal } from "./ui/Reveal";
import { Typewriter } from "./ui/Typewriter";
import { GITHUB_URL } from "../data/case";

/**
 * Palantir heroGrid anatomy: giant light H1 occupies columns 1–8,
 * a large positioning statement sits at columns 9–12 with a small
 * top offset — extreme scale contrast, never vertically centered.
 */
export function Hero() {
  return (
    <section id="top" aria-label="Ludus — decision intelligence system">
      <div className="mx-auto max-w-[1440px] px-5 md:px-[30px]">
        {/* asymmetric editorial headline grid */}
        <div className="grid grid-cols-12 items-start gap-x-[30px] pb-[clamp(48px,5vw,96px)] pt-[60px] md:pt-20 lg:pt-[100px]">
          <div className="col-span-12 lg:col-span-8">
            <h1 className="font-title text-[34px] leading-[1.15] tracking-[-0.02em] text-[#1e2124] md:text-[50px] lg:text-[100px]">
              <Typewriter text="Ludus Desktop" />
            </h1>
          </div>
          <Reveal
            className="col-span-12 mt-8 lg:col-span-4 lg:mt-0 lg:pt-[clamp(6px,1vw,20px)]"
            delay={90}
          >
            <p className="text-[26px] leading-[1.12] tracking-[-0.02em] text-[#1e2124] md:text-[34px]">
              The Agent-Powered Decision System for the Modern Enterprise.
            </p>
          </Reveal>
        </div>

        {/* the system, framed as a live window — caption spine on the left */}
        <Reveal delay={160}>
          <div className="border-2 border-[var(--ludus-ink)]">
            <div className="flex">
              {/* vertical chrome strip — top-down: Ludus Agent Team → ↑ → Powered by Gray Architecture */}
              <div className="flex shrink-0 flex-col items-center gap-5 border-r border-[var(--ludus-border)] bg-white px-2.5 py-4 text-[13px] font-bold">
                <span className="[writing-mode:vertical-rl]">Ludus Agent Team</span>
                <span aria-hidden className="text-[14px]">↑</span>
                <a
                  href="#ontology"
                  className="[writing-mode:vertical-rl] text-[var(--ludus-ink-2)] transition-colors duration-250 hover:text-[var(--ludus-ink)]"
                >
                  Powered by Gray Architecture
                </a>
              </div>
              {/* canvas */}
              <div className="min-w-0 flex-1 bg-[var(--ludus-surface)] px-4 py-6 md:px-8 md:py-10">
                <AgentSystem />
              </div>
            </div>
          </div>
        </Reveal>

        {/* CTA text-links follow the media (Palantir order) */}
        <Reveal delay={220}>
          <div className="mb-16 mt-10 flex flex-wrap justify-end gap-x-14 gap-y-6 md:mb-24">
            <CtaLink label="Get Started" href={GITHUB_URL} />
            <CtaLink label="View on GitHub" href={GITHUB_URL} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
