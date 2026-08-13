import { CtaLink } from "./ui/CtaLink";
import { Reveal } from "./ui/Reveal";
import { Typewriter } from "./ui/Typewriter";

/**
 * The Foundry Ontology section — ported from the reference foundry page
 * (id "ontology-core"): full-width 100px heading, then the asymmetric
 * 12-col split — image left (cols 2–6), statement + body + CTA right
 * (cols 8–12). Copy kept verbatim.
 */
export function Ontology() {
  return (
    <section
      id="ontology"
      aria-label="The Gray Architecture"
      className="border-t border-[var(--ludus-border)]"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-[30px]">
        <div className="py-[60px] md:py-20 lg:py-[100px]">
          <h2 className="display text-[44px] leading-[1.05] tracking-[-0.02em] md:text-[72px] xl:text-[100px]">
            <Typewriter text="The Gray Architecture" />
          </h2>

          <div className="mt-14 grid grid-cols-12 gap-x-[30px] md:mt-20">
            <Reveal className="col-span-12 lg:col-span-5 lg:col-start-2">
              <img
                src="/ontology/assets/gray-architecture.png"
                alt="Gray Architecture"
                width="1672"
                height="941"
                className="rounded-[10px]"
              />
            </Reveal>
            <Reveal
              className="col-span-12 mt-10 lg:col-span-5 lg:col-start-8 lg:mt-0"
              delay={90}
            >
              <h3 className="font-title text-[24px] leading-[1.2] tracking-[-0.02em] md:text-[34px]">
                <Typewriter text="Activate evidence, agents, and human judgment in a closed-loop decision system." />
              </h3>
              <p className="mt-6 text-[16px] leading-[1.55] text-[var(--ludus-ink-2)] md:text-[18px]">
                Gray Architecture is the decision core of Ludus. It connects context,
                intelligence, deliberation, and judgment — enabling teams to structure
                uncertainty, challenge assumptions, simulate outcomes, and make traceable
                decisions without surrendering human control.
              </p>
              <div className="mt-10">
                <CtaLink label="Discover Gray Architecture" href="/ontology/index.html" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
