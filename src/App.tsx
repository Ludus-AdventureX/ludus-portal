import { Nav } from "./components/Nav";
import { SubNav } from "./components/SubNav";
import { Hero } from "./components/Hero";
import { Ontology } from "./components/Ontology";
import { DecisionOperations } from "./components/DecisionOperations";
import { HowItWorks } from "./components/HowItWorks";
import { DecisionContext } from "./components/DecisionContext";
import { AgentTeam } from "./components/AgentTeam";
import { Lineage } from "./components/Lineage";
import { Challenge } from "./components/Challenge";
import { Simulation } from "./components/Simulation";
import { Signoff } from "./components/Signoff";
import { Record } from "./components/Record";
import { Pricing } from "./components/Pricing";
import { Closing } from "./components/Closing";
import { TickNav } from "./components/TickNav";

export default function App() {
  return (
    <>
      <Nav />
      <TickNav />
      <main id="main">
        {/* wrapper = the nav's own height, so its sticky top-0 never
            engages — identical to the reference foundryNav mechanism */}
        <div>
          <SubNav />
        </div>
        <Hero />
        <Ontology />
        <DecisionOperations />
        <HowItWorks />
        <DecisionContext />
        <AgentTeam />
        <Lineage />
        <Challenge />
        <Simulation />
        <Signoff />
        <Record />
        <Pricing />
      </main>
      <Closing />
    </>
  );
}
