# Ludus Website — Design Spec

- **Date:** 2026-08-12
- **Status:** Approved (brainstorming rounds 1–4 all approved)
- **Project:** `C:\Users\wangm\ludus-website\` (new, standalone — does not touch `ludus-gui`)

---

## 1. Goal & Audience

| Dimension | Decision |
|---|---|
| Primary goal | **Enterprise-grade credibility** — the site must read as deployable enterprise decision software |
| Audience | Founders / CEOs, strategy leads, product & growth leads, investment teams |
| Secondary | GitHub visitors from the AdventureX26 community |
| Language | **English only** |
| Reference frame | Palantir platform pages (`/platforms/foundry/`, `/platforms/aip/`) — design grammar only, never brand assets or copy |
| Product truth | `C:\Users\wangm\ludus-gui\` — all component-level design and case data derive from it |

**One-sentence design direction:** Palantir's composition grammar decides the page skeleton; the Ludus GUI decides what every component looks like; content is the real "Enterprise Pivot" decision case.

## 2. Chosen Direction — Platform Mirror

The page mirrors Palantir Foundry/AIP **structure 1:1 in type**: sticky nav → media-first hero → eyebrow'd capability sections on an asymmetric 12-col grid → one full-bleed diagram band → one dark emphasis band → CTA → footer. Sections are **capability statements**, each illustrated with real case artifacts — not a continuous scroll narrative.

Explicitly rejected: scroll-scrubbed storytelling (pin/scrub/parallax), a fixed "watch one decision execute" narrative spine, split-screen hero.

## 3. Palantir Grammar Constraints (from live-site research)

| Rule | Value |
|---|---|
| Root size | 18px base body |
| Max content width | 1440px, 12-col grid, 30px gutters, 20→30px page side padding |
| Section padding | 60px → 80px (≥560px) → **100px** (≥960px) block |
| Signature split | Section heading occupies cols 1–4, content cols 7–12 (≥960px) |
| Headlines | Weight 350–400 (never bold — size does the work), ls −0.02em, lh 1.0–1.15 |
| Hero H1 scale | 42px → 96px (≥760px) → 140px (≥1200px) |
| Section display scale | 34px → 50–72px |
| Eyebrow | 11px, uppercase, tracking-widest, `ink-3` |
| Rules | 1px hairlines everywhere; zero shadows; page chrome square |
| Hover | `all .25s ease-in-out`; underline-sweep links; invert-on-hover buttons |
| Dark band | near-black with white/gray text, used once for emphasis |
| Copy rhythm | H1 = brand noun; sub = one compressed line ≤ 12 words; links end in → |

## 4. Design Tokens

```css
--bg:      #ffffff   /* page */
--surface: #f6f6f6   /* light bands, artifact fills */
--border:  #e6e6e6   /* all 1px hairlines */
--ink:     #1a1a1a   /* text + dark band bg */
--ink-2:   #6e6e6e   /* secondary */
--ink-3:   #a6a6a6   /* tertiary, eyebrows, diagram lines */
--accent:  #1db954   /* status: complete (dots only) */
--accent-ink: #0e7a37 /* status text: complete */
--warn:    #b3541e   /* awaiting human action */
--danger:  #b3261e   /* flip / contradiction markers */
```

Dark band: bg `--ink`, text `#fff` / `#a6a6a6`, hairlines `rgba(255,255,255,.18)`.

## 5. Typography

| Role | Font (self-hosted, copied from ludus-gui) | Usage |
|---|---|---|
| DISPLAY | Spotify Mix Title (variable 100–900) | Hero 140px w350–400 ls−0.02em; section heads 50–72px |
| BODY | Spotify Mix 400/700 | 18px/1.39 base; lede 20→34px |
| SYSTEM | Spotify Mix Mono | IDs and metadata: `D-01` `AGENT 04` `16:41` `GRAPH V3` |
| EYEBROW | Spotify Mix 700 | 11px uppercase tracking-widest `ink-3` |

Files: `SpotifyMixUI-{Regular,Bold}.woff2`, `SpotifyMixUITitleVariable.woff2`, `SpotifyMixMono-Regular.woff2` → `public/fonts/`.

## 6. Page Skeleton (10 blocks)

```
01  NAV            sticky, white, hairline bottom border after scroll
02  HERO           media block ~75vh (Agent System SVG animation) + H1 grid below
03  EDITORIAL      lede statement + supporting paragraph + mono metadata row
04  DECISION CONTEXT   heading left / dossier count rows right
05  AGENT TEAM     heading left / 2×2 capability grid right, 1px dividers
06  LINEAGE BAND   full-bleed ~100vw reasoning graph + clickable Inspector
07  CHALLENGE      thesis vs. skeptic review, hairline rows
08  SIMULATION     fragile conditions, flip-point visualization, one entrance cycle
09  SIGNOFF BAND   dark band; Decision Draft artifact; all ambient motion stops
10  RECORD + CLOSE system-of-record ledger → giant-whitespace CTA → footer
```

### 01 — Nav
- Left: `LUDUS` wordmark (text, 700, tracking tight).
- Links (`ink-2`, 1px underline sweep on hover): System → §04 Decision Context, Agents → §05, Lineage → §06, Simulation → §08, Record → §10.
- Right: **Get Started** — GUI primary button (`rounded-full bg-ink px-5 py-2 text-[13px] font-bold text-white`), links to `https://github.com/Ludus-AdventureX/Ludus`.

### 02 — Hero
- Media block: white, ~75vh, contains the **Agent System diagram** (§7).
- Below, hero grid: H1 **"Ludus"** (140px DISPLAY) → sub (**36px, ink-2, max-width 650px**): *"Multi-agent decision intelligence for high-stakes choices."* → two text CTAs on hairline rules: **Get Started →** / **View on GitHub →**.
- No eyebrow above H1 (Palantir platform-hero convention).

### 03 — Editorial
- Lede (34px, cols 1–7): **"Complex decisions deserve more than one AI answer."**
- Right (cols 8–12, 18px body, ink-2): *"Ludus coordinates specialized agents to research, challenge, simulate and synthesize complex decisions — while keeping evidence traceable and the final judgment human."*
- Bottom mono metadata row on hairlines: `CASE D-01 · ENTERPRISE PIVOT` / `STATUS ANALYZING` / `RUN 4` / `GRAPH V3`.

### 04 — Decision Context
- Eyebrow `THE DECISION CONTEXT`; heading (cols 1–4): **"Every decision begins with what is known."**
- Right (cols 7–12): hairline-divided rows, GUI dossier counts (source of truth = ludus-gui demo):

| Label | Count | Status note |
|---|---|---|
| FACTS | 4 | confirmed |
| CONSTRAINTS | 2 | protected |
| ASSUMPTIONS | 4 | candidate |
| UNKNOWNS | 2 | open |
| OPTIONS | 3 | confirmed |

- Footer line (ink-2): *"AI proposes. You confirm. The dossier is frozen before analysis begins."*

### 05 — Agent Team
- Eyebrow `AGENT TEAM`; heading: **"Specialized agents. Explicit boundaries."**
- Right: 2×2 grid separated by 1px dividers (no cards): **RESEARCH / ANALYSIS / SKEPTIC / STRATEGY**, each with mono label `AGENT 01…04` + three groups:
  - READ — e.g. External sources / Internal materials / Decision context
  - WRITE — e.g. Evidence / Claims
  - RESTRICTED — e.g. Methodology / Signoff
- Footer line: *"Agents are internal work units. The decision is the top-level object."*

### 06 — Reasoning Lineage band
- Eyebrow `REASONING LINEAGE`; heading: **"Every claim keeps its evidence."**
- Full-bleed (~100vw) vertical graph, same dashed-line language as hero:

```
SOURCE            2026 SaaS Benchmark
   │ EVIDENCE     Enterprise ACV +218%        ← clickable
   │ CLAIM        Enterprise improves revenue quality
   ├─ ASSUMPTION  CAC remains acceptable
   └─ CONTRADICTION  Sales cycle +42 days
   │ CURRENT JUDGMENT  Pilot Enterprise
```

- Clicking the evidence node slides in a **GUI-faithful Inspector** (right side, 0.28s): `INSPECTOR / EVIDENCE / E-12 / Enterprise ACV +218% / SOURCE SaaS Benchmark 2026 / STRENGTH Strong / USED BY Research · Finance · Strategy / SUPPORTS C-07 · C-11 / CONTRADICTED BY E-18`.
- The site's single interactive diagram — the deliberate memory point.

### 07 — Challenge
- Eyebrow `ADVERSARIAL REVIEW`; heading: **"The system argues against itself."**
- Left: `CURRENT THESIS` + *"Move upmarket."* Right: `SKEPTIC REVIEW` + **03** contradictions found.
- Three hairline rows (mono numeral + caps label + statement):
  - `01 / RUNWAY` — Sales cycle may exceed the current runway model.
  - `02 / CAC` — Enterprise CAC assumption depends on one benchmark.
  - `03 / SEGMENT` — SMB decline has not been stress-tested.

### 08 — Simulation
- Eyebrow `CAUSAL SIMULATION`; heading: **"Every recommendation is conditional."**
- Fragile-condition rows (GUI StressTest truth): Sales cycle `90d → flip at 117d` / CAC payback `11mo → flip at 16mo` / Enterprise retention `92% → flip at 86%`.
- Visualization: giant `117` (DISPLAY ~120px) with caption `RECOMMENDATION FLIP POINT · DAYS`; below, a horizontal rule with current marker at 90 and flip marker at 117 (danger tick).
- **Entrance cycle (once):** playhead counts 90 → 96 → 104 → 112 → 117; at crossing, recommendation text flips *"Pilot Enterprise"* → *"Stay SMB-first"* and `CONDITION S-04 CROSSED` (danger, mono) appears; after ~2.4s hold, returns to 90 / *"Pilot Enterprise"* and stays static. No loop, no scrub.

### 09 — Human Signoff band (dark)
- The site's one dark band. **All ambient motion stops here** (no flowing dashes, no pulse — the only static zone).
- Eyebrow `HUMAN SIGNOFF` (gray on dark); heading (72px, white): **"System judgment ≠ human decision."**
- Centered **Decision Draft** artifact (GUI SignoffArtifact, scaled ~1.5×, light card on dark):
  - Title `Decision — awaiting human signoff`, status pill `Human action required` (warn)
  - **Pilot Enterprise** (title font)
  - `CONDITIONS`: Sales cycle ≤ 120 days / CAC payback ≤ 14 months / SMB revenue decline ≤ 20%
  - `EXIT CRITERIA`: Pause Enterprise expansion if sales cycle exceeds 150 days for two consecutive cohorts.
  - `REVIEW DATE`: Nov 8, 2026
  - Button: **Review Decision** (GUI primary)
- Side note (inspector-style): `SIGNOFF` — *"Signoff is a human action and cannot be automated."*

### 10 — Record + Close + Footer
- Eyebrow `SYSTEM OF RECORD`; heading: **"The reasoning stays with the decision."**
- Right: GUI ledger — tab strip (`CURRENT / EVIDENCE / DOSSIER / VERSIONS / SETTINGS`) + activity rows with mono timestamps and status dots (green done / black pulse running / gray pending):
  `16:41 Problem framed` · `16:49 Dossier updated` · `16:56 17 sources reviewed` · `17:01 3 contradictions found` · `17:08 Pre-mortem completed` · `17:14 Stress testing assumptions` (running) · `17:15 Awaiting signoff` (pending)
- Versions metadata: `CASE V6 · DOSSIER V12 · RUN 4 · GRAPH V3 · REPORT V2`.
- **Close:** giant whitespace; small `LUDUS` mark; huge DISPLAY line **"Start with a decision."**; composer empty state (GUI ChatComposer, scaled): placeholder *"Tell Ludus what you're working through…"* + `Attach` / `Materials →`; below: **Enter Ludus →** (primary text link → GitHub).
- **Footer:** light, hairline top; 3 link groups — PLATFORM (System, Agents, Simulation, Record) / PROJECT (GitHub, Issues, Contribute, License) / ORIGIN (AdventureX26, Contact); legal row 13px ink-3: *"© 2026 Ludus Contributors. Source available under PolyForm Noncommercial 1.0."*

## 7. Hero Agent System Diagram Spec

SVG + HTML overlay (crisp, responsive, inspectable — no canvas, no video).

**Topology (top→bottom):** `DECISION BRIEF` ("Should we move upmarket?") → fans to `RESEARCH AGENT 01` / `ANALYSIS AGENT 02` / `FINANCE AGENT 03` → converges to `SHARED CONTEXT` (mono counters: EVIDENCE 17 · FACTS 4 · ASSUMPTIONS 4 · CONTRADICTIONS 3) → fans to `SKEPTIC AGENT 04` / `STRATEGY AGENT 05` → converges to `CURRENT JUDGMENT` ("Pilot Enterprise") → `HUMAN SIGNOFF` (`Required`, warn amber).

**Node style:** system module, not card — small caps label + mono `AGENT 0X` + 1px rule + status line (`● Running` pulse, GUI `ludus-pulse` 1.4s) + mono metadata (`OUT 12 sources · 6 claims`). No avatars, no personification, no rounded card boxes.

**Edge style:** SVG path, 1–1.25px, `--ink-3`, `stroke-dasharray 5 7`, `stroke-dashoffset` animated 6–8s linear infinite (slow; perceptible only on inspection). Sparse tiny solid dots travel select paths (evidence propagation). Human-Signoff node and its inbound edge: **never animated** — amber, static terminal.

**Load sequence (once, ≤1.2s):** edges draw in → nodes fade/rise 6px → counters tick to final values.

## 8. Motion Spec (global)

| Class | Spec |
|---|---|
| Hover | `all .25s ease-in-out`; link underline sweep (out right, redraw from left) + 6px label nudge; buttons invert |
| Entrance | opacity + translateY(6px), .28s ease-out, once, IntersectionObserver |
| Ambient | dashed-line flow + status pulse only; **Signoff band fully static** |
| Banned | scroll scrub/pin/parallax, fade-up bombardment, floating/glow/gradient/particles |
| `prefers-reduced-motion` | everything frozen — diagrams render as static final state |

## 9. Tech Plan

- **Stack:** Vite 5 + React 18 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`) — mirrors ludus-gui.
- **Deps:** `react`, `react-dom`, `clsx` only. No GSAP (no scrub in Platform Mirror), no zustand.
- **Fonts:** copy 4 woff2 from `ludus-gui/public/fonts` → `public/fonts/`.
- **Structure:**

```
src/
  index.css            tokens, @font-face, keyframes, base
  App.tsx              page assembly
  data/case.ts         Enterprise Pivot case (from ludus-gui demo data)
  components/
    Nav.tsx  Hero.tsx  AgentSystem.tsx  Editorial.tsx
    DecisionContext.tsx  AgentTeam.tsx  Lineage.tsx  Challenge.tsx
    Simulation.tsx  Signoff.tsx  Record.tsx  Closing.tsx
    ui/  Eyebrow.tsx Rule.tsx CtaLink.tsx StatusDot.tsx CountUp.tsx FlowPath.tsx
```

- **QA:** `tsc -b && vite build` must pass; screenshot QA via Playwright if chromium available locally, else build-check + user review.
- **Responsive:** desktop-first (1440/1512/1728). <960px: heading/content stack, diagram type scales down, lineage graph becomes horizontal-scroll, Inspector becomes bottom drawer.

## 10. Acceptance Criteria

1. **Composition test:** with all text blurred, layout still reads "Palantir-class enterprise platform page."
2. **Identity test:** with Palantir references removed, it is unmistakably Ludus (GUI components, case data, signoff philosophy).
3. **5-second test:** hero communicates "multiple agents work on one decision" — not workflow automation.
4. **Signoff test:** the dark band clearly states the system stops before the human decision.
5. **Credibility test:** reads as deployable enterprise software, not a hackathon demo.
6. **Banned patterns:** no purple/blue gradients, glow, glassmorphism, bento card grids, robots, avatars, terminal aesthetics, feature-card rows.
7. Build passes (`tsc -b && vite build`); `prefers-reduced-motion` verified; desktop 1440/1512/1728 verified.

## 11. Non-Goals (YAGNI)

No multi-page site, no docs/blog, no i18n, no backend/forms (CTA → GitHub), no real product screenshots, no animation library, no dark theme beyond the one Signoff band, no mobile-native adaptations beyond §9 fallbacks.
