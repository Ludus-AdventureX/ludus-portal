import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { agents } from "../data/case";
import clsx from "clsx";

function PermissionGroup({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <div>
      <div className="font-mono-ludus text-[10px] tracking-[0.08em] text-[var(--ludus-ink-3)]">
        {label}
      </div>
      <ul className="mt-1.5 space-y-0.5 text-[14px] leading-snug text-[var(--ludus-ink)]">
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

export function AgentTeam() {
  return (
    <Section
      id="agents"
      eyebrow="Agent Team"
      stage="02"
      title="Specialized agents. Explicit boundaries."
      lede="Each agent reads specific materials and writes specific artifacts. No agent can alter the record — or sign off."
    >
      <div>
        <Reveal>
          <div className="grid grid-cols-1 border border-[var(--ludus-border)] sm:grid-cols-3">
            {agents.map((a, i) => (
              <div
                key={a.code}
                className={clsx(
                  "border-[var(--ludus-border)] p-7 md:p-8",
                  i < agents.length - 1 && "max-sm:border-b",
                  // vertical divider between the columns
                  i % 3 !== 2 && "sm:border-r",
                  // horizontal divider between the rows
                  i < 3 && "sm:border-b",
                )}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[13px] font-bold tracking-[0.16em]">
                    {a.name.toUpperCase()}
                  </span>
                  <span className="font-mono-ludus text-[10px] text-[var(--ludus-ink-3)]">
                    {a.code}
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4">
                  <PermissionGroup label="READ" items={a.read} />
                  <PermissionGroup label="WRITE" items={a.write} />
                  <PermissionGroup label="RESTRICTED" items={a.restricted} />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-6 text-[16px] leading-relaxed text-[var(--ludus-ink-2)]">
            Agents are internal work units. The decision is the top-level object.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
