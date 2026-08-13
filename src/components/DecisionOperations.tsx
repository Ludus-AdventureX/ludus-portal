import { Reveal } from "./ui/Reveal";
import { Typewriter } from "./ui/Typewriter";

const BLOCKS = [
  {
    title: "Ground Every Judgment in Evidence.",
    text: "Connect facts, assumptions, constraints, sources, and competing claims in a shared decision state. Keep the reasoning behind every recommendation visible and traceable.",
  },
  {
    title: "Deliberation, Supercharged.",
    text: "Coordinate specialized agents across research, analysis, critique, and strategy. Preserve competing positions, surface unresolved disagreement, and challenge recommendations before they reach the decision maker.",
  },
  {
    title: "Build Once. Reason Repeatedly.",
    text: "Compose reusable methodologies from research, evidence review, stress testing, simulation, synthesis, and validation. Apply the same decision logic consistently across teams and cases.",
  },
  {
    title: "No Lost Context.",
    text: "Keep evidence, assumptions, dissent, scenarios, judgments, and signoff history attached to the decision itself — creating a durable record that improves how future decisions are made.",
  },
];

/**
 * "Step Into Decision Operations" — ported from the reference page's
 * "Step Into Real-Time Collaboration" section (id step-into-real-time-collaboration):
 * big heading + description, then the asymmetric split — image left,
 * hairline-separated capability blocks right. Copy rebranded per spec.
 */
export function DecisionOperations() {
  return (
    <section
      aria-label="Step Into Decision Operations"
      className="border-t border-[var(--ludus-border)]"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-[30px]">
        <div className="py-[60px] md:py-20 lg:py-[100px]">
          <div className="grid grid-cols-12 items-start gap-x-[30px]">
            <div className="col-span-12 lg:col-span-6">
              <h2 className="font-title text-[38px] font-normal leading-[1.0] tracking-[-0.02em] text-[#1e2124] md:text-[50px]">
                <Typewriter text={"Step Into Decision\nOperations →"} />
              </h2>
            </div>
            <Reveal className="col-span-12 mt-6 lg:col-span-6 lg:col-start-7 lg:mt-0" delay={90}>
              <p className="text-[24px] leading-[1.18] tracking-[-0.02em] text-[#1e2124] md:text-[34px]">
                Turn complex questions into structured, inspectable decision processes
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-12 gap-x-[30px] md:mt-20">
            <Reveal className="col-span-12 lg:col-span-5 lg:col-start-2">
              <img
                src="/ontology/assets/decision-operations.png"
                alt="Decision operations"
                width="1254"
                height="1254"
                className="rounded-[10px]"
              />
            </Reveal>
            <Reveal
              className="col-span-12 mt-10 lg:col-span-5 lg:col-start-8 lg:mt-0"
              delay={90}
            >
              <div>
                {BLOCKS.map((b) => (
                  <div
                    key={b.title}
                    className="border-t border-[var(--ludus-border)] py-6 first:border-t-0 first:pt-0"
                  >
                    <p className="text-[16px] font-bold leading-snug text-[#1e2124]">{b.title}</p>
                    <p className="mt-2 text-[16px] leading-[1.55] text-[#1e2124]">
                      {b.text}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
