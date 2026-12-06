import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CASE_STUDIES,
  SYSTEM_CATEGORIES,
  type CaseStudy,
  type SystemCategory,
} from '../data/portfolioData';
import {
  EditorialReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';
import { SystemDiagramSvg } from './SystemDiagramSvg';

interface SystemsSectionProps {
  activeCategory: SystemCategory;
  onSelectCategory: (category: SystemCategory) => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onAuditSimilar: (study: CaseStudy) => void;
}

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export function SystemsSection({
  activeCategory,
  onSelectCategory,
  onSelectCaseStudy,
  onAuditSimilar,
}: SystemsSectionProps) {
  const [selectedSystemId, setSelectedSystemId] = useState<string>(
    CASE_STUDIES[0].id
  );
  const projectTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReduced = useReducedMotion();

  const filteredSystems =
    activeCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeCategory);

  const activeStudy =
    filteredSystems.find((item) => item.id === selectedSystemId) ??
    filteredSystems[0] ??
    CASE_STUDIES[0];

  const activeGlobalIndex =
    CASE_STUDIES.findIndex((item) => item.id === activeStudy.id) + 1;
  const formattedActiveIndex = `0${activeGlobalIndex}`;

  const handleCategoryChange = (category: SystemCategory) => {
    onSelectCategory(category);
    const nextFiltered =
      category === 'All'
        ? CASE_STUDIES
        : CASE_STUDIES.filter((item) => item.category === category);
    if (
      nextFiltered.length > 0 &&
      !nextFiltered.some((item) => item.id === selectedSystemId)
    ) {
      setSelectedSystemId(nextFiltered[0].id);
    }
  };

  const handleProjectTabKeyDown = (
    idx: number,
    event: KeyboardEvent<HTMLButtonElement>
  ) => {
    const count = filteredSystems.length;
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
    const nextStudy = filteredSystems[nextIdx];
    if (nextStudy) {
      setSelectedSystemId(nextStudy.id);
      projectTabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="systems"
      data-theme="dark"
      className="ink-grid-bg border-b border-white/[0.08] py-24 text-[#F5F4F0] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header + Category Filter Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#E6482E] uppercase">
              02 · Verified Systems
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold tracking-[-0.02em] text-[#F5F4F0] sm:text-4xl lg:text-[42px]">
                Production Systems Built for Real Operations
              </h2>
            </MaskedHeadline>
            <p className="mt-3.5 max-w-[60ch] text-sm leading-relaxed text-[#A1A7B3] sm:text-[15px]">
              Real engagements delivered for business owners and agency teams.
              Select any system to inspect the operational problem, architecture
              flow, and verified results—or open the full breakdown.
            </p>
          </div>

          {/* Single-Row Dark Carbon Category Filter Group */}
          <div
            role="group"
            aria-label="Filter systems by category"
            className="flex flex-wrap items-center gap-1 rounded-2xl border border-white/[0.10] bg-[#14171E] p-1.5 sm:rounded-full lg:flex-nowrap lg:shrink-0"
          >
            {SYSTEM_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? CASE_STUDIES.length
                  : CASE_STUDIES.filter((s) => s.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 font-mono text-xs transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#E6482E] focus-visible:outline-none whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#F5F4F0] font-semibold text-[#0E1014]'
                      : 'text-[#A1A7B3] hover:bg-white/[0.08] hover:text-[#F5F4F0]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] swiss-tabular ${
                      isActive ? 'text-[#424752]' : 'text-[#A1A7B3]/75'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <HairlineRule tone="dark" className="mt-9" />

        {/* Click-Driven Split Project Explorer */}
        <EditorialReveal index={0} className="mt-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-7">
            {/* Project Index: Vertical list on Desktop (lg:col-span-5), 2x2 Grid on Tablet (sm-lg), Full-width Tabs on Mobile */}
            <div className="lg:col-span-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold tracking-[0.09em] text-[#A1A7B3] uppercase">
                  Systems Index · Select to Inspect
                </span>
                <span className="font-mono text-[10px] text-[#A1A7B3] swiss-tabular">
                  {filteredSystems.length} of {CASE_STUDIES.length} shown
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Select a production system to preview"
                className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1"
              >
                {filteredSystems.map((study, idx) => {
                  const globalIdx =
                    CASE_STUDIES.findIndex((c) => c.id === study.id) + 1;
                  const formattedIdx = `0${globalIdx}`;
                  const isSelected = study.id === activeStudy.id;
                  const primarySpec = study.specs[0] ?? study.category;

                  return (
                    <button
                      key={study.id}
                      ref={(el) => {
                        projectTabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`system-tab-${study.id}`}
                      aria-selected={isSelected}
                      aria-controls="systems-preview-panel"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setSelectedSystemId(study.id)}
                      onKeyDown={(e) => handleProjectTabKeyDown(idx, e)}
                      className={`group flex min-h-[56px] w-full flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#E6482E] focus-visible:outline-none cursor-pointer sm:p-5 ${
                        isSelected
                          ? 'border-[#E6482E] bg-[#1A1E27] shadow-[0_14px_34px_rgba(0,0,0,0.38)]'
                          : 'border-white/[0.10] bg-[#14171E] hover:border-[#E6482E]/45 hover:bg-[#171B24]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] tracking-[0.06em] uppercase">
                          <span
                            className={`font-semibold swiss-tabular ${
                              isSelected ? 'text-[#E6482E]' : 'text-[#F5F4F0]'
                            }`}
                          >
                            {formattedIdx}
                          </span>
                          <span aria-hidden="true" className="text-white/25">
                            /
                          </span>
                          <span className="text-[#A1A7B3]">{study.category}</span>
                          {study.isFlagship && (
                            <>
                              <span aria-hidden="true" className="text-white/25">
                                ·
                              </span>
                              <span className="font-semibold text-[#E6482E]">
                                Flagship
                              </span>
                            </>
                          )}
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 font-mono text-[10px] font-semibold transition-all duration-200 whitespace-nowrap ${
                            isSelected
                              ? 'text-[#E6482E] opacity-100'
                              : 'text-[#A1A7B3] opacity-70 group-hover:text-[#F5F4F0] group-hover:opacity-100'
                          }`}
                        >
                          <span className="hidden sm:inline">
                            {isSelected ? 'Viewing' : 'Preview'}
                          </span>
                          <ArrowRight
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isSelected
                                ? 'translate-x-0.5 text-[#E6482E]'
                                : 'group-hover:translate-x-0.5'
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </div>

                      <h3
                        className={`mt-2.5 text-base font-bold leading-snug tracking-[-0.015em] transition-colors sm:text-[17px] ${
                          isSelected
                            ? 'text-white'
                            : 'text-[#F5F4F0] group-hover:text-white'
                        }`}
                      >
                        {study.title}
                      </h3>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5 font-mono text-[11px] swiss-tabular">
                        <span className="text-[#D2D6DF]">{primarySpec}</span>
                        <span className="text-[#A1A7B3]">
                          {study.specs[1] ?? ''}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Coordinated Visual Preview Stage */}
            <div className="lg:col-span-7">
              <div
                role="tabpanel"
                id="systems-preview-panel"
                aria-labelledby={`system-tab-${activeStudy.id}`}
                tabIndex={0}
                className="overflow-hidden rounded-2xl border border-white/[0.12] bg-[#14171E] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.42)] focus-visible:ring-2 focus-visible:ring-[#E6482E] focus-visible:outline-none sm:p-7 lg:p-8"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStudy.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                  >
                    {/* Preview Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.07em] text-[#A1A7B3] uppercase">
                        <span className="font-semibold text-[#F5F4F0] swiss-tabular">
                          {formattedActiveIndex} / 0{CASE_STUDIES.length}
                        </span>
                        <span aria-hidden="true" className="text-white/25">
                          ·
                        </span>
                        <span>{activeStudy.category}</span>
                        {activeStudy.isFlagship && (
                          <>
                            <span aria-hidden="true" className="text-white/25">
                              ·
                            </span>
                            <span className="font-semibold text-[#E6482E]">
                              Flagship System
                            </span>
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#A1A7B3] swiss-tabular">
                        {activeStudy.specs.map((spec, idx) => (
                          <span key={spec} className="inline-flex items-center gap-2">
                            <span className="text-[#F5F4F0]">{spec}</span>
                            {idx < activeStudy.specs.length - 1 && (
                              <span aria-hidden="true" className="text-white/25">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold leading-[1.16] tracking-[-0.02em] text-[#F5F4F0] sm:text-[28px]">
                      {activeStudy.title}
                    </h3>

                    {/* Verified Proof Metrics Pair (Strictly From Confirmed Case Study Data) */}
                    <div className="mt-5 grid grid-cols-1 gap-3 border-y border-white/[0.08] py-4 sm:grid-cols-2 sm:gap-5">
                      {activeStudy.verificationMetrics.slice(0, 2).map((metric, idx) => (
                        <div
                          key={metric.label}
                          className={
                            idx > 0
                              ? 'border-t border-white/[0.08] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5'
                              : ''
                          }
                        >
                          <p className="font-mono text-[10px] tracking-[0.06em] text-[#A1A7B3] uppercase">
                            {metric.label}
                          </p>
                          <p className="mt-1 flex items-center gap-2 font-mono text-base font-semibold text-[#F5F4F0] swiss-tabular sm:text-lg">
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-emerald-400"
                              aria-hidden="true"
                            />
                            <span>{metric.value}</span>
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Live Verified 4-Node Schematic Preview */}
                    <div className="mt-5">
                      <SystemDiagramSvg
                        diagramId={activeStudy.diagramId}
                        interactive={false}
                        compactPreview
                      />
                    </div>

                    {/* Plain-English Operational Story: Problem & Analysis */}
                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                          The Problem
                        </p>
                        <p className="mt-1.5 text-sm leading-[1.68] text-[#A1A7B3]">
                          {activeStudy.plainProblem}
                        </p>
                      </div>
                      <div className="border-t border-white/[0.08] pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                        <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#F5F4F0] uppercase">
                          How I Analyzed It
                        </p>
                        <p className="mt-1.5 text-sm leading-[1.68] text-[#D2D6DF]">
                          {activeStudy.howIAnalyzed}
                        </p>
                      </div>
                    </div>

                    {/* Preview Stage Action Footer */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.10] pt-5">
                      <button
                        type="button"
                        onClick={() => onSelectCaseStudy(activeStudy)}
                        className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#E6482E] px-5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#F5F4F0] hover:text-[#0E1014] whitespace-nowrap cursor-pointer"
                      >
                        <span>Read Full Case Study</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onAuditSimilar(activeStudy)}
                        className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/15 bg-transparent px-4 font-mono text-xs font-medium text-[#F5F4F0] transition-colors hover:border-white/45 hover:text-white whitespace-nowrap cursor-pointer"
                      >
                        <span>Audit a Similar Process</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
