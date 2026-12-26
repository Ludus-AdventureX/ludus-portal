import { useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow } from "./Hero";
import type { CaseState, Translate } from "../useCase";

declare global {
  interface Window {
    __offlineShowcase?: Record<string, string>;
  }
}
export const src = (name: string) =>
  window.__offlineShowcase?.[name] || "/showcase/" + name;
type Props = { state: CaseState };

function Viewer({
  t,
  close,
  children,
  title,
  move,
  hideZoom = false,
}: {
  t: Translate;
  close: () => void;
  children: ReactNode;
  title: string;
  move?: (n: number) => void;
  hideZoom?: boolean;
}) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    const dialog = viewer.current!;
    const previous = document.activeElement as HTMLElement | null;
    dialog.showModal();
    return () => {
      dialog.close();
      previous?.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    viewer.current
      ?.querySelector(".reading")
      ?.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [title]);
  return (
    <dialog
      ref={viewer}
      className="viewer"
      aria-label={title}
      onCancel={close}
      onKeyDown={(e) => {
        if (!move || zoom) return;
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      onClick={(e) => {
        if (e.target === viewer.current) close();
      }}
    >
      <div className="viewtop">
        <strong>{title}</strong>
        {move && (
          <>
            <button
              aria-label={t("上一页", "Previous page")}
              onClick={() => move(-1)}
            >
              ←
            </button>
            <button
              aria-label={t("下一页", "Next page")}
              onClick={() => move(1)}
            >
              →
            </button>
          </>
        )}
        {!hideZoom && (
          <button
            className="mag"
            title={t("切换放大", "Toggle zoom")}
            aria-pressed={zoom}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? "−" : "+"}
          </button>
        )}
        <button
          aria-label={t("关闭", "Close")}
          className="dismiss"
          onClick={close}
        >
          ×
        </button>
      </div>
      <div className={"reading" + (zoom ? " zoom" : "")}>{children}</div>
    </dialog>
  );
}
const stamp = (n: number) => "0" + (n + 1);

export function Desktop({
  state: { t, chapter: at, setChapter: choose },
}: Props) {
  const [modal, set] = useState<"still" | "reader" | null>(null);
  const frames = [
    [
      "case-question.webp",
      t("界定问题", "Frame the question"),
      t(
        "团队想把硬件卖到海外。假如熟客先为配套服务付了钱，这笔收入能证明当地客户愿意买硬件吗？",
        "Would a service fee from an existing customer establish demand for hardware in a new market?",
      ),
    ],
    [
      "research.webp",
      t("四路独立调研", "Four inquiries"),
      t(
        "谁在用，谁能买，试用说明什么，钱从哪来？四组先独立作答，第二轮结束后再互读。",
        "Four groups examine users, procurement, trials and revenue separately. They compare notes after round two.",
      ),
    ],
    [
      "council.webp",
      t("两轮交叉审议", "Two challenges"),
      t(
        "即使同一位客户付过服务费，又问了硬件价格，谁能证明这笔采购已经获批？",
        "Even if the same customer pays for a service and asks for a hardware quote, who can show that a purchase was approved?",
      ),
    ],
    [
      "case-evidence.webp",
      t("证据审计", "Evidence audit"),
      t(
        "五条材料中，三条只作方法参考，一条不适用。剩下的匿名简报没有附上订单，增投建议未通过检查。",
        "Three public sources inform the method. One is out of scope. The anonymized brief contains no orders.",
      ),
    ],
    [
      "memo.webp",
      t("交付限制报告", "Deliver the report"),
      t(
        "查不到付款，也可能是账期未到。报告保留「成交未知」，列出合同、验收和应付日期等核查项。",
        "Payment may still be due. The report leaves the sale unconfirmed and lists contracts, acceptance records and due dates to check.",
      ),
    ],
  ];
  const readerSection = [4, 0, 1, 2, 3][at];
  const readerName = [
    t("运行记录", "Run log"),
    t("四组原文", "Group notes"),
    t("两轮审议原文", "Both debates"),
    t("来源与适用范围", "Source notes"),
    t("25 项终检", "25 checks"),
  ][at];
  const move = (step: number) =>
    choose((x) => (x + step + frames.length) % frames.length);
  const [file, label, description] = frames[at];
  return (
    <section id="desktop" className="desktop-section">
      <div className="wrap">
        <div className="deskintro">
          <div>
            <div className="legend">
              {t("02　 /　 Gray 分析复盘", "02　 /　 Inside Gray")}
            </div>
            <h2>
              {t("同一位客户，也不够吗？", "Even if it’s the same buyer?")}
            </h2>
          </div>
          <p>
            {t(
              "第一轮，双方发现服务客户和硬件买家可能是两群人。第二轮，假设付过服务费的客户也来问硬件价格。这就值得追加投入吗？",
              "First, the reviewers ask whether the service customer and the hardware buyer overlap. Then they grant the strongest assumption. If it is the same buyer, is that enough to invest more?",
            )}
          </p>
        </div>
        <div className="deskgrid">
          <div className="frames">
            <div
              className="framechoices"
              role="group"
              aria-label={t("分析步骤", "Analysis steps")}
            >
              {frames.map(([f, item, copy], i) => (
                <button
                  key={f}
                  className="framechoice"
                  aria-pressed={i === at}
                  aria-controls="capture"
                  onClick={() => {
                    choose(i);
                    const preview = document.getElementById("capture");
                    if (
                      preview &&
                      innerWidth <= 815 &&
                      preview.getBoundingClientRect().top < 0
                    ) {
                      preview.scrollIntoView({
                        block: "start",
                        behavior: matchMedia("(prefers-reduced-motion: reduce)")
                          .matches
                          ? "instant"
                          : "smooth",
                      });
                    }
                  }}
                >
                  <span>
                    <code>{stamp(i)}</code>
                    <strong>{item}</strong>
                  </span>
                  {i === at && <span className="framecopy">{copy}</span>}
                </button>
              ))}
            </div>
          </div>
          <div id="capture">
            <button
              className="capture"
              onClick={() => set("still")}
              aria-label={t("放大查看图文", "Enlarge image")}
            >
              <img
                key={file}
                src={src(file)}
                width="1280"
                height="800"
                loading="lazy"
                alt={description}
              />
            </button>
            <div className="shotnote">
              <button className="openreader" onClick={() => set("reader")}>
                {t("读", "Read ")}
                {readerName}
                <Arrow up />
              </button>
              <button onClick={() => set("still")}>
                {t("放大", "Enlarge")}
                <Arrow up />
              </button>
            </div>
          </div>
        </div>
        <div className="recordnotes">
          <p>
            {t(
              "案例已脱敏，图文依据 Gray 调研与审议记录整理。报告为本次复盘的交付原件。",
              "Anonymized case notes drawn from the Gray research and review records. The report is the delivered file.",
            )}
          </p>
          <a href={src("Gray-reader.html")} download="Gray-reader.html">
            {t("保存审计摘录", "Save audit reader (ZH)")} <Arrow />
          </a>
        </div>
        <details className="prior">
          <summary>
            {t(
              "另看同一案例的简报修订过程",
              "Also explore the brief revision",
            )}{" "}
          </summary>
          <p>
            {t(
              "在另一次独立复盘中，顾问用六轮对话修订初稿。这里保留当时的两稿，供对照本次 Gray 复核的结论。",
              "A separate six-turn Desktop session shows the consultant editing an early draft. Compare those drafts with the Gray review above.",
            )}
          </p>
          <div>
            <a href={src("Session-01.txt")} download="Ludus-Session-01.txt">
              {t("对话", "Transcript")}
            </a>
            <a href={src("Review-V1.html")} download="Ludus-Review-V1.html">
              V1　{t("初稿", "Draft")}
            </a>
            <a href={src("Review-V2.html")} download="Ludus-Review-V2.html">
              V2　{t("修订稿", "Revision")}
            </a>
          </div>
        </details>
      </div>
      {modal === "reader" && (
        <AuditViewer
          t={t}
          title={readerName}
          page={readerSection}
          close={() => set(null)}
        />
      )}
      {modal === "still" && (
        <Viewer
          title={stamp(at) + "　" + label}
          t={t}
          move={move}
          close={() => set(null)}
        >
          <img src={src(file)} alt={description} />
        </Viewer>
      )}
    </section>
  );
}

function AuditViewer({
  t,
  title,
  page,
  close,
}: {
  t: Translate;
  title: string;
  page: number;
  close: () => void;
}) {
  return (
    <Viewer
      hideZoom
      title={t("Gray　/　审计摘录", "Gray　/　Audit reader · ZH")}
      t={t}
      close={close}
    >
      <iframe
        title={title}
        src={src("Gray-reader.html") + "#" + page}
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
        referrerPolicy="no-referrer"
      />
    </Viewer>
  );
}
export function Samples({ state: { t } }: Props) {
  const [page, setPage] = useState(0);
  const [audit, showAudit] = useState(false);
  const [open, setOpen] = useState(false);
  const [checked, check] = useState<
    "idle" | "busy" | "match" | "fail" | "unsupported"
  >("idle");
  const pages = [
    t("决策复核", "Decision"),
    t("交叉审议", "Debate"),
    t("证据索引", "Sources"),
  ];
  const move = (d: number) => setPage((i) => (i + 3 + d) % 3);
  const file = src("brief" + (page + 1) + ".webp");
  async function verify() {
    check("busy");
    try {
      const [pdf, record] = await Promise.all(
        ["Gray-01.pdf", "Gray-records.json"].map(async (name) => {
          const r = await fetch(src(name));
          if (!r.ok) throw Error();
          return r;
        }),
      );
      const expected = (await record.json()).report_sha256;
      const hash = await crypto.subtle.digest(
        "SHA-256",
        await pdf.arrayBuffer(),
      );
      const actual = Array.from(new Uint8Array(hash), (v) =>
        v.toString(16).padStart(2, "0"),
      ).join("");
      check(actual === expected ? "match" : "fail");
    } catch {
      check("unsupported");
    }
  }
  return (
    <section className="wrap samples" id="samples">
      <div className="caseintro">
        <div className="legend">
          {t("03　 /　 内部交付", "03　 /　 Internal review")}
        </div>
        <h2>
          {t("报告已交付。", "Report delivered.")}
          <br />
          {t("增投依据仍不足。", "Investment unresolved.")}
        </h2>
        <p>
          <button className="readchecks" onClick={() => showAudit(true)}>
            {t("25 项终检", "25 final checks")}
          </button>
          {t(
            "中，信息充分性和证据支撑度未通过。Gray 对增投建议弃权。顾问拿到一份三页报告，能说清已知事实、分歧和待核实的问题。",
            " covered the report. Two failed on information sufficiency and supporting evidence. Gray abstained on further investment. Three pages document what is known, disputed and still open.",
          )}
        </p>
        {audit && (
          <AuditViewer
            t={t}
            title={t("25 项终检", "25 checks")}
            page={3}
            close={() => showAudit(false)}
          />
        )}
        <div className="files">
          <a href={src("Gray-01.pdf")} download="Gray-01.pdf">
            <span>{t("硬件出海 · 限制报告", "Market entry review")}</span>
            <small>{t("3 页　/　PDF", "3 pp · ZH　/　PDF")}</small>
            <Arrow />
          </a>
        </div>
        <div className="nativefiles">
          <a href={src("Gray-records.json")} download="Gray-records.json">
            {t("运行记录", "Run log")} · JSON <Arrow />
          </a>
          <button
            onClick={verify}
            disabled={checked === "busy"}
            aria-live="polite"
          >
            {
              {
                idle: t("校验报告原件", "Verify report"),
                busy: t("校验中…", "Checking…"),
                match: t("✓ 与归档一致", "✓ File matches"),
                fail: t("文件不匹配", "Mismatch"),
                unsupported: t("暂无法校验", "Unavailable"),
              }[checked]
            }
          </button>
        </div>
        {checked === "match" && (
          <small className="verified">
            {t(
              "PDF 的 SHA-256 与随附记录一致。仅核对文件内容。",
              "PDF SHA-256 matches the log. This checks file integrity only.",
            )}
          </small>
        )}
        <div className="quick">
          {pages.map((label, i) => (
            <button
              key={i}
              onClick={() => {
                setPage(i);
                setOpen(true);
              }}
            >
              {label}
              <Arrow up />
            </button>
          ))}
        </div>
      </div>
      <figure className="pages">
        <button
          className="pagephoto"
          onClick={() => setOpen(true)}
          aria-label={t("放大样例", "Enlarge sample")}
        >
          <img
            key={file}
            src={file}
            width="1680"
            height="1050"
            alt={pages[page]}
            loading="lazy"
          />
        </button>
        <figcaption>
          <code>{stamp(page)} / 03</code>
          <span aria-live="polite">{pages[page]}</span>
          <button
            aria-label={t("上一页", "Previous page")}
            onClick={() => move(-1)}
          >
            ←
          </button>
          <button aria-label={t("下一页", "Next page")} onClick={() => move(1)}>
            →
          </button>
        </figcaption>
      </figure>
      {open && (
        <Viewer
          t={t}
          close={() => setOpen(false)}
          title={stamp(page) + " / 03　" + pages[page]}
          move={move}
        >
          <img src={file} alt={pages[page]} />
        </Viewer>
      )}
    </section>
  );
}
