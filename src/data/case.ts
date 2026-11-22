/**
 * The Enterprise Pivot decision case.
 * Content truth: ludus-gui demo data (demoCase.ts / evidence.ts / conversation.ts).
 * IDs (D-01, E-12, C-07, S-04…) are the site's mono metadata grammar.
 */

export const GITHUB_URL = "https://github.com/Ludus-AdventureX/Ludus";

/** Account service (registration, seats, plans). */
export const ACCOUNT_URL = "https://auth.getludus.cloud/account/";
export const TERMS_URL = "https://auth.getludus.cloud/account/terms";
export const PRIVACY_URL = "https://auth.getludus.cloud/account/privacy";
export const AUP_URL = "https://auth.getludus.cloud/account/aup";
export const DPA_URL = "https://auth.getludus.cloud/account/dpa";
export const USAGE_STATS_URL = "https://auth.getludus.cloud/account/usage-stats";

export const caseMeta = {
  id: "D-01",
  title: "Enterprise Pivot",
  question: "Should we move upmarket?",
  status: "Analyzing",
};

/** The five-stage operating model — the page's structural map. */
export const flowStages = [
  {
    num: "01",
    name: "Frame",
    text: "Bring one hard question. Ludus structures what is known, assumed, and unknown.",
    href: "#context",
  },
  {
    num: "02",
    name: "Investigate",
    text: "Specialized agents gather evidence in parallel, within explicit boundaries.",
    href: "#agents",
  },
  {
    num: "03",
    name: "Challenge",
    text: "A skeptic agent attacks the thesis and surfaces contradictions.",
    href: "#challenge",
  },
  {
    num: "04",
    name: "Simulate",
    text: "Every recommendation is stress-tested to the point where it flips.",
    href: "#simulation",
  },
  {
    num: "05",
    name: "Decide",
    text: "The system stops. A human signs off.",
    href: "#signoff",
  },
] as const;

export const dossierCounts = [
  { label: "Facts", count: 4, note: "confirmed" },
  { label: "Constraints", count: 2, note: "protected" },
  { label: "Assumptions", count: 4, note: "candidate" },
  { label: "Unknowns", count: 2, note: "open" },
  { label: "Options", count: 3, note: "confirmed" },
] as const;

export const sharedContext = [
  { label: "Evidence", value: 17 },
  { label: "Facts", value: 4 },
  { label: "Assumptions", value: 4 },
  { label: "Contradictions", value: 3 },
] as const;

export interface AgentSpec {
  name: string;
  code: string;
  read: string[];
  write: string[];
  restricted: string[];
}

export const agents: AgentSpec[] = [
  {
    name: "Research",
    code: "AGENT 01",
    read: ["External sources", "Internal materials", "Decision context"],
    write: ["Evidence", "Claims"],
    restricted: ["Methodology", "Signoff"],
  },
  {
    name: "Analysis",
    code: "AGENT 02",
    read: ["Dossier", "Evidence ledger", "Benchmarks"],
    write: ["Findings", "Models"],
    restricted: ["Dossier writes", "Signoff"],
  },
  {
    name: "Skeptic",
    code: "AGENT 04",
    read: ["Claims", "Assumptions", "Models"],
    write: ["Contradictions", "Dissent"],
    restricted: ["Recommendation", "Signoff"],
  },
  {
    name: "Operator",
    code: "AGENT 05",
    read: ["Findings", "Options", "Scenarios"],
    write: ["Stress tests", "Operational checks"],
    restricted: ["Final wording", "Signoff"],
  },
  {
    name: "Growth",
    code: "AGENT 06",
    read: ["Findings", "Contradictions"],
    write: ["Growth hypotheses", "Synthesis inputs"],
    restricted: ["Final wording", "Signoff"],
  },
  {
    name: "Finance",
    code: "AGENT 03",
    read: ["Dossier", "Runway model", "Benchmarks"],
    write: ["CAC · cycle stress", "Financial models"],
    restricted: ["Dossier writes", "Signoff"],
  },
];

export const challenges = [
  {
    id: "01",
    label: "Runway",
    text: "Sales cycle may exceed the current runway model.",
  },
  {
    id: "02",
    label: "CAC",
    text: "Enterprise CAC assumption depends on one benchmark.",
  },
  {
    id: "03",
    label: "Segment",
    text: "SMB decline has not been stress-tested.",
  },
] as const;

export const fragileConditions = [
  { label: "Sales cycle", current: "90d", flip: "117d" },
  { label: "CAC payback", current: "11mo", flip: "16mo" },
  { label: "Enterprise retention", current: "92%", flip: "86%" },
] as const;

export const simulation = {
  variable: "Sales cycle",
  unit: "days",
  current: 90,
  flipPoint: 117,
  min: 60,
  max: 180,
  baseVerdict: "Pilot Enterprise",
  flippedVerdict: "Stay SMB-first",
  conditionId: "S-04",
};

export const decisionDraft = {
  title: "Decision — awaiting human signoff",
  status: "Human action required",
  verdict: "Pilot Enterprise",
  conditions: [
    "Sales cycle ≤ 120 days",
    "CAC payback ≤ 14 months",
    "SMB revenue decline ≤ 20%",
  ],
  exitCriteria:
    "Pause Enterprise expansion if sales cycle exceeds 150 days for two consecutive cohorts.",
  reviewDate: "Nov 8, 2026",
};

export const activityLedger = [
  { time: "16:41", label: "Problem framed", state: "done" },
  { time: "16:49", label: "Dossier updated", state: "done" },
  { time: "16:56", label: "17 sources reviewed", state: "done" },
  { time: "17:01", label: "3 contradictions found", state: "done" },
  { time: "17:08", label: "Pre-mortem completed", state: "done" },
  { time: "17:14", label: "Stress testing assumptions", state: "running" },
  { time: "17:15", label: "Awaiting signoff", state: "pending" },
] as const;

export const versions = [
  ["CASE", "V6"],
  ["DOSSIER", "V12"],
  ["RUN", "4"],
  ["GRAPH", "V3"],
  ["REPORT", "V2"],
] as const;

export const inspectorEvidence = {
  id: "E-12",
  title: "Enterprise ACV +218%",
  source: "SaaS Benchmark 2026",
  strength: "Strong",
  usedBy: ["Research", "Finance", "Strategy"],
  supports: ["C-07", "C-11"],
  contradictedBy: ["E-18"],
};
