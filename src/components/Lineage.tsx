import { useState, type ReactNode } from "react";
import clsx from "clsx";
import { useReveal } from "../hooks/useReveal";
import { Eyebrow } from "./ui/Eyebrow";
import { Reveal } from "./ui/Reveal";
import { Typewriter } from "./ui/Typewriter";
import { FlowPath } from "./ui/FlowPath";
import { inspectorEvidence } from "../data/case";

/* ------------------------------------------------------------------ */
/* viewBox 1200 × 560 — horizontal flow, right column stacked:         */
/* evidence (180,270) · claim (540,270) · assumption (960,120)         */
/* contradiction (960,300) · judgment (960,480)                        */
/* Node px heights (font-driven, measured): ev 106 · claim 127 ·       */
/* branch 104 · judgment 112 (in viewBox units at render scale .857)   */
/* ------------------------------------------------------------------ */
const W = 1200;
const H = 560;

const pos = {
  evidence: { x: 180, y: 270 },
  claim: { x: 540, y: 270 },
  assumption: { x: 960, y: 120 },
  contradiction: { x: 960, y: 300 },
  judgment: { x: 960, y: 480 },
};

const edges = {
  evidenceToClaim: "M334,270 L380,270",
  claimToAssumption: "M700,228 C772,190 782,132 818,121",
  claimToContradiction: "M700,312 C772,308 782,301 818,300",
  /* bypasses the contradiction module on its left */
  assumptionToJudgment: "M920,173 C840,230 840,380 920,423",
  contradictionToJudgment: "M960,353 L960,422",
};

function Node({
  at,
  delay,
  width,
  children,
  className,
}: {
  at: { x: number; y: number };
  delay: number;
  width: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx("sys-node absolute -translate-x-1/2 -translate-y-1/2", className)}
      style={{
        left: `${(at.x / W) * 100}%`,
        top: `${(at.y / H) * 100}%`,
        width,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/** Lineage node — framed module, consistent with the hero system. */
function GraphModule({
  tag,
  id,
  text,
  sub,
  strong = false,
  warn = false,
}: {
  tag: string;
  id?: string;
  text: string;
  sub?: string;
  strong?: boolean;
  warn?: boolean;
}) {
  return (
    <div
      className={clsx(
        "border bg-white text-left",
        strong ? "border-[var(--ludus-ink)]" : "border-[var(--ludus-border)]",
      )}
    >
      <div className="border-b border-[var(--ludus-border)] px-3.5 py-2">
        <span
          className={clsx(
            "font-mono-ludus text-[11px] tracking-[0.06em]",
            warn ? "text-[var(--ludus-warn)]" : "text-[var(--ludus-ink-3)]",
          )}
        >
          {tag}
          {id ? ` · ${id}` : ""}
        </span>
      </div>
      <div
        className={clsx(
          "px-3.5 py-3 leading-snug",
          strong ? "font-title text-[20px] font-medium" : "text-[15px] font-bold",
        )}
      >
        {text}
      </div>
      {sub && (
        <div className="border-t border-[var(--ludus-border)] px-3.5 py-2 font-mono-ludus text-[10px] text-[var(--ludus-ink-3)]">
          {sub}
        </div>
      )}
    </div>
  );
}

function InspectorRow({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-[11px] font-bold tracking-[0.18em] text-[var(--ludus-ink-3)]">{k}</dt>
      <dd className="mt-0.5 text-[13px] font-bold">{v}</dd>
    </div>
  );
}

function InspectorPanel({ onClose }: { onClose: () => void }) {
  const e = inspectorEvidence;
  return (
    <div className="border border-[var(--ludus-border)] bg-white">
      <div className="flex items-center justify-between border-b border-[var(--ludus-border)] px-4 py-3">
        <span className="text-[13px] font-bold tracking-wide">Inspector</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inspector"
          className="text-[16px] leading-none text-[var(--ludus-ink-3)] transition-colors duration-250 hover:text-[var(--ludus-ink)]"
        >
          ×
        </button>
      </div>
      <div className="px-4 py-4">
        <div className="eyebrow">Evidence</div>
        <div className="mt-2 font-mono-ludus text-[11px] text-[var(--ludus-ink-3)]">{e.id}</div>
        <h3 className="mt-1 text-[15px] font-bold leading-snug">{e.title}</h3>
        <dl className="mt-4 space-y-3">
          <InspectorRow k="SOURCE" v={e.source} />
          <InspectorRow k="STRENGTH" v={e.strength} />
          <InspectorRow k="USED BY" v={e.usedBy.join(" · ")} />
          <InspectorRow k="SUPPORTS" v={e.supports.join(" · ")} />
          <InspectorRow k="CONTRADICTED BY" v={e.contradictedBy.join(" · ")} />
        </dl>
      </div>
    </div>
  );
}

export function Lineage() {
  const { ref, revealed } = useReveal<HTMLDivElement>(0.25);
  const [open, setOpen] = useState(false);

  return (
    <section
      id="lineage"
      aria-label="Reasoning lineage"
      className="border-y border-[var(--ludus-border)] bg-[var(--ludus-surface)]"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-[30px]">
        <div className="py-[60px] md:py-20 lg:py-[100px]">
          {/* heading row */}
          <div className="grid grid-cols-12 gap-x-[30px]">
            <div className="col-span-12 lg:col-span-5">
              <Reveal>
                <Eyebrow>Reasoning Lineage</Eyebrow>
              </Reveal>
              <h2 className="display mt-5 max-w-[560px] text-[38px] leading-[1.06] md:text-[56px] xl:text-[64px]">
                <Typewriter text="Every claim keeps its evidence." />
              </h2>
            </div>
            <Reveal className="col-span-12 mt-8 lg:col-span-4 lg:col-start-9 lg:mt-1" delay={90}>
              <p className="max-w-[420px] text-[16px] leading-[1.55] text-[var(--ludus-ink-2)] md:text-[18px]">
                Sources, evidence, claims, assumptions and contradictions stay linked — from the
                first search to the final judgment.
              </p>
            </Reveal>
          </div>

          {/* full-width canvas + inspector */}
          <div className="mt-14 grid grid-cols-12 gap-x-[30px] md:mt-20">
            <div className="col-span-12 overflow-x-auto lg:col-span-9">
              <div
                ref={ref}
                role="img"
                aria-label="Reasoning lineage: a benchmark source becomes evidence, evidence supports a claim, the claim carries one assumption and one contradiction, and all of it resolves into the current judgment."
                className={clsx("sys-stage relative min-w-[860px]", revealed && "on")}
                style={{ aspectRatio: `${W} / ${H}` }}
              >
                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  className="absolute inset-0 h-full w-full text-[var(--ludus-ink-3)]"
                  preserveAspectRatio="xMidYMid meet"
                  aria-hidden
                >
                  <g className="sys-edge" style={{ transitionDelay: "0ms" }}>
                    <FlowPath d={edges.evidenceToClaim} dot dotDuration={7} />
                  </g>
                  <g className="sys-edge" style={{ transitionDelay: "140ms" }}>
                    <FlowPath d={edges.claimToAssumption} slow />
                  </g>
                  <g className="sys-edge" style={{ transitionDelay: "200ms" }}>
                    <FlowPath d={edges.claimToContradiction} dot dotDuration={8} dotBegin={2} />
                  </g>
                  <g className="sys-edge" style={{ transitionDelay: "340ms" }}>
                    <FlowPath d={edges.assumptionToJudgment} slow />
                  </g>
                  <g className="sys-edge" style={{ transitionDelay: "420ms" }}>
                    <FlowPath d={edges.contradictionToJudgment} />
                  </g>
                </svg>

                <Node at={pos.evidence} delay={0} width={262}>
                  <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-pressed={open}
                    aria-label={`Inspect evidence ${inspectorEvidence.id}: ${inspectorEvidence.title}`}
                    className={clsx(
                      "block w-full text-left outline-none transition-[border-color] duration-250",
                      "border",
                      open
                        ? "border-[var(--ludus-ink)]"
                        : "border-transparent hover:border-[var(--ludus-ink-3)] focus-visible:border-[var(--ludus-ink)]",
                    )}
                  >
                    <GraphModule
                      tag="EVIDENCE"
                      id="E-12"
                      text="Enterprise ACV +218%"
                      sub="SOURCE — SAAS BENCHMARK 2026"
                    />
                  </button>
                  <div
                    aria-hidden
                    className="mt-2.5 flex justify-center font-space-grotesk text-[15px] font-bold leading-none text-[var(--ludus-warn)]"
                  >
                    ↑
                  </div>
                  <div className="mt-1.5 text-center font-space-grotesk text-[10px] tracking-[0.08em] text-[var(--ludus-ink-3)]">
                    CHECK EVIDENCE LINKS
                  </div>
                </Node>

                <Node at={pos.claim} delay={140} width={272}>
                  <GraphModule
                    tag="CLAIM"
                    id="C-07"
                    text="Enterprise improves revenue quality"
                  />
                </Node>

                <Node at={pos.assumption} delay={280} width={242}>
                  <GraphModule tag="ASSUMPTION" id="A-03" text="CAC remains acceptable" />
                </Node>
                <Node at={pos.contradiction} delay={360} width={242}>
                  <GraphModule
                    tag="CONTRADICTION"
                    id="E-18"
                    text="Sales cycle +42 days"
                    warn
                  />
                </Node>

                <Node at={pos.judgment} delay={500} width={242}>
                  <GraphModule tag="CURRENT JUDGMENT" text="Pilot Enterprise" strong />
                </Node>
              </div>
            </div>

            {/* inspector slot (desktop) — always mounted so the slide transition plays */}
            <div className="hidden lg:col-span-3 lg:block">
              <div
                className={clsx(
                  "transition-all duration-300 ease-out",
                  open
                    ? "translate-x-0 opacity-100"
                    : "pointer-events-none invisible translate-x-4 opacity-0",
                )}
                aria-hidden={!open}
              >
                <InspectorPanel onClose={() => setOpen(false)} />
              </div>
              <div
                className={clsx(
                  "border border-dashed border-[var(--ludus-border)] px-4 py-6 text-center transition-opacity duration-300",
                  open ? "hidden" : "block",
                )}
              >
                <span className="font-mono-ludus text-[11px] text-[var(--ludus-ink-3)]">
                  INSPECTOR — select evidence E-12 in the graph
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* inspector drawer (mobile) — always mounted so the slide transition plays */}
      <div
        className={clsx(
          "fixed inset-x-0 bottom-0 z-50 transition-transform duration-300 ease-out lg:hidden",
          open ? "translate-y-0" : "pointer-events-none invisible translate-y-full",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Evidence inspector"
        aria-hidden={!open}
      >
        <InspectorPanel onClose={() => setOpen(false)} />
      </div>
    </section>
  );
}
