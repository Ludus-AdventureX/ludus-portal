import type { ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";
import { FlowPath } from "./ui/FlowPath";
import { CountUp } from "./ui/CountUp";
import { sharedContext } from "../data/case";
import clsx from "clsx";

/* ------------------------------------------------------------------ */
/* Coordinate plan (viewBox 1200 × 1340)                               */
/* brief(600,70) · methodology(600,190) · agents(240/600/960,320)      */
/* dossier(600,450) · council(600,570) · tier6(300/600/900,690)        */
/* stress(400,830) · synthesis(800,830) · validation(600,960)          */
/* judgment(600,1080) · ends badge(600,1190) · signoff(600,1270)       */
/* ------------------------------------------------------------------ */

const W = 1200;
const H = 1340;

const pos = {
  brief: { x: 600, y: 70 },
  methodology: { x: 600, y: 190 },
  research: { x: 240, y: 320 },
  analysis: { x: 600, y: 320 },
  finance: { x: 960, y: 320 },
  dossier: { x: 600, y: 450 },
  council: { x: 600, y: 678 },
  skeptic: { x: 300, y: 690 },
  operator: { x: 600, y: 690 },
  growth: { x: 900, y: 690 },
  stress: { x: 400, y: 830 },
  synthesis: { x: 800, y: 830 },
  validation: { x: 600, y: 960 },
  judgment: { x: 600, y: 1080 },
  ends: { x: 600, y: 1190 },
  signoff: { x: 600, y: 1270 },
};

const edges = {
  briefToMethodology: "M600,129 L600,176",
  methodologyToResearch: "M520,206 C500,240 240,250 240,306",
  methodologyToAnalysis: "M600,215 L600,306",
  methodologyToFinance: "M680,206 C700,240 960,250 960,306",
  researchToDossier: "M240,345 C240,370 430,380 500,401",
  analysisToDossier: "M600,345 L600,401",
  financeToDossier: "M960,345 C960,370 770,380 700,401",
  dossierToCouncil: "M600,511 L600,603",
  challengeRing: "M310,690 L890,690",
  councilToStress: "M560,764 C540,772 400,780 400,816",
  councilToSynthesis: "M640,764 C660,772 800,780 800,816",
  stressToValidation: "M400,855 C400,890 520,900 560,946",
  synthesisToValidation: "M800,855 C800,890 680,900 640,946",
  validationToJudgment: "M600,985 L600,1045",
  judgmentToEnds: "M600,1126 L600,1184",
  endsToSignoff: "M600,1207 L600,1257",
};

/** HTML overlay anchor: viewBox coords → percentage position. */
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

/** Name-only module — a single framed row (name + mono code). */
function SimpleModule({
  name,
  code,
  warn = false,
}: {
  name: string;
  code?: string;
  warn?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3 border border-[var(--ludus-border)] bg-white px-3.5 py-2.5">
      <span
        className={clsx(
          "text-[14px] font-bold tracking-[0.14em]",
          warn ? "text-[var(--ludus-warn)]" : "",
        )}
      >
        {name}
      </span>
      {code && (
        <span className="font-space-grotesk text-[11px] text-[var(--ludus-ink-3)]">{code}</span>
      )}
    </div>
  );
}

export function AgentSystem() {
  const { ref, revealed } = useReveal<HTMLDivElement>(0.25);

  return (
    <div className="overflow-x-auto">
      <div
        ref={ref}
        role="img"
        aria-label="Ludus agent system: a decision brief frames the methodology, research, analysis and finance agents converge on a decision dossier, the deliberation council fields skeptic, operator and growth agents who challenge each other, stress testing and synthesis resolve into validation, and the current judgment stops at automation's end before human signoff."
        className={clsx(
          "sys-stage relative mx-auto min-w-[900px] max-w-[1280px]",
          revealed && "on",
        )}
        style={{ aspectRatio: `${W} / ${H}` }}
      >
        {/* edges */}
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 h-full w-full text-[var(--ludus-ink-3)]"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <g className="sys-edge" style={{ transitionDelay: "0ms" }}>
            <FlowPath d={edges.briefToMethodology} />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "60ms" }}>
            <FlowPath d={edges.methodologyToResearch} slow />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "90ms" }}>
            <FlowPath d={edges.methodologyToAnalysis} dot dotDuration={8} />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "120ms" }}>
            <FlowPath d={edges.methodologyToFinance} slow />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "180ms" }}>
            <FlowPath d={edges.researchToDossier} dot dotDuration={10} dotBegin={2.5} />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "210ms" }}>
            <FlowPath d={edges.analysisToDossier} />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "240ms" }}>
            <FlowPath d={edges.financeToDossier} slow />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "300ms" }}>
            <FlowPath d={edges.dossierToCouncil} />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "460ms" }}>
            <FlowPath d={edges.challengeRing} slow />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "520ms" }}>
            <FlowPath d={edges.councilToStress} dot dotDuration={9} dotBegin={1.2} />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "580ms" }}>
            <FlowPath d={edges.councilToSynthesis} dot dotDuration={9} dotBegin={4} />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "680ms" }}>
            <FlowPath d={edges.stressToValidation} slow />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "710ms" }}>
            <FlowPath d={edges.synthesisToValidation} slow />
          </g>
          <g className="sys-edge" style={{ transitionDelay: "760ms" }}>
            <FlowPath d={edges.validationToJudgment} />
          </g>
          {/* the terminal edges never flow — automation ends here */}
          <g
            className="sys-edge text-[var(--ludus-warn)]"
            style={{ transitionDelay: "820ms" }}
          >
            <FlowPath d={edges.judgmentToEnds} staticEdge />
          </g>
          <g
            className="sys-edge text-[var(--ludus-warn)]"
            style={{ transitionDelay: "860ms" }}
          >
            <FlowPath d={edges.endsToSignoff} staticEdge />
          </g>
        </svg>

        {/* T1 — decision brief (root object) */}
        <Node at={pos.brief} delay={0} width={380}>
          <div className="border border-[var(--ludus-border)] bg-white px-6 py-4 text-center">
            <div className="eyebrow">Decision Brief</div>
            <div className="font-title mt-2 text-[24px] font-medium leading-snug">
              Should we move upmarket?
            </div>
            <div className="mt-2 font-space-grotesk text-[11px] text-[var(--ludus-ink-3)]">
              D-01 · ENTERPRISE PIVOT
            </div>
          </div>
        </Node>

        {/* T2 — methodology */}
        <Node at={pos.methodology} delay={80} width={260}>
          <SimpleModule name="METHODOLOGY" code="STAGE 01" />
        </Node>

        {/* T3 — investigation agents */}
        <Node at={pos.research} delay={160} width={250}>
          <SimpleModule name="RESEARCH" code="AGENT 01" />
        </Node>
        <Node at={pos.analysis} delay={200} width={250}>
          <SimpleModule name="ANALYSIS" code="AGENT 02" />
        </Node>
        <Node at={pos.finance} delay={240} width={250}>
          <SimpleModule name="FINANCE" code="AGENT 03" />
        </Node>

        {/* T4 — decision dossier (ledger of evidence) */}
        <Node at={pos.dossier} delay={360} width={380}>
          <div className="border border-[var(--ludus-border)] bg-white">
            <div className="flex items-baseline justify-between gap-3 border-b border-[var(--ludus-border)] px-3.5 py-2.5">
              <span className="text-[14px] font-bold tracking-[0.14em]">
                DECISION DOSSIER
              </span>
              <span className="font-space-grotesk text-[11px] text-[var(--ludus-ink-3)]">
                LEDGER
              </span>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-1.5 px-3.5 py-3">
              {sharedContext.map((s) => (
                <div
                  key={s.label}
                  className="flex items-baseline justify-between font-space-grotesk text-[12px]"
                >
                  <span className="text-[var(--ludus-ink-3)]">{s.label.toUpperCase()}</span>
                  <CountUp
                    end={s.value}
                    started={revealed}
                    duration={1000}
                    className="text-[16px] text-[var(--ludus-ink)]"
                  />
                </div>
              ))}
            </div>
          </div>
        </Node>

        {/* T5 — deliberation council: one container holding the challenge triad */}
        <Node at={pos.council} delay={460} width={900}>
          <div className="border border-[var(--ludus-border)]">
            <div className="flex items-baseline justify-between gap-3 border-b border-[var(--ludus-border)] px-3.5 py-2.5">
              <span className="text-[14px] font-bold tracking-[0.14em]">
                DELIBERATION COUNCIL
              </span>
              <span className="font-space-grotesk text-[11px] text-[var(--ludus-ink-3)]">
                STAGE 03
              </span>
            </div>
            <div className="h-[128px]" />
          </div>
        </Node>

        {/* T6 — challenge triad */}
        <Node at={pos.skeptic} delay={560} width={250}>
          <SimpleModule name="SKEPTIC" code="AGENT 04" />
        </Node>
        <Node at={pos.operator} delay={600} width={250}>
          <SimpleModule name="OPERATOR" code="AGENT 05" />
        </Node>
        <Node at={pos.growth} delay={640} width={250}>
          <SimpleModule name="GROWTH" code="AGENT 06" />
        </Node>
        {/* challenge ring labels */}
        <Node at={{ x: 450, y: 690 }} delay={680} width={40} className="pointer-events-none">
          <div
            aria-hidden
            className="text-center font-space-grotesk text-[11px] leading-none text-[var(--ludus-ink-3)]"
          >
            ↕
          </div>
        </Node>
        <Node at={{ x: 600, y: 660 }} delay={680} width={120} className="pointer-events-none">
          <div
            aria-hidden
            className="text-center font-space-grotesk text-[10px] tracking-[0.08em] text-[var(--ludus-ink-3)]"
          >
            CHALLENGE
          </div>
        </Node>
        <Node at={{ x: 750, y: 690 }} delay={680} width={40} className="pointer-events-none">
          <div
            aria-hidden
            className="text-center font-space-grotesk text-[11px] leading-none text-[var(--ludus-ink-3)]"
          >
            ↕
          </div>
        </Node>

        {/* T7 — stress test + synthesis */}
        <Node at={pos.stress} delay={740} width={250}>
          <SimpleModule name="STRESS TEST" code="STAGE 04" />
        </Node>
        <Node at={pos.synthesis} delay={780} width={250}>
          <SimpleModule name="SYNTHESIS" code="STAGE 04" />
        </Node>

        {/* T8 — validation */}
        <Node at={pos.validation} delay={840} width={240}>
          <SimpleModule name="VALIDATION" code="STAGE 05" />
        </Node>

        {/* T9 — current judgment (system output, ink-weighted frame) */}
        <Node at={pos.judgment} delay={900} width={320}>
          <div className="border border-[var(--ludus-ink)] bg-white px-6 py-3.5 text-center">
            <div className="flex items-baseline justify-center gap-3">
              <span className="eyebrow">Current Judgment</span>
              <span className="font-space-grotesk text-[10px] text-[var(--ludus-ink-3)]">
                NOT A DECISION
              </span>
            </div>
            <div className="font-title mt-1 text-[26px] font-medium">Pilot Enterprise</div>
          </div>
        </Node>

        {/* T10 — automation ends (static terminal badge) */}
        <Node at={pos.ends} delay={960} width={240}>
          <div className="flex justify-center">
            <span className="rounded-[2px] border border-[var(--ludus-warn)] bg-white px-2.5 py-1 font-space-grotesk text-[10px] font-bold tracking-[0.12em] text-[var(--ludus-warn)]">
              ╳ AUTOMATION ENDS
            </span>
          </div>
        </Node>

        {/* T11 — human signoff (the still terminal, unframed amber) */}
        <Node at={pos.signoff} delay={1020} width={240}>
          <div className="text-center">
            <div className="eyebrow !text-[var(--ludus-warn)]">Human Signoff</div>
            <div className="mt-1.5 flex items-center justify-center gap-1.5 text-[13px] font-bold text-[var(--ludus-warn)]">
              Required
            </div>
          </div>
        </Node>

        {/* challenge pulse — the council fires fast arrows back up at the
            ledger; each arrow appears, streaks upward and vanishes */}
        <div
          aria-hidden
          className="sys-edge pointer-events-none absolute left-1/2 -translate-x-1/2"
          style={{ top: `${(603 / H) * 100}%`, transitionDelay: "760ms" }}
        >
          <span className="challenge-arrow block text-center font-space-grotesk text-[13px] font-bold leading-none text-[var(--ludus-warn)]">
            ▲
          </span>
        </div>

        {/* challenge flash — blinks between the ledger and the council
            each time the council fires */}
        <Node
          at={{ x: 625, y: 557 }}
          delay={800}
          width={140}
          className="pointer-events-none"
        >
          <div
            aria-hidden
            className="challenge-flash text-left font-space-grotesk text-[11px] font-bold tracking-[0.08em] text-[var(--ludus-warn)]"
          >
            Challenge
          </div>
        </Node>
      </div>
    </div>
  );
}
