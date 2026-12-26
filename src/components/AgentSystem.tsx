import { useEffect, useRef, useState } from "react";
import { FlowPath } from "./ui/FlowPath";
import { CountUp } from "./ui/CountUp";
import { type CaseState, type Translate } from "../useCase";
import { Trace } from "./Trace";
import { research } from "./Hardware";

// Keep the original eleven tiers. Wires occupy only the space between rows,
// so neither the case title nor the agent groups need a fixed canvas.
const branches = {
  method: [125, 375, 625, 875].map(
    (x) => "M500 -2C500 29 " + x + " 30 " + x + " 70",
  ),
  ledger: [125, 375, 625, 875].map(
    (x, i) =>
      "M" +
      x +
      " -2C" +
      x +
      " 38 " +
      (410 + i * 60) +
      " 34 " +
      (410 + i * 60) +
      " 70",
  ),
  split: ["M500 -2C500 28 325 21 325 70", "M500 -2C500 28 675 21 675 70"],
  merge: ["M325 -2C325 36 500 27 500 70", "M675 -2C675 36 500 27 500 70"],
  direct: ["M500 -2V70"],
};

function Wire({
  kind = "direct",
  still = false,
}: {
  kind?: keyof typeof branches;
  still?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 68"
      preserveAspectRatio="none"
      className={"wire " + kind}
    >
      {branches[kind].map((d, i) => (
        <FlowPath
          key={d}
          d={d}
          slow={i === 1}
          dot={!still}
          staticEdge={still}
          dotDuration={kind === "direct" ? 2.7 : 4.6 + i * 0.37}
          dotBegin={i * 0.1}
        />
      ))}
    </svg>
  );
}

const icons = [
  "M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Z",
  "M3 19V12h4v7zM10 19V5h4v14zM17 19V9h4v10z",
  "M10 3a9 9 0 1 0 11 11H10ZM14 2v8h8a9 9 0 0 0-8-8Z",
  "M2 18l7-7 4 4 8-10m-7 0h7v7",
  "M12 3 2 21h20L12 3ZM12 9v5M12 17v1",
  "M2 7h5m4 0h11M2 17h11m4 0h5M7 5h4v4H7zM13 15h4v4h-4z",
  "M3 6h18M3 12h12M3 18h8M15 18l2 2 5-6",
];
function Agent({
  i,
  open,
  t,
}: {
  i: number;
  open: (id: number) => void;
  t: Translate;
}) {
  const role = research(t)[i];
  return (
    <button
      className="agent"
      aria-label={role[0] + " · " + role[1]}
      onClick={() => open(i)}
      aria-haspopup="dialog"
    >
      <svg
        className="glyph"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.42"
        aria-hidden="true"
      >
        <path d={icons[i]} strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <span>{role[0]}</span>
      <span className="asktip" aria-hidden="true">
        {role[1]}
      </span>
      <small>{i < 4 ? "ABCD"[i] : "0" + (i - 3)}</small>
    </button>
  );
}

export function AgentSystem({ state }: { state: CaseState }) {
  const { t, setSheet, setProof } = state;
  const [step, setStep] = useState(-1);
  const touring = step >= 0;
  const read = () => {
    setStep(-1);
    setSheet("memo");
  };
  const inspect = (i: number) => {
    setStep(-1);
    setSheet(i);
  };
  const chooseProof = (i: number) => {
    setProof(i);
    setStep(-1);
  };
  const root = useRef<HTMLDivElement>(null);
  const primed = useRef(false);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const changed = () => setReduce(query.matches);
    query.addEventListener("change", changed);
    return () => query.removeEventListener("change", changed);
  }, []);
  const stopped = paused || reduce;
  useEffect(() => {
    const wires = root.current?.querySelectorAll<SVGSVGElement>("svg.wire");
    if (!wires?.length) return;
    if (stopped) {
      wires.forEach((svg) => svg.pauseAnimations());
      return;
    }
    // Use positive SVG times for the initial phase. This keeps particles
    // moving on the first cycle and preserves the phase across pause/resume.
    const start = window.setTimeout(
      () => {
        wires.forEach((svg, index) => {
          svg.unpauseAnimations();
          if (!primed.current) {
            const phases = [5.9, 10.8, 12.7, 6.75, 11.25, 12.3, 7.2];
            svg.setCurrentTime(phases[index] ?? 0);
          }
        });
        primed.current = true;
      },
      primed.current ? 0 : 200,
    );
    return () => window.clearTimeout(start);
  }, [stopped]);

  const action = paused
    ? t("继续动效", "Resume motion")
    : t("暂停动效", "Pause motion");
  return (
    <figure id="system">
      <div
        className={"engine" + (stopped ? " frozen" : "")}
        data-step={step}
        ref={root}
      >
        <div className="spine" id="ontology">
          <strong>Ludus Agent Team</strong>
          <span>↑</span>
          <a
            href="https://getludus.cloud/ontology/index.html"
            target="_blank"
            rel="noopener"
          >
            Powered by Gray Architecture
          </a>
        </div>
        <div className="stage">
          <div className="paneltop">
            <span className="serial">
              01 <i>/</i> {t("硬件出海 · 脱敏", "Market entry")}
            </span>{" "}
            <div className="flowtools">
              <button
                className="trace"
                aria-expanded={touring}
                onClick={() => setStep(touring ? -1 : 0)}
              >
                {touring
                  ? t("退出导览", "Exit tour")
                  : t("看判断如何改变", "Trace the decision")}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d={
                      touring ? "M5 5l10 10M15 5 5 15" : "M3 10h14m-6-6 6 6-6 6"
                    }
                  />
                </svg>
              </button>
              {!reduce && (
                <button
                  className="pause"
                  onClick={() => setPaused((x) => !x)}
                  title={action}
                  aria-label={action}
                >
                  <svg
                    viewBox="0 0 18 18"
                    width="17"
                    height="17"
                    aria-hidden="true"
                    fill="currentColor"
                  >
                    <path
                      d={
                        paused ? "M5 3l10 6-10 6Z" : "M4 3h3v12H4zm7 0h3v12h-3z"
                      }
                    />
                  </svg>
                </button>
              )}
            </div>
          </div>
          <div
            className="pipeline"
            onClickCapture={(e) => {
              if ((e.target as Element).closest("a")) setStep(-1);
            }}
          >
            <a id="context" className="question plate" href="#example">
              <span className="micro">{t("决策问题", "Decision brief")}</span>
              <span>
                {t("第一笔收入，能验证什么？", "What does a first sale prove?")}
              </span>
            </a>
            <Wire />
            <div className="module method">
              {t("分项分析", "Research")}
              <small>01</small>
            </div>
            <Wire kind="method" />
            <div className="trio four" id="agents">
              {[0, 1, 2, 3].map((i) => (
                <Agent key={i} i={i} open={inspect} t={t} />
              ))}
            </div>
            <Wire kind="ledger" />
            <a
              id="lineage"
              className="plate dossier"
              href="#evidence"
              onClick={() => chooseProof(0)}
            >
              <div className="bar">
                {t("决策档案", "Decision dossier")}
                <small>{t("阶段", "Stage")} 02 ↗</small>
              </div>
              <div className="numbers">
                {[
                  [t("分析方向", "Workstreams"), 4],
                  [t("审议轮次", "Debates"), 2],
                  [t("审计材料", "Sources"), 5],
                  [t("终检项目", "Checks"), 25],
                ].map(([label, v], i) => (
                  <div key={i}>
                    <span>{label}</span>
                    <span>
                      {typeof v === "number" ? (
                        <CountUp end={v} started duration={900} />
                      ) : (
                        v
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </a>
            <div className="rebuttal">
              <Wire />
              <span aria-hidden="true" className="challenge-arrow">
                ▴
              </span>
              <small className="challenge-flash">
                {step === 1
                  ? t("交叉核对", "Cross-check")
                  : step === 2
                    ? t("谁在付款？", "Who pays?")
                    : t("质疑", "Challenge")}
              </small>
            </div>
            <div className="council" id="challenge">
              <div className="bar">
                {t("交叉审议", "Deliberation council")}
                <small>{t("阶段", "Stage")} 03</small>
              </div>
              <div className="trio">
                {[4, 5, 6].map((i) => (
                  <Agent key={i} i={i} open={inspect} t={t} />
                ))}
              </div>
            </div>
            <Wire kind="split" />
            <div className="pair">
              <a
                className="module"
                href="#evidence"
                onClick={() => chooseProof(0)}
              >
                {t("服务收费", "Service fees")}
                <small>04</small>
              </a>
              <a
                className="module"
                href="#evidence"
                onClick={() => chooseProof(2)}
              >
                {t("硬件回款", "Payments")}
                <small>04</small>
              </a>
            </div>
            <Wire kind="merge" />
            <div className="module method">
              {t("证据审计", "Evidence audit")}
              <small>05</small>
            </div>
            <Wire />
            <button
              id="record"
              onClick={read}
              className="question plate result"
            >
              <span className="micro">{t("复核结论", "Finding")}</span>
              <span>
                {t("增投依据不足，成交未知", "Investment case unproven")}
              </span>
            </button>
            <Wire still />
            <div className="end">{t("自动化到此结束", "Automation ends")}</div>
            <Wire still />
            <button id="signoff" className="human" onClick={read}>
              {t("由负责人复核", "Human review")} ↗
            </button>
          </div>
        </div>
      </div>
      {touring && <Trace at={step} go={setStep} t={t} finish={read} />}
      <figcaption>
        <span>
          {t(
            "图示概括本次 Gray 脱敏复盘。点开角色，查看它追问的问题。",
            "This diagram maps the anonymized Gray review. Select a role to explore its question.",
          )}
        </span>
        <a href="#example">
          {t("查看项目复盘", "Explore the case")}{" "}
          <span aria-hidden="true">↓</span>
        </a>
      </figcaption>
    </figure>
  );
}
