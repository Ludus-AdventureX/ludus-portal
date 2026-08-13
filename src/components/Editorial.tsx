import { Reveal } from "./ui/Reveal";

export function Editorial() {
  return (
    <section className="border-t border-[var(--ludus-border)]" aria-label="What Ludus is">
      <div className="mx-auto max-w-[1440px] px-5 md:px-[30px]">
        <div className="grid grid-cols-12 gap-x-[30px] py-[60px] md:py-20 lg:py-[100px]">
          <Reveal className="col-span-12 lg:col-span-7">
            <p className="max-w-[640px] text-[24px] leading-[1.2] tracking-[-0.01em] md:text-[34px]">
              Complex decisions deserve more than one AI answer.
            </p>
          </Reveal>
          <Reveal className="col-span-12 mt-10 lg:col-span-4 lg:col-start-9 lg:mt-0" delay={100}>
            <p className="text-[16px] leading-[1.55] text-[var(--ludus-ink-2)] md:text-[18px]">
              Ludus coordinates specialized agents to research, challenge, simulate and
              synthesize complex decisions — while keeping evidence traceable and the final
              judgment human.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
