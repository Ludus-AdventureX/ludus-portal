import { useEffect, useState } from "react";
import { AgentSystem } from "./AgentSystem";
import { Typewriter } from "./ui/Typewriter";
import { ACCOUNT_URL } from "../data/case";
import type { CaseState } from "../useCase";

export function Brand() {
  const mark = window.__offlineShowcase?.["ludus.png"] || "/showcase/ludus.png";
  return (
    <a href="#top" className="wordmark">
      <img src={mark} width="650" height="650" alt="Ludus" />
    </a>
  );
}

export function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg
      className={up ? "ico up" : "ico"}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M2.5 12H21M13 4l8 8-8 8"
        stroke="currentColor"
        strokeWidth="1.35"
        fill="none"
      />
    </svg>
  );
}

export function Header({ state }: { state: CaseState }) {
  const { t, zh, setZh } = state;
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("burger")?.focus();
      }
    }
    function outside(e: MouseEvent) {
      if (!(e.target as HTMLElement).closest("#burger")) setOpen(false);
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("click", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("click", outside);
    };
  }, [open]);
  return (
    <header className="wrap">
      <Brand />
      <nav id="nav" className={open ? "open" : ""}>
        <a href="#example">{t("案例复盘", "Case study")}</a>
        <a href="#desktop">{t("分析过程", "Analysis")}</a>
        <a href="#samples">{t("交付成果", "Deliverables")}</a>
        <a href="#teams">{t("团队", "Teams")}</a>
        <a href="#pricing">{t("定价", "Pricing")}</a>
        <a
          href="https://getludus.cloud/ontology/index.html"
          target="_blank"
          rel="noopener"
        >
          {t("Gray 架构", "Gray Architecture")} <Arrow up />
        </a>
      </nav>
      <div className="tools">
        <button id="lang" onClick={() => setZh(!zh)}>
          {t("EN", "中文")}
        </button>
        <a className="cta" target="_blank" rel="noopener" href={ACCOUNT_URL}>
          {t("开始使用", "Get started")} <Arrow up />
        </a>
        <button
          id="burger"
          aria-controls="nav"
          aria-label={t("菜单", "Menu")}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}

export function Hero({ state }: { state: CaseState }) {
  const { t } = state;
  return (
    <section className="wrap primary" aria-labelledby="head">
      <div className="intro">
        <div className="identity">
          <h1 id="head" aria-label="Ludus Desktop">
            <span aria-hidden="true">
              <Typewriter text="Ludus Desktop" />
            </span>
          </h1>
          <div className="descriptor">
            {t(
              "为独立顾问和小型团队打造的 AI 战略分析与咨询工作台",
              "An AI workspace for independent consultants and small teams",
            )}
          </div>
        </div>
        <div className="heroaction">
          <p>
            {t("让每一个重要判断，", "Every recommendation")}
            <br />
            {t("都经得起追问。", "should stand up to scrutiny.")}
          </p>
        </div>
      </div>
      <AgentSystem state={state} />
    </section>
  );
}
