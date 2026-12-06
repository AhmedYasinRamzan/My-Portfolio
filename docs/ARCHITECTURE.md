# Technical Architecture

This document reflects the **actual current codebase** verified by inspecting all source and configuration files. No backend, router, or external database exists in the running application.

---

## 1. Tech Stack & Dependencies

Defined in `package.json`:

### Actively Used Runtime Dependencies

| Package | Version | Role |
| --- | --- | --- |
| `react` / `react-dom` | `^19.0.1` | Core UI runtime (`createRoot` in `src/main.tsx`). |
| `vite` | `^8.3.0` | Dev server (port `3000`) and production bundler (`dist/`). |
| `@vitejs/plugin-react` | `^6.1.1` | React JSX transform and Fast Refresh integration. |
| `tailwindcss` + `@tailwindcss/vite` | `^4.3.3` | Tailwind CSS v4 utility engine (`@import "tailwindcss";` + `@theme` tokens in `src/index.css`). |
| `motion` | `^12.23.24` | Scroll tracking (`useScroll`, `useSpring`, `useTransform`), viewport triggers (`useInView`), `AnimatePresence`, and `useReducedMotion` (imported via `motion/react`). |
| `lucide-react` | `^0.546.0` | Monoline vector icons across all sections. |
| `typescript` | `^7.0.2` (devDep) | Static type checking (`npm run lint` runs `tsc --noEmit`). |

### Unused Starter-Template Dependencies in `package.json`

The following packages remain in `package.json` from the initial workspace template and are **not imported anywhere in `src/`**:

- `@google/genai`, `express`, `dotenv`, `tsx`, `@types/express`, `autoprefixer`

Do not assume an Express backend (`server.ts`) or Gemini API route exists; the portfolio is strictly a client-side static SPA.

---

## 2. Entry Points & Build Pipeline

- **`index.html`**: Root HTML shell loading Google Fonts (`Plus Jakarta Sans` and `JetBrains Mono`), setting SEO/OpenGraph `<meta>` tags, and mounting `/src/main.tsx` into `<div id="root">`.
- **`src/main.tsx`**: Mounts `<App />` using `createRoot(document.getElementById('root')!).render(<App />)` and imports `./index.css`. (Note: `<StrictMode>` is not currently wrapped around `<App />`.)
- **`vite.config.ts`**:
  - Configures `@vitejs/plugin-react` and `@tailwindcss/vite`.
  - Includes a custom `copy-unbundled-src-assets` build plugin (`closeBundle`) that copies `src/assets` into `dist/src/assets` if present.
  - Defines path alias `@` → workspace root (`.`).
  - Conditionally disables Vite HMR and file watching when `process.env.DISABLE_HMR === 'true'` (used by the AI Studio environment).
- **`tsconfig.json`**: Targets `ES2022`, `moduleResolution: "bundler"`, `jsx: "react-jsx"`, `types: ["vite/client"]`, `noEmit: true`, excluding `dist`.

---

## 3. Repository Structure

```text
/
├── index.html                          # HTML entry point, fonts, SEO & OG metadata
├── package.json                        # Scripts & dependencies
├── tsconfig.json                       # TypeScript compiler configuration
├── vite.config.ts                      # Vite plugins, alias, HMR toggle
├── metadata.json                       # AI Studio applet metadata (do not rename)
├── .env.example                        # Environment variable template (no secrets)
├── README.md                           # Repository front door & doc index
├── AGENTS.md                           # AI assistant operational guide
├── docs/                               # Permanent engineering handover docs
├── public/
│   ├── favicon.ico                     # Browser favicon (also duplicated at root)
│   └── assets/aistudio/
│       ├── AhmedYasinCVProfessional_eff66ce5.pdf   # Active CV PDF asset
│       └── 1782385885719_ec9b1b2f.jpg              # Preserved portrait asset (currently unrendered)
└── src/
    ├── main.tsx                        # React mount point
    ├── index.css                       # Tailwind v4 theme tokens, surfaces, keyframes, reduced-motion CSS
    ├── App.tsx                         # Top-level state orchestrator & chapter composition
    ├── data/
    │   └── portfolioData.ts            # Central typed content & domain data
    ├── lib/
    │   ├── clipboard.ts                # Clipboard API with execCommand textarea fallback
    │   ├── cvDownload.ts               # PDF HEAD content-type guard + anchor download trigger
    │   └── inquirySubmit.ts            # Validation, webhook POST (10s timeout), and mailto fallback
    └── components/
        ├── WorkflowLoader.tsx          # Once-per-session 1.2s workflow intro overlay
        ├── ScrollWorkflowSpine.tsx     # Desktop fixed left scroll-synced 6-node rail
        ├── Header.tsx                  # Sticky polarity-adaptive glass navbar + scroll progress bar
        ├── HeroSection.tsx             # Hero thesis, proof strip, interactive Live Process Triage
        ├── HowIOperateSection.tsx      # Interactive Broken vs. Analyzed toggle + 3 principle cards
        ├── SystemsSection.tsx          # Dark-ink asymmetric bento case studies + category tabs
        ├── CaseStudyDrawer.tsx         # Full-bleed dual-polarity monograph modal
        ├── SystemDiagramSvg.tsx        # Interactive N01–N04 SVG/mobile schematics & compact preview
        ├── StackSection.tsx            # Interactive Animated Beam Hub (desktop SVG + mobile vertical flow)
        ├── BackgroundSection.tsx       # 4-role editorial experience timeline
        ├── ContactSection.tsx          # Guided 2-step Free Process Audit + direct contact actions
        ├── ScrollReveal.tsx            # MaskedHeadline, HairlineRule, EditorialReveal primitives
        ├── SpotlightCard.tsx           # 60fps CSS-variable radial mouse spotlight wrapper
        ├── Toast.tsx                   # Floating dark-glass notification banner
        └── BottleneckSearchBar.tsx     # Modular component preserved unrendered for future use
```

---

## 4. State Flow & Component Wiring

`src/App.tsx` owns all cross-section state so child components remain modular and easy to reason about:

- **`activeCategory` (`SystemCategory`)**: Controls category filtering inside `SystemsSection` (`'All' | 'AI & RAG' | 'Data Pipelines' | 'Ops & CRM'`).
- **`selectedCaseStudy` (`CaseStudy | null`)**: Opens/closes `CaseStudyDrawer` and supports cycling via `Prev`/`Next` buttons or `ArrowLeft`/`ArrowRight` keys.
- **`prefilledBottleneck`, `prefilledCaseStudyId`, `prefillNonce`**: Bridges `CaseStudyDrawer` → `ContactSection`. Clicking **Audit a Similar Process** closes the modal, increments `prefillNonce`, scrolls to `#contact`, and triggers a `useEffect` in `ContactSection` that pre-selects matching `AUDIT_PAIN_OPTIONS` and populates the optional context note in Step 1.
- **`emailCopied` / `handleCopyEmail`**: Calls `copyTextToClipboard(PROFILE.email)` from `src/lib/clipboard.ts`, triggers `Toast`, and resets button confirmation after `2200ms`.
- **`cvDownloading` / `handleDownloadCvClick`**: Calls `handleCvDownload()` from `src/lib/cvDownload.ts` and surfaces status via `Toast`.
- **`toast` / `showToast`**: Manages a single floating `Toast` with automatic `3600ms` dismissal and timer cleanup on unmount.

---

## 5. Navigation & Polarity Detection

- **No routing library**: Navigation is pure single-page smooth anchor scrolling handled by `handleNavigate(href)` in `src/App.tsx` (`window.scrollTo` for `#top`/`#hero`; `document.getElementById(targetId).scrollIntoView({ behavior: 'smooth', block: 'start' })` for all section IDs, offset by `scroll-padding-top: 6rem` in `src/index.css`).
- **DOM-based theme polarity detection**: Sections declare `data-theme="light"` or `data-theme="dark"` (currently `#systems` is `dark`; all other main sections are `light`).
  - `Header.tsx` probes `y = 44px` on passive `scroll` and `resize` events to switch between `.chrome-glass-light` and `.chrome-glass-dark`.
  - `ScrollWorkflowSpine.tsx` probes viewport midpoint (`window.innerHeight * 0.5`) to adapt node/pill colors, and determines the active node index against a `0.34 * innerHeight` threshold (snapping to node `06 EXECUTE` within `90px` of document bottom).

---

## 6. Data Organization (`src/data/portfolioData.ts`)

All copy, metrics, scenarios, case studies, stack groups, experience roles, and audit options are centralized in `src/data/portfolioData.ts` with strict TypeScript interfaces.

### Actively Rendered Exports
`PROFILE`, `NAV_LINKS`, `TRIAGE_SCENARIOS`, `OPERATING_PRINCIPLES`, `SYSTEM_CATEGORIES`, `CASE_STUDIES`, `STACK_GROUPS`, `EXPERIENCE_ITEMS`, `AUDIT_PAIN_OPTIONS`.

### Preserved but Currently Unrendered Exports
- `BOTTLENECK_CHIPS` — used by preserved `BottleneckSearchBar.tsx`.
- `CONTRAST_ROWS` — legacy comparison data superseded by the interactive `MODE_CONTENT` inside `HowIOperateSection.tsx`.
- `EDUCATION_ITEMS` — retained in data after Education & Certifications were intentionally removed from `BackgroundSection.tsx`.
- `PROFILE.portraitUrl` — points to `/assets/aistudio/1782385885719_ec9b1b2f.jpg`, retained after the portrait was intentionally removed from `BackgroundSection.tsx`.

---

## 7. Asset Management

- Static files in `public/` are served from web root `/` by Vite dev and copied to `dist/` during `vite build`.
- The active CV PDF lives at `public/assets/aistudio/AhmedYasinCVProfessional_eff66ce5.pdf` and is referenced directly via `PROFILE.cvPath = '/assets/aistudio/AhmedYasinCVProfessional_eff66ce5.pdf'`. When downloaded, the anchor `download` attribute saves it as `Ahmed_Yasin_CV_Professional.pdf`.
- `public/favicon.ico` and `public/assets/aistudio/1782385885719_ec9b1b2f.jpg` remain intact.

---

## 8. Environment Variables & Commands

Defined in `.env.example`:
- `VITE_INQUIRY_WEBHOOK_URL` — optional client-side Vite variable read in `src/lib/inquirySubmit.ts` (`import.meta.env.VITE_INQUIRY_WEBHOOK_URL`). When empty/unset, inquiry submission falls back to `mailto:`.
- `GEMINI_API_KEY` and `APP_URL` — present in `.env.example` from the AI Studio workspace template; **unused** by the portfolio runtime.

### NPM Scripts (`package.json`)

| Script | Command | Purpose |
| --- | --- | --- |
| `npm run dev` | `vite --port=3000 --host=0.0.0.0` | Local development server on port 3000. |
| `npm run lint` | `tsc --noEmit` | Full TypeScript type verification. |
| `npm run build` | `vite build` | Production static bundle generation into `dist/`. |
| `npm run preview` | `vite preview` | Local static preview of `dist/`. |
| `npm run clean` | `rm -rf dist server.js` | Removes build output. |
