import { Eyebrow } from "./ui/Eyebrow";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { ACCOUNT_URL, PRIVACY_URL, TERMS_URL } from "../data/case";

const PLANS = [
  {
    name: "Standard",
    tag: "INDIVIDUAL",
    price: "299",
    credits: "1,000",
    highlight: false,
  },
  {
    name: "Team",
    tag: "SMALL TEAMS",
    price: "899",
    credits: "5,000",
    highlight: true,
  },
] as const;

export function Pricing() {
  return (
    <section id="pricing" aria-label="Pricing" className="border-t border-[var(--ludus-border)]">
      <div className="mx-auto max-w-[1440px] px-5 md:px-[30px]">
        <div className="grid grid-cols-12 gap-x-[30px] py-[80px] md:py-[120px] lg:py-[140px]">
          <div className="col-span-12 md:col-span-7">
            <Reveal>
              <Eyebrow>
                <span className="font-mono-ludus font-normal">STAGE 08 — </span>Access
              </Eyebrow>
            </Reveal>
            <h2 className="display mt-6 max-w-[720px] text-[38px] leading-[1.05] md:text-[64px] xl:text-[72px]">
              Two seats. One system.
            </h2>
          </div>
          <div className="col-span-12 mt-8 md:col-span-5 md:mt-0 md:pt-3">
            <Reveal delay={120}>
              <p className="max-w-[420px] text-[16px] leading-relaxed text-[var(--ludus-ink-2)] md:ml-auto">
                A 30-day seat includes platform credits. Model usage is billed by the
                provider you choose — you bring your own API key.
              </p>
            </Reveal>
          </div>

          <div className="col-span-12 mt-14 grid grid-cols-1 gap-[30px] md:grid-cols-2">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 120}>
                <article className="flex h-full flex-col border border-[var(--ludus-border)] bg-white">
                  <header className="flex items-center justify-between border-b border-[var(--ludus-border)] px-6 py-4">
                    <span className="text-[13px] font-bold uppercase tracking-[0.1em]">
                      {plan.name}
                    </span>
                    <span className="font-mono-ludus text-[11px] tracking-[0.06em] text-[var(--ludus-ink-3)]">
                      {plan.tag}
                    </span>
                  </header>

                  <div className="px-6 py-8">
                    <p className="display text-[56px]">
                      ¥{plan.price}
                      <span className="ml-2 align-middle text-[14px] tracking-normal text-[var(--ludus-ink-2)]">
                        / 30 days
                      </span>
                    </p>
                    <p className="mt-2 text-[13px] text-[var(--ludus-ink-2)]">
                      Per seat, tax included.
                    </p>

                    <ul className="mt-8 space-y-3 text-[14px]">
                      <li className="flex items-baseline justify-between border-b border-[var(--ludus-border)] pb-3">
                        <span>Platform credits</span>
                        <span className="font-mono-ludus text-[12px] text-[var(--ludus-ink-2)]">
                          {plan.credits}
                        </span>
                      </li>
                      <li className="flex items-baseline justify-between border-b border-[var(--ludus-border)] pb-3">
                        <span>Devices</span>
                        <span className="font-mono-ludus text-[12px] text-[var(--ludus-ink-2)]">
                          2
                        </span>
                      </li>
                      <li className="flex items-baseline justify-between border-b border-[var(--ludus-border)] pb-3">
                        <span>Concurrent runs</span>
                        <span className="font-mono-ludus text-[12px] text-[var(--ludus-ink-2)]">
                          2
                        </span>
                      </li>
                      <li className="flex items-baseline justify-between">
                        <span>Unused credits</span>
                        <span className="font-mono-ludus text-[12px] text-[var(--ludus-ink-2)]">
                          RESTORE 30D
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-auto px-6 pb-6">
                    <Button
                      label="Create account"
                      href={ACCOUNT_URL}
                      solid={plan.highlight}
                      className="w-full"
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="col-span-12 mt-10">
            <Reveal delay={200}>
              <div className="flex flex-col gap-6 border-t border-[var(--ludus-border)] pt-8 md:flex-row md:items-start md:justify-between">
                <div className="max-w-[760px]">
                  <p className="text-[13px] leading-relaxed text-[var(--ludus-ink-2)]">
                    Private beta: create an account, then write to{" "}
                    <a
                      href="mailto:support@ludus.com.cn"
                      className="text-[var(--ludus-ink)] underline underline-offset-4"
                    >
                      support@ludus.com.cn
                    </a>{" "}
                    to activate a seat. Payment is arranged by bank transfer and confirmed
                    manually.
                  </p>
                  <p className="mt-3 text-[13px] leading-relaxed text-[var(--ludus-ink-2)]">
                    Credits measure platform usage: 1 credit = 1,000,000 billable tokens,
                    independent of model. No auto-renewal. Unused credits can be restored by
                    renewing within 30 days after expiry. Unused, unactivated credits are
                    refundable within 7 days of purchase; refunds return to the original
                    payment method within 30 business days. New accounts include 1,000 credits
                    for 30 days.
                  </p>
                </div>
                <div className="flex shrink-0 gap-6">
                  <a
                    href={TERMS_URL}
                    className="text-[13px] text-[var(--ludus-ink-2)] underline underline-offset-4 transition-colors duration-250 hover:text-[var(--ludus-ink)]"
                  >
                    Terms &amp; refunds
                  </a>
                  <a
                    href={PRIVACY_URL}
                    className="text-[13px] text-[var(--ludus-ink-2)] underline underline-offset-4 transition-colors duration-250 hover:text-[var(--ludus-ink)]"
                  >
                    Privacy
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
