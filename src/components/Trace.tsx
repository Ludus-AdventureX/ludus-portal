import { useEffect, useRef } from "react";
import { type Translate } from "../useCase";

// Deliberately user-paced. A visitor can study a step for as long as needed.
export function Trace({
  at,
  t,
  go,
  finish,
}: {
  at: number;
  t: Translate;
  go: (next: number) => void;
  finish: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const stages = [
    [
      "#context",
      t("先问第一笔收入从哪来", "Start with the first sale"),
      t(
        "硬件团队想进入海外市场。通过现有渠道卖一项服务，可能更快拿到第一笔收入。",
        "A hardware team is exploring a new market. Its existing channel may earn revenue first by selling a service.",
      ),
    ],
    [
      "#agents",
      t("四条路径，核对同一笔钱", "Four lines of inquiry"),
      t(
        "四个方向分别追问，谁在用，谁能买，试用能说明什么，收入又该算给哪项业务？",
        "Four groups ask who uses the product, who can buy, what trials show and which business earns the money.",
      ),
    ],
    [
      "#challenge",
      t("这张收据能证明什么？", "What would the receipt prove?"),
      t(
        "反方指出，服务付费者和硬件采购人可能是两群人。即使服务收费成功，也无法据此确认当地的硬件需求。",
        "The service might reach a different buyer. Even a paid service contract would leave demand for the hardware unproven.",
      ),
    ],
    [
      ".pair",
      t("如果就是同一个人呢？", "What if it is the same person?"),
      t(
        "第二轮假设服务客户也给硬件询了价。询价可能只是比价，审批和订单仍无从核实。",
        "Suppose the service customer also requests a hardware quote. They might just be comparing prices. Approval and an order remain unconfirmed.",
      ),
    ],
    [
      "#record",
      t("留下两项未通过的检查", "Keep two failed checks visible"),
      t(
        "信息和证据不足，Gray 对增投建议弃权。未见付款也可能是账期未到，报告把成交状态留为未知。",
        "Gray abstains on investment for lack of information and evidence. Payment may not yet be due. The sale remains unconfirmed.",
      ),
    ],
  ];
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    next.current?.focus({ preventScroll: true });
    return () => {
      previous?.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    const stop = (e: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return;
      if (e.key === "Escape") go(-1);
      if (!ref.current?.contains(document.activeElement)) return;
      if (e.key === "ArrowRight" && at < 4) go(at + 1);
      if (e.key === "ArrowLeft" && at > 0) go(at - 1);
    };
    const target = document.querySelector(stages[at][0])!;
    const align = () => {
      const box = target.getBoundingClientRect(),
        bar = ref.current?.getBoundingClientRect();
      const room = bar?.top || window.innerHeight - 130;
      const center = box.top + box.height / 2;
      const offset = (selector: string) =>
        center - document.querySelector(selector)!.getBoundingClientRect().top;
      const y = [
        Math.max(offset(".engine") + 22, room * 0.235),
        Math.min(room * 0.47, offset(".engine") + 25),
        Math.min(room * 0.55, Math.max(room * 0.415, offset("#lineage") + 32)),
        Math.min(
          room * 0.42,
          room -
            (document.querySelector("#record")!.getBoundingClientRect().bottom -
              center) -
            17,
        ),
        Math.min(
          room * 0.61,
          room -
            (document.querySelector("#signoff")!.getBoundingClientRect()
              .bottom -
              center) -
            36,
        ),
      ][at];
      window.scrollTo({
        top: Math.max(
          0,
          window.scrollY + center - Math.max(box.height * 0.5 + 8, y),
        ),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    };
    align();
    const closeAway = () => {
      const rect = document.getElementById("system")?.getBoundingClientRect();
      if (rect && (rect.bottom < 60 || rect.top > innerHeight)) go(-1);
    };
    window.addEventListener("resize", align);
    window.addEventListener("keydown", stop);
    window.addEventListener("scroll", closeAway, { passive: true });
    return () => {
      window.removeEventListener("resize", align);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("scroll", closeAway);
    };
  }, [at]);
  return (
    <div
      className="walk"
      ref={ref}
      role="region"
      aria-label={t("案例导览", "Case walkthrough")}
    >
      <div className="walksteps">
        {stages.map((s, i) => (
          <button
            key={i}
            aria-label={s[1]}
            onClick={() => go(i)}
            aria-current={i === at ? "step" : undefined}
            data-filled={i <= at}
          />
        ))}
      </div>
      <div className="walkcopy" aria-live="polite">
        <div className="steptitle">
          <span>0{at + 1} / 05</span>
          <strong>{stages[at][1]}</strong>
        </div>
        <p>{stages[at][2]}</p>
      </div>
      <div className="walkkeys">
        <button
          className="prevstep"
          onClick={() => go(at - 1)}
          disabled={at === 0}
          aria-label={t("上一步", "Previous step")}
        >
          ←
        </button>
        <button
          className="nextstep"
          ref={next}
          onClick={() => (at === 4 ? finish() : go(at + 1))}
        >
          {at === 4
            ? t("看决策简报", "Read brief")
            : at === 2
              ? t("下一轮", "Next round")
              : t("下一步", "Next")}{" "}
          <span>→</span>
        </button>
        <button
          className="exitstep"
          aria-label={t("退出导览", "Close walkthrough")}
          onClick={() => go(-1)}
        >
          ×
        </button>
      </div>
    </div>
  );
}
