import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Check,
  CheckCircle2,
  SearchCheck,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CAPABILITY_PILLARS, STACK_GROUPS } from '../data/portfolioData';
import {
  EditorialReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';

const CAPABILITY_ICONS = [SearchCheck, Workflow, BrainCircuit] as const;
const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export function StackSection() {
  // Persistent selection (changed ONLY by click/tap or Enter/Space)
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  // Temporary hover or keyboard-focus preview (clears cleanly on mouse leave / blur)
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const hubTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReduced = useReducedMotion();

  const activeIndex = previewIndex ?? selectedIndex;
  const isPreviewing = previewIndex !== null && previewIndex !== selectedIndex;

  const activePillar = CAPABILITY_PILLARS[activeIndex] ?? CAPABILITY_PILLARS[0];
  const activeStackGroup =
    STACK_GROUPS.find((g) => g.id === activePillar.stackGroupId) ??
    STACK_GROUPS[activeIndex] ??
    STACK_GROUPS[0];

  const handlePointerEnter = (idx: number, event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse') return;
    setPreviewIndex(idx);
  };

  const handlePointerLeave = (idx: number, event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse') return;
    setPreviewIndex((current) => (current === idx ? null : current));
  };

  const handleSelectCapability = (idx: number) => {
    setSelectedIndex(idx);
    setPreviewIndex(null);
  };

  const handleHubTabKeyDown = (
    idx: number,
    event: KeyboardEvent<HTMLButtonElement>
  ) => {
    const count = CAPABILITY_PILLARS.length;
    if (count === 0) return;

    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIdx = (idx + 1) % count;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIdx = (idx - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = count - 1;
    }

    if (nextIdx === null) return;
    event.preventDefault();
    handleSelectCapability(nextIdx);
    hubTabRefs.current[nextIdx]?.focus();
  };

  return (
    <section
      id="stack"
      data-theme="light"
      className="border-b border-[#0E1014]/[0.10] bg-[#F5F4F0] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#E6482E] uppercase">
              03 · Capabilities &amp; Architecture
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#0E1014] sm:text-4xl lg:text-[42px]">
                What I Solve—And the Stack Behind It
              </h2>
            </MaskedHeadline>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-[1.7] text-[#424752] sm:text-[15px]">
              Whether you run an operations-heavy business or an agency delivering
              for clients, select a capability below to inspect the exact tools,
              guardrails, and verified outcomes behind it.
            </p>
          </div>
        </div>

        <HairlineRule className="mt-9" />

        {/* PART 1: 3-Column CRZ-Inspired Vertical Curtain-Reveal Capability Cards (WHAT) */}
        <EditorialReveal index={0} className="mt-10">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold tracking-[0.09em] text-[#424752] uppercase">
              Part 1 · Core Operational Capabilities
            </span>
            <span className="font-mono text-[10px] text-[#424752]">
              Click or press Enter to select · Hover or Tab to preview
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {CAPABILITY_PILLARS.map((pillar, idx) => {
              const Icon = CAPABILITY_ICONS[idx] ?? Workflow;
              const isSelected = idx === selectedIndex;
              const isPreviewed = idx === previewIndex && !isSelected;
              const isRevealed = isSelected || idx === previewIndex;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  aria-pressed={isSelected}
                  aria-expanded={isRevealed}
                  onClick={() => handleSelectCapability(idx)}
                  onPointerEnter={(e) => handlePointerEnter(idx, e)}
                  onPointerLeave={(e) => handlePointerLeave(idx, e)}
                  onFocus={() => setPreviewIndex(idx)}
                  onBlur={() =>
                    setPreviewIndex((current) => (current === idx ? null : current))
                  }
                  className={`capability-curtain-card group relative block w-full overflow-hidden rounded-2xl border text-left transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#E6482E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F4F0] focus-visible:outline-none cursor-pointer ${
                    isSelected
                      ? 'border-[#E6482E] shadow-[0_18px_42px_rgba(14,16,20,0.14)]'
                      : isPreviewed
                        ? 'border-[#0E1014]/45 shadow-[0_14px_34px_rgba(14,16,20,0.09)]'
                        : 'border-[#0E1014]/[0.12] shadow-[0_8px_24px_rgba(14,16,20,0.04)]'
                  }`}
                >
                  {/* REAR REVEALED LAYER — Obsidian Dark Ink (In document flow to size card cleanly) */}
                  <div
                    aria-hidden={!isRevealed}
                    className="flex h-full min-h-[300px] flex-col justify-between bg-[#0C0E12] p-6 text-[#F5F4F0] sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6482E]/50 bg-[#E6482E]/15 text-[#E6482E]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-semibold text-[#E6482E] swiss-tabular">
                            {pillar.number}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-[10px] font-semibold tracking-[0.07em] uppercase ${
                            isSelected ? 'text-[#E6482E]' : 'text-[#A1A7B3]'
                          }`}
                        >
                          {isSelected ? 'Selected' : 'Preview'}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-[#F5F4F0]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#D2D6DF] sm:text-[13px]">
                        {pillar.targetOutcome}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-white/[0.10] pt-4">
                        {pillar.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-snug text-[#F5F4F0]"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E6482E]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-5 border-t border-white/[0.08] pt-3 font-mono text-[10px] text-[#A1A7B3]">
                      {isSelected
                        ? 'Locked in implementation hub below'
                        : 'Click or press Enter to keep selected'}
                    </p>
                  </div>

                  {/* FRONT SLIDING CURTAIN LAYER — Warm Paper Surface slides vertically away */}
                  <div
                    aria-hidden={isRevealed}
                    className={`capability-curtain-front absolute inset-0 z-10 flex flex-col justify-between bg-white p-6 text-[#0E1014] sm:p-7 ${
                      isRevealed ? 'is-revealed' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0E1014]/12 bg-[#F5F4F0] text-[#0E1014]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-semibold text-[#E6482E] swiss-tabular">
                            {pillar.number}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#424752] uppercase">
                          <span>Explore</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-[#0E1014]">
                        {pillar.title}
                      </h3>

                      <p className="mt-3 text-sm leading-[1.68] text-[#424752]">
                        {pillar.problemStatement}
                      </p>
                    </div>

                    <div className="border-t border-[#0E1014]/[0.08] pt-3.5">
                      <p className="font-mono text-[10px] font-medium tracking-[0.04em] text-[#424752] uppercase">
                        Focus · Scope &amp; Deliverables
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </EditorialReveal>

        {/* PART 2: Synchronized Naturally Proportioned Animated Beam Hub (HOW) */}
        <EditorialReveal index={1} className="mt-7">
          <div className="rounded-2xl border border-[#0E1014]/[0.12] bg-white p-5 shadow-[0_18px_46px_rgba(14,16,20,0.05)] sm:p-7 lg:p-8">
            {/* Hub Header & Synchronized Capability Selector */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#0E1014]/[0.09] pb-5 lg:flex-row lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.09em] uppercase">
                  <span className="text-[#424752]">
                    Part 2 · How It&apos;s Engineered &amp; Guardrailed
                  </span>
                  <span aria-hidden="true" className="text-[#0E1014]/25">
                    ·
                  </span>
                  <span className="text-[#E6482E]">
                    {isPreviewing ? 'Previewing' : 'Selected'}: {activePillar.title}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#424752]">
                  {activeStackGroup.summary}
                </p>
              </div>

              {/* Direct Persistent Selection Controls (Syncs with Cards Above) */}
              <div
                role="tablist"
                aria-label="Select capability implementation stack"
                className="flex flex-wrap items-center gap-1 rounded-xl border border-[#0E1014]/[0.10] bg-[#ECEAE4]/70 p-1"
              >
                {CAPABILITY_PILLARS.map((pillar, idx) => {
                  const isActiveTab = idx === activeIndex;
                  const isCommitted = idx === selectedIndex;

                  return (
                    <button
                      key={`hub-tab-${pillar.id}`}
                      ref={(el) => {
                        hubTabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`beam-hub-tab-${pillar.id}`}
                      aria-selected={isCommitted}
                      aria-controls="beam-hub-panel"
                      tabIndex={isCommitted ? 0 : -1}
                      onClick={() => handleSelectCapability(idx)}
                      onKeyDown={(e) => handleHubTabKeyDown(idx, e)}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 font-mono text-[11px] font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-[#E6482E] focus-visible:outline-none whitespace-nowrap cursor-pointer ${
                        isActiveTab
                          ? 'bg-[#0E1014] text-white shadow-sm'
                          : 'text-[#424752] hover:text-[#0E1014]'
                      }`}
                    >
                      <span
                        className={`swiss-tabular ${
                          isActiveTab ? 'text-[#E6482E]' : 'text-[#424752]'
                        }`}
                      >
                        {pillar.number}
                      </span>
                      <span>{pillar.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              role="tabpanel"
              id="beam-hub-panel"
              aria-labelledby={`beam-hub-tab-${activePillar.id}`}
              tabIndex={0}
              className="rounded-xl focus-visible:ring-2 focus-visible:ring-[#E6482E] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
            {/* Desktop Synchronized Horizontal Animated Beam Architecture (lg+) */}
            <div className="mt-6 hidden lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStackGroup.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                  className="grid grid-cols-[1.2fr_76px_220px_76px_1fr] items-center"
                >
                  {/* Column 1: Tools, Platforms & Methods (Accurate Non-Exclusive Mapping) */}
                  <div className="rounded-xl border border-[#0E1014]/[0.10] bg-[#F5F4F0]/65 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#424752] uppercase">
                        Tools &amp; Platforms Used
                      </span>
                      <span className="font-mono text-[10px] text-[#424752] swiss-tabular">
                        {activeStackGroup.items.length} methods
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-xs font-medium leading-[1.85] text-[#0E1014]">
                      {activeStackGroup.items.join(' · ')}
                    </p>
                  </div>

                  {/* Animated SVG Light Beam 1 (Tools -> Guardrails Core) */}
                  <div aria-hidden="true" className="flex items-center justify-center">
                    <svg viewBox="0 0 76 32" className="h-8 w-full" fill="none">
                      <defs>
                        <linearGradient
                          id="hub-beam-in"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#E6482E" stopOpacity="0.2" />
                          <stop offset="55%" stopColor="#E6482E" stopOpacity="1" />
                          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.95" />
                        </linearGradient>
                      </defs>
                      <line
                        x1="2"
                        y1="16"
                        x2="74"
                        y2="16"
                        stroke="rgba(230, 72, 46, 0.28)"
                        strokeWidth="2"
                      />
                      <path
                        d="M 2 16 L 74 16"
                        pathLength={100}
                        stroke="url(#hub-beam-in)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray="34 66"
                        className="beam-travel-animate"
                      />
                      <circle cx="4" cy="16" r="3.5" fill="#E6482E" />
                    </svg>
                  </div>

                  {/* Column 2: Central Business Analysis & Guardrails Core */}
                  <div className="flex flex-col items-center rounded-2xl border border-[#E6482E]/55 bg-[#0C0E12] px-4 py-5 text-center text-[#F5F4F0] shadow-[0_0_0_4px_rgba(230,72,46,0.09),0_16px_34px_rgba(12,14,18,0.22)]">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6482E]/50 bg-[#E6482E]/15 text-[#E6482E]">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-2.5 font-mono text-[9.5px] font-semibold tracking-[0.09em] text-[#E6482E] uppercase">
                      Decision Core
                    </p>
                    <h3 className="mt-1 text-sm font-bold leading-snug text-[#F5F4F0]">
                      Business Analysis &amp; Guardrails
                    </h3>
                    <p className="mt-2 border-t border-white/[0.10] pt-2 font-mono text-[10px] text-[#A1A7B3]">
                      {activeStackGroup.category}
                    </p>
                  </div>

                  {/* Animated SVG Light Beam 2 (Guardrails Core -> Verified Proof) */}
                  <div aria-hidden="true" className="flex items-center justify-center">
                    <svg viewBox="0 0 76 32" className="h-8 w-full" fill="none">
                      <defs>
                        <linearGradient
                          id="hub-beam-out"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.95" />
                          <stop offset="50%" stopColor="#E6482E" stopOpacity="1" />
                          <stop offset="100%" stopColor="#10B981" stopOpacity="0.95" />
                        </linearGradient>
                      </defs>
                      <line
                        x1="2"
                        y1="16"
                        x2="74"
                        y2="16"
                        stroke="rgba(16, 185, 129, 0.28)"
                        strokeWidth="2"
                      />
                      <path
                        d="M 2 16 L 74 16"
                        pathLength={100}
                        stroke="url(#hub-beam-out)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray="34 66"
                        className="beam-travel-animate-delayed"
                      />
                      <circle cx="72" cy="16" r="3.5" fill="#10B981" />
                    </svg>
                  </div>

                  {/* Column 3: Verified Proof Outcome (Emerald Strictly for Verified Evidence) */}
                  <div className="rounded-xl border border-emerald-700/30 bg-emerald-50/75 p-5">
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <h3 className="text-sm font-bold text-[#0E1014]">
                        {activeStackGroup.outcomeTitle}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#424752]">
                      {activeStackGroup.outcomeDescription}
                    </p>
                    <div className="mt-3 border-t border-emerald-700/15 pt-2.5">
                      <p className="font-mono text-[9.5px] font-semibold tracking-[0.07em] text-emerald-900 uppercase">
                        Verified Project Examples
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-medium leading-relaxed text-emerald-900">
                        {activeStackGroup.outcomeMetric}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Mobile & Tablet Vertical Implementation Flow (< lg) */}
            <div className="mt-5 lg:hidden">
              <div className="rounded-xl border border-[#0E1014]/[0.10] bg-[#F5F4F0]/65 p-4">
                <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#424752] uppercase">
                  Tools &amp; Platforms Used
                </p>
                <p className="mt-2 font-mono text-xs font-medium leading-relaxed text-[#0E1014]">
                  {activeStackGroup.items.join(' · ')}
                </p>
              </div>

              <div className="flex flex-col items-center py-2" aria-hidden="true">
                <div className="h-5 w-[2px] bg-gradient-to-b from-[#E6482E] to-amber-500" />
                <ArrowDown className="h-3.5 w-3.5 text-[#E6482E]" />
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#E6482E]/50 bg-[#0C0E12] px-4 py-3.5 text-[#F5F4F0]">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6482E]/20 text-[#E6482E]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[9.5px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                    Filtered Through
                  </p>
                  <p className="text-sm font-bold">
                    Business Analysis &amp; Guardrails
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center py-2" aria-hidden="true">
                <div className="h-5 w-[2px] bg-gradient-to-b from-amber-500 to-emerald-600" />
                <ArrowDown className="h-3.5 w-3.5 text-emerald-700" />
              </div>

              <div className="rounded-xl border border-emerald-700/30 bg-emerald-50/85 p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-bold text-[#0E1014]">
                    {activeStackGroup.outcomeTitle}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#424752]">
                  {activeStackGroup.outcomeDescription}
                </p>
                <div className="mt-2.5 border-t border-emerald-700/15 pt-2">
                  <p className="font-mono text-[9.5px] font-semibold tracking-[0.07em] text-emerald-900 uppercase">
                    Verified Project Examples
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-medium leading-relaxed text-emerald-900">
                    {activeStackGroup.outcomeMetric}
                  </p>
                </div>
              </div>
            </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
