import { ArrowUpRight } from 'lucide-react';
import {
  CASE_STUDIES,
  SYSTEM_CATEGORIES,
  type CaseStudy,
  type SystemCategory,
} from '../data/portfolioData';
import {
  GlassCardReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';

interface SystemsSectionProps {
  activeCategory: SystemCategory;
  onSelectCategory: (category: SystemCategory) => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
}

export function SystemsSection({
  activeCategory,
  onSelectCategory,
  onSelectCaseStudy,
}: SystemsSectionProps) {
  const filteredSystems =
    activeCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="systems"
      className="border-b border-black/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header + Frosted Filter Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#E6482E] uppercase">
              02 · Production Systems
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#0F1115] sm:text-4xl">
                Selected Systems &amp; Case Studies
              </h2>
            </MaskedHeadline>
            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#3D434D] sm:text-[15px]">
              Click any system to inspect the business bottleneck, strategic human-vs-automation
              split, architecture flow diagram, and verification results.
            </p>
          </div>

          {/* Interactive Liquid Glass Filter Tabs (Single Row on Desktop) */}
          <div
            role="tablist"
            aria-label="Filter systems by category"
            className="glass-panel flex flex-wrap items-center gap-1 rounded-2xl p-1.5 sm:rounded-full lg:flex-nowrap lg:shrink-0"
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
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 font-mono text-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F1115] font-semibold text-white shadow-sm'
                      : 'text-[#3D434D] hover:bg-white/75 hover:text-[#0F1115]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] swiss-tabular ${
                      isActive ? 'text-white/75' : 'text-[#3D434D]/75'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <HairlineRule className="mt-8" />

        {/* Systems Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredSystems.map((study, index) => (
            <GlassCardReveal key={study.id} index={index} className="h-full">
              <button
                type="button"
                data-cursor="INSPECT"
                onClick={() => onSelectCaseStudy(study)}
                className="glass-panel group flex h-full w-full flex-col justify-between rounded-3xl p-6 text-left transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:bg-white/85 focus-visible:ring-2 focus-visible:ring-[#E6482E] sm:p-8 cursor-pointer"
              >
                <div>
                  {/* Quiet Metadata Kicker */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[#3D434D] uppercase">
                      <span className="swiss-tabular">0{index + 1}</span>
                      <span aria-hidden="true">/</span>
                      {study.isFlagship && (
                        <>
                          <span className="font-semibold text-[#E6482E]">Flagship</span>
                          <span aria-hidden="true">·</span>
                        </>
                      )}
                      <span>{study.category}</span>
                    </div>

                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-white/80 text-[#0F1115] transition-colors duration-150 group-hover:border-[#E6482E] group-hover:bg-[#E6482E] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-[#0F1115] transition-colors group-hover:text-[#E6482E] sm:text-[22px]">
                    {study.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.68] text-[#3D434D] sm:text-[15px]">
                    {study.summary}
                  </p>
                </div>

                {/* Bottom Spec Strip & Inspect Prompt */}
                <div className="mt-7 w-full border-t border-black/[0.06] pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 xl:flex-nowrap">
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[11px] font-medium text-[#0F1115] swiss-tabular">
                      {study.specs.map((spec, specIdx) => (
                        <span
                          key={spec}
                          className="inline-flex items-center gap-1.5 whitespace-nowrap"
                        >
                          <span>{spec}</span>
                          {specIdx < study.specs.length - 1 && (
                            <span aria-hidden="true" className="text-[#3D434D]/45">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <span className="font-mono text-[11px] font-medium text-[#3D434D] transition-colors group-hover:text-[#E6482E] whitespace-nowrap shrink-0">
                      Inspect Architecture →
                    </span>
                  </div>
                </div>
              </button>
            </GlassCardReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
