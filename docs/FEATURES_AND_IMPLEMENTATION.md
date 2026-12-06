# Features & Implementation

This document details every major feature currently implemented in the repository: its purpose, source files, technical mechanics, important nuances, known limitations, and actual verification performed.

---

## 1. Workflow-Completion Intro Loader

1. **Purpose**: Reinforces the portfolio's workflow-automation identity on first arrival via a crisp, fast 1.2-second simulated pipeline run (`Trigger → Analyze → Automate → Complete`) without hurting perceived speed or trapping visitors.
2. **Source Files**: `src/components/WorkflowLoader.tsx`, `src/App.tsx`, `src/index.css`.
3. **How It Works**:
   - On initial render, lazy state checks `window.matchMedia('(prefers-reduced-motion: reduce)').matches` and `window.sessionStorage.getItem('ayr_workflow_loader_seen_v2') !== '1'`.
   - If shown, `useEffect` marks the session key as `'1'` and schedules 4 timed steps: `240ms` (`Analyze`), `520ms` (`Automate`), `820ms` (`Complete`, turns emerald), and `1200ms` (hides overlay).
   - Visitors can dismiss immediately via the top-right **Skip** button or the `Escape` key.
4. **Important Implementation Details**:
   - `useReducedMotion()` is normalized via `const shouldReduceMotion = Boolean(prefersReduced)` so `null → false` hydration never restarts the timer sequence.
   - `dismissLoader` is memoized with `useCallback`, writes `sessionStorage`, and clears visibility cleanly; `useEffect` cleanup cancels all 4 `window.setTimeout` handles and removes the `keydown` listener.
   - Exit animation (`0.42s`) applies `pointerEvents: 'none'` so page controls underneath are clickable immediately during fade-out.
   - Wrapped in `try/catch` around `sessionStorage` to fail safely in restricted iframes/privacy modes.
5. **Current Limitations**:
   - Still under user evaluation after live deployment (per earlier decision to test the implemented 1.2s experience before deciding on any long-term adjustments).
   - In privacy contexts where `sessionStorage` throws, the loader defaults to hidden (`false`) rather than repeating on every reload.
6. **Testing Performed**:
   - Verified via TypeScript (`tsc --noEmit`), production build (`vite build`), and static code audit.
   - **Not tested** in a live/headless browser inside this container; real-browser verification of Skip, Escape, session persistence, and reduced-motion behavior remains pending after deployment.

---

## 2. Hero, Positioning & Live Process Triage

1. **Purpose**: Communicates Ahmed's identity, business-first thesis (`Better Processes. Better Business.`), verified proof strip, and interactive triage model immediately above the fold.
2. **Source Files**: `src/components/HeroSection.tsx`, `src/data/portfolioData.ts`, `src/components/SpotlightCard.tsx`.
3. **How It Works**:
   - **Left column**: Displays `PROFILE.eyebrow`, split display `<h1>`, `PROFILE.subheadline`, mono multi-disciplinary qualifier, primary CTA (`See How I Operate` → `#operate`), `Copy Email` button, LinkedIn/GitHub icon links, and a 3-metric proof strip (`04` Production Systems, `12.3% → 5.6%` Underwriting Error, `18 / 18` RAG E2E Checks).
   - **Right column**: Interactive **Try a Live Process Triage** console backed by `TRIAGE_SCENARIOS` (`AI & Docs`, `Valuations`, `CRM & Ops`). Clicking **Watch How It Works** transitions a state machine (`idle → eliminating` at 0ms → `automating` at `380ms` → `paused_gate` at `820ms`), deliberately stopping at **Human Check** until the visitor clicks **Paused at Human Check — Click to Approve** (`approved`), with a `Reset` button and `Book Audit` shortcut.
4. **Important Implementation Details**:
   - All pending `setTimeout` IDs are stored in `timersRef` and cleared on scenario switch, reset, approve, or component unmount.
   - Action button container uses a fixed `h-12` height across all 4 workflow states to eliminate layout shift, and avoids `backdrop-blur` + `layout`/`scale` transitions to prevent Chrome frosted-overlay flashing.
5. **Current Limitations**:
   - Triage is an illustrative interactive simulation driven by static `TRIAGE_SCENARIOS` data (not connected to a live workflow backend).
6. **Testing Performed**:
   - Verified via `tsc --noEmit`, `vite build`, and code audit. Interactive clicks have not been executed in a headless browser in this container.

---

## 3. Sticky Polarity-Adaptive Header & Scroll Workflow Spine

1. **Purpose**: Provides persistent single-page navigation, visual scroll progress, and a desktop n8n-inspired pipeline rail linking all six chapters.
2. **Source Files**: `src/components/Header.tsx`, `src/components/ScrollWorkflowSpine.tsx`, `src/App.tsx`, `src/index.css`.
3. **How It Works**:
   - **`Header`**: Sticky floating pill navbar (`z-40`) with `.chrome-glass-light` / `.chrome-glass-dark` polarity switching probed at `y = 44px`, desktop nav (`NAV_LINKS`), mobile dropdown drawer, primary `Book a Process Audit` CTA, and an integrated bottom gradient progress bar (`useScroll` + `useSpring`).
   - **`ScrollWorkflowSpine`**: Desktop-only (`hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-40`) vertical 6-node rail (`01 AUDIT` through `06 EXECUTE`). Draws an active Signal Vermilion wire + glowing packet dot tied to scroll progress, flips executed nodes to emerald checkmarks, expands active node labels, and probes viewport midpoint (`innerHeight * 0.5`) for light/dark polarity.
4. **Important Implementation Details**:
   - `App.tsx` applies `xl:pl-32 2xl:pl-0` to the main wrapper so the pinned spine never overlaps copy or cards on `1280px–1535px` screens.
   - Passive scroll/resize listeners clean up on unmount; `prefersReduced` replaces spring/packet motion with discrete progress.
5. **Current Limitations**:
   - Spine is hidden below `xl` (`< 1280px`) by design to preserve mobile/tablet horizontal space.
6. **Testing Performed**:
   - All 6 target section IDs (`hero`, `operate`, `systems`, `stack`, `background`, `contact`) verified present in source via Node script; TypeScript and Vite build passed. Scroll polarity transitions were not tested in a live browser in this container.

---

## 4. How I Operate (Business-First Analysis Toggle)

1. **Purpose**: Shows *why* business analysis precedes automation in a scannable, interactive format without aggressive or bragging copy.
2. **Source Files**: `src/components/HowIOperateSection.tsx`, `src/data/portfolioData.ts`.
3. **How It Works**:
   - Interactive `tablist` toggling between **Automating As-Is** (`broken`, amber caution styling) and **Business-First Analysis** (`analyzed`, default active state, warm paper + vermilion/emerald styling), animated via `AnimatePresence mode="wait"`.
   - Displays a 3-stage comparison flow and outcome strip (`Unexamined Process → Blind Automation → Manual Cleanup` vs. `Diagnose → Simplify → Automate → Human Sign-Off`).
   - Followed by 3 `SpotlightCard` operating principles from `OPERATING_PRINCIPLES`.
4. **Important Implementation Details**:
   - Copy critiques automating unexamined processes rather than targeting other freelancers.
   - `CONTRAST_ROWS` in `portfolioData.ts` is no longer rendered here (superseded by `MODE_CONTENT` inside `HowIOperateSection.tsx`).
5. **Current Limitations**:
   - Static comparison content; no custom user inputs.
6. **Testing Performed**:
   - Verified via `tsc --noEmit`, `vite build`, and code audit.

---

## 5. Selected Systems, Case Study Monograph & Interactive Diagrams

1. **Purpose**: Presents 4 confirmed production systems in plain business storytelling (`The Problem → How I Analyzed It → How the System Was Made`) with deep interactive architecture on demand.
2. **Source Files**: `src/components/SystemsSection.tsx`, `src/components/CaseStudyDrawer.tsx`, `src/components/SystemDiagramSvg.tsx`, `src/data/portfolioData.ts`.
3. **How It Works**:
   - **`SystemsSection`** (`data-theme="dark"`): Category filter bar (`All (4)`, `AI & RAG (1)`, `Data Pipelines (2)`, `Ops & CRM (1)`) above an asymmetric 12-column bento layout:
     - `01` **AI Prompt Builder & Internal Knowledge Assistant** (Flagship full-width spread with `compactPreview` schematic; `18 / 18` E2E checks, `9 / 9` code-node checks, 13-node n8n RAG).
     - `02` **Comps Scout — Automated Property Underwriting** (`lg:col-span-7` in `All` view; `12.3% → 5.6%` error across 142 closed sales, 37-step n8n, `19 / 19` tests, mandatory Wait + Human Approval).
     - `03` **Scraper101 — Self-Serve Commercial Deal Sourcing** (`lg:col-span-5` in `All` view; React/TS portal + 37-node async n8n, parallel Apify actors, detail enrichment, regex parsing, USPS dedup).
     - `04` **CRM & Internal Operations Suite** (Full-width architectural band; Frappe Helpdesk & Insights, deduplicated GoHighLevel webhooks, Outscraper lead pipeline, meeting vs. showing reminders).
   - **`CaseStudyDrawer`**: Full-bleed modal (`max-w-[1340px]`, dual polarity: Warm Paper narrative left, Obsidian Dark Ink interactive architecture right). Locks `document.body.style.overflow`, focuses the Close button on open, supports `Escape` and `ArrowLeft`/`ArrowRight` cycling across all 4 studies, and triggers `onAuditSimilar` to pre-fill `#contact`.
   - **`SystemDiagramSvg`**: Renders 4 nodes (`N01`–`N04`) per system with a live 3-column inspector (`Stage Role`, `Guardrail`, `Human Boundary`). Uses a horizontal clickable SVG on `sm+` screens and a vertical `min-h-[56px]` touch stepper on `< sm` screens. Defaults selection to each system's human/gate node.
4. **Important Implementation Details**:
   - All case-study metrics and engineering claims are reviewed and confirmed accurate — do not alter or embellish them.
   - `compactPreview` in `SystemDiagramSvg` currently renders a hardcoded `needs_info Gate Active` status indicator because it is only used on the `ai-prompt-builder` flagship card; if reused on another study later, make that badge data-driven.
5. **Current Limitations**:
   - Modal does not implement a full Tab-key focus trap (focus moves to Close on open and `Escape` closes, but Tab can leave the dialog).
6. **Testing Performed**:
   - Verified via `tsc --noEmit`, `vite build`, and code audit.

---

## 6. Toolkit Behind the Strategy (Animated Beam Hub)

1. **Purpose**: Connects underlying platforms to understandable business outcomes through a central **Business Analysis & Guardrails** decision core so non-technical visitors immediately see *why* each tool exists.
2. **Source Files**: `src/components/StackSection.tsx`, `src/data/portfolioData.ts`, `src/index.css`.
3. **How It Works**:
   - **Desktop (`lg+`)**: 3-column grid (`34% / 1fr / 34%`) over a normalized `viewBox="0 0 1000 450"` SVG overlay. Hovering, focusing, or clicking any of the 3 capability groups (`Workflow Orchestration`, `AI & Guardrails`, `Data & Interfaces`) or outcome cards activates luminous traveling SVG stroke-dashoffset beams (`.beam-travel-animate` / `.beam-travel-animate-delayed`) routing through the center Obsidian Strategy Core into the matching emerald outcome card.
   - **Mobile & Tablet (`< lg`)**: Switches to an accessible 3-tab discipline selector with a vertical flow: Platforms → Strategy Core → Business Outcome.
4. **Important Implementation Details**:
   - Uses `STACK_GROUPS` (`outcomeTitle`, `outcomeDescription`, `outcomeMetric`, `items`).
   - CSS `@media (prefers-reduced-motion: reduce)` stops beam animations cleanly.
5. **Current Limitations**:
   - Like `WorkflowLoader`, the Animated Beam Hub was built specifically for live user evaluation; layout refinements may follow after browser review.
6. **Testing Performed**:
   - Verified via `tsc --noEmit`, `vite build`, and code audit.

---

## 7. Operational Roots (Experience Section)

1. **Purpose**: Shows Ahmed's progression from web development and lead generation through digital strategy/business analysis to IT & automation engineering.
2. **Source Files**: `src/components/BackgroundSection.tsx`, `src/data/portfolioData.ts`.
3. **How It Works**:
   - Renders `EXPERIENCE_ITEMS` (4 full-width `SpotlightCard` rows) plus a bottom working-arrangement footer line (`PROFILE.footerNote`).
   - Role `01`: `IT & Automation Intern` at `Emlak Realty` (`Remote · US · Oct–Nov 2026`, completed past tense).
   - Role `02`: `Digital Strategy & Business Analysis Intern` at `Emlak Realty` (`Remote · US`).
   - Role `03`: `Digital Marketing & Lead Generation` at `Zen Digitizing` (`Multan`).
   - Role `04`: `Web Development Intern` at `S3DR` (`Lahore · Jun 2025`).
4. **Important Implementation Details**:
   - Portrait image and Education & Certifications blocks were intentionally removed from this section per user request (assets/data remain preserved untouched in `public/` and `portfolioData.ts`).
5. **Current Limitations**:
   - None known.
6. **Testing Performed**:
   - Verified via `bun` runtime assertion (`EXPERIENCE_ITEMS[0].locationNote === 'Remote · US · Oct–Nov 2026'` and past-tense description) and regex check confirming zero stale `Remote · US · Current` strings in `src/data/portfolioData.ts`.

---

## 8. Guided Free Process Audit & Inquiry Submission

1. **Purpose**: Converts visitors into qualified process-audit inquiries in under 30 seconds while guaranteeing zero lost inquiries if no webhook is configured or if a webhook call fails.
2. **Source Files**: `src/components/ContactSection.tsx`, `src/lib/inquirySubmit.ts`, `src/lib/clipboard.ts`, `src/data/portfolioData.ts`.
3. **How It Works**:
   - **Step 1**: Visitor taps one or more of the 4 `AUDIT_PAIN_OPTIONS` cards (`CRM & Manual Admin`, `Slow Research & Analysis`, `Inconsistent Team AI`, `Scattered Reporting & Ops`) and/or types optional context. Clicking **Audit a Similar Process** from any case study pre-fills Step 1 automatically.
   - **Step 2**: Shows live focus summary (with `Edit` back-link), collects `Your Name` and `Work Email`, validates via `validateInquiryPayload`, and calls `submitInquiry`.
   - **Dual Submission Modes (`src/lib/inquirySubmit.ts`)**:
     - **Webhook mode** (when `VITE_INQUIRY_WEBHOOK_URL` is non-empty): Sends `POST` JSON (`name`, `email`, `bottleneck`, `source: 'portfolio-contact-form'`, `submittedAt`) with an `AbortController` `10_000ms` timeout. Non-2xx or network errors throw cleanly. On success, displays emerald `Audit Request Sent`.
     - **Mailto mode** (default when `VITE_INQUIRY_WEBHOOK_URL` is empty): Opens `mailto:ahmedyasinkamboh@gmail.com` via a hidden `<a>` click (iframe-safe, avoids `window.open`), displays amber `Email Draft Prepared — Not Yet Sent` clarifying that nothing has been sent yet, and provides **Copy Brief**, **Open Mail Draft Again**, and **Start Another Audit**.
   - **Webhook Failure Recovery**: If `submitInquiry` throws, `ContactSection` preserves `failedSummary` and renders inline **Copy Inquiry Brief** and **Open in Mail App** buttons inside the `role="alert"` banner.
4. **Important Implementation Details**:
   - Inputs, `Edit`, step indicator, and submit button are disabled while `submitting === true`.
   - Never hardcodes any webhook URL or secret; reads exclusively from `import.meta.env.VITE_INQUIRY_WEBHOOK_URL`.
5. **Current Limitations**:
   - Local workspace has no `.env` file, so local dev runs in `mailto:` mode by default.
   - Production `VITE_INQUIRY_WEBHOOK_URL` on Vercel cannot be inspected from this workspace.
   - `mailto:` behavior depends on the visitor having a default OS/browser mail handler configured (mitigated by the explicit copy-brief workflow).
6. **Testing Performed**:
   - **Passed (`bun` runtime tests)**: 12/12 assertions on validation, mailto href, non-misleading copy, trimming, and non-hardcoded webhook; 4/4 mocked-`fetch` tests covering env detection, HTTP 500 throw, network error throw, and HTTP 200 success (no live endpoints called).
   - **Not tested** against a live Vercel webhook endpoint or live browser mail client.

---

## 9. CV Download Functionality

1. **Purpose**: Lets visitors download Ahmed's PDF resume cleanly while preventing Vite's SPA fallback (`index.html`) from ever downloading as a corrupted `.pdf` file if the asset is missing.
2. **Source Files**: `src/lib/cvDownload.ts`, `src/data/portfolioData.ts`, `src/App.tsx`, `src/components/ContactSection.tsx`, `public/assets/aistudio/AhmedYasinCVProfessional_eff66ce5.pdf`.
3. **How It Works**:
   - `handleCvDownload()` sends a `HEAD` request to `PROFILE.cvPath` (`/assets/aistudio/AhmedYasinCVProfessional_eff66ce5.pdf`).
   - Only if `response.ok` and `content-type` includes `application/pdf` does it create a temporary `<a href={PROFILE.cvPath} download="Ahmed_Yasin_CV_Professional.pdf">` element and trigger download.
   - Otherwise returns `status: 'pending'` with a fallback message instructing visitors to email Ahmed directly.
4. **Important Implementation Details**:
   - The PDF is stored at `public/assets/aistudio/AhmedYasinCVProfessional_eff66ce5.pdf` (not `public/Ahmed_Yasin_CV_Professional.pdf`), while the `download` attribute saves it to the user's machine as `Ahmed_Yasin_CV_Professional.pdf`.
5. **Current Limitations**:
   - The currently uploaded PDF file itself still displays `IT & Automation Intern, Emlak Realty (Remote · US) Current` inside the document text (unlike the website, which has been updated to `Oct–Nov 2026`). Replace the PDF file when an updated version is ready.
6. **Testing Performed**:
   - **Passed live against `http://localhost:3000`**: `curl -sI` confirmed `HTTP/1.1 200 OK`, `Content-Type: application/pdf`, `Content-Length: 36519`; `bun` execution of `handleCvDownload()` returned `status: 'downloaded'`, `message: 'Downloading Ahmed_Yasin_CV_Professional.pdf'`. (Also previously verified `status: 'pending'` when the PDF was absent.)

---

## 10. SEO & Social Sharing Metadata

1. **Purpose**: Ensures clean search-engine snippets and link previews on LinkedIn, X/Twitter, Slack, and messaging apps.
2. **Source Files**: `index.html`, `metadata.json`.
3. **How It Works**:
   - `index.html` sets `<title>`, `<meta name="description">`, `og:title`, `og:description`, `og:type="website"`, and `twitter:card="summary"`, reflecting software engineering, business analysis, workflow automation, and AI & data systems.
4. **Current Limitations**:
   - No `og:image`, `canonical` link, or JSON-LD structured data is currently configured.
   - `metadata.json` still retains its original AI Studio applet title/description by platform policy (never rename `metadata.json` after first turn).
5. **Testing Performed**:
   - Verified via `curl -s http://localhost:3000` confirming live HTML output includes the updated `<title>` and `og:title`.

---

## 11. Preserved Modular Feature (Unrendered): Live Bottleneck Router

1. **Purpose**: Interactive natural-language bottleneck search bar with quick-pick chips and instant matching to one of the 4 case studies + audit pre-fill.
2. **Source Files**: `src/components/BottleneckSearchBar.tsx`, `BOTTLENECK_CHIPS` in `src/data/portfolioData.ts`, `.border-beam-svg-dash` in `src/index.css`.
3. **How It Works**:
   - Intentionally unrendered in `src/App.tsx` (noted via inline comment) to keep the landing experience focused while preserving the hardened SVG-perimeter-beam component for potential future re-installation.
4. **Current Limitations**: Not mounted in the DOM; not currently reachable by visitors.
5. **Testing Performed**: Type-checked via `tsc --noEmit` (still compiles cleanly).
