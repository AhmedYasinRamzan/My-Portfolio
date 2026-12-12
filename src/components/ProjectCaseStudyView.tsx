import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  FLAGSHIP_PROJECTS,
  type FlagshipProject,
} from '../data/portfolioContent';
import { SystemDiagramSvg } from './SystemDiagramSvg';

interface ProjectCaseStudyViewProps {
  project: FlagshipProject | null;
  onClose: () => void;
  onSelectProject: (project: FlagshipProject) => void;
  onNavigateContact: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const SECTION_JUMPS = [
  { id: 'cs-intro', label: '01 Intro' },
  { id: 'cs-approach', label: '04 Approach' },
  { id: 'cs-architecture', label: '05 Architecture' },
  { id: 'cs-validation', label: '08 Validation' },
  { id: 'cs-results', label: '09 Results' },
] as const;

export function ProjectCaseStudyView({
  project,
  onClose,
  onSelectProject,
  onNavigateContact,
}: ProjectCaseStudyViewProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  const currentIndex = project
    ? FLAGSHIP_PROJECTS.findIndex((p) => p.id === project.id)
    : -1;

  const prevProject =
    currentIndex >= 0
      ? FLAGSHIP_PROJECTS[
          (currentIndex - 1 + FLAGSHIP_PROJECTS.length) % FLAGSHIP_PROJECTS.length
        ]
      : null;

  const nextProject =
    currentIndex >= 0
      ? FLAGSHIP_PROJECTS[(currentIndex + 1) % FLAGSHIP_PROJECTS.length]
      : null;

  useEffect(() => {
    if (project && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            first.focus();
          }
        }
        return;
      }

      const targetTag = (e.target as HTMLElement | null)?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') return;

      if (e.key === 'ArrowLeft' && prevProject) {
        onSelectProject(prevProject);
      } else if (e.key === 'ArrowRight' && nextProject) {
        onSelectProject(nextProject);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectProject, prevProject, nextProject]);

  const jumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-case-study-overlay"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-heading"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.28, ease: EASE }}
          className="fixed inset-0 z-50 flex flex-col bg-[#07080A]/96 text-[#F5F3EE] backdrop-blur-xl"
        >
          {/* Sticky Top Bar (44px+ touch targets + quick section jumps) */}
          <div className="shrink-0 border-b border-white/10 bg-[#07080A]/95 px-5 py-3 sm:px-8 lg:px-12">
            <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3 font-mono text-[11px] tracking-[0.12em] uppercase">
                <span className="shrink-0 text-[#FF6A33] tabular-nums-strict">
                  System P{project.index} / 0{FLAGSHIP_PROJECTS.length}
                </span>
                <span aria-hidden="true" className="hidden text-white/25 md:inline">
                  —
                </span>
                <nav
                  aria-label="Case study sections"
                  className="hidden items-center gap-1 md:flex"
                >
                  {SECTION_JUMPS.map((jump) => (
                    <button
                      key={jump.id}
                      type="button"
                      onClick={() => jumpToSection(jump.id)}
                      className="rounded-full px-2.5 py-1 text-[10px] tracking-[0.06em] text-[#949AA6] transition-colors hover:bg-white/8 hover:text-[#F5F3EE] cursor-pointer"
                    >
                      {jump.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {prevProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    aria-label={`Previous project: ${prevProject.title}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/16 text-[#D4D1C8] transition-colors hover:border-white/45 hover:text-[#F5F3EE] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                {nextProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    aria-label={`Next project: ${nextProject.title}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/16 text-[#D4D1C8] transition-colors hover:border-white/45 hover:text-[#F5F3EE] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="ml-1 inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/8 px-4 font-mono text-[11px] tracking-[0.08em] text-[#F5F3EE] uppercase transition-colors hover:border-[#E85D2A] hover:bg-[#E85D2A] hover:text-[#07080A] cursor-pointer"
                >
                  <span>Close</span>
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Scrollable Editorial Case Study Body */}
          <div
            ref={scrollContainerRef}
            className="dot-matrix-dark flex-1 overflow-y-auto px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
          >
            <motion.article
              key={project.id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.32, ease: EASE }}
              className="mx-auto max-w-[1040px]"
            >
              {/* 1. Introduction */}
              <header id="cs-intro" className="border-b border-white/12 pb-10">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.1em] text-[#B4BAC6] uppercase">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="rounded-full border border-[#F95A1F]/45 bg-[#F95A1F]/12 px-3 py-0.5 text-[#FF8A3D]">
                    {project.proofBadge}
                  </span>
                </div>

                <h1
                  id="case-study-heading"
                  className="mt-5 text-3xl leading-[1.06] font-semibold tracking-[-0.03em] text-[#F5F3EE] sm:text-5xl"
                >
                  {project.title}
                </h1>

                <p className="mt-5 max-w-[65ch] text-base leading-[1.75] text-[#D4D1C8] sm:text-lg">
                  {project.narrative.introduction}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs">
                  <span className="font-mono text-[#949AA6]">
                    Ownership: <span className="text-[#F5F3EE]">{project.role}</span>
                  </span>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 bg-white/6 px-3 py-1 font-mono text-[10px] text-[#D4D1C8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </header>

              {/* 2. Business Context & 3. Problem */}
              <section className="grid grid-cols-1 gap-6 border-b border-white/10 py-10 md:grid-cols-2">
                <div className="liquid-glass rounded-3xl p-6">
                  <p className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#B4BAC6] uppercase">
                    02 / Business Context
                  </p>
                  <p className="mt-3 text-sm leading-[1.78] text-[#D4D1C8] sm:text-[15px]">
                    {project.narrative.businessContext}
                  </p>
                </div>

                <div className="liquid-glass rounded-3xl p-6">
                  <p className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#FF6A33] uppercase">
                    03 / Problem
                  </p>
                  <p className="mt-3 text-sm leading-[1.78] text-[#F5F3EE] sm:text-[15px]">
                    {project.narrative.problem}
                  </p>
                </div>
              </section>

              {/* 4. Analysis & Approach (65ch reading width) */}
              <section id="cs-approach" className="border-b border-white/10 py-10">
                <p className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#B4BAC6] uppercase">
                  04 / Analysis &amp; Approach
                </p>
                <p className="mt-3 max-w-[65ch] text-base leading-[1.78] text-[#F5F3EE]">
                  {project.narrative.analysisAndApproach}
                </p>
              </section>

              {/* 5. Architecture + Interactive System Diagram */}
              <section id="cs-architecture" className="border-b border-white/10 py-10">
                <p className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#B4BAC6] uppercase">
                  05 / Architecture
                </p>
                <p className="mt-3 max-w-[65ch] text-sm leading-[1.78] text-[#D4D1C8] sm:text-[15px]">
                  {project.narrative.architectureSummary}
                </p>

                <div className="mt-6">
                  <SystemDiagramSvg diagramId={project.diagramId} interactive />
                </div>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.narrative.architectureHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0D0F13]/85 p-4 text-sm leading-[1.65] text-[#D4D1C8]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E85D2A]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 6. Engineering Implementation */}
              <section className="border-b border-white/10 py-10">
                <p className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#B4BAC6] uppercase">
                  06 / Engineering Implementation
                </p>
                <ol className="mt-5 space-y-3">
                  {project.narrative.engineeringImplementation.map((step, idx) => (
                    <li
                      key={step}
                      className="grid grid-cols-1 gap-2 rounded-2xl border border-white/10 bg-[#0D0F13]/85 p-5 sm:grid-cols-12 sm:items-baseline"
                    >
                      <span className="font-mono text-xs text-[#FF6A33] tabular-nums-strict sm:col-span-2">
                        STEP 0{idx + 1}
                      </span>
                      <p className="max-w-[65ch] text-sm leading-[1.7] text-[#F5F3EE] sm:col-span-10">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* 7. Technical Decisions & Trade-offs */}
              {project.narrative.technicalDecisions &&
                project.narrative.technicalDecisions.length > 0 && (
                  <section className="border-b border-white/10 py-10">
                    <p className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#B4BAC6] uppercase">
                      07 / Technical Decisions &amp; Trade-offs
                    </p>
                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {project.narrative.technicalDecisions.map((item) => (
                        <div
                          key={item.decision}
                          className="liquid-glass rounded-3xl p-6"
                        >
                          <h2 className="text-base font-semibold text-[#F5F3EE]">
                            {item.decision}
                          </h2>
                          <p className="mt-2.5 text-sm leading-[1.7] text-[#B4BAC6]">
                            {item.rationale}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              {/* 8. Validation & Testing */}
              {project.narrative.validationAndTesting && (
                <section id="cs-validation" className="border-b border-white/10 py-10">
                  <p className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#B4BAC6] uppercase">
                    08 / Validation &amp; Testing
                  </p>
                  <p className="mt-3 max-w-[65ch] text-sm leading-[1.75] text-[#D4D1C8] sm:text-[15px]">
                    {project.narrative.validationAndTesting.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {project.narrative.validationAndTesting.checks.map((metric) => (
                      <div
                        key={metric.label}
                        className="liquid-glass rounded-2xl p-4"
                      >
                        <p className="font-mono text-[10px] tracking-[0.1em] text-[#949AA6] uppercase">
                          {metric.label}
                        </p>
                        <p className="mt-2 text-base font-semibold text-[#F5F3EE] tabular-nums-strict">
                          {metric.value}
                        </p>
                        <div className="beam-track mt-3">
                          <div className="beam-fill w-full" />
                        </div>
                        {metric.qualification && (
                          <p className="mt-2 font-mono text-[10px] text-[#FF8A3D]">
                            {metric.qualification}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 9. Results & Evidence */}
              {project.narrative.resultsAndEvidence && (
                <section id="cs-results" className="border-b border-white/10 py-10">
                  <p className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#B4BAC6] uppercase">
                    09 / Results &amp; Evidence
                  </p>
                  <p className="mt-3 max-w-[65ch] text-base leading-[1.75] text-[#F5F3EE]">
                    {project.narrative.resultsAndEvidence.summary}
                  </p>

                  <ul className="mt-5 max-w-[65ch] space-y-2.5">
                    {project.narrative.resultsAndEvidence.evidenceItems.map(
                      (evidence) => (
                        <li
                          key={evidence}
                          className="flex items-start gap-3 text-sm leading-[1.65] text-[#D4D1C8]"
                        >
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E85D2A]"
                            aria-hidden="true"
                          />
                          <span>{evidence}</span>
                        </li>
                      )
                    )}
                  </ul>

                  <p className="mt-6 max-w-[65ch] rounded-2xl border border-[#E85D2A]/35 bg-[#E85D2A]/8 px-4 py-3 font-mono text-[11px] leading-relaxed text-[#D4D1C8]">
                    {project.narrative.resultsAndEvidence.scopeNote}
                  </p>
                </section>
              )}

              {/* Footer */}
              <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="liquid-glass-pill inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 font-mono text-[11px] tracking-[0.08em] text-[#F5F3EE] uppercase cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Return to portfolio</span>
                </button>

                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E85D2A] px-6 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#07080A] uppercase transition-colors hover:bg-[#FF6A33] cursor-pointer"
                >
                  <span>Discuss a similar system</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </footer>
            </motion.article>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
