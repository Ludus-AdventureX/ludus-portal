import { CtaLink } from "./ui/CtaLink";
import { Reveal } from "./ui/Reveal";
import { Typewriter } from "./ui/Typewriter";
import { ACCOUNT_URL, AUP_URL, DPA_URL, GITHUB_URL, PRIVACY_URL, TERMS_URL, USAGE_STATS_URL } from "../data/case";

const FOOTER_GROUPS: [string, [string, string][]][] = [
  [
    "Platform",
    [
      ["System", "#context"],
      ["Agents", "#agents"],
      ["Lineage", "#lineage"],
      ["Simulation", "#simulation"],
      ["Record", "#record"],
    ],
  ],
  [
    "Project",
    [
      ["GitHub", GITHUB_URL],
      ["Issues", `${GITHUB_URL}/issues`],
      ["Contribute", GITHUB_URL],
      ["License", `${GITHUB_URL}/blob/main/LICENSE`],
      ["Contact", "mailto:support@ludus.com.cn"],
    ],
  ],
  [
    "Legal",
    [
      ["Terms", TERMS_URL],
      ["Privacy", PRIVACY_URL],
      ["Acceptable use", AUP_URL],
      ["Data processing (DPA)", DPA_URL],
      ["Usage statistics", USAGE_STATS_URL],
    ],
  ],
];

export function Closing() {
  return (
    <>
      {/* CTA — the Ludus empty state */}
      <section aria-label="Get started" className="border-t border-[var(--ludus-border)]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-[30px]">
          <div className="py-[100px] text-center md:py-[140px] lg:py-[180px]">
            <Reveal>
              <div className="font-title text-[15px] font-bold tracking-tight text-[var(--ludus-ink-3)]">
                LUDUS
              </div>
            </Reveal>
            <p className="display mx-auto mt-8 max-w-[900px] text-[44px] leading-[1.04] md:text-[72px] xl:text-[88px]">
              <Typewriter text="Start with a decision." />
            </p>

            <Reveal delay={120}>
              {/* composer chrome, faithful to the GUI — presentational */}
              <div className="mx-auto mt-14 max-w-[640px] rounded-[4px] border border-[var(--ludus-border)] bg-white text-left">
                <div className="px-5 pt-4 text-[15px] leading-[1.6] text-[var(--ludus-ink-3)]">
                  Tell Ludus what you're working through…
                </div>
                <div className="flex items-center justify-between px-3 pb-3 pt-2">
                  <span className="inline-flex items-center gap-2 px-2 text-[13px] text-[var(--ludus-ink-2)]">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
                    </svg>
                    Attach
                  </span>
                  <span
                    aria-hidden
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#1a1a1a] text-white"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="19" x2="12" y2="5" />
                      <polyline points="5 12 12 5 19 12" />
                    </svg>
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-12 flex justify-center">
                <CtaLink label="Enter Ludus" href={ACCOUNT_URL} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-[var(--ludus-border)]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-[30px]">
          <div className="grid grid-cols-12 gap-x-[30px] py-14 md:py-20">
            <div className="col-span-12 md:col-span-3">
              <div className="font-title text-[17px] font-bold tracking-tight">LUDUS</div>
              <p className="mt-3 max-w-[220px] text-[13px] leading-relaxed text-[var(--ludus-ink-2)]">
                Multi-agent decision intelligence for high-stakes choices.
              </p>
            </div>
            {FOOTER_GROUPS.map(([group, links]) => (
              <div key={group} className="col-span-6 mt-10 md:col-span-3 md:mt-0">
                <div className="eyebrow">{group}</div>
                <ul className="mt-4">
                  {links.map(([label, href]) => (
                    <li key={label} className="border-b border-[var(--ludus-border)]">
                      <a
                        href={href}
                        className="block py-2.5 text-[14px] text-[var(--ludus-ink-2)] transition-colors duration-250 hover:text-[var(--ludus-ink)]"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 border-t border-[var(--ludus-border)] py-6 text-[13px] text-[var(--ludus-ink-3)] md:flex-row md:items-center md:justify-between">
            <span>
              © 2026 珠海解蔽科技有限公司 · Terms and policies apply to the hosted account service.
            </span>
            <span className="flex items-center gap-4">
              <a
                href="https://beian.miit.gov.cn"
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-250 hover:text-[var(--ludus-ink)]"
              >
                粤ICP备2026174966号
              </a>
              <span className="font-mono-ludus text-[11px]">BUILT AT ADVENTUREX26</span>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
