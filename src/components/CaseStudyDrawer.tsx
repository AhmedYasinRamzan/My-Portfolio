import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Scissors,
  UserCheck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { SystemDiagramSvg } from './SystemDiagramSvg';

interface CaseStudyDrawerProps {
  caseStudy: CaseStudy | null;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onClose: () => void;
  onAuditSimilar: (study: CaseStudy) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function CaseStudyDrawer({
  caseStudy,
  onSelectCaseStudy,
  onClose,
  onAuditSimilar,
}: CaseStudyDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  const currentIndex = caseStudy
    ? CASE_STUDIES.findIndex((s) => s.id === caseStudy.id)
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
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && prevStudy) {
        onSelectCaseStudy(prevStudy);
      } else if (e.key === 'ArrowRight' && nextStudy) {
        onSelectCaseStudy(nextStudy);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [caseStudy, onClose, onSelectCaseStudy, prevStudy, nextStudy]);

  return (
    <AnimatePresence>
      {caseStudy && (
        <motion.div
          key="case-study-modal"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[1160px] flex-col overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0B0D12] text-[#F3F2EE] shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0C0E13] px-5 py-4 sm:px-8">
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.1em] uppercase">
                <span className="text-[#FF4F2B] swiss-tabular">
                  SYSTEM 0{currentIndex + 1} / 0{CASE_STUDIES.length}
                </span>
                <span className="text-white/20">·</span>
                <span className="text-[#8A909E]">{caseStudy.category}</span>
              </div>

              <div className="flex items-center gap-2">
                {prevStudy && (
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(prevStudy)}
                    aria-label="Previous system"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] text-[#8A909E] transition-colors hover:border-white/30 hover:text-[#F3F2EE] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                {nextStudy && (
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(nextStudy)}
                    aria-label="Next system"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] text-[#8A909E] transition-colors hover:border-white/30 hover:text-[#F3F2EE] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.05] text-[#F3F2EE] transition-colors hover:border-[#FF4F2B] hover:bg-[#FF4F2B] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
              {/* Left Narrative Column */}
              <div className="space-y-7 border-b border-white/[0.08] p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0">
                <div>
                  <h2
                    id="case-study-title"
                    className="text-2xl font-semibold tracking-[-0.03em] text-[#F3F2EE] sm:text-4xl"
                  >
                    {caseStudy.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#8A909E]">
                    {caseStudy.summary}
                  </p>
                </div>

                {/* Problem / Analysis / System Built */}
                <div className="space-y-5">
                  <div className="rounded-2xl border border-white/[0.07] bg-[#0F1218] p-5">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#8A909E] uppercase">
                      01 · The Operational Mess
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#F3F2EE]/90">
                      {caseStudy.plainProblem}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.07] bg-[#0F1218] p-5">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#8A909E] uppercase">
                      02 · Diagnostic Finding
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#F3F2EE]/90">
                      {caseStudy.howIAnalyzed}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.07] bg-[#0F1218] p-5">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#8A909E] uppercase">
                      03 · What Was Built &amp; Verified
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#F3F2EE]/90">
                      {caseStudy.howItWasMade}
                    </p>
                  </div>
                </div>

                {/* Deliberate Decision Split */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {caseStudy.strategicDecision.eliminated && (
                    <div className="rounded-2xl border border-white/[0.07] bg-[#12151D] p-4">
                      <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] text-[#8A909E] uppercase">
                        <Scissors className="h-3.5 w-3.5 text-[#F3F2EE]" />
                        <span>Eliminated</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#F3F2EE]/85">
                        {caseStudy.strategicDecision.eliminated}
                      </p>
                    </div>
                  )}

                  <div className="rounded-2xl border border-[#FF4F2B]/30 bg-[#FF4F2B]/[0.06] p-4">
                    <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] text-[#FF4F2B] uppercase">
                      <UserCheck className="h-3.5 w-3.5" />
                      <span>Kept Human · Not Automated</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#F3F2EE]/90">
                      {caseStudy.notAutomated ?? caseStudy.strategicDecision.keptHuman}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Architecture & Verification Column */}
              <div className="flex flex-col justify-between gap-6 bg-[#07080B] p-6 sm:p-8 lg:col-span-5">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#FF4F2B] uppercase">
                      <Cpu className="h-3.5 w-3.5" />
                      <span>04 · Verified Architecture</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#8A909E]">
                      {caseStudy.architectureSummary}
                    </p>
                  </div>

                  {/* Interactive N01–N04 Schematic */}
                  <div className="rounded-2xl border border-white/[0.08] bg-[#0C0E13] p-4">
                    <SystemDiagramSvg diagramId={caseStudy.diagramId} />
                  </div>

                  {/* Verification Metrics */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {caseStudy.verificationMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/[0.08] bg-[#0C0E13] p-3"
                      >
                        <p className="font-mono text-[9px] tracking-[0.08em] text-[#8A909E] uppercase">
                          {m.label}
                        </p>
                        <p className="mt-1 font-mono text-xs font-semibold text-[#22C55E] swiss-tabular">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {caseStudy.architectureHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#8A909E]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22C55E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contextual Action */}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onAuditSimilar(caseStudy);
                  }}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#FF4F2B] px-5 text-sm font-semibold text-white transition-all hover:bg-[#F3F2EE] hover:text-[#06070A] cursor-pointer"
                >
                  <span>Review a Similar Process</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
