import { Reveal } from "./ui/Reveal";
import { Typewriter } from "./ui/Typewriter";

export function HowItWorks() {
  return (
    <section aria-label="How Ludus works" className="border-t border-[var(--ludus-border)]">
      <div className="mx-auto max-w-[1440px] px-5 md:px-[30px]">
        <div className="py-[60px] md:py-20 lg:py-[100px]">
          <h2 className="display text-[38px] leading-[1.06] md:text-[56px] xl:text-[64px]">
            <Typewriter text="How Ludus Works" />
          </h2>
          <Reveal delay={90}>
            <div
              aria-hidden
              className="mt-8 font-title text-[38px] leading-none text-[var(--ludus-ink-3)] md:mt-10 md:text-[56px]"
            >
              ↓
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
