import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  X,
} from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { SystemDiagramSvg } from './SystemDiagramSvg';

interface CaseStudyDrawerProps {
  caseStudy: CaseStudy | null;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onClose: () => void;
  onAuditSimilar: (study: CaseStudy) => void;
}

export function CaseStudyDrawer({
  caseStudy,
  onSelectCaseStudy,
  onClose,
  onAuditSimilar,
}: CaseStudyDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const currentIndex = caseStudy
    ? CASE_STUDIES.findIndex((c) => c.id === caseStudy.id)
    : -1;

  const prevStudy =
    currentIndex >= 0
      ? CASE_STUDIES[(currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length]
      : null;

  const nextStudy =
    currentIndex >= 0
      ? CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length]
      : null;

  useEffect(() => {
    if (!caseStudy) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    scrollContainerRef.current?.scrollTo({ top: 0 });
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && prevStudy) {
        onSelectCaseStudy(prevStudy);
      } else if (event.key === 'ArrowRight' && nextStudy) {
        onSelectCaseStudy(nextStudy);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [caseStudy, onClose, onSelectCaseStudy, prevStudy, nextStudy]);

  if (!caseStudy) return null;

  const displayIndex = `0${currentIndex + 1} / 0${CASE_STUDIES.length}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center sm:p-4 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-monograph-title"
    >
      {/* Obsidian Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#0C0E12]/80 backdrop-blur-sm transition-opacity duration-200"
      />

      {/* Full-Bleed Immersive Monograph Modal */}
      <div className="relative z-10 flex h-full w-full max-w-[1340px] flex-col overflow-hidden bg-[#0C0E12] text-[#F5F4F0] shadow-[0_32px_90px_rgba(0,0,0,0.65)] sm:max-h-[92vh] sm:rounded-2xl sm:border sm:border-white/[0.14]">
        {/* Sticky Monograph Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.10] bg-[#14171E] px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5 font-mono text-[11px] tracking-[0.07em] uppercase">
            <span className="font-semibold text-[#F5F4F0] swiss-tabular">
              {displayIndex}
            </span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            {caseStudy.isFlagship && (
              <>
                <span className="font-semibold text-[#E6482E]">Flagship</span>
                <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                  ·
                </span>
              </>
            )}
            <span className="hidden truncate text-[#A1A7B3] sm:inline">
              {caseStudy.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Desktop Prev / Next System Cycling */}
            {prevStudy && nextStudy && (
              <div className="hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(prevStudy)}
                  aria-label={`Previous system: ${prevStudy.title}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 font-mono text-[11px] font-medium text-[#F5F4F0] transition-colors hover:border-white/35 hover:bg-white/10 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(nextStudy)}
                  aria-label={`Next system: ${nextStudy.title}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 font-mono text-[11px] font-medium text-[#F5F4F0] transition-colors hover:border-white/35 hover:bg-white/10 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            <span className="hidden px-2 font-mono text-[10px] tracking-[0.06em] text-[#A1A7B3] uppercase md:inline">
              ESC
            </span>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study monograph"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F5F4F0] transition-colors hover:border-[#E6482E] hover:bg-[#E6482E] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable 2-Column Dual-Polarity Monograph Body */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto">
          <div className="grid min-h-full grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Plain-English Business Story (Problem -> Analysis -> System Made) */}
            <div className="bg-[#F5F4F0] px-5 py-7 text-[#0E1014] sm:px-8 sm:py-9 lg:col-span-5 lg:border-r lg:border-white/10">
              <div className="space-y-8">
                {/* Title & Specs */}
                <div>
                  <h2
                    id="case-study-monograph-title"
                    className="text-2xl font-bold leading-[1.14] tracking-[-0.025em] text-[#0E1014] sm:text-[28px]"
                  >
                    {caseStudy.title}
                  </h2>

                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] font-medium text-[#424752] swiss-tabular">
                    {caseStudy.specs.map((spec, idx) => (
                      <span key={spec} className="inline-flex items-center gap-2">
                        <span>{spec}</span>
                        {idx < caseStudy.specs.length - 1 && (
                          <span aria-hidden="true" className="text-[#0E1014]/25">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 01 / The Problem */}
                <section className="border-t border-[#0E1014]/[0.10] pt-6">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.09em] text-[#E6482E] uppercase">
                    01 · The Problem
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.72] text-[#0E1014] sm:text-[15px]">
                    {caseStudy.plainProblem}
                  </p>
                </section>

                {/* 02 / How I Analyzed It */}
                <section className="border-t border-[#0E1014]/[0.10] pt-6">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.09em] text-[#E6482E] uppercase">
                    02 · How I Analyzed It
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.72] text-[#0E1014] sm:text-[15px]">
                    {caseStudy.howIAnalyzed}
                  </p>

                  <div className="mt-4 divide-y divide-[#0E1014]/[0.08] overflow-hidden rounded-xl border border-[#0E1014]/[0.12] bg-white">
                    {caseStudy.strategicDecision.eliminated && (
                      <div className="bg-[#ECEAE4]/55 p-4">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.07em] text-[#424752] uppercase">
                          Removed First
                        </span>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#424752]">
                          {caseStudy.strategicDecision.eliminated}
                        </p>
                      </div>
                    )}

                    <div className="bg-white p-4">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.07em] text-[#0E1014] uppercase">
                        Automated
                      </span>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0E1014]">
                        {caseStudy.strategicDecision.automated}
                      </p>
                    </div>

                    <div className="bg-[#FFF5F3] p-4">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.07em] text-[#C6351E] uppercase">
                        Kept Human
                      </span>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0E1014]">
                        {caseStudy.strategicDecision.keptHuman}
                      </p>
                    </div>
                  </div>
                </section>

                {/* 03 / How the System Was Made & Verified */}
                <section className="border-t border-[#0E1014]/[0.10] pt-6">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.09em] text-[#E6482E] uppercase">
                    03 · How the System Was Made
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.72] text-[#0E1014] sm:text-[15px]">
                    {caseStudy.howItWasMade}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#0E1014]/[0.12] bg-[#0E1014]/[0.10] sm:grid-cols-2">
                    {caseStudy.verificationMetrics.map((metric) => (
                      <div key={metric.label} className="bg-white p-3.5">
                        <p className="font-mono text-[10px] tracking-[0.06em] text-[#424752] uppercase">
                          {metric.label}
                        </p>
                        <p className="mt-1 font-mono text-sm font-semibold text-[#0E1014] swiss-tabular">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-700/20 bg-emerald-50 p-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <p className="text-xs leading-relaxed text-[#0E1014] sm:text-sm">
                      {caseStudy.verificationSummary}
                    </p>
                  </div>
                </section>
              </div>
            </div>

            {/* Right Column: Technical Architecture & Interactive Node Inspector */}
            <div className="ink-grid-bg px-5 py-7 text-[#F5F4F0] sm:px-8 sm:py-9 lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.09em] text-[#E6482E] uppercase">
                04 · Under the Hood — Interactive Architecture
              </p>
              <p className="mt-2.5 max-w-[62ch] text-sm leading-[1.7] text-[#A1A7B3] sm:text-[15px]">
                {caseStudy.architectureSummary}
              </p>

              {/* Step-Through Clickable Node Inspector */}
              <div className="mt-6">
                <SystemDiagramSvg diagramId={caseStudy.diagramId} interactive />
              </div>

              {/* Deeper Technical Details */}
              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <p className="font-mono text-[10px] font-semibold tracking-[0.09em] text-[#A1A7B3] uppercase">
                  Key Engineering Decisions
                </p>
                <ul className="mt-4 space-y-3">
                  {caseStudy.architectureHighlights.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#F5F4F0]"
                    >
                      <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#E6482E] swiss-tabular">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Monograph Bottom Action Bar */}
        <div className="flex items-center justify-between gap-3 border-t border-white/[0.10] bg-[#14171E] px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Mobile Prev/Next Controls */}
          <div className="flex items-center gap-1.5 sm:hidden">
            {prevStudy && (
              <button
                type="button"
                onClick={() => onSelectCaseStudy(prevStudy)}
                aria-label="Previous case study"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F5F4F0] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            {nextStudy && (
              <button
                type="button"
                onClick={() => onSelectCaseStudy(nextStudy)}
                aria-label="Next case study"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F5F4F0] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <span className="hidden font-mono text-[11px] text-[#A1A7B3] sm:inline">
            Use ← / → keys to browse all {CASE_STUDIES.length} systems · ESC to close
          </span>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="hidden h-10 items-center justify-center rounded-full border border-white/15 bg-transparent px-4 text-xs font-semibold text-[#F5F4F0] transition-colors hover:border-white/40 sm:inline-flex cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onAuditSimilar(caseStudy);
              }}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#E6482E] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#F5F4F0] hover:text-[#0E1014] whitespace-nowrap cursor-pointer sm:h-10"
            >
              <span>Audit a Similar Process</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
