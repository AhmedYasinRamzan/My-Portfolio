# AGENTS.md — AI Coding Assistant Handover Guide

Read this file before inspecting or modifying code in this repository. It defines the project's scope, non-negotiable constraints, verification workflow, and where to find deeper context.

---

## 1. What This Project Is

This is the production personal portfolio for **Ahmed Yasin Ramzan** — a client-side **React 19 + Vite 8 + TypeScript + Tailwind CSS 4 + Motion (`motion/react`)** single-page application.

Its thesis is **Better Processes. Better Business.**: communicating a business-first engineering mindset spanning software engineering, business analysis, workflow automation, AI & data systems, and independent product development.

There is **no backend server** and **no runtime LLM/AI API call** in this application (despite unused starter packages in `package.json`).

---

## 2. Read Before Modifying Code

Inspect the actual source files first — never rely on assumptions or older conversation summaries:

1. [`docs/DECISIONS_AND_CONSTRAINTS.md`](./docs/DECISIONS_AND_CONSTRAINTS.md) — non-negotiable boundaries.
2. [`docs/DEVELOPMENT_STATUS.md`](./docs/DEVELOPMENT_STATUS.md) — what is already built, tested, and still pending.
3. [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) & [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) — component boundaries, polarity tokens, and motion rules.

### Core Source Files

| File | Responsibility |
| --- | --- |
| `index.html` | Page `<title>`, SEO & OpenGraph metadata, Google Fonts (`Plus Jakarta Sans`, `JetBrains Mono`). |
| `src/index.css` | Tailwind v4 `@theme` color tokens, `.paper-grid-bg`, `.ink-grid-bg`, `.chrome-glass-*`, `.spotlight-overlay-*`, SVG beam keyframes, `prefers-reduced-motion` overrides. |
| `src/App.tsx` | Top-level SPA state (category filter, case-study modal, toast, email copy, CV download, audit prefill) and chapter order. |
| `src/data/portfolioData.ts` | Single source of truth for profile metadata, triage scenarios, principles, 4 confirmed case studies, toolkit groups, 4-role timeline, and audit pain options. |
| `src/components/WorkflowLoader.tsx` | 1.2s once-per-session 4-stage intro (`Trigger → Analyze → Automate → Complete`) with `Skip`, `Escape`, and reduced-motion bypass. |
| `src/components/Header.tsx` | Sticky frosted-glass pill navbar with dark/light polarity detection and spring scroll-progress bar. |
| `src/components/ScrollWorkflowSpine.tsx` | Desktop (`xl+`) fixed left scroll-synced 6-node vertical workflow rail with polarity detection. |
| `src/components/HeroSection.tsx` | Above-the-fold positioning, proof strip, and interactive 3-step Live Process Triage console. |
| `src/components/HowIOperateSection.tsx` | Interactive `Automating As-Is` vs. `Business-First Analysis` toggle + 3 principle spotlight cards. |
| `src/components/SystemsSection.tsx` | Dark-ink asymmetric bento showcase for the 4 production case studies with category filtering. |
| `src/components/CaseStudyDrawer.tsx` | Full-bleed dual-polarity monograph modal (`←`/`→`/`Esc` navigation, `Audit a Similar Process` prefill). |
| `src/components/SystemDiagramSvg.tsx` | Interactive `N01`–`N04` architecture schematics (desktop SVG + mobile vertical stepper + compact preview). |
| `src/components/StackSection.tsx` | Interactive Animated Beam Hub connecting tool disciplines → Strategy Core → business outcomes. |
| `src/components/BackgroundSection.tsx` | Portrait-free, education-free 4-role experience timeline. |
| `src/components/ContactSection.tsx` | Guided 2-step Free Process Audit builder + direct contact / CV / social actions. |
| `src/lib/inquirySubmit.ts` | Audit payload validation, optional `VITE_INQUIRY_WEBHOOK_URL` POST (10s timeout), and `mailto:` draft fallback. |
| `src/lib/cvDownload.ts` | `HEAD` content-type check (`application/pdf`) before triggering download of `PROFILE.cvPath`. |
| `src/components/BottleneckSearchBar.tsx` | **Intentionally unrendered** modular component preserved for possible future re-installation. Do not delete unless explicitly requested. |

---

## 3. Non-Negotiable Constraints

- **No framework migrations or unnecessary dependencies.** Keep React + Vite + Tailwind CSS 4 + Motion + Lucide.
- **No redesigns without explicit approval.** Preserve the Warm Paper (`#F5F4F0`) / Obsidian Dark Ink (`#0C0E12`) / Signal Vermilion (`#E6482E`) Systems Monograph identity.
- **No fabricated claims.** Never invent achievements, metrics, roles, certifications, or client results. Preserve all verified case-study figures in `src/data/portfolioData.ts`.
- **Surgical edits over rewrites.** Do not rebuild working components (`WorkflowLoader`, `ScrollWorkflowSpine`, `StackSection`, `CaseStudyDrawer`, `ContactSection`) unless fixing a verified defect or executing an explicit user request.
- **Preserve accessibility & reduced motion.** Every new animation must honor `useReducedMotion()` and CSS `@media (prefers-reduced-motion: reduce)`. Never put `backdrop-blur` on layout-animated cards (`layout` / `scale`) to avoid Chrome backdrop-filter flashes.
- **Never hardcode secrets or webhook URLs.** Read `VITE_INQUIRY_WEBHOOK_URL` from `import.meta.env` only, and never send test payloads to a live production webhook.
- **Preserve `metadata.json` name** if operating inside Google AI Studio Build, and never remove files in `public/` unless explicitly instructed.

---

## 4. How to Avoid Duplicate Work

Before implementing anything:

1. Check [`docs/DEVELOPMENT_STATUS.md`](./docs/DEVELOPMENT_STATUS.md) — features like the Emlak Oct–Nov 2026 date update, `WorkflowLoader` hardening, `ContactSection` failure recovery, and CV PDF wiring are **already implemented**.
2. Check `src/components/` — e.g., `BottleneckSearchBar.tsx` already exists modularly if the user asks to bring back the Bottleneck Router.
3. Check `src/data/portfolioData.ts` — `EDUCATION_ITEMS`, `CONTRAST_ROWS`, and `PROFILE.portraitUrl` remain in data even though they are intentionally hidden in the current UI.

---

## 5. Verification & Honest Reporting

After any code change, run both:

```bash
npm run lint   # tsc --noEmit
npm run build  # vite build
```

When reporting back to the user:

- List the **exact files modified** and **exact changes made**.
- Report **actual command results**, including warnings (do not hide Vite warnings).
- **Never claim browser/visual QA passed unless you actually ran a real browser check.** Clearly distinguish code audit, CLI/unit checks, local dev behavior, and deployed Vercel behavior.
- Never claim Vercel environment variables or live deployments were verified unless you had direct access to them.
- Do not push to GitHub or deploy unless explicitly authorized.
