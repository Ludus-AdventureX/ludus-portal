import { useEffect, useState } from "react";
import { simulation } from "./data/case";

export type Translate = (cn: string, en: string) => string;
export type Sheet = "brief" | "guide" | "memo" | "field" | number;
export const extension = 42;
export function caseVerdict(days: number, t: Translate) {
  return days >= simulation.flipPoint
    ? t("优先服务中小客户", "Prioritize smaller clients")
    : t("先试点大客户业务", "Pilot enterprise sales");
}
export function useCase() {
  const [zh, setZh] = useState(
    () => new URLSearchParams(window.location.search).get("lang") !== "en",
  );
  const [chapter, setChapter] = useState(0);
  const [proof, setProof] = useState(0);
  const [days, setDays] = useState<number>(simulation.current);
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const t: Translate = (cn, en) => (zh ? cn : en);
  useEffect(() => {
    document.documentElement.lang = zh ? "zh-CN" : "en";
  }, [zh]);
  const crossed = days >= simulation.flipPoint;
  const verdict = caseVerdict(days, t);
  const brief = () => setSheet("brief");
  const guide = () => setSheet("guide");
  const reason = crossed
    ? t(
        "预计销售周期为 " +
          days +
          " 天，已达到或超过演示设定的临界点。先保障中小客户的回款，再评估大客户试点。",
        "At " +
          days +
          " days, the sales cycle reaches or exceeds the threshold in this example. Secure payments from smaller clients before reconsidering an enterprise pilot.",
      )
    : t(
        "预计销售周期为 " +
          days +
          " 天，仍低于演示设定的临界点。建议保留中小客户业务，先用少量大客户订单验证签约和回款周期。",
        "At " +
          days +
          " days, the expected cycle is below the threshold in this example. Test signing and collection times on a few enterprise accounts while keeping smaller clients.",
      );
  return {
    zh,
    chapter,
    setChapter,
    proof,
    setProof,
    setZh,
    t,
    days,
    setDays,
    sheet,
    setSheet,
    verdict,
    reason,
    brief,
    guide,
  };
}
export type CaseState = ReturnType<typeof useCase>;
