import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Repeat,
  SearchCheck,
  UserCheck,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { OPERATING_PRINCIPLES } from '../data/portfolioData';
import {
  EditorialReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';
import { SpotlightCard } from './SpotlightCard';

type ProcessMode = 'analyzed' | 'broken';

const MODE_CONTENT = {
  broken: {
    eyebrow: 'What Happens When Steps Are Automated As-Is',
    headline: 'Speeding up an unexamined process creates rework faster.',
    summary:
      'When teams jump straight into wiring tools before mapping the underlying business workflow, unclear inputs and missing checks simply move faster across disconnected apps.',
    outcomeLabel: 'Result: Faster Rework & Hidden Exceptions',
    steps: [
      {
        num: '01',
        title: 'Unclear Inputs & Handoffs',
        detail: 'Duplicate leads, partial notes, and scattered spreadsheets enter the flow unstandardized.',
        icon: Layers,
      },
      {
        num: '02',
        title: 'Automated Without Guardrails',
        detail: 'Rules and AI run end-to-end without pausing when data is incomplete or unusual.',
        icon: Repeat,
      },
      {
        num: '03',
        title: 'Manual Cleanup & Drift',
        detail: 'Your team ends up double-checking outputs and fixing edge cases by hand anyway.',
        icon: AlertTriangle,
      },
    ],
  },
  analyzed: {
    eyebrow: 'How Business-First Analysis Works',
    headline: 'Understand the operation first—then automate what truly matters.',
    summary:
      'I start with a business analyst lens: tracing where time leaks, simplifying the workflow before writing a single rule, and keeping human judgment on high-stakes calls.',
    outcomeLabel: 'Result: Fewer Steps, Reliable Output & Team Control',
    steps: [
      {
        num: '01',
        title: 'Map Business Bottlenecks',
        detail: 'Identify where revenue, time, or accuracy actually break—and cut unnecessary steps first.',
        icon: SearchCheck,
      },
      {
        num: '02',
        title: 'Automate Repeatable Rules',
        detail: 'Build deterministic workflows with clean validation, deduplication, and automated checks.',
        icon: Cpu,
      },
      {
        num: '03',
        title: 'Protect Human Judgment',
        detail: 'Pause at clear approval gates so your team owns edge cases, pricing, and client trust.',
        icon: UserCheck,
      },
    ],
  },
} as const;

export function HowIOperateSection() {
  const [mode, setMode] = useState<ProcessMode>('analyzed');
  const prefersReduced = useReducedMotion();
  const activeContent = MODE_CONTENT[mode];
  const isAnalyzed = mode === 'analyzed';

  return (
    <section
      id="operate"
      data-theme="light"
      className="border-b border-[#0E1014]/[0.10] bg-[#F5F4F0] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#E6482E] uppercase">
              01 · Business Analysis First
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-[#0E1014] sm:text-4xl lg:text-[42px]">
                Understand the Business First. Automate Second.
              </h2>
            </MaskedHeadline>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-[1.72] text-[#424752] sm:text-[15px]">
              Good automation starts with clear operational thinking—not software
              complexity. Toggle below to see how business analysis changes the
              outcome before a single workflow is built.
            </p>
          </div>
        </div>

        <HairlineRule className="mt-9" />

        {/* Interactive Centerpiece: Broken Process vs. Business-First Analysis Toggle */}
        <EditorialReveal index={0} className="mt-10">
          <div
            className={`overflow-hidden rounded-2xl border transition-colors duration-500 ${
              isAnalyzed
                ? 'border-[#0E1014]/[0.14] bg-white shadow-[0_18px_50px_rgba(14,16,20,0.06)]'
                : 'border-amber-900/20 bg-[#FAF6F2] shadow-[0_18px_50px_rgba(120,53,15,0.05)]'
            }`}
          >
            {/* Interactive Toggle Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#0E1014]/[0.08] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
              <div
                role="tablist"
                aria-label="Compare automating a broken process versus business-first analysis"
                className="inline-grid grid-cols-2 gap-1 rounded-full border border-[#0E1014]/[0.10] bg-[#ECEAE4]/80 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'broken'}
                  onClick={() => setMode('broken')}
                  className={`flex min-h-[40px] items-center justify-center rounded-full px-4 text-xs font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer ${
                    mode === 'broken'
                      ? 'bg-[#0E1014] text-white shadow-sm'
                      : 'text-[#424752] hover:text-[#0E1014]'
                  }`}
                >
                  Automating As-Is
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'analyzed'}
                  onClick={() => setMode('analyzed')}
                  className={`flex min-h-[40px] items-center justify-center rounded-full px-4 text-xs font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer ${
                    mode === 'analyzed'
                      ? 'bg-[#E6482E] text-white shadow-sm'
                      : 'text-[#424752] hover:text-[#0E1014]'
                  }`}
                >
                  Business-First Analysis
                </button>
              </div>

              <button
                type="button"
                onClick={() => setMode(isAnalyzed ? 'broken' : 'analyzed')}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0E1014] transition-colors hover:text-[#E6482E] whitespace-nowrap cursor-pointer"
              >
                <span>
                  {isAnalyzed
                    ? 'Compare with automating as-is'
                    : 'See the Business-First approach'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Animated Interactive Comparison Stage */}
            <div className="p-6 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="max-w-[68ch]">
                    <p
                      className={`font-mono text-[11px] font-semibold tracking-[0.08em] uppercase ${
                        isAnalyzed ? 'text-[#E6482E]' : 'text-amber-800'
                      }`}
                    >
                      {activeContent.eyebrow}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#0E1014] sm:text-[26px]">
                      {activeContent.headline}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.7] text-[#424752] sm:text-[15px]">
                      {activeContent.summary}
                    </p>
                  </div>

                  {/* Visual 3-Stage Process Flow */}
                  <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {activeContent.steps.map((step, index) => {
                      const Icon = step.icon;
                      const isFinalAnalyzed = isAnalyzed && index === 2;

                      return (
                        <div
                          key={step.title}
                          className={`relative flex flex-col justify-between rounded-xl border p-5 transition-colors duration-300 ${
                            isAnalyzed
                              ? isFinalAnalyzed
                                ? 'border-[#E6482E]/45 bg-[#FFF5F3]'
                                : 'border-[#0E1014]/[0.10] bg-[#F5F4F0]/65'
                              : 'border-amber-900/15 bg-white/85'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${
                                isAnalyzed
                                  ? isFinalAnalyzed
                                    ? 'border-[#E6482E]/30 bg-[#E6482E] text-white'
                                    : 'border-[#0E1014]/12 bg-white text-[#0E1014]'
                                  : 'border-amber-800/20 bg-amber-50 text-amber-800'
                              }`}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span
                              className={`font-mono text-xs font-semibold swiss-tabular ${
                                isAnalyzed ? 'text-[#E6482E]' : 'text-amber-800/80'
                              }`}
                            >
                              {step.num}
                            </span>
                          </div>

                          <div className="mt-4">
                            <h4 className="text-base font-bold text-[#0E1014]">
                              {step.title}
                            </h4>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#424752] sm:text-[13px]">
                              {step.detail}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom Outcome Strip */}
                  <div
                    className={`mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3.5 ${
                      isAnalyzed
                        ? 'border-emerald-700/25 bg-emerald-50/90 text-emerald-950'
                        : 'border-amber-800/20 bg-amber-50/90 text-amber-950'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-xs font-semibold sm:text-sm">
                      {isAnalyzed ? (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertTriangle
                          className="h-4 w-4 shrink-0 text-amber-700"
                          aria-hidden="true"
                        />
                      )}
                      <span>{activeContent.outcomeLabel}</span>
                    </div>
                    <span className="font-mono text-[11px] opacity-80">
                      {isAnalyzed
                        ? 'Diagnose → Simplify → Automate → Human Sign-Off'
                        : 'Unexamined Process → Blind Automation → Manual Cleanup'}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </EditorialReveal>

        {/* 3 Supporting Business Analysis Spotlight Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {OPERATING_PRINCIPLES.map((principle, idx) => (
            <EditorialReveal key={principle.number} index={idx} className="h-full">
              <SpotlightCard
                tone="light"
                className="h-full rounded-2xl border border-[#0E1014]/[0.11] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#E6482E]/45 hover:shadow-[0_16px_40px_rgba(14,16,20,0.08)]"
              >
                <article className="flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#0E1014]/[0.08] pb-4">
                    <span className="font-mono text-2xl font-semibold leading-none tracking-[-0.04em] text-[#E6482E] swiss-tabular">
                      {principle.number}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.08em] text-[#424752] uppercase">
                      Principle
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-[-0.015em] text-[#0E1014]">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#424752]">
                    {principle.description}
                  </p>
                </article>
              </SpotlightCard>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
