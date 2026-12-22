import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  X,
} from 'lucide-react';
import {
  FLAGSHIP_PROJECTS,
  type FlagshipProject,
} from '../data/portfolioContent';
import { SystemDiagramSvg } from './SystemDiagramSvg';

interface CaseStudyModalProps {
  project: FlagshipProject | null;
  onClose: () => void;
  onSelectProject: (project: FlagshipProject) => void;
  onDiscussSimilar: (project: FlagshipProject) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
  onDiscussSimilar,
}: CaseStudyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogPanelRef = useRef<HTMLDivElement | null>(null);

  const currentIndex = project
    ? FLAGSHIP_PROJECTS.findIndex((p) => p.id === project.id)
    : -1;

  const prevProject =
    currentIndex >= 0
      ? FLAGSHIP_PROJECTS[
          (currentIndex - 1 + FLAGSHIP_PROJECTS.length) %
            FLAGSHIP_PROJECTS.length
        ]
      : null;

  const nextProject =
    currentIndex >= 0
      ? FLAGSHIP_PROJECTS[(currentIndex + 1) % FLAGSHIP_PROJECTS.length]
      : null;

  // Body scroll lock & initial focus
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);

  // Reset scroll to top when switching projects inside the modal
  useEffect(() => {
    if (project && dialogPanelRef.current) {
      dialogPanelRef.current.scrollTop = 0;
    }
  }, [project]);

  // Keyboard navigation + real Tab / Shift+Tab focus trap
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogPanelRef.current) {
        const focusable = Array.from(
          dialogPanelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

      if (event.key === 'ArrowLeft' && prevProject) {
        const target = event.target as HTMLElement | null;
        if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') return;
        event.preventDefault();
        onSelectProject(prevProject);
      } else if (event.key === 'ArrowRight' && nextProject) {
        const target = event.target as HTMLElement | null;
        if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') return;
        event.preventDefault();
        onSelectProject(nextProject);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, prevProject, nextProject, onClose, onSelectProject]);

  if (!project) return null;

  const { narrative } = project;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#01010E]/82 p-0 sm:p-6 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogPanelRef}
        className="relative flex h-full max-h-full w-full max-w-[940px] flex-col overflow-y-auto bg-[#070713] text-[#EDEDF8] shadow-[0_32px_96px_rgba(0,0,0,0.8)] sm:max-h-[92vh] sm:rounded-[10px] sm:border sm:border-[rgba(237,237,248,0.14)]"
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[rgba(237,237,248,0.09)] bg-[#070713]/95 px-5 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-[#8B94A7]">
            <span className="font-semibold text-[#5CFFCB] tabular-nums-strict">
              SPEC {project.index}
            </span>
            <span>/</span>
            <span className="truncate text-[#EDEDF8]">{project.title}</span>
          </div>

          <div className="flex items-center gap-2">
            {prevProject && (
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                aria-label={`Previous project: ${prevProject.title}`}
                className="aigent-transition hidden h-8 items-center gap-1 rounded-[6px] border border-[rgba(237,237,248,0.12)] bg-[#0C0C1A] px-2.5 font-mono text-[11px] text-[rgba(237,237,248,0.75)] hover:border-[rgba(92,255,203,0.4)] hover:text-[#EDEDF8] sm:inline-flex cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Prev</span>
              </button>
            )}
            {nextProject && (
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                aria-label={`Next project: ${nextProject.title}`}
                className="aigent-transition hidden h-8 items-center gap-1 rounded-[6px] border border-[rgba(237,237,248,0.12)] bg-[#0C0C1A] px-2.5 font-mono text-[11px] text-[rgba(237,237,248,0.75)] hover:border-[rgba(92,255,203,0.4)] hover:text-[#EDEDF8] sm:inline-flex cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close technical specification"
              className="aigent-transition inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-[rgba(92,255,203,0.38)] bg-[rgba(92,255,203,0.1)] px-2.5 font-mono text-[11px] font-medium text-[#EDEDF8] hover:border-[#5CFFCB] hover:bg-[rgba(92,255,203,0.18)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5 text-[#5CFFCB]" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>
        </div>

        {/* Monograph Body */}
        <div className="px-5 py-8 sm:px-8 sm:py-10">
          <div>
            <p className="font-mono text-xs tracking-[0.05em] text-[#5CFFCB] uppercase">
              {project.category}
            </p>
            <h2
              id="case-study-modal-title"
              className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#EDEDF8] sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-4 max-w-[66ch] text-[15px] leading-[1.65] text-[rgba(237,237,248,0.74)]">
              {narrative.introduction}
            </p>
          </div>

          {/* 4-Column Metadata Spec Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 rounded-[8px] border border-[rgba(237,237,248,0.09)] bg-[#050614] p-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.04em] text-[#8B94A7] uppercase">
                Ownership
              </p>
              <p className="mt-1 text-xs leading-relaxed font-medium text-[#EDEDF8]">
                {project.role}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.04em] text-[#8B94A7] uppercase">
                Domain
              </p>
              <p className="mt-1 text-xs leading-relaxed font-medium text-[#EDEDF8]">
                {project.category}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.04em] text-[#8B94A7] uppercase">
                Verified Proof
              </p>
              <p className="mt-1 font-mono text-xs leading-relaxed font-medium text-[#5CFFCB]">
                {project.proofBadge}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.04em] text-[#8B94A7] uppercase">
                Stack
              </p>
              <p className="mt-1 font-mono text-xs leading-relaxed text-[rgba(237,237,248,0.72)]">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>

          {/* Interactive Architecture Schematic */}
          <div className="mt-8">
            <SystemDiagramSvg diagramId={project.diagramId} interactive />
          </div>

          {/* Section 1: Context & Problem */}
          <section className="mt-10 border-t border-[rgba(237,237,248,0.08)] pt-8">
            <h3 className="font-mono text-xs font-medium tracking-[0.05em] text-[#8B94A7] uppercase">
              01 / Context &amp; Problem
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h4 className="text-sm font-semibold text-[#EDEDF8]">
                  Operational Context
                </h4>
                <p className="mt-2 text-sm leading-[1.65] text-[rgba(237,237,248,0.72)]">
                  {narrative.businessContext}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#EDEDF8]">
                  Failure Mode &amp; Bottleneck
                </h4>
                <p className="mt-2 text-sm leading-[1.65] text-[rgba(237,237,248,0.72)]">
                  {narrative.problem}
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Approach & Architecture */}
          <section className="mt-8 border-t border-[rgba(237,237,248,0.08)] pt-8">
            <h3 className="font-mono text-xs font-medium tracking-[0.05em] text-[#8B94A7] uppercase">
              02 / Approach &amp; Architecture
            </h3>
            <p className="mt-4 max-w-[66ch] text-sm leading-[1.65] text-[rgba(237,237,248,0.72)]">
              {narrative.analysisAndApproach}
            </p>
            <p className="mt-3 max-w-[66ch] text-sm leading-[1.65] text-[#EDEDF8]">
              {narrative.architectureSummary}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-[8px] border border-[rgba(237,237,248,0.09)] bg-[#050614] p-4">
                <h4 className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#5CFFCB] uppercase">
                  Architecture Highlights
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-[1.6] text-[rgba(237,237,248,0.74)]">
                  {narrative.architectureHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#5CFFCB]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[8px] border border-[rgba(237,237,248,0.09)] bg-[#050614] p-4">
                <h4 className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#9EB7F8] uppercase">
                  Engineering Implementation
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-[1.6] text-[rgba(237,237,248,0.74)]">
                  {narrative.engineeringImplementation.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#9EB7F8]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Section 3: Technical Decisions & Trade-offs */}
          {narrative.technicalDecisions &&
            narrative.technicalDecisions.length > 0 && (
              <section className="mt-8 border-t border-[rgba(237,237,248,0.08)] pt-8">
                <h3 className="font-mono text-xs font-medium tracking-[0.05em] text-[#8B94A7] uppercase">
                  03 / Technical Decisions &amp; Trade-offs
                </h3>
                <div className="mt-4 space-y-3">
                  {narrative.technicalDecisions.map((item) => (
                    <div
                      key={item.decision}
                      className="rounded-[8px] border border-[rgba(237,237,248,0.09)] bg-[#0C0C1A] p-4"
                    >
                      <p className="text-sm font-semibold text-[#EDEDF8]">
                        {item.decision}
                      </p>
                      <p className="mt-1.5 text-sm leading-[1.6] text-[rgba(237,237,248,0.7)]">
                        {item.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

          {/* Section 4: Validation & Verified Evidence */}
          {(narrative.validationAndTesting || narrative.resultsAndEvidence) && (
            <section className="mt-8 border-t border-[rgba(237,237,248,0.08)] pt-8">
              <h3 className="font-mono text-xs font-medium tracking-[0.05em] text-[#8B94A7] uppercase">
                04 / Validation &amp; Verified Evidence
              </h3>

              {narrative.validationAndTesting && (
                <div className="mt-4">
                  <p className="max-w-[66ch] text-sm leading-[1.65] text-[rgba(237,237,248,0.72)]">
                    {narrative.validationAndTesting.summary}
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {narrative.validationAndTesting.checks.map((check) => (
                      <div
                        key={check.label}
                        className="rounded-[8px] border border-[rgba(237,237,248,0.09)] bg-[#050614] p-3.5"
                      >
                        <p className="font-mono text-[10.5px] text-[#8B94A7] uppercase">
                          {check.label}
                        </p>
                        <p className="mt-1 font-mono text-sm font-semibold text-[#5CFFCB] tabular-nums-strict">
                          {check.value}
                        </p>
                        {check.qualification && (
                          <p className="mt-1 text-[11.5px] leading-snug text-[rgba(237,237,248,0.68)]">
                            {check.qualification}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {narrative.resultsAndEvidence && (
                <div className="mt-6 space-y-4">
                  <p className="max-w-[66ch] text-sm leading-[1.65] text-[#EDEDF8]">
                    {narrative.resultsAndEvidence.summary}
                  </p>

                  <ul className="space-y-2">
                    {narrative.resultsAndEvidence.evidenceItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-[1.6] text-[rgba(237,237,248,0.74)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#5CFFCB]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-start gap-3 rounded-[8px] border border-[rgba(92,255,203,0.28)] bg-[rgba(92,255,203,0.07)] p-4">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5CFFCB]"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-xs leading-relaxed text-[#EDEDF8]/90">
                      {narrative.resultsAndEvidence.scopeNote}
                    </p>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Footer Action Row */}
          <div className="mt-10 flex flex-col gap-4 border-t border-[rgba(237,237,248,0.08)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {prevProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="aigent-transition inline-flex items-center gap-1.5 rounded-[6px] border border-[rgba(237,237,248,0.12)] bg-[#0C0C1A] px-3 py-2 text-xs font-medium text-[rgba(237,237,248,0.78)] hover:border-[rgba(92,255,203,0.36)] hover:text-[#EDEDF8] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{prevProject.title}</span>
                </button>
              )}
              {nextProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="aigent-transition inline-flex items-center gap-1.5 rounded-[6px] border border-[rgba(237,237,248,0.12)] bg-[#0C0C1A] px-3 py-2 text-xs font-medium text-[rgba(237,237,248,0.78)] hover:border-[rgba(92,255,203,0.36)] hover:text-[#EDEDF8] cursor-pointer"
                >
                  <span>{nextProject.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => onDiscussSimilar(project)}
              className="aigent-transition inline-flex items-center justify-center gap-2 rounded-[6px] border border-[rgba(92,255,203,0.48)] bg-[rgba(92,255,203,0.14)] px-4 py-2.5 text-xs font-semibold text-[#EDEDF8] hover:border-[#5CFFCB] hover:bg-[rgba(92,255,203,0.22)] cursor-pointer"
            >
              <span>Discuss a similar system</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#5CFFCB]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
