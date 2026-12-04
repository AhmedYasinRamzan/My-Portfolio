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

    // Focus the close button for keyboard accessibility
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
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#111111]/45 backdrop-blur-[1px] transition-opacity duration-200"
      />

      {/* Slide-Over Panel */}
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[#E5E5E0] bg-white shadow-2xl">
        {/* Sticky Drawer Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E5E0] bg-[#F8F8F6] px-5 py-5 sm:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[#555555] uppercase">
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
              className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-[#111111] sm:text-2xl"
            >
              {caseStudy.title}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#555555]">
              {caseStudy.specs.map((spec, idx) => (
                <span key={spec} className="inline-flex items-center gap-2">
                  <span>{spec}</span>
                  {idx < caseStudy.specs.length - 1 && (
                    <span aria-hidden="true" className="text-[#E5E5E0]">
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
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#E5E5E0] bg-white text-[#111111] transition-colors hover:border-[#111111] hover:text-[#E6482E] cursor-pointer"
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
              <p className="mt-2.5 text-sm leading-[1.7] text-[#111111] sm:text-[15px]">
                {caseStudy.bottleneck}
              </p>
            </section>

            {/* 2. Strategic Decision (What Was Automated vs. Kept Human) */}
            <section className="border-t border-[#E5E5E0] pt-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                02 / Strategic Decision — Automated vs. Kept Human
              </p>

              <div className="mt-4 divide-y divide-[#E5E5E0] border border-[#E5E5E0]">
                {caseStudy.strategicDecision.eliminated && (
                  <div className="bg-[#F8F8F6] p-4 sm:p-5">
                    <span className="inline-block border border-[#E5E5E0] bg-white px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#555555] uppercase">
                      Eliminated
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                      {caseStudy.strategicDecision.eliminated}
                    </p>
                  </div>
                )}

                <div className="bg-white p-4 sm:p-5">
                  <span className="inline-block border border-[#111111] bg-[#111111] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-white uppercase">
                    Automated
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#111111]">
                    {caseStudy.strategicDecision.automated}
                  </p>
                </div>

                <div className="bg-[#FFF7F5] p-4 sm:p-5">
                  <span className="inline-block border border-[#E6482E]/40 bg-[#E6482E]/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#C6351E] uppercase">
                    Kept Human
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#111111]">
                    {caseStudy.strategicDecision.keptHuman}
                  </p>
                </div>
              </div>
            </section>

            {/* 3. System Architecture (Responsive SVG + Highlights) */}
            <section className="border-t border-[#E5E5E0] pt-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                03 / System Architecture
              </p>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#555555] sm:text-[15px]">
                {caseStudy.architectureSummary}
              </p>

              <div className="mt-4">
                <SystemDiagramSvg diagramId={caseStudy.diagramId} />
              </div>

              <ul className="mt-4 space-y-2.5">
                {caseStudy.architectureHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#111111]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#111111]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 4. Verification */}
            <section className="border-t border-[#E5E5E0] pt-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                04 / Verification
              </p>

              <div className="mt-4 grid grid-cols-1 gap-px border border-[#E5E5E0] bg-[#E5E5E0] sm:grid-cols-2">
                {caseStudy.verificationMetrics.map((metric) => (
                  <div key={metric.label} className="bg-white p-4">
                    <p className="font-mono text-[10px] tracking-[0.06em] text-[#555555] uppercase">
                      {metric.label}
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold text-[#111111] swiss-tabular">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-start gap-2.5 border border-[#E5E5E0] bg-[#F8F8F6] p-4">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-[#555555] sm:text-sm">
                  {caseStudy.verificationSummary}
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Sticky Drawer Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E0] bg-[#F8F8F6] px-5 py-4 sm:px-8">
          <span className="font-mono text-[11px] text-[#555555]">
            Press ESC to close
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center justify-center border border-[#E5E5E0] bg-white px-4 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartConversation();
              }}
              className="inline-flex h-10 items-center justify-center bg-[#111111] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#E6482E] cursor-pointer"
            >
              Discuss a Similar System
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
