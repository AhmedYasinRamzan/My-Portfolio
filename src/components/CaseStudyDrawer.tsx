import { useEffect, useRef } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { CaseStudy } from '../data/portfolioData';
import { SystemDiagramSvg } from './SystemDiagramSvg';

interface CaseStudyDrawerProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onStartConversation: () => void;
}

export function CaseStudyDrawer({
  caseStudy,
  onClose,
  onStartConversation,
}: CaseStudyDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!caseStudy) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end sm:p-3"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#0F1115]/35 backdrop-blur-[3px] transition-opacity duration-200"
      />

      {/* Frosted Liquid Glass Slide-Over Panel */}
      <div className="glass-panel-strong relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden sm:rounded-3xl">
        {/* Sticky Drawer Header */}
        <div className="flex items-start justify-between gap-4 border-b border-black/[0.06] bg-white/65 px-5 py-5 sm:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[#3D434D] uppercase">
              {caseStudy.isFlagship && (
                <>
                  <span className="font-semibold text-[#E6482E]">Flagship</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span>{caseStudy.category}</span>
            </div>
            <h2
              id="case-study-drawer-title"
              className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-[#0F1115] sm:text-2xl"
            >
              {caseStudy.title}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#3D434D]">
              {caseStudy.specs.map((spec, idx) => (
                <span key={spec} className="inline-flex items-center gap-2">
                  <span>{spec}</span>
                  {idx < caseStudy.specs.length - 1 && (
                    <span aria-hidden="true" className="text-[#3D434D]/40">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study drawer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white/85 text-[#0F1115] transition-colors hover:border-[#0F1115] hover:text-[#E6482E] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <div className="space-y-8">
            {/* 1. Business Bottleneck */}
            <section>
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                01 / Business Bottleneck
              </p>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#0F1115] sm:text-[15px]">
                {caseStudy.bottleneck}
              </p>
            </section>

            {/* 2. Strategic Decision */}
            <section className="border-t border-black/[0.06] pt-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                02 / Strategic Decision — Automated vs. Kept Human
              </p>

              <div className="mt-4 divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.08] bg-white/75">
                {caseStudy.strategicDecision.eliminated && (
                  <div className="bg-[#F1F3F6]/60 p-4 sm:p-5">
                    <span className="inline-block rounded-full border border-black/10 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#3D434D] uppercase">
                      Eliminated
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#3D434D]">
                      {caseStudy.strategicDecision.eliminated}
                    </p>
                  </div>
                )}

                <div className="bg-white/80 p-4 sm:p-5">
                  <span className="inline-block rounded-full border border-[#0F1115] bg-[#0F1115] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-white uppercase">
                    Automated
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#0F1115]">
                    {caseStudy.strategicDecision.automated}
                  </p>
                </div>

                <div className="bg-[#FFF6F4]/90 p-4 sm:p-5">
                  <span className="inline-block rounded-full border border-[#E6482E]/35 bg-[#E6482E]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#C6351E] uppercase">
                    Kept Human
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#0F1115]">
                    {caseStudy.strategicDecision.keptHuman}
                  </p>
                </div>
              </div>
            </section>

            {/* 3. System Architecture (Responsive SVG + Highlights) */}
            <section className="border-t border-black/[0.06] pt-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                03 / System Architecture
              </p>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#3D434D] sm:text-[15px]">
                {caseStudy.architectureSummary}
              </p>

              <div className="mt-4 overflow-hidden rounded-2xl">
                <SystemDiagramSvg diagramId={caseStudy.diagramId} />
              </div>

              <ul className="mt-4 space-y-2.5">
                {caseStudy.architectureHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F1115]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E6482E]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 4. Verification */}
            <section className="border-t border-black/[0.06] pt-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                04 / Verification
              </p>

              <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-black/[0.08] bg-black/[0.06] sm:grid-cols-2">
                {caseStudy.verificationMetrics.map((metric) => (
                  <div key={metric.label} className="bg-white/90 p-4">
                    <p className="font-mono text-[10px] tracking-[0.06em] text-[#3D434D] uppercase">
                      {metric.label}
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold text-[#0F1115] swiss-tabular">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-emerald-500/20 bg-emerald-50/75 p-4">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-[#0F1115] sm:text-sm">
                  {caseStudy.verificationSummary}
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Sticky Drawer Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] bg-white/70 px-5 py-4 sm:px-8">
          <span className="font-mono text-[11px] text-[#3D434D]">
            Press ESC to close
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center justify-center rounded-full border border-black/10 bg-white/90 px-4 text-xs font-semibold text-[#0F1115] transition-colors hover:border-[#0F1115] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              data-cursor="AUDIT"
              onClick={() => {
                onClose();
                onStartConversation();
              }}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#0F1115] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#E6482E] cursor-pointer"
            >
              Audit a Similar Process
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
