# Design System

This portfolio follows an editorial **Systems Monograph** visual direction: high-craft typographic hierarchy, crisp architectural geometry, deliberate dark/light chapter contrast, and restrained optical glass chrome.

**Design mandate**: Evolve this established visual language incrementally — do **not** replace it with generic SaaS gradients, neon cyberpunk themes, or bloated pill badges.

---

## 1. Dual-Polarity Color System

Defined in `src/index.css` under `@theme`:

### Warm Architectural Paper Polarity (`data-theme="light"`)
Used for `#hero`, `#operate`, `#stack`, `#background`, `#contact`, and the left narrative pane of `CaseStudyDrawer`.

| Token | Hex | Usage |
| --- | --- | --- |
| `--color-paper` | `#F5F4F0` | Primary page canvas (warm drafting paper rather than sterile white). |
| `--color-paper-surface` | `#FFFFFF` | Elevated cards, interactive tabs, spotlight containers. |
| `--color-paper-stone` | `#ECEAE4` | Subtle recessed wells, tab tracks, eliminated/cut states. |
| `--color-ink` | `#0E1014` | Primary headings, high-contrast buttons, dark anchors. |
| `--color-graphite` | `#424752` | Body copy, muted metadata, secondary labels. |

### Obsidian Dark Ink Polarity (`data-theme="dark"`)
Used for the `#systems` showcase chapter, `WorkflowLoader`, `CaseStudyDrawer` shell & architecture column, `StackSection` Strategy Core hub, `ContactSection` guided audit card, and `Toast`.

| Token | Hex | Usage |
| --- | --- | --- |
| `--color-obsidian` | `#0C0E12` | Dark showcase canvas and monograph backdrop base. |
| `--color-carbon` | `#14171E` | Dark Bento cards, input fields, modal bars. |
| `--color-carbon-elevated` | `#1A1E27` | Subtle hover elevation and interactive diagram nodes. |
| `--color-silver` | `#A1A7B3` | Secondary body copy and muted labels on dark surfaces. |

*(Historical note: Early creative-direction discussions referenced `#0F1115` as "Deep Ink." In the implemented CSS tokens in `src/index.css`, light-mode Ink is `#0E1014` and dark-mode Obsidian is `#0C0E12` — always use the implemented `src/index.css` tokens for visual consistency.)*

### Surgical Accent & Semantic Status

| Role | Value | Usage |
| --- | --- | --- |
| **Signal Vermilion** (`--color-vermilion`) | `#E6482E` | Singular brand accent: primary CTAs, active tabs/nodes, human-in-the-loop gate highlights, focus outlines, text selection, and animated workflow beams. |
| **Verified / Safe Emerald** | Tailwind `emerald-50` / `emerald-400` / `emerald-700` | Completed human checks, verified tests, executed spine nodes, confirmed webhook submission, and business outcome cards. |
| **Caution / Unsent Amber** | Tailwind `amber-50` / `amber-400` / `amber-800` | `Automating As-Is` warning state in `#operate` and `Email Draft Prepared — Not Yet Sent` banner in `ContactSection`. |

---

## 2. Architectural Grid Surfaces

Defined in `src/index.css` as static, zero-GPU-cost CSS background gradients (`64px × 64px` subtle architectural graph paper):

- **`.paper-grid-bg`**: `#F5F4F0` with `rgba(14, 16, 20, 0.032)` hairlines (used on `#hero` and `#contact`).
- **`.ink-grid-bg`**: `#0C0E12` with `rgba(255, 255, 255, 0.035)` hairlines (used on `WorkflowLoader`, `#systems`, right column of `CaseStudyDrawer`, and preserved `BottleneckSearchBar`).

---

## 3. Typography Hierarchy

Loaded via Google Fonts in `index.html` and mapped in `src/index.css`:

- **Primary Sans (`--font-sans`)**: `"Plus Jakarta Sans"` (`400`, `500`, `600`, `700`) — used for editorial headlines, card titles, body copy, and interactive buttons.
  - Display hero `<h1>`: `clamp(2.85rem, 5.7vw, 4.95rem)`, `font-bold`, `leading-[0.98]`, `tracking-[-0.035em]`.
  - Section `<h2>`: `text-3xl sm:text-4xl lg:text-[42px]`, `font-bold`, `tracking-[-0.025em]`.
  - `h1, h2, h3` apply `text-wrap: balance`.
- **Technical Mono (`--font-mono`)**: `"JetBrains Mono"` (`400`, `500`, `600`) — used strictly for section eyebrows (`01 · Business Analysis First`), step indices (`01`, `N01`), proof metrics, workflow statuses, specs, and labels.
- **`.swiss-tabular`**: Applies `font-variant-numeric: tabular-nums` to all numeric indices, metrics (`12.3% → 5.6%`, `18 / 18`), and step numbers so figures align cleanly without layout jitter.

---

## 4. Layout, Spacing & Viewport Clearance

- **Content container**: Centered `max-w-[1200px]` with responsive horizontal padding `px-5 sm:px-8`.
- **Vertical rhythm**: Major sections use generous editorial padding (`py-24 sm:py-28 lg:py-32`), divided cleanly by `1px` hairlines (`border-b` + animated `HairlineRule`).
- **Left Workflow Spine clearance**: On `xl` screens (`1280px–1535px`), the main content wrapper in `src/App.tsx` applies `xl:pl-32 2xl:pl-0` so the fixed left `ScrollWorkflowSpine` (`left-5`) never overlaps section headings or cards. On `2xl+`, the centered `1200px` container has sufficient natural left margin.
- **Root overflow protection**: `src/App.tsx` wraps the page in `overflow-x-clip` (not `overflow-x-hidden`, preserving `position: sticky` on `Header`).

---

## 5. Liquid / Optical Glass Discipline

Frosted optical glass (`.chrome-glass-light` and `.chrome-glass-dark` in `src/index.css`, using `backdrop-filter: blur(18px) saturate(160%)` with subtle specular top inner-highlights) is **reserved exclusively for floating chrome**:

1. `Header` sticky navigation pill and mobile sheet.
2. `ScrollWorkflowSpine` floating node label pills.
3. `Toast` floating notification banner.

**Hard technical rule**: Do **not** apply `backdrop-blur` together with Framer Motion `layout`, `layoutId`, or `scale` transitions on content cards — earlier iterations hit a Chrome compositing flash ("frosted overlay flash") on interactive state changes. Content cards use crisp solid surfaces (`bg-white`, `bg-[#14171E]`) with subtle borders and `SpotlightCard` hover lighting instead.

---

## 6. Motion & Interaction Craft

Motion is concentrated in purposeful, high-signal places rather than noisy background effects:

- **Editorial easing curve**: `[0.16, 1, 0.3, 1]` used consistently across hero entrances, `ScrollReveal` primitives (`MaskedHeadline`, `HairlineRule`, `EditorialReveal`), `HowIOperateSection`, and `WorkflowLoader`.
- **Guaranteed scroll reveal reliability (`src/components/ScrollReveal.tsx`)**: All scroll reveals attach `useInView(containerRef, { once: true, amount: 'some' })` to a **non-transformed outer wrapper** (fixing an earlier bug where `whileInView` on an `overflow-hidden` element offset by `y: '100%'` stayed invisible).
- **Scroll-synced physics**: `Header` progress rail and `ScrollWorkflowSpine` active wire use `useScroll()` + `useSpring(...)` for fluid momentum.
- **60fps mouse spotlight (`SpotlightCard.tsx`)**: Updates `--spot-x` and `--spot-y` CSS custom properties directly on `onPointerMove` (mouse pointers only — zero React re-renders, disabled on touch).
- **CSS SVG beam animations**: `StackSection` (`.beam-travel-animate`, `.beam-travel-animate-delayed`) and preserved `BottleneckSearchBar` (`.border-beam-svg-dash`) use normalized `pathLength={100}` SVG stroke-dashoffset animations, avoiding Chrome subpixel bleed on rounded pill borders.

---

## 7. Responsive Design & Accessibility

- **Touch targets**: Interactive buttons and mobile controls target `>= 40px–44px` minimum height (`h-11`, `min-h-[44px]`, `min-h-[56px]` on mobile diagram steppers).
- **Adaptive desktop vs. mobile visualizations**:
  - `ScrollWorkflowSpine`: Desktop-only (`hidden xl:flex`); mobile/tablet rely on the integrated scroll-progress bar in `Header`.
  - `SystemDiagramSvg`: Horizontal SVG (`sm+`) switches to an accessible vertical touch-button stepper (`< sm`).
  - `StackSection`: 3-column SVG Animated Beam Hub (`lg+`) switches to a vertical tab-driven flow (`< lg`).
- **Keyboard & ARIA**:
  - `role="tablist"` / `role="tab"` / `aria-selected` on Triage scenarios, `HowIOperateSection` toggle, `SystemsSection` category filter, and mobile `StackSection` selector.
  - `CaseStudyDrawer` uses `role="dialog"`, `aria-modal="true"`, body scroll lock, initial focus on the Close button, `Escape` to close, and `ArrowLeft`/`ArrowRight` to cycle studies.
  - `WorkflowLoader` uses `role="status"`, `aria-live="polite"`, `aria-busy`, `Escape` dismissal, and `Skip` button.
  - `ContactSection` validation and failure messages render inside `role="alert"`.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**:
  - Global CSS in `src/index.css` disables smooth scrolling, halts SVG beam animations, and clamps transition/animation durations to `0.01ms`.
  - `WorkflowLoader` checks `window.matchMedia('(prefers-reduced-motion: reduce)')` synchronously before first render AND tracks `useReducedMotion()` so the curtain never flashes or animates for reduced-motion users.
  - `ScrollReveal`, `HeroSection`, `Header`, `ScrollWorkflowSpine`, `HowIOperateSection`, and `ContactSection` all consult `useReducedMotion()`.
