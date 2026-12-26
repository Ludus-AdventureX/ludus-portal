import { Header, Hero } from "./components/Hero";
import {
  CaseStudy,
  Teams,
  Pricing,
  Practice,
  Footer,
  Document,
} from "./components/Workspace";
import { useCase } from "./useCase";
import "./portal.css";
import "./craft.css";
import "./hardware.css";
import "./study.css";
import "./gray.css";
import { Hardware } from "./components/Hardware";
import { Desktop, Samples } from "./components/Showcase";

export default function App() {
  const state = useCase();
  return (
    <div id="top">
      <Header state={state} />
      <main id="main">
        <Hero state={state} />
        <Hardware state={state} />
        <Desktop state={state} />
        <Samples state={state} />
        <Teams state={state} />
        <section className="wrap secondary" aria-label="D-01">
          <details id="othercase">
            <summary>
              <span>
                D-01 &nbsp; / &nbsp;{" "}
                {state.t("另一个模拟案例", "Separate simulation")}
              </span>
              {state.t("试试销售周期推演", "Explore the sales cycle")}
            </summary>
            <CaseStudy state={state} />
          </details>
        </section>
        <Practice state={state} />
        <Pricing state={state} />
      </main>
      <Footer state={state} />
      {state.sheet !== null && <Document state={state} />}
    </div>
  );
}
