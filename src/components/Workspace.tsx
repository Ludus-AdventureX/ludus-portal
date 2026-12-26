import { Brand } from "./Hero";
import { useEffect, useRef, type MouseEvent } from "react";
import {
  ACCOUNT_URL,
  TERMS_URL,
  PRIVACY_URL,
  AUP_URL,
  DPA_URL,
  USAGE_STATS_URL,
  GITHUB_URL,
  simulation,
} from "../data/case";
import { Arrow } from "./Hero";
import { Role, CaseMemo } from "./Hardware";
import { src } from "./Showcase";
import { extension, type CaseState } from "../useCase";

type Props = { state: CaseState };

export function CaseStudy({ state }: Props) {
  const { zh, t, days, setDays, verdict, reason, brief } = state;
  useEffect(() => {
    function showEvidence() {
      if (location.hash === "#virtual-notes") {
        const el = document.querySelector<HTMLDetailsElement>(
          "#virtual-notes details",
        );
        if (el) el.open = true;
      }
    }
    showEvidence();
    window.addEventListener("hashchange", showEvidence);
    return () => window.removeEventListener("hashchange", showEvidence);
  }, []);
  return (
    <section className="spread" id="virtual-case">
      <div className="left">
        <div className="legend">
          D-01 &nbsp; / &nbsp; {t("模拟案例", "Illustrative case")}
        </div>
        <h2>
          {zh ? (
            <>
              要不要转向
              <br />
              大客户市场？
            </>
          ) : (
            <>
              Should we move
              <br />
              upmarket?
            </>
          )}
        </h2>
        <p>
          {t(
            "一家软件公司有机会签下金额更大的合同。但如果成交也要等更久，现有现金能支撑多久？",
            "A software company could win larger contracts by selling to enterprises. Can it afford to wait longer for a deal to close?",
          )}
        </p>
        <button className="jump read" onClick={brief}>
          {t("查看决策简报", "Read the decision brief")} <Arrow />
        </button>
      </div>
      <div className="right scenario" id="simulation">
        <label htmlFor="cycle">
          {t("预计销售周期", "Expected sales cycle")}
        </label>
        <div className="metric">
          <output id="days" htmlFor="cycle">
            {days}
          </output>
          <span>{t("天", "days")}</span>
        </div>
        <div
          className="track"
          style={
            {
              "--flip":
                ((simulation.flipPoint - simulation.min) /
                  (simulation.max - simulation.min)) *
                  100 +
                "%",
            } as React.CSSProperties
          }
        >
          <i></i>
          <input
            type="range"
            id="cycle"
            min={simulation.min}
            max={simulation.max}
            value={days}
            step="1"
            aria-valuetext={days + t(" 天", " days")}
            aria-describedby="explain"
            onChange={(e) => setDays(e.target.valueAsNumber)}
          />
          <div className="scale">
            <span>{simulation.min}</span>
            <span>
              {t(
                "临界点 " + simulation.flipPoint + " 天",
                simulation.flipPoint + "d threshold",
              )}
            </span>
            <span>{simulation.max}</span>
          </div>
        </div>
        <div className="rec" aria-live="polite" aria-atomic="true">
          <span>{t("当前建议", "Recommendation")}</span>
          <strong className="verdict">{verdict}</strong>
        </div>
        <p id="explain">{reason}</p>
        <button
          className="jump"
          id="stress"
          onClick={() =>
            setDays(
              days === simulation.current
                ? simulation.current + extension
                : simulation.current,
            )
          }
        >
          <span id="add" hidden={days !== simulation.current}>
            {t("代入反例，增加 42 天", "Add 42 days")}
          </span>
          <span id="reset" hidden={days === simulation.current}>
            {t("恢复 90 天", "Reset to 90 days")}
          </span>{" "}
          <Arrow />
        </button>
      </div>
      <div id="virtual-notes">
        <div className="sandbox-files">
          <button className="jump" onClick={state.guide}>
            {t("访谈提纲", "Interview guide")}
            <Arrow />
          </button>
          <a download="D-01.pdf" href={src("D-01.pdf")}>
            {t("模拟简报", "Example brief")}　PDF ↓
          </a>
          <a download="D-01.xlsx" href={src("D-01.xlsx")}>
            {t("销售周期工作表", "Cycle worksheet")}　XLSX ↓
          </a>
        </div>
        <details>
          <summary>{t("证据与反例", "Evidence and objections")}</summary>
          <div className="records">
            <div>
              <small>E-12</small>
              <h3>+218%</h3>
              <p>
                {t(
                  "案例基准中，大客户年合同金额高出 218%。这能说明收入潜力，无法证明客户的实际利润。",
                  "The illustrative benchmark shows higher annual contract value for enterprise deals. The actual margin remains unknown.",
                )}
              </p>
            </div>
            <div>
              <small>E-18</small>
              <h3>+42 {t("天", "days")}</h3>
              <p>
                {t(
                  "把额外的 42 天加到 90 天的基准周期上。成交要等 132 天，签约后还需另算回款时间。",
                  "A 42-day delay moves signing from day 90 to day 132. The time between signing and payment is a separate risk.",
                )}
              </p>
            </div>
            <div>
              <small>S-04</small>
              <h3>117 {t("天", "days")}</h3>
              <p>
                {t(
                  "达到这个预设临界点时，演示建议发生变化。实际项目要根据现金余额、每月支出和回款条款重新测算。",
                  "The recommendation changes at this illustrative threshold. For a real client, check cash reserves, expenses and payment terms.",
                )}
              </p>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}

export function Teams({ state }: Props) {
  const { zh, t, setSheet } = state;
  return (
    <section className="shade" id="teams">
      <div className="spread wrap">
        <div className="left">
          <div className="legend">{t("协作方式", "How it works")}</div>
          <h2>
            {zh ? (
              <>
                两支团队，
                <br />
                一份委托。
              </>
            ) : (
              <>
                Two teams.
                <br />
                One brief.
              </>
            )}
          </h2>
          <p>
            {t(
              "独立顾问和小型团队可以让多个 AI 角色分工协作。你设定问题、审核证据，并对交付给客户的建议负责。",
              "Independent consultants and small teams can divide work among AI agents. You frame the question, review the evidence and take responsibility for the advice.",
            )}
          </p>
        </div>
        <div className="right roles">
          <div>
            <h3>{t("战略分析团队", "Strategy team")}</h3>
            <p>
              {t(
                "区分服务收入与硬件订单，明确什么证据足以支持继续投入。",
                "Separate service revenue from hardware sales. Decide what would justify further investment.",
              )}
            </p>
            <button className="jump read" onClick={() => setSheet("memo")}>
              {t("决策简报", "Decision brief")} <Arrow />
            </button>
          </div>
          <div>
            <h3>{t("通用咨询团队", "Consulting team")}</h3>
            <p>
              {t(
                "把待验证的假设改写成现场任务，记录试用、报价和拒绝理由。",
                "Turn open questions into fieldwork. Record trials, quotes and objections.",
              )}
            </p>
            <button
              className="jump"
              id="guide"
              onClick={() => setSheet("field")}
            >
              {t("现场执行卡", "Fieldwork checklist")} <Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pricing({ state }: Props) {
  const { t } = state;
  return (
    <section className="wrap spread" id="pricing">
      <div className="left">
        <div className="legend">{t("定价", "Pricing")}</div>
        <h2>{t("选择席位", "Choose a seat.")}</h2>
        <p>
          {t(
            "按席位计费，每期 30 天，含税，实际价格以订单为准。请自备模型 API 密钥，模型费用由服务商另行收取。",
            "Prices include tax for 30 days per seat. Confirm the price at checkout. Bring your own API key. Your model provider bills usage separately.",
          )}
        </p>
        <a href={ACCOUNT_URL} className="jump" target="_blank" rel="noopener">
          {t("进入账号中心", "Open account center")} <Arrow up />
        </a>
      </div>
      <div className="right plans">
        <div>
          <h3>
            Standard<small>1,000 {t("平台额度", "credits")}</small>
          </h3>
          <span>¥299</span>
        </div>
        <div>
          <h3>
            Team<small>5,000 {t("平台额度", "credits")}</small>
          </h3>
          <span>¥899</span>
        </div>
      </div>
      <div className="terms">
        <p>
          {t(
            "内测期间，注册后请联系",
            "For private beta access, create an account and contact",
          )}{" "}
          <a href="mailto:support@ludus.com.cn">support@ludus.com.cn</a>{" "}
          {t("开通席位。", "to activate your seat.")}
        </p>
        <details>
          <summary>{t("额度与续费说明", "Credits and renewal")}</summary>
          <p>
            {t(
              "每席可在两台设备使用，支持两项并发任务。每额度相当于 100 万个计费 Token，新账号含 30 天有效的 1,000 额度。席位到期后 30 天内续费可恢复剩余额度。",
              "Each seat allows two devices and two concurrent runs. One credit covers one million billable tokens. New accounts include 1,000 credits for 30 days. Renew within 30 days of expiration to restore remaining credits.",
            )}
          </p>
          <p>
            {t(
              "内测采用银行转账和人工确认，不自动续费。退款与服务细节请参阅",
              "Bank transfers are confirmed manually. Seats do not renew automatically. For refund and service details, see the",
            )}{" "}
            <a href={TERMS_URL}>{t("服务条款", "terms of service")}</a>。
          </p>
        </details>
      </div>
    </section>
  );
}

export function Practice({ state: { t } }: Props) {
  return (
    <section id="practice" className="wrap spread">
      <div className="left">
        <div className="legend">{t("项目准备", "Before you start")}</div>
        <h2>{t("项目开始前", "Before the brief")}</h2>
      </div>
      <div className="right answers">
        <details>
          <summary>
            {t("客户材料会发到哪里？", "Where does client material go?")}
          </summary>
          <p>
            {t(
              "会话和文件默认保存在本地。使用云端模型时，请求中的内容会发送给你选择的模型服务商。请先确认项目授权，只提供必要材料。",
              "Sessions and files are stored locally by default. Cloud model providers receive the content included in requests. Confirm permission and share only what the project needs.",
            )}
          </p>
          <p>
            {t(
              "此次只提供重写的匿名情境、角色任务、方法摘要和复盘上下文。未上传客户原件。",
              "The run used a rewritten anonymous scenario, role prompts, method summaries and review context. No original client files were uploaded.",
            )}{" "}
            <a href={PRIVACY_URL}>{t("隐私政策", "Privacy policy")}</a> ·{" "}
            <a href={DPA_URL}>DPA</a>
          </p>
        </details>
        <details>
          <summary>
            {t(
              "这次复盘用了多少模型资源？",
              "How much model usage did this take?",
            )}
          </summary>
          <p>
            {t(
              "DeepSeek Flash 的 33 个分开会话共返回 20,545 个 Token 的用量记录。输入 17,015 个，其中 1,920 个命中缓存，输出 3,530 个。",
              "Across 33 separate sessions, DeepSeek Flash reported 20,545 tokens. Of 17,015 input tokens, 1,920 were cached. Output totaled 3,530 tokens.",
            )}
          </p>
          <p>
            {t(
              "共尝试 34 次请求，其中一次未返回用量，未计入以上数字。实际费用以服务商账单为准。",
              "One of 34 requests had no usage receipt and is excluded. Refer to the provider invoice for the final charge.",
            )}{" "}
            <a
              href="https://api-docs.deepseek.com/zh-cn/quick_start/pricing/"
              target="_blank"
              rel="noopener"
            >
              {t("模型计价", "Model pricing")} ↗
            </a>
          </p>
        </details>
        <details>
          <summary>
            {t("哪些判断需要我来做？", "Which decisions stay with me?")}
          </summary>
          <p>
            {t(
              "由你核实原始交易、决定证据是否充分，并对建议负责。内部报告已经归档，增投建议未通过，客户未签核。",
              "You verify original transactions, assess evidence and own the final advice. The archived report carries neither investment approval nor client sign-off.",
            )}
          </p>
          <p>
            {t(
              "本次在隔离环境中用脚本编排 Gray。同一模型分角色运行，四组在互读前各自分析。公开检索、审议裁决和报告排版由外部助手协助完成。",
              "Scripts coordinated Gray in isolation. Four groups worked separately on the same model before comparing notes. An external assistant supported search, adjudication and report layout.",
            )}
          </p>
        </details>
      </div>
    </section>
  );
}

export function Footer({ state }: Props) {
  const { t } = state;
  return (
    <footer>
      <div className="wrap">
        <div>
          <Brand />
          <p>珠海解蔽科技有限公司</p>
        </div>
        <div className="legal">
          <a href={TERMS_URL}>{t("服务条款", "Terms")}</a>
          <a href={PRIVACY_URL}>{t("隐私政策", "Privacy")}</a>
          <a href={AUP_URL}>{t("使用规范", "Acceptable use")}</a>
          <a href={DPA_URL}>{t("数据处理协议", "DPA")}</a>
          <a href={USAGE_STATS_URL}>{t("使用统计", "Usage statistics")}</a>
          <a href={GITHUB_URL}>GitHub</a>
          <a href="https://beian.miit.gov.cn">粤ICP备2026174966号</a>
        </div>
      </div>
    </footer>
  );
}

export function Document({ state }: Props) {
  const { t, sheet, setSheet, reason, verdict } = state;
  const ref = useRef<HTMLDialogElement>(null);
  const original = sheet === "guide" || sheet === "brief";
  useEffect(() => {
    ref.current?.scrollTo(0, 0);
    ref.current
      ?.querySelector<HTMLButtonElement>("#close")
      ?.focus({ preventScroll: true });
  }, [sheet]);
  useEffect(() => {
    const node = ref.current!;
    node.showModal();
    return () => node.close();
  }, []);
  const close = () => {
    ref.current?.close();
    setSheet(null);
  };
  function dismiss(e: MouseEvent<HTMLDialogElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    if (
      e.target === e.currentTarget &&
      (e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom)
    )
      close();
  }
  return (
    <dialog
      id="memo"
      ref={ref}
      onCancel={close}
      onClick={dismiss}
      aria-labelledby="docTitle"
    >
      <div className="dochead">
        <span className="code">
          LUDUS　 /　 {original ? "D-01" : t("项目复盘 01", "CASE 01")}
        </span>
        <button id="close" aria-label={t("关闭", "Close")} onClick={close}>
          ×
        </button>
      </div>
      <article>
        {typeof sheet === "number" ? (
          <Role id={sheet} state={state} />
        ) : !original ? (
          <CaseMemo state={state} />
        ) : (
          <>
            <div className="sectionline">
              {t(
                "虚拟案例 · 供顾问复核",
                "Illustrative case \u00b7 For review",
              )}
            </div>
            <h2 id="docTitle">
              {sheet === "guide"
                ? t(
                    "大客户试点 · 访谈提纲",
                    "Enterprise pilot · Interview guide",
                  )
                : t("要不要转向大客户市场？", "Should we move upmarket?")}
            </h2>
            <section id="brief" hidden={sheet !== "brief"}>
              <h3 className="verdict">{verdict}</h3>
              <p className="reason">{reason}</p>
              <h4>{t("支持证据与反例", "Evidence and counterevidence")}</h4>
              <p>
                {t(
                  "E-12　案例基准中，大客户年合同金额高出 218%。单笔收入增加，实际获客成本和利润仍待核对。",
                  "E-12\u3000The benchmark shows a 218% increase in annual contract value. Actual acquisition cost and margin remain unknown.",
                )}
              </p>
              <p>
                {t(
                  "E-18　另一笔订单的销售周期比 90 天基准长 42 天。若这笔订单具有代表性，132 天的周期将超过 117 天的临界点。",
                  "E-18　A comparable deal took 42 days longer than the 90-day baseline. If representative, a 132-day cycle would exceed the 117-day threshold.",
                )}
              </p>
              <h4>{t("签字前要确认的事", "Before sign-off")}</h4>
              <p>
                {t(
                  "核对过去五笔大客户交易的签约与回款日期，测算等待期间的现金消耗，再由负责人决定是否启动试点。",
                  "Compare signature and payment dates for the last five enterprise deals. Estimate cash burn while waiting for payment. The decision to pilot belongs to the client.",
                )}
              </p>
            </section>
            <section id="interview" hidden={sheet !== "guide"}>
              <h4>{t("销售负责人", "Sales lead")}</h4>
              <p>
                {t(
                  "挑最近五笔大客户交易，逐笔记录初次接洽、进入采购、合同签署的日期。哪一个环节最容易拖延？",
                  "For the last five enterprise deals, document first contact, procurement and signature dates. Where did delays occur?",
                )}
              </p>
              <h4>{t("财务负责人", "Finance lead")}</h4>
              <p>
                {t(
                  "逐笔对照开票、约定付款和实际到账日期。哪些账款逾期？客户是否接受首付款？",
                  "For each deal, compare invoice dates, due dates and actual receipts. Which payments were late? Would clients accept deposits?",
                )}
              </p>
              <h4>{t("客户成功负责人", "Customer success lead")}</h4>
              <p>
                {t(
                  "大客户试点需要调走多少人？现有中小客户的支持与续约会受到什么影响？",
                  "How many people would the pilot need? Which existing support and renewal commitments might be affected?",
                )}
              </p>
            </section>
            <p className="notice">
              {t(
                "D-01 为虚拟演示案例，117 天为预设临界点。示例文字预先编写，未调用 AI。",
                "Based on the Ludus D-01 demo. The 117-day threshold is illustrative. The text is prewritten and no AI model is called.",
              )}
            </p>
            <button id="print" onClick={() => window.print()}>
              {t("打印或存为 PDF", "Print or save PDF")} <Arrow />
            </button>
          </>
        )}
      </article>
    </dialog>
  );
}
