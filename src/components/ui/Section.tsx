import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";
import { Typewriter } from "./Typewriter";
import clsx from "clsx";

/**
 * The Palantir signature split: heading occupies columns 1–4,
 * content sits at columns 7–12. Sections separated by 1px hairlines,
 * padded 60 → 80 → 100px block. `lede` = the plain-language sentence
 * that pairs with the editorial heading (Palantir always has one).
 */
export function Section({
  id,
  eyebrow,
  stage,
  title,
  lede,
  children,
  className,
}: {
  id?: string;
  eyebrow: string;
  /** optional stage tag: "01" → renders "STAGE 01 — EYEBROW" */
  stage?: string;
  title: string;
  lede?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={clsx("border-t border-[var(--ludus-border)]", className)}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-[30px]">
        <div className="grid grid-cols-12 gap-x-[30px] py-[60px] md:py-20 lg:py-[100px]">
          <div className="col-span-12 lg:col-span-4">
            <Reveal>
              <Eyebrow>
                {stage && (
                  <span className="font-mono-ludus font-normal">STAGE {stage} — </span>
                )}
                {eyebrow}
              </Eyebrow>
            </Reveal>
            <h2 className="display mt-5 max-w-[520px] text-[38px] leading-[1.06] md:text-[56px] xl:text-[64px]">
              <Typewriter text={title} />
            </h2>
          </div>
          <div className="col-span-12 mt-12 lg:col-span-6 lg:col-start-7 lg:mt-1">
            {lede && (
              <Reveal>
                <p className="mb-10 max-w-[520px] text-[16px] leading-[1.55] text-[var(--ludus-ink-2)] md:text-[18px]">
                  {lede}
                </p>
              </Reveal>
            )}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
