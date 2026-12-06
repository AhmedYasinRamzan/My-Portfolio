# Decisions & Constraints

> **Core Guiding Principle:**
> **The foundation should remain stable while the website evolves incrementally.**

Future contributors and AI coding assistants must treat this document as the binding guardrail list for the repository.

---

## 1. Non-Negotiable Constraints

### Technical & Architectural
1. **Do not migrate frameworks.** Stay on React 19 + Vite 8 + TypeScript + Tailwind CSS 4 + Motion (`motion/react`) + Lucide. Do not introduce Next.js, Remix, React Router, Redux, or heavy UI component libraries unless explicitly requested.
2. **Do not introduce unnecessary dependencies.** The current runtime bundle covers every required capability.
3. **Do not rebuild working features without a verified defect.** Prefer small, surgical edits over sweeping rewrites.
4. **Never hardcode webhook URLs, API keys, or secrets.** Keep `VITE_INQUIRY_WEBHOOK_URL` environment-driven via `import.meta.env`. Never send test payloads to live production endpoints.
5. **Preserve accessibility and `prefers-reduced-motion` support.** Every animated component must respect `useReducedMotion()` and the global reduced-motion stylesheet rules.
6. **Avoid `backdrop-blur` on layout/scale-animated cards.** Reserve `.chrome-glass-*` strictly for floating chrome (`Header`, `ScrollWorkflowSpine` labels, `Toast`) to prevent Chrome compositing flashes.
7. **Keep `public/` assets intact** unless explicitly instructed to remove or replace them.

### Visual Identity & UX
8. **Do not redesign the website without explicit approval.** Preserve the established **Systems Monograph** visual identity, Warm Architectural Paper (`#F5F4F0`) & Obsidian Dark Ink (`#0C0E12`) polarity, Signal Vermilion (`#E6482E`) accent, and `Plus Jakarta Sans` + `JetBrains Mono` typography.
9. **Maintain left clearance for `ScrollWorkflowSpine`.** Keep `xl:pl-32 2xl:pl-0` on the main content wrapper in `src/App.tsx` so the pinned desktop rail never overlaps copy or cards.
10. **Keep `ScrollReveal` triggers on non-transformed outer wrappers** (`useInView(containerRef, { once: true, amount: 'some' })`) so section headings never get stuck invisible on scroll.

### Content & Professional Integrity
11. **Preserve confirmed case-study metrics and factual claims.** Every figure in `CASE_STUDIES` (`18/18` E2E checks, `9/9` code-node checks, 13-node n8n RAG, `12.3% → 5.6%` error across 142 closed sales, `19/19` tests, 37-step workflows, USPS dedup, Frappe/GHL/Outscraper integrations) has been reviewed and confirmed accurate.
12. **Never invent achievements, metrics, roles, certifications, or client outcomes.**
13. **Maintain constructive, business-first tone.** Critique *automating unexamined/broken processes*, never demean or brag against other freelancers.

### Engineering Process
14. **Verify actual code before proposing or making changes.** Never assume prior conversation notes match current repository state without reading the files.
15. **Avoid duplicating completed work.** Check [`docs/DEVELOPMENT_STATUS.md`](./DEVELOPMENT_STATUS.md) first.
16. **Report verification honestly.** Never claim browser QA, live deployment, or Vercel env-var inspection passed unless actually executed and observed.

---

## 2. Confirmed Product & Design Decisions (Project History)

These decisions are verified in the codebase and documented project history:

| Decision | Status | Rationale |
| --- | --- | --- |
| **Alternating Warm Paper & Dark Ink chapters** | Confirmed & Implemented | Creates editorial pacing and makes the `#systems` dark-ink showcase the visual centerpiece while keeping long-form reading crisp on warm paper. |
| **Spotlight Hero + Live Process Triage above the fold** | Confirmed & Implemented | Avoids competing hero widgets; gives visitors one unmistakable interactive proof of Ahmed's `Cut Waste → Automate → Human Check` approach. |
| **Remove Live Bottleneck Router from active render, preserve modularly** | Confirmed & Implemented | Reduced cognitive load on the landing page while preserving `src/components/BottleneckSearchBar.tsx` (with its hardened SVG perimeter beam) for easy future re-installation. |
| **1.2s once-per-session `WorkflowLoader`** | Confirmed & Implemented (Under User Evaluation) | Built as proposed (`Trigger → Analyze → Automate → Complete`, `Skip`, `Escape`, reduced-motion bypass) so the owner can evaluate the live experience before deciding whether to keep or adjust it. |
| **Interactive `Automating As-Is` vs. `Business-First Analysis` toggle** | Confirmed & Implemented | Replaced denser static comparison copy in `#operate` with an immediately scannable, non-bragging interactive toggle highlighting business analysis first. |
| **Plain-English case study storytelling (`Problem → Analysis → System Made`) + full-bleed monograph modal** | Confirmed & Implemented | Makes value immediately clear to non-technical business owners while preserving deep clickable `N01`–`N04` architecture schematics for technical reviewers. |
| **Animated Beam Hub in `#stack`** | Confirmed & Implemented (Under User Evaluation) | Built as proposed (3 capability groups → central Business Analysis & Guardrails hub → 3 plain-English outcomes) for live evaluation rather than a conventional static skill list. |
| **Remove portrait & Education/Certifications from `#background`** | Confirmed & Implemented | Streamlined the experience section into a focused 4-role progression. Original assets (`public/assets/aistudio/1782385885719_ec9b1b2f.jpg`) and `EDUCATION_ITEMS` data remain safely intact in the repo. |
| **Guided 2-step Free Process Audit** | Confirmed & Implemented | Replaced a blank text box with clickable pain cards (Step 1) → contact details (Step 2) + explicit webhook vs. mailto transparency and failure copy recovery. |
| **Update Emlak Realty internship to completed (`Oct–Nov 2026`, past tense)** | Confirmed & Implemented | Internship ended November 30, 2026; updated accurately without adding unverified claims. |
| **Broaden positioning beyond "AI automation" alone** | Confirmed & Implemented | Reflects software engineering, business analysis, workflow automation, AI & data systems, and independent product development while keeping business-first framing central. |

---

## 3. Preserved / Deferred Items & Future Possibilities

Clearly separated from active commitments — implement **only if explicitly requested**:

- **Re-installing `BottleneckSearchBar.tsx`**: Already built and compiling; can be mounted in `src/App.tsx` (e.g., between `#hero` and `#operate` or above `#systems`) whenever desired.
- **Updating the CV PDF file content**: The wired PDF (`public/assets/aistudio/AhmedYasinCVProfessional_eff66ce5.pdf`) currently lists Emlak Realty as `Current`; swap in a revised PDF once exported with `Oct–Nov 2026`.
- **Activating live n8n webhook submissions**: Supported out of the box once `VITE_INQUIRY_WEBHOOK_URL` is configured in Vercel Production environment variables and redeployed.
- **Code-splitting / Vite config cleanup**: Production JS bundle is currently `761.57 kB` (`217.66 kB` gzipped), and `vite.config.ts` triggers a Vite 8 notice regarding `__dirname` vs `import.meta.dirname`. Neither breaks builds; address only if bundle optimization or Vite 9 prep is requested.
- **Enhanced SEO assets**: Adding a custom `og:image`, canonical URL, or JSON-LD structured data can be layered cleanly onto `index.html` later.
- **Dialog focus trap**: Adding a full Tab-key focus trap inside `CaseStudyDrawer.tsx` is a good incremental accessibility enhancement for a future pass.
- **Cleaning unused starter packages**: `@google/genai`, `express`, `dotenv`, `tsx`, `@types/express`, `autoprefixer` remain unused in `package.json`; leave untouched unless a dependency cleanup is requested.

---

## 4. Unknown / Unverified Historical Context

- **Git commit history**: No `.git` directory exists inside the AI Studio workspace container where this documentation was authored, so individual historical commit SHAs, branch names, and Vercel deployment logs are **unknown** from this workspace.
- **Vercel project settings**: Production environment variables (including whether `VITE_INQUIRY_WEBHOOK_URL` is currently set) and custom domain routing are managed outside this workspace and cannot be verified here.
