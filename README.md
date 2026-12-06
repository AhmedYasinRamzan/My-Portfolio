# Ahmed Yasin Ramzan — Personal Portfolio

Production personal portfolio for **Ahmed Yasin Ramzan**, positioned around a business-first engineering thesis: **Better Processes. Better Business.**

Built as a client-side single-page application using **React 19**, **Vite 8**, **TypeScript**, **Tailwind CSS 4**, and **Motion (`motion/react`)** in a dual-polarity **Systems Monograph** visual language (Warm Architectural Paper `#F5F4F0` alternating with Obsidian Dark Ink `#0C0E12` and Signal Vermilion `#E6482E`).

---

## Documentation Map

This repository is documented as a self-contained engineering handover for human collaborators and AI coding assistants. Start with the file that matches what you need:

| Document | Purpose |
| --- | --- |
| [`AGENTS.md`](./AGENTS.md) | Fast-start operational rules, constraints, and verification workflow for AI coding agents. |
| [`docs/PROJECT_CONTEXT.md`](./docs/PROJECT_CONTEXT.md) | Portfolio identity, professional positioning, target audience, and section-by-section narrative. |
| [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) | Actual tech stack, directory layout, component hierarchy, data flow, assets, and scripts. |
| [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) | Color polarity tokens, typography, liquid glass chrome rules, motion craft, and accessibility. |
| [`docs/FEATURES_AND_IMPLEMENTATION.md`](./docs/FEATURES_AND_IMPLEMENTATION.md) | Deep implementation details, limitations, and verification status for every feature. |
| [`docs/DECISIONS_AND_CONSTRAINTS.md`](./docs/DECISIONS_AND_CONSTRAINTS.md) | Non-negotiable architectural/content rules, confirmed decisions, and preserved modular code. |
| [`docs/DEVELOPMENT_STATUS.md`](./docs/DEVELOPMENT_STATUS.md) | Current verified implementation state, test coverage, known warnings, and outstanding tasks. |

---

## Tech Stack (Runtime)

- **Framework**: React `^19.0.1` + Vite `^8.3.0` + TypeScript `^7.0.2`
- **Styling**: Tailwind CSS `^4.3.3` via `@tailwindcss/vite`
- **Animation**: Motion `^12.23.24` (`motion/react`)
- **Icons**: Lucide React `^0.546.0`
- **Typography**: `Plus Jakarta Sans` (UI/headings) and `JetBrains Mono` (labels/specs/tabular figures) via Google Fonts in `index.html`

*(See [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) for notes on unused starter-template dependencies still present in `package.json`.)*

---

## Local Development

```bash
# Install dependencies
npm install

# Run development server on http://localhost:3000
npm run dev

# Run TypeScript type check
npm run lint

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Environment Variables

See [`.env.example`](./.env.example).

| Variable | Required | Behavior |
| --- | --- | --- |
| `VITE_INQUIRY_WEBHOOK_URL` | Optional | If set (e.g., to an n8n webhook endpoint in Vercel Production env vars), the Free Process Audit form `POST`s JSON directly to the webhook with a 10s timeout. If empty/unset, the form opens a pre-filled `mailto:` draft and offers one-click brief copying. |

Do not commit `.env`, `.env.local`, webhook secrets, or API keys to version control.

---

## Key Maintenance Rules

1. **Evolve incrementally — do not redesign.** Preserve the Systems Monograph identity, Warm Paper / Obsidian Dark Ink polarity, and verified case-study figures.
2. **Never fabricate metrics, credentials, or experience.** All numbers in `src/data/portfolioData.ts` are reviewed and confirmed.
3. **Verify before editing and report honestly.** Read [`AGENTS.md`](./AGENTS.md) and [`docs/DECISIONS_AND_CONSTRAINTS.md`](./docs/DECISIONS_AND_CONSTRAINTS.md) before modifying code.
