import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Compass,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { OPERATE_STAGES } from '../data/portfolioData';
import {
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export function HowIOperateSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRefs = useRef<Array<HTMLElement | null>>([]);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    let rafId = 0;

    const updateActiveStage = () => {
      rafId = 0;
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const sectionRect = sectionEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Snap to the final stage cleanly when the bottom of the section enters view
      if (sectionRect.bottom <= viewportHeight * 0.84 && sectionRect.top < 0) {
        setActiveIndex(OPERATE_STAGES.length - 1);
        return;
      }

      const targetY = viewportHeight * 0.3;
      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      stageRefs.current.forEach((node, idx) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const distance = Math.abs(rect.top - targetY);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = idx;
        }
      });

      setActiveIndex(bestIndex);
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveStage);
    };

    updateActiveStage();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const handleJumpToStage = (idx: number) => {
    setActiveIndex(idx);
    const target = stageRefs.current[idx];
    if (target) {
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  const activeStage = OPERATE_STAGES[activeIndex] ?? OPERATE_STAGES[0];

  return (
    <section
      ref={sectionRef}
      id="operate"
      data-theme="light"
      className="border-b border-[#0E1014]/[0.10] bg-[#F5F4F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Column: Persistent Editorial Anchor & Stage Decision Panel (Sticky on Desktop Only) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#E6482E] uppercase">
              01 · How I Operate
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-[#0E1014] sm:text-4xl lg:text-[40px]">
                Understand the Business First. Automate Second.
              </h2>
            </MaskedHeadline>
            <p className="mt-4 text-sm leading-[1.7] text-[#424752] sm:text-[15px]">
              Good automation starts with clear operational thinking—not software
              complexity. Every engagement moves through four gated stages before
              anything touches production.
            </p>

            {/* Interactive 4-Stage Progress Rail */}
            <nav
              aria-label="Operating methodology stages"
              className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2"
            >
              {OPERATE_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => handleJumpToStage(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'border-[#0E1014] bg-[#0E1014] text-white shadow-sm'
                        : isCompleted
                          ? 'border-emerald-700/25 bg-white text-[#0E1014] hover:border-[#0E1014]/35'
                          : 'border-[#0E1014]/[0.11] bg-white/80 text-[#424752] hover:border-[#0E1014]/30 hover:text-[#0E1014]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`font-mono text-[11px] font-semibold swiss-tabular ${
                          isActive
                            ? 'text-[#E6482E]'
                            : isCompleted
                              ? 'text-emerald-700'
                              : 'text-[#424752]'
                        }`}
                      >
                        {stage.number}
                      </span>
                      <span className="truncate text-xs font-semibold">
                        {stage.label}
                      </span>
                    </div>
                    {isCompleted && (
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Dynamic Stage Decision Rule & Exit Gate (Desktop Sticky Companion) */}
            <div className="mt-5 hidden rounded-2xl border border-[#0E1014]/[0.13] bg-white p-5 shadow-[0_14px_38px_rgba(14,16,20,0.06)] lg:block">
              <div className="flex items-center justify-between gap-2 border-b border-[#0E1014]/[0.08] pb-3">
                <span className="font-mono text-[10px] font-semibold tracking-[0.09em] text-[#E6482E] uppercase">
                  Active Stage · {activeStage.number} {activeStage.label}
                </span>
                <span className="font-mono text-[10px] text-[#424752] swiss-tabular">
                  {activeIndex + 1} / {OPERATE_STAGES.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  className="mt-4 space-y-3.5"
                >
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-[0.07em] text-[#424752] uppercase">
                      Decision Rule
                    </p>
                    <p className="mt-1 text-sm font-semibold leading-snug text-[#0E1014]">
                      {activeStage.stageRule}
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-700/20 bg-emerald-50/80 px-3.5 py-3">
                    <div className="flex items-start gap-2">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-mono text-[10px] font-semibold tracking-[0.07em] text-emerald-900 uppercase">
                          Exit Gate
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-emerald-950">
                          {activeStage.exitGate}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: 4 Concise, Naturally Sized Stage Cards with Folded As-Is vs. Business-First Contrast */}
          <div className="space-y-5 lg:col-span-7">
            <HairlineRule className="lg:hidden" />

            {OPERATE_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;

              return (
                <article
                  key={stage.id}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-300 sm:p-7 ${
                    isActive
                      ? 'border-[#0E1014]/25 shadow-[0_18px_46px_rgba(14,16,20,0.08)]'
                      : 'border-[#0E1014]/[0.11] shadow-[0_8px_24px_rgba(14,16,20,0.03)] hover:border-[#0E1014]/20'
                  }`}
                >
                  {/* Crisp Top Accent Bar for Active Stage */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] transition-colors duration-300 ${
                      isActive ? 'bg-[#E6482E]' : 'bg-transparent'
                    }`}
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#0E1014]/[0.08] pb-4">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-xl font-semibold leading-none tracking-[-0.04em] swiss-tabular ${
                          isActive ? 'text-[#E6482E]' : 'text-[#0E1014]/70'
                        }`}
                      >
                        {stage.number}
                      </span>
                      <h3 className="text-lg font-bold tracking-[-0.015em] text-[#0E1014] sm:text-xl">
                        {stage.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#424752] uppercase">
                      Stage {stage.number} · {stage.label}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-[1.68] text-[#424752] sm:text-[15px]">
                    {stage.summary}
                  </p>

                  {/* Folded Inline As-Is vs. Business-First Contrast */}
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {/* As-Is Risk */}
                    <div className="rounded-xl border border-amber-900/15 bg-[#FAF6F2] p-4">
                      <div className="flex items-center gap-2">
                        <AlertTriangle
                          className="h-3.5 w-3.5 shrink-0 text-amber-800"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[10px] font-semibold tracking-[0.07em] text-amber-900 uppercase">
                          If Automated As-Is
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#424752] sm:text-[13px]">
                        {stage.asIsRisk}
                      </p>
                    </div>

                    {/* Business-First Approach */}
                    <div className="rounded-xl border border-[#0E1014]/[0.12] bg-[#F5F4F0]/75 p-4">
                      <div className="flex items-center gap-2">
                        {idx === OPERATE_STAGES.length - 1 ? (
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-emerald-700"
                            aria-hidden="true"
                          />
                        ) : (
                          <Compass
                            className="h-3.5 w-3.5 shrink-0 text-[#E6482E]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="font-mono text-[10px] font-semibold tracking-[0.07em] text-[#0E1014] uppercase">
                          Business-First Method
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#0E1014]/90 sm:text-[13px]">
                        {stage.businessFirstApproach}
                      </p>
                    </div>
                  </div>

                  {/* Mobile/Tablet Compact Exit Gate (since sticky companion is desktop-only) */}
                  <div className="mt-4 flex items-start gap-2 border-t border-[#0E1014]/[0.08] pt-3.5 lg:hidden">
                    <ShieldCheck
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <p className="text-xs leading-relaxed text-[#424752]">
                      <span className="font-semibold text-[#0E1014]">Exit gate: </span>
                      {stage.exitGate}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
