import { useState } from "react";
import { Arrow } from "./Hero";
import type { CaseState, Translate } from "../useCase";

export function research(t: Translate) {
  return [
    [
      t("用户需求", "Users"),
      t("谁会用这款硬件？", "Who would use the hardware?"),
      t(
        "从一项具体任务出发，比较客户现在使用的替代方案。",
        "Start with one job and compare how prospective users get it done today.",
      ),
      t(
        "能指出使用场景，仍需验证购买意愿。",
        "A plausible use case still needs a buyer.",
      ),
      t(
        "让潜在用户当场完成任务，记录在哪一步放弃。",
        "Ask someone to complete the task. Record where they stop.",
      ),
    ],
    [
      t("采购路径", "Buying"),
      t("谁有权批准采购？", "Who can authorize a purchase?"),
      t(
        "把引荐人、实际使用者和掌握预算的人分开。",
        "Separate the person offering an introduction from the user and the budget holder.",
      ),
      t(
        "同意见面说明渠道可达，采购预算仍待确认。",
        "A meeting demonstrates access. The budget is still unconfirmed.",
      ),
      t(
        "提出一份具体报价，问清由谁审批、由谁付款。",
        "Present a quote. Ask who approves it and who pays.",
      ),
    ],
    [
      t("现场试用", "Trials"),
      t("拜访能带回什么证据？", "What should a visit establish?"),
      t(
        "对比受邀和自行报名的试用者，查看任务完成情况和报价反馈。",
        "Compare invited participants and volunteers on tasks completed and reactions to a quote.",
      ),
      t(
        "有兴趣的人更愿意参加试用。询价也可能只是在比价。",
        "Volunteers may already be interested. A prospective customer asking for a quote may just be comparing prices.",
      ),
      t(
        "把试用、询价、拒绝原因和付款分别记录。",
        "Keep trials, quotes, objections and payments separate.",
      ),
    ],
    [
      t("收入归属", "Revenue"),
      t("第一笔收入可能来自哪里？", "Where might the first revenue come from?"),
      t(
        "一项服务可以利用现有渠道，触达另一群有需求的客户。",
        "An existing channel could reach a different group of customers for a related service.",
      ),
      t(
        "服务收费是一项独立机会，能说明的范围也仅限于此。",
        "Service revenue can support the case for the service itself.",
      ),
      t(
        "核对付款人和购买标的，再决定这笔收入归入哪项业务。",
        "Check the payer and the purchase before assigning revenue to either business.",
      ),
    ],
    [
      t("反方审查", "Challenge"),
      t("如果第一笔钱来自另一群客户呢？", "What if a different customer pays?"),
      t(
        "先假设服务已经收到钱，再问这份凭据能否证明当地客户购买了硬件。",
        "Suppose someone pays for the service. Would that receipt show a local hardware sale?",
      ),
      t(
        "即便是同一个人，询价也不能证明采购获批。",
        "Even the same buyer asking for a price leaves approval uncertain.",
      ),
      t(
        "对照购买标的、预算审批与订单。",
        "Compare the purchase item, budget approval and order.",
      ),
    ],
    [
      t("安全锚", "Safety check"),
      t("没有付款，等于没有成交吗？", "Does a missing payment mean no sale?"),
      t(
        "检查另一种解释。双方可能已签约或交货，款项尚未到期。",
        "Consider another explanation. An agreed payment might fall due after delivery.",
      ),
      t(
        "简报缺少合同、验收记录和付款条款。成交状态未知。",
        "The brief omits the contract, acceptance records and payment terms. A sale remains unconfirmed.",
      ),
      t(
        "核对合同、验收单和应付日期，再判断是否逾期。",
        "Check the contract, acceptance and due dates before calling a payment late.",
      ),
    ],
    [
      t("战略综合", "Synthesis"),
      t("下一步值得投多少？", "What commitment is justified?"),
      t(
        "把几条路径放在一起，区分短期收入机会和需要继续验证的硬件需求。",
        "Compare near-term service revenue with the evidence needed for hardware demand.",
      ),
      t(
        "证据不足，Gray 对追加投入的建议弃权。",
        "Evidence is insufficient. Gray abstains on additional investment.",
      ),
      t(
        "核查订单和付款条件。即使有一笔成交，还需了解复购和履约成本。",
        "Verify orders and terms. Even one sale would leave repeat demand and fulfillment costs unknown.",
      ),
    ],
  ];
}
export const identity = (t: Translate) =>
  t("脱敏项目复盘", "Anonymized case study");
export function Role({ id, state }: { id: number; state: CaseState }) {
  const { t, setSheet } = state;
  const [name, question, ...notes] = research(t)[id];
  return (
    <>
      <div className="sectionline">
        {identity(t)}　/　{name}
      </div>
      <h2 id="docTitle">{question}</h2>
      {[
        t("核查内容", "What to check"),
        t("判断边界", "Limits of the evidence"),
        t("跟进行动", "Next action"),
      ].map((label, i) => (
        <section key={i}>
          <h4>{label}</h4>
          <p>{notes[i]}</p>
        </section>
      ))}
      <button
        className="jump nextrole"
        onClick={() => setSheet(id === 4 ? "memo" : 4)}
      >
        {id === 4
          ? t("阅读复核结论", "Read the finding")
          : t("查看反方审查", "See the challenge")}{" "}
        <Arrow />
      </button>
      <a
        className="jump roleplay"
        href="#desktop"
        onClick={() => {
          state.setChapter([1, 1, 1, 1, 2, 3, 4][id]);
          setSheet(null);
        }}
      >
        {t("查看分析过程", "See related steps")}
        <Arrow />
      </a>
    </>
  );
}

export function CaseMemo({ state }: { state: CaseState }) {
  const { sheet, t } = state;
  const field = sheet === "field";
  const sections = field
    ? [
        [
          t("看一次试用", "Observe a trial"),
          t(
            "请对方用产品完成一项真实任务。记录在哪里停下、是否需要帮助，以及原来怎么完成这项任务。",
            "Ask someone to complete a real task with the product. Note what gets in the way, where they need help and what they use today.",
          ),
        ],
        [
          t("拿到报价反馈", "Test a quote"),
          t(
            "给出具体报价，追问由谁采购、谁能批准，下一步需要什么手续。把询价与实际付款分栏记录。",
            "Present a specific price and ask who buys, who approves and what comes next. Log inquiries and payments separately.",
          ),
        ],
        [
          t("主动找反例", "Look for reasons to decline"),
          t(
            "什么情况下会放弃采购？记录客户选择的替代方案，保留不支持当前判断的证据。",
            "When would the customer decline? Record alternatives and preserve evidence that challenges the recommendation.",
          ),
        ],
      ]
    : [
        [
          t("初步方案", "Initial proposal"),
          t(
            "通过现有渠道尝试获得服务收入，同时在目标市场开展硬件试用。",
            "Pursue an early service sale through existing channels while arranging local hardware trials.",
          ),
        ],
        [
          t("反方意见", "Challenge"),
          t(
            "两类客户是否重合尚未核实。即使是同一个人，服务收费也不足以证明硬件采购获批。",
            "The buyer overlap is unknown. Even if they coincide, a service fee cannot establish approval for a hardware purchase.",
          ),
        ],
        [
          t("复核结论", "Review finding"),
          t(
            "服务费和硬件询价不足以支持追加投入。没有付款凭据，也可能是账期未到。成交状态保留为未知，待核对合同、验收和应付日期。",
            "A service fee and a hardware inquiry do not establish a case for additional investment. Payment may still be due. The sale is unconfirmed pending the contract, acceptance and payment terms.",
          ),
        ],
      ];
  return (
    <>
      <div className="sectionline">
        {identity(t)}　/　{t("海外市场验证", "Market entry")}
      </div>
      <h2 id="docTitle">
        {field
          ? t("现场试用", "Trials")
          : t(
              "服务能收费，硬件就卖得动吗？",
              "Does a service sale prove hardware demand?",
            )}
      </h2>
      {sections.map(([title, text]) => (
        <section key={title}>
          <h4>{title}</h4>
          <p>{text}</p>
        </section>
      ))}
      <p className="notice">
        {t(
          "本页为脱敏重跑的导读，仅供内部审阅。未核实客户实际交易与后续经营结果。",
          "Guide to an anonymized rerun for internal review. Actual purchases and subsequent outcomes remain unverified.",
        )}
      </p>
      <button id="print" onClick={() => window.print()}>
        {t("打印或另存 PDF", "Print or save PDF")}
        <Arrow />
      </button>
    </>
  );
}

export function Hardware({ state }: { state: CaseState }) {
  const { t, zh, setSheet, proof, setProof } = state;
  const [expanded, setExpanded] = useState(false);
  const items = [
    [
      t("服务收费", "Service fee"),
      t("单独记账", "Track separately"),
      t(
        "服务可能先带来现金。但付款人买的是服务，这笔收入只能用于评估服务业务。",
        "A service could generate cash first. That payment tells us what a customer would pay for the service itself.",
      ),
    ],
    [
      t("试用与询价", "Trial or quote"),
      t("继续跟进", "Follow up"),
      t(
        "客户完成了哪项任务？听到报价后，愿意推进采购吗？把反馈和拒绝理由留给下一轮访谈。",
        "Which task did the prospect finish? After seeing a price, would they start procurement? Keep their response and any objections for the next visit.",
      ),
    ],
    [
      t("未见付款", "No receipt"),
      t("成交未知", "Sale unknown"),
      t(
        "也许还没签约，也许已经交付、尚未到账。先核对合同和验收记录，查清付款日到了没有。",
        "There may be no contract, or goods may have shipped on credit. Check the agreement, acceptance and due date.",
      ),
    ],
  ];
  return (
    <section id="example" className="wrap spread hardware">
      <div className="left">
        <div className="legend">01　 /　{identity(t)}</div>
        <h2>
          {zh ? (
            <>
              服务能收费，
              <br />
              硬件就卖得动吗？
            </>
          ) : (
            <>
              A service sells.
              <br />
              Will the hardware?
            </>
          )}
        </h2>
        <p>
          {t(
            "一家硬件团队准备进入海外市场。最有希望先带来收入的，却是另一群客户购买的服务。什么证据值得团队继续投入？",
            "A hardware team was exploring a new market. The first revenue might come from a service sold to different customers. What would justify investing further?",
          )}
        </p>
        <button className="jump read" onClick={() => setSheet("memo")}>
          {t("阅读决策简报", "Read the brief")}
          <Arrow />
        </button>
      </div>
      <div className="right evidence" id="evidence">
        <div className="legend">
          {t("这条证据能说明什么？", "What can this evidence establish?")}
        </div>
        <div
          className="switchproof"
          role="group"
          aria-label={t("证据类型", "Evidence type")}
        >
          {items.map(([label], i) => (
            <button
              key={i}
              aria-pressed={proof === i}
              onClick={() => setProof(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="finding" aria-live="polite" key={proof}>
          <h3>{items[proof][1]}</h3>
          <p>{items[proof][2]}</p>
        </div>
        <a
          className="jump"
          href="#desktop"
          onClick={() => state.setChapter([2, 3, 4][proof])}
        >
          {
            [
              t("看反方如何追问", "See the challenge"),
              t("看证据如何筛选", "See how sources were screened"),
              t("查看报告结论", "See the finding"),
            ][proof]
          }
          <Arrow />
        </a>
      </div>
      <div className="notesline">
        <button
          aria-expanded={expanded}
          aria-controls="auditnote"
          onClick={() => setExpanded((v) => !v)}
        >
          {t("项目依据与展示范围", "Case sources and scope")}
          <span>{expanded ? "−" : "+"}</span>
        </button>
        <p id="auditnote" hidden={!expanded}>
          {t(
            "以历史项目重写匿名简报，隐去身份、地区、产品及交易条件。以上三种情形用于核查推论，未证实发生。公开检索限于研究方法与反例，未调取客户原件或进行新访谈。架构图与分步图文来自本次复盘，浏览时不会调用模型。",
            "The brief strips identifying details, locations, products and terms from a past case. The three scenarios are hypothetical. Public searches covered methods and counterexamples. No client originals or fresh interviews were used. The diagram and illustrated steps show saved results without running the model.",
          )}
        </p>
      </div>
    </section>
  );
}
