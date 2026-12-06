# Portfolio Evolution — Refined Interaction & Motion Blueprint

An implementation-ready evolution plan for Ahmed Yasin Ramzan's **Systems Monograph** portfolio. It integrates four adapted interaction patterns — restrained scroll typography, sticky 4-stage storytelling, a click-driven split Project Explorer, and CRZ-inspired curtain-reveal Capability cards paired with a synchronized Animated Beam Hub — while preserving the existing React 19, Vite 8, Tailwind CSS 4, and Motion (`motion/react`) foundation, verified case-study facts, and visual identity.

---

## User Review & Confirmed Refinement Lock

> [!IMPORTANT]
> **Revised Plan — Zero Code Modified.** All five refinement directives have been incorporated below. No source files were edited, no packages installed, and no commits made. Approve when ready to begin phased implementation.

- **Confirmed Refinement 1 (`How I Operate`)**: Natural, content-driven scroll height (zero artificial viewport padding); sticky left column stays continuously functional with active stage tracking, clickable jump links, and concise stage boundary rules.
- **Confirmed Refinement 2 (`Selected Work`)**: Every explorer preview uses strictly verified data and existing `N01`–`N04` schematics with zero fabricated claims or unmeasured estimates; `CaseStudyDrawer` stays completely intact.
- **Confirmed Refinement 3 (`Capabilities + Beam Hub`)**: Separate `selectedIndex` (persistent click/tap/keyboard selection) from `previewIndex` (temporary desktop hover preview); strict **WHAT** (Capability cards: business problems & outcomes) vs. **HOW** (Beam Hub: tools, guardrails & implementation mechanisms) separation; natural, readable proportions rather than a forced `210px` height.
- **Confirmed Refinement 4 (Visual Discipline)**: Warm Paper (`#F5F4F0`) / Obsidian Dark Ink (`#0C0E12`), Signal Vermilion (`#E6482E`) for active interaction only, and Emerald reserved strictly for genuinely verified outcomes or completion states.

---

## 1. Refined Interaction Behaviour by Section

### Chapter 01 — Hero (`#hero`, Warm Paper)
- **Existing Behaviour**: Entrance fade-up on `Better Processes. / Better Business.`, verified proof strip, direct actions, and interactive 3-step `Live Process Triage` console.
- **Refined Proposed Behaviour**:
  - Preserve the exact 2-column layout, multi-disciplinary positioning, verified proof metrics, CTAs, and `Live Process Triage` console untouched.
  - Add restrained, compositor-only scroll choreography tied to Hero exit (`useScroll({ target: heroRef, offset: ['start start', 'end start'] })`):
    - Line 1 (`Better Processes.`) shifts gently left (`0px → -16px`) and Line 2 (`Better Business.`) shifts gently right (`0px → +16px`) on desktop (`lg+`) only, keeping full readability.
    - Right-column `Live Process Triage` container applies a subtle vertical settle (`y: 0 → 14px`, `opacity: 1 → 0.9`) as the visitor transitions into `#operate`.
- **Reference Inspiration**: Restrained Scroll-Driven Typography (Reference D).
- **Expected User Benefit**: Establishes editorial motion craft immediately on scroll without interfering with reading or the above-the-fold interactive demo.
- **Implementation Complexity**: **Low**.

### Chapter 02 — How I Operate (`#operate`, Warm Paper)
- **Existing Behaviour**: Standalone `Automating As-Is` vs. `Business-First Analysis` toggle box above 3 separate principle cards.
- **Refined Proposed Behaviour**:
  - **2-Column Natural-Scroll Storytelling (Desktop `lg+`)**:
    - **Sticky Left Column (`lg:col-span-5`, `sticky top-28`)**: Remains genuinely useful throughout the section — displays the persistent heading (`Understand the Business First. Automate Second.`), an interactive 4-stage vertical progress rail (`01 Analyze → 02 Design → 03 Build → 04 Validate`) where visitors can click any stage to jump directly, and a live **Stage Decision Rule** summary card showing the active stage's core question and exit gate.
    - **Natural-Height Right Column (`lg:col-span-7`)**: Four concise, content-sized stage cards (`space-y-5`, **no artificial `min-h` spacers or cinematic blank gaps**). As each card crosses the upper reading band (`IntersectionObserver` / passive scroll threshold), the sticky left tracker updates cleanly:
      1. **`01 · Analyze` — Map the Real Operation**: Identify where manual hours, revenue leaks, or data errors originate before picking tools.
      2. **`02 · Design` — Simplify & Set Human Boundaries**: Cut redundant steps, standardize inputs, and define which high-stakes calls remain human-led.
      3. **`03 · Build` — Engineer Deterministic Systems**: Build tested workflows, software interfaces, validation rules, and deduplication.
      4. **`04 · Validate` — Verify Edge Cases & Guardrails**: Confirm automated checks, failure fallbacks, and approval gates before handoff.
    - **Folded As-Is Contrast Inside Every Stage**: Each stage card includes a clean, concise contrast row comparing **If automated as-is** (muted amber caution callout) against **Business-first method** (crisp high-contrast text), keeping the non-bragging operational contrast integrated without a separate competing toggle box.
    - Completed stages in the sticky tracker show an Emerald completion check; the active stage highlights in Signal Vermilion.
- **Reference Inspiration**: Sticky Scroll-Driven Storytelling (Reference C).
- **Expected User Benefit**: Communicates Ahmed's exact working sequence cleanly at natural reading pace without forcing visitors through inflated blank scroll zones.
- **Implementation Complexity**: **Medium**.

### Chapter 03 — Selected Work (`#systems`, Obsidian Dark Ink)
- **Existing Behaviour**: Category filter bar (`All`, `AI & RAG`, `Data Pipelines`, `Ops & CRM`) above 4 vertically stacked bento cards opening `CaseStudyDrawer`.
- **Refined Proposed Behaviour**:
  - **Click-Driven Split Project Explorer (Desktop `lg+`)**:
    - **Top Bar**: Existing heading + category filter tabs (`All`, `AI & RAG`, `Data Pipelines`, `Ops & CRM`). Filtering automatically selects the first visible study if the currently selected study is filtered out.
    - **Left Project Index (`lg:col-span-5`)**: Compact, high-contrast list of the 4 verified projects.
      - **Click / Keyboard Primary Selection**: Clicking or pressing `Enter`/`Space` on any row selects that system (`aria-selected="true"`), updating the right preview panel smoothly (`AnimatePresence mode="wait"`, `220ms`, `opacity + y: 6 → 0`).
      - **Subtle Hover Hint Only**: Hovering an inactive row highlights its border subtly and nudges its right indicator arrow without switching the preview, preventing accidental flicker while moving the cursor to the right-side CTA.
    - **Right Coordinated Preview Stage (`lg:col-span-7`)**: Built strictly from existing verified `CASE_STUDIES` and `DIAGRAM_SPECS` data — **zero fabricated metrics, integrations, or architectural claims**:
      1. **AI Prompt Builder & Internal Knowledge Assistant** → Existing 4-node schematic (`N01 Doc Ingest → N02 Vector KB → N03 needs_info Gate → N04 Schema Prompt`), status label `needs_info Gate Active`, verified proof `18 / 18 E2E Checks · 9 / 9 Code-Node Checks`, existing `plainProblem` & `howIAnalyzed`.
      2. **Comps Scout — Automated Property Underwriting** → Existing 4-node schematic (`N01 4-Source Pull → N02 Guardrail Math → N03 Wait + Approval → N04 Google Sheets`), status label `Wait + Human Approval`, verified proof `12.3% → 5.6% Error (142 Closed Sales) · 19 / 19 Tests`, existing `plainProblem` & `howIAnalyzed`.
      3. **Scraper101 — Self-Serve Commercial Deal Sourcing** → Existing 4-node schematic (`N01 React / TS UI → N02 Parallel Apify → N03 Detail + Regex → N04 USPS → Sheets`), status label `Async Polling + USPS Dedup`, verified specs `37-Node Async · Self-Serve Portal · USPS Address Match`, existing `plainProblem` & `howIAnalyzed`.
      4. **CRM & Internal Operations Suite** → Existing 4-node schematic (`N01 Lead & Ticket → N02 GHL Dedup Sync → N03 Frappe & Alerts → N04 Human Team`), status label `Deduplicated Webhooks + Human Sales`, verified operational scope `Frappe Helpdesk & Insights · Deduplicated GHL Hooks · Automated Reminders` (honest operational proof — no invented percentages), existing `plainProblem` & `howIAnalyzed`.
    - **Dual Actions on Preview Stage**: Primary **`Read Full Case Study`** (opens intact `CaseStudyDrawer` monograph with interactive `N01`–`N04` node inspector) + secondary **`Audit a Similar Process`** (pre-fills `#contact`).
- **Reference Inspiration**: Interactive Split Project Explorer (Reference B).
- **Expected User Benefit**: Lets prospective clients compare all 4 verified systems from a single focal viewport, inspect live schematics immediately, and launch deep-dive monographs intentionally without cursor misfires.
- **Implementation Complexity**: **Medium**.

### Chapter 04 — Capabilities + Synchronized Animated Beam Hub (`#stack`, Warm Paper)
- **Existing Behaviour**: Standalone 3-column SVG Animated Beam Hub linking `Workflow Orchestration`, `AI & Guardrails`, and `Data & Interfaces` to outcomes.
- **Refined Proposed Behaviour**:
  - **Strict WHAT vs. HOW Information Split (Zero Duplication)**:
    - **Top Tier — 3-Column CRZ Curtain-Reveal Capability Cards (`WHAT` I Solve & Target Outcomes)**:
      1. `01 · Business Analysis` — Operational bottlenecks, workflow leaks, human-vs-automation boundaries, and prioritized roadmaps.
      2. `02 · Workflow Automation` — Eliminating repetitive manual handoffs, duplicate CRM records, scattered status chasing, and scheduling admin.
      3. `03 · AI & Data Systems` — Grounded internal knowledge retrieval, deterministic data enrichment/underwriting guardrails, and self-serve internal tools.
      - **Resting Curtain State**: Crisp Warm Paper / White front layer (`#FFFFFF`) shows index, capability title, and a 1-sentence business problem statement.
      - **Revealed State**: Front curtain slides vertically upward (`translateY(-102%)`, `400ms`, `[0.16, 1, 0.3, 1]`) exposing the Obsidian Dark Ink (`#0C0E12`) interior with Warm Paper typography, Vermilion index, 4 concise business-outcome deliverables, and a clear selection state indicator.
    - **Bottom Tier — Synchronized Animated Beam Hub (`HOW` It Is Implemented Through Tools & Guardrails)**:
      - Displays the **implementation stack and mechanics** for the currently active capability (mapping cleanly to `STACK_GROUPS`: specific platforms/tools on the left → central Obsidian `Business Analysis & Guardrails` core → verified proof outcome on the right with Emerald accent strictly on verified evidence).
      - **Natural Proportional Sizing**: Sized cleanly to content (`py-6 sm:py-7`, responsive auto height — **no cramped forced `210px` cap**) so tool lists, SVG beam paths, and verified proof text stay effortless to read.
  - **Refined Persistent Selection vs. Temporary Hover Preview State Machine**:
    - `selectedIndex` (`0 | 1 | 2`, default `0`): Persistent user selection changed **only** by **click/tap** or keyboard **`Enter`/`Space`** on a Capability card (or on a Beam Hub discipline button).
    - `hoveredIndex` (`0 | 1 | 2 | null`, default `null`): Desktop-only temporary hover preview (`onMouseEnter` sets `hoveredIndex`; `onMouseLeave` resets it to `null`).
    - `activeBeamIndex = hoveredIndex ?? selectedIndex`: Drives the Beam Hub's active glowing beam and implementation panel. When the cursor leaves a hovered card without clicking, the Beam Hub smoothly returns to the user's persistent `selectedIndex` (visually distinguished with a subtle `"Previewing"` vs. `"Selected"` mono cue in the hub header).
    - The persistently selected card retains a crisp Signal Vermilion border cue even when another card is temporarily previewed on hover.
- **Reference Inspiration**: CRZ Studio Vertical Curtain Reveal (Reference A) synchronized with existing Animated Beam Hub.
- **Expected User Benefit**: Clients grasp **what** business problems Ahmed solves in 5 seconds via tactile service cards, then inspect **how** those solutions are engineered below without reading duplicated copy.
- **Implementation Complexity**: **Medium**.

### Chapter 05 — Operational Roots / Experience (`#background`, Warm Paper)
- **Existing Behaviour**: Portrait-free, education-free 4-role timeline (`Emlak Realty Oct–Nov 2026`, `Emlak Realty Digital Strategy`, `Zen Digitizing`, `S3DR`) with `EditorialReveal` entrances.
- **Refined Proposed Behaviour**:
  - Keep all 4 roles, factual copy, and calm editorial hierarchy untouched.
  - Add a subtle scroll-drawn `1px` vertical architectural timeline line (`useScroll` + `scaleY` on `lg+` screens) connecting roles `01 → 04` as the visitor reads down — communicating chronological progression without distracting motion.
- **Reference Inspiration**: Quiet editorial motif continuity from `ScrollWorkflowSpine`.
- **Expected User Benefit**: Reinforces visual cohesion across chapters while preserving calm trust verification.
- **Implementation Complexity**: **Low**.

### Chapter 06 — Contact & Free Process Audit (`#contact`, Warm Paper + Dark Ink Card)
- **Existing Behaviour**: Closing headline, 3 audit deliverables, 2x2 direct action buttons (`Copy Email`, `Download Profile / CV`, `LinkedIn`, `GitHub`), and Dark Ink guided 2-step audit builder with verified webhook/mailto/failure-copy handling.
- **Refined Proposed Behaviour**:
  - Add a crisp full-width editorial hairline transition and concise qualification prompt directly above Step 1 (*"Bring one slow workflow, duplicate-prone CRM handoff, or unreliable AI step — no technical brief required."*).
  - Preserve 100% of verified validation, 10s webhook timeout, explicit `Email Draft Prepared — Not Yet Sent` mailto messaging, failure recovery buttons, and live CV download untouched.
- **Reference Inspiration**: Restrained editorial pacing into conversion.
- **Expected User Benefit**: Clarifies exactly what problem visitors can bring and lowers hesitation before starting Step 1.
- **Implementation Complexity**: **Low**.

---

## 2. Exact Component-Level Changes Required

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ App (Existing SPA State & Polarity Shell — Unchanged Wiring)                 │
│  ├── WorkflowLoader · Header · ScrollWorkflowSpine · CaseStudyDrawer · Toast │
│  │                                                                           │
│  ├── [HeroSection]         ── Add compositor-only scroll x-drift on headline │
│  ├── [HowIOperateSection]  ── Refactor to sticky left + 4 compact scroll     │
│  │                            stages (Analyze→Design→Build→Validate) with    │
│  │                            inline As-Is contrast                          │
│  ├── [SystemsSection]      ── Refactor to click-driven split Project         │
│  │                            Explorer + data-driven [SystemDiagramSvg]      │
│  │                            preview (keeps CaseStudyDrawer intact)         │
│  ├── [StackSection]        ── Add 3 CRZ curtain-reveal cards (WHAT) driving  │
│  │                            selectedIndex + hoveredIndex into naturally    │
│  │                            proportioned Beam Hub (HOW)                    │
│  ├── [BackgroundSection]   ── Add subtle scroll-drawn 1px timeline line      │
│  └── [ContactSection]      ── Add editorial lead-in & Step 1 helper line     │
│                               (zero changes to submission/CV logic)          │
└──────────────────────────────────────────────────────────────────────────────┘
```

| Component / Module | Exact Scope of Changes |
| --- | --- |
| **portfolioData** | Add typed `OPERATE_STAGES` (4 stages: `Analyze`, `Design`, `Build`, `Validate`, each with `asIsRisk`, `businessFirstApproach`, `stageRule`, `exitGate`) and `CAPABILITY_PILLARS` (3 WHAT-focused commercial pillars: `Business Analysis`, `Workflow Automation`, `AI & Data Systems` mapped by ID to existing `STACK_GROUPS` HOW data). Do **not** alter any confirmed `CASE_STUDIES`, `EXPERIENCE_ITEMS`, or `PROFILE` facts. |
| **HeroSection** | Wrap `#hero` with a `ref` and bind `useScroll` + `useTransform` (bypassed on `< lg` and `useReducedMotion()`) to apply subtle opposite `x` drift (`±16px`) on the two `<h1>` lines and slight exit settle on the right triage card. |
| **HowIOperateSection** | Replace the standalone toggle + 3 separate cards with a 2-column sticky narrative (`lg:col-span-5` sticky progress/rule panel + `lg:col-span-7` 4 naturally sized stage cards with inline As-Is vs. Business-First contrast and `IntersectionObserver` active-stage tracking + clickable jump controls). |
| **SystemsSection** | Replace the stacked bento layout with a click-driven split Project Explorer (`selectedSystemId` state synced with `activeCategory` filter; left 4-item selectable index with subtle hover cues; right `AnimatePresence` preview stage displaying `SystemDiagramSvg` compact preview, verified metrics, `plainProblem`/`howIAnalyzed`, and dual CTAs to `CaseStudyDrawer` and `#contact`). |
| **SystemDiagramSvg** | Add a `previewBadge` property to each entry in `DIAGRAM_SPECS` so `compactPreview` displays each project's real verified boundary/status label instead of hardcoded `needs_info Gate Active`. Keep full interactive `N01`–`N04` modal diagram unchanged. |
| **StackSection** | Introduce `selectedIndex` (persistent click/keyboard state) and `hoveredIndex` (temporary desktop hover preview) controlling 3 CRZ curtain-reveal cards (WHAT: business problems & outcomes) above a naturally proportioned, readable Animated Beam Hub (HOW: tools, central `Business Analysis & Guardrails` core, and verified proof anchor). Remove duplicated outcome copy between cards and hub. |
| **BackgroundSection** | Add a subtle `useScroll`-driven `scaleY` hairline on desktop (`lg+`) along the left index column; leave all 4 roles and copy unchanged. |
| **ContactSection** | Add editorial lead-in divider and concise Step 1 prompt line; leave `inquirySubmit` integration, validation, recovery UI, and CV download completely untouched. |
| **Global Styles (`index.css`)** | Add clean GPU-composited curtain transition helpers (`transform`, `opacity`) and ensure `@media (prefers-reduced-motion: reduce)` disables curtain slide motion and scroll transforms cleanly. |
| **Unchanged Modules** | `App` (unchanged state contract), `WorkflowLoader`, `Header`, `ScrollWorkflowSpine`, `CaseStudyDrawer`, `ScrollReveal`, `SpotlightCard`, `Toast`, `BottleneckSearchBar` (preserved modularly), `inquirySubmit`, `cvDownload`, `clipboard`. |

---

## 3. Desktop, Tablet & Mobile Behaviour

| Section | Desktop (`>= 1024px`) | Tablet (`640px–1023px`) | Mobile (`< 640px`) |
| --- | --- | --- | --- |
| **Hero Scroll Typography** | Subtle `±16px` horizontal line drift + gentle right-card settle on exit scroll. | Vertical opacity settle only; zero lateral shift. | Static editorial hierarchy; zero scroll-linked transforms. |
| **How I Operate (4 Stages)** | Sticky left tracker/rule panel (`top-28`) + naturally sized 4-stage scrolling stack on right; clickable stage jump links. | Clean top 4-step indicator bar (non-sticky to respect sticky cap) + 4 concise stage cards. | Single-column numbered 4-stage sequence (`01`–`04`) with inline As-Is contrast; no competing sticky bar. |
| **Selected Work Explorer** | 12-col split: left click-only 4-row index + right coordinated preview stage with `SystemDiagramSvg` & verified proof. | 2x2 clickable project selector grid above full-width preview stage. | Full-width selectable project tabs (`min-h-[48px]` touch targets) controlling a single crisp preview panel with mobile-readable schematic nodes and direct `Read Full Case Study` CTA. |
| **Capabilities + Beam Hub** | 3-col curtain cards: hover gives temporary curtain reveal + Beam Hub preview; click/Enter locks persistent selection. Naturally proportioned horizontal Beam Hub below. | 3-col or stacked cards: tap reveals curtain and locks `selectedIndex`, updating Beam Hub below (no hover-preview ambiguity). | Single-column cards: tapping a card (`>= 44px` target, `aria-expanded`) reveals its Dark Ink deliverable layer and immediately updates the vertical mobile Beam Hub implementation view below. |
| **Experience Timeline** | Subtle scroll-drawn `1px` vertical spine + 4 full-width rows. | Clean vertical stack. | Clean vertical stack, zero scroll transforms. |
| **Contact & Audit** | 2-col layout (deliverables/actions left + Dark Ink 2-step builder right). | Stacked deliverables + 2-step builder. | Single-column touch-friendly cards (`min-h-[84px]`) + unchanged 2-step audit builder. |

---

## 4. Accessibility & Reduced-Motion Handling

- **Zero Color-Only Signaling**: Every semantic status pairs color with explicit text or icon (e.g., Vermilion `Active` / `Selected`, Emerald `Verified` / `Completed` checkmark, Amber `If Automated As-Is` / `Not Yet Sent` label).
- **Double-Layer Curtain Contrast Guarantee**: Each CRZ curtain card renders two complete stacked layers inside `overflow-hidden` — a Warm Paper front curtain (Ink text on `#FFFFFF`) sliding off an Obsidian Dark Ink rear layer (Warm Paper text on `#0C0E12`) — avoiding mid-transition contrast failures where dark text briefly crosses a dark background.
- **Full Keyboard Parity**:
  - `HowIOperateSection`: Clickable stage buttons support Tab + Enter/Space smooth jump with visible Vermilion `focus-visible` rings.
  - `SystemsSection`: Project index uses semantic `<button>` controls with `aria-selected` (or `role="tablist"` / `role="tab"` + `aria-controls` linked to the preview `tabpanel`).
  - `StackSection`: Curtain cards are native `<button>` elements with `aria-pressed={isSelected}` and `aria-expanded={isRevealed}`; keyboard focus reveals the card preview cleanly, and `Enter`/`Space` commits persistent `selectedIndex`.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**:
  - Consults `useReducedMotion()` in every animated component plus global CSS clamp in `index.css`.
  - Disables Hero scroll shear/settle, renders `BackgroundSection` timeline line statically at full height, replaces `SystemsSection` preview vertical slide with instant swap, replaces CRZ vertical curtain slide with clean instant state swap (`0.01ms`), and stops SVG beam dash motion.
- **Sticky & Compositor Hygiene**:
  - Zero `backdrop-blur` on curtain cards, preview panels, or sticky stage cards (prevents Chrome frosted-overlay flash).
  - Sticky `HowIOperateSection` column stays at `lg+` only (`top-28`), keeping mobile sticky chrome strictly within the existing single `Header` (`<= 15%` viewport height).
  - Only GPU compositor properties (`transform`, `opacity`) animate on scroll or hover.

---

## 5. Remaining Technical Risks & Unresolved Decisions

> [!NOTE]
> **Verified Technical Risks & Open Points to Keep in Mind During Implementation**

1. **Mapping 3 Capabilities to Existing `STACK_GROUPS` (Clean Alignment Check)**:
   - Existing `STACK_GROUPS` are (`Workflow Orchestration`, `AI & Guardrails`, `Data & Interfaces`), while the 3 new Capability Pillars are (`Business Analysis`, `Workflow Automation`, `AI & Data Systems`).
   - *Planned alignment*: Map `01 Business Analysis` → **Process Auditing, Strategy & Guardrails** (diagnostic methods, policy gates, Frappe Insights reporting, validation frameworks), `02 Workflow Automation` → **Orchestration & Ops Stack** (`n8n`, `Apify`, `Webhooks`, `REST APIs`, `Async Job Runners`, `GoHighLevel`, `Frappe Helpdesk`), and `03 AI & Data Systems` → **AI, Data & Self-Serve Interfaces** (`RAG Pipelines`, `Vector KB`, `Structured Prompting`, `TypeScript`, `React`, `Regex Enrichment`, `USPS Dedup`, `Google Sheets API`, `Claude`, `Gemini`, `ChatGPT`) — reorganizing only **verified existing skills** already listed in `portfolioData.ts` without inventing a single new tool!
2. **IntersectionObserver Active-Stage Stability on Short Viewports (`HowIOperateSection`)**:
   - Because each stage card will stay compact and naturally sized (no artificial padding), two adjacent stages can be visible simultaneously on tall desktop monitors (`1080p`–`1440p`).
   - *Mitigation*: Compute the active stage by finding the card whose top edge is closest to `~30%` viewport height (matching `ScrollWorkflowSpine`'s proven geometry) and snapping to stage `04 Validate` when the bottom of `#operate` enters view — guaranteeing smooth, predictable active-stage progression without flickering.
3. **Browser-Specific QA Boundary**:
   - This workspace container does not have a headless Chromium/Playwright binary; after implementation, `tsc --noEmit`, `vite build`, and `bun` data/logic checks will be verified locally, and a quick live browser spot-check on desktop + mobile will still be needed to validate tactile hover/curtain feel and scroll timing visually.
4. **External Production Items (Unchanged by This Plan)**:
   - Production `VITE_INQUIRY_WEBHOOK_URL` configuration in Vercel and replacing the uploaded CV PDF with a version showing `Oct–Nov 2026` remain separate operational follow-ups outside this interaction blueprint.

---

## 6. Revised Implementation Priority Order

### Phase 1 — High-Impact Commercial Core (Build First)
1. **Data Layer Refinement (`portfolioData`) + Data-Driven `SystemDiagramSvg` Preview Badges**: Establish clean `OPERATE_STAGES`, `CAPABILITY_PILLARS`, aligned `STACK_GROUPS` HOW mappings, and per-project schematic status labels with zero fabricated claims.
2. **Selected Work Click-Driven Split Project Explorer (`SystemsSection`)**: High immediate commercial value — replaces long vertical card scrolling with a calm, verified side-by-side explorer connected directly to intact `CaseStudyDrawer`.
3. **Capabilities 3-Column CRZ Curtain Cards + Naturally Proportioned Synchronized Beam Hub (`StackSection`)**: Implements the strict WHAT-vs-HOW split and persistent-selection (`selectedIndex`) vs. temporary-hover (`hoveredIndex`) interaction model.

### Phase 2 — Narrative Choreography & Transitions (Build Second)
4. **How I Operate Sticky 4-Stage Natural-Scroll Storytelling (`HowIOperateSection`)**: Delivers `Analyze → Design → Build → Validate` with folded As-Is contrast and compact, non-bloated scroll pacing.
5. **Hero Restrained Scroll Typography + Contact Editorial Lead-In (`HeroSection`, `ContactSection`)**: Adds cohesive opening/closing typographic polish while leaving Live Process Triage, audit submission, and CV download completely intact.

### Phase 3 — Restraint Polish & Verification (Build Last)
6. **Experience Subtle Scroll-Drawn Timeline Line (`BackgroundSection`) + CSS Reduced-Motion Guards (`index.css`)**.
7. **Full Verification Pass**: `npm run lint` (`tsc --noEmit`), `npm run build` (`vite build`), data/anchor integrity checks, and honest reporting of what was verified locally vs. what requires live browser review.
