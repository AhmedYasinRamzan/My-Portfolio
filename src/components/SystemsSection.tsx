import { ArrowUpRight } from 'lucide-react';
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
import { SpotlightCard } from './SpotlightCard';
import { SystemDiagramSvg } from './SystemDiagramSvg';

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

  const isAllView = activeCategory === 'All';

  return (
    <section
      id="systems"
      data-theme="dark"
      className="ink-grid-bg border-b border-white/[0.08] py-24 text-[#F5F4F0] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header + Dark-Ink Filter Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#E6482E] uppercase">
              02 · Production Systems
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold tracking-[-0.02em] text-[#F5F4F0] sm:text-4xl lg:text-[42px]">
                Selected Systems &amp; Case Studies
              </h2>
            </MaskedHeadline>
            <p className="mt-3.5 max-w-[60ch] text-sm leading-relaxed text-[#A1A7B3] sm:text-[15px]">
              Each project follows the same business-first sequence: the operational
              problem, how I analyzed it, and how the finished system was made. Click any
              card to inspect the full story and interactive architecture.
            </p>
          </div>

          {/* Single-Row Dark Carbon Filter Tabs */}
          <div
            role="tablist"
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
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 font-mono text-xs transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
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

        {/* Asymmetric Editorial Showcase Grid with Plain-English Problem -> Analysis -> System Beats */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filteredSystems.map((study, index) => {
            const globalIdx =
              CASE_STUDIES.findIndex((c) => c.id === study.id) + 1;
            const formattedIdx = `0${globalIdx}`;

            // 1. Flagship Full-Width Spread (AI Prompt Builder)
            if (study.isFlagship) {
              return (
                <EditorialReveal
                  key={study.id}
                  index={index}
                  className="lg:col-span-12"
                >
                  <SpotlightCard
                    tone="dark"
                    className="rounded-2xl border border-white/[0.12] bg-[#14171E] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E6482E]/70 hover:bg-[#171B24]"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(study)}
                      className="group block w-full p-6 text-left focus-visible:ring-2 focus-visible:ring-[#E6482E] sm:p-8 lg:p-10 cursor-pointer"
                    >
                      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                        {/* Left Plain-English Narrative */}
                        <div className="flex flex-col justify-between lg:col-span-6">
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.07em] text-[#A1A7B3] uppercase">
                              <span className="text-[#F5F4F0] swiss-tabular">
                                {formattedIdx}
                              </span>
                              <span aria-hidden="true">/</span>
                              <span className="font-semibold text-[#E6482E]">
                                Flagship System
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{study.category}</span>
                            </div>

                            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#F5F4F0] transition-colors duration-200 group-hover:border-[#E6482E] group-hover:bg-[#E6482E] group-hover:text-white lg:hidden">
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </span>
                          </div>

                          <h3 className="mt-4 text-2xl font-bold leading-[1.15] tracking-[-0.02em] text-[#F5F4F0] transition-colors group-hover:text-white sm:text-3xl">
                            {study.title}
                          </h3>

                          {/* 2-Beat Plain-English Preview */}
                          <div className="mt-5 space-y-3 border-t border-white/[0.08] pt-4">
                            <div>
                              <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                                The Problem
                              </span>
                              <p className="mt-1 text-sm leading-[1.65] text-[#A1A7B3]">
                                {study.plainProblem}
                              </p>
                            </div>
                            <div>
                              <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#F5F4F0] uppercase">
                                How I Analyzed It
                              </span>
                              <p className="mt-1 text-sm leading-[1.65] text-[#D2D6DF]">
                                {study.howIAnalyzed}
                              </p>
                            </div>
                          </div>

                          {/* Monumental Proof Pair */}
                          <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-5">
                            <div>
                              <p className="font-mono text-2xl font-semibold text-[#F5F4F0] swiss-tabular sm:text-[26px]">
                                18 / 18
                              </p>
                              <p className="mt-0.5 font-mono text-[10px] tracking-[0.06em] text-[#A1A7B3] uppercase">
                                End-to-End Checks Passing
                              </p>
                            </div>
                            <div className="border-l border-white/[0.08] pl-4">
                              <p className="font-mono text-2xl font-semibold text-[#E6482E] swiss-tabular sm:text-[26px]">
                                9 / 9
                              </p>
                              <p className="mt-0.5 font-mono text-[10px] tracking-[0.06em] text-[#A1A7B3] uppercase">
                                Code-Node Checks Verified
                              </p>
                            </div>
                          </div>

                          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#A1A7B3] swiss-tabular">
                              {study.specs.map((spec, specIdx) => (
                                <span
                                  key={spec}
                                  className="inline-flex items-center gap-2 whitespace-nowrap"
                                >
                                  <span className="text-[#F5F4F0]">{spec}</span>
                                  {specIdx < study.specs.length - 1 && (
                                    <span aria-hidden="true" className="text-white/25">
                                      ·
                                    </span>
                                  )}
                                </span>
                              ))}
                            </div>

                            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#E6482E] whitespace-nowrap">
                              <span>Read Full Case Study</span>
                              <ArrowUpRight
                                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </div>

                        {/* Right Live Schematic Preview */}
                        <div className="lg:col-span-6">
                          <SystemDiagramSvg
                            diagramId={study.diagramId}
                            interactive={false}
                            compactPreview
                          />
                        </div>
                      </div>
                    </button>
                  </SpotlightCard>
                </EditorialReveal>
              );
            }

            // 2. Comps Scout — Asymmetric Featured Proof Bento Tile
            if (study.id === 'comps-scout') {
              return (
                <EditorialReveal
                  key={study.id}
                  index={index}
                  className={isAllView ? 'lg:col-span-7' : 'lg:col-span-6'}
                >
                  <SpotlightCard
                    tone="dark"
                    className="h-full rounded-2xl border border-white/[0.12] bg-[#14171E] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E6482E]/70 hover:bg-[#171B24]"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(study)}
                      className="group flex h-full w-full flex-col justify-between p-6 text-left focus-visible:ring-2 focus-visible:ring-[#E6482E] sm:p-8 cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.07em] text-[#A1A7B3] uppercase">
                            <span className="text-[#F5F4F0] swiss-tabular">
                              {formattedIdx}
                            </span>
                            <span aria-hidden="true">/</span>
                            <span>{study.category}</span>
                          </div>
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#F5F4F0] transition-colors duration-200 group-hover:border-[#E6482E] group-hover:bg-[#E6482E] group-hover:text-white">
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>

                        {/* Monumental Verified Proof Callout */}
                        <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="font-mono text-3xl font-semibold tracking-[-0.03em] text-[#F5F4F0] swiss-tabular sm:text-4xl">
                            12.3% → 5.6%
                          </span>
                          <span className="font-mono text-[11px] tracking-[0.06em] text-[#E6482E] uppercase">
                            Valuation Error · 142-Sale Benchmark
                          </span>
                        </div>

                        <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-[#F5F4F0] sm:text-[24px]">
                          {study.title}
                        </h3>

                        <div className="mt-4 space-y-3 border-t border-white/[0.08] pt-4">
                          <div>
                            <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                              The Problem
                            </span>
                            <p className="mt-1 text-sm leading-[1.65] text-[#A1A7B3]">
                              {study.plainProblem}
                            </p>
                          </div>
                          <div>
                            <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#F5F4F0] uppercase">
                              How I Analyzed It
                            </span>
                            <p className="mt-1 text-sm leading-[1.65] text-[#D2D6DF]">
                              {study.howIAnalyzed}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-7 w-full border-t border-white/[0.08] pt-4">
                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 xl:flex-nowrap">
                          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[11px] font-medium text-[#F5F4F0] swiss-tabular">
                            {study.specs.map((spec, specIdx) => (
                              <span
                                key={spec}
                                className="inline-flex items-center gap-1.5 whitespace-nowrap"
                              >
                                <span>{spec}</span>
                                {specIdx < study.specs.length - 1 && (
                                  <span aria-hidden="true" className="text-white/25">
                                    ·
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>

                          <span className="font-mono text-[11px] font-semibold text-[#A1A7B3] transition-colors group-hover:text-[#E6482E] whitespace-nowrap shrink-0">
                            Read Case Study →
                          </span>
                        </div>
                      </div>
                    </button>
                  </SpotlightCard>
                </EditorialReveal>
              );
            }

            // 3. Scraper101 — Paired Right Bento Tile
            if (study.id === 'scraper101') {
              return (
                <EditorialReveal
                  key={study.id}
                  index={index}
                  className={isAllView ? 'lg:col-span-5' : 'lg:col-span-6'}
                >
                  <SpotlightCard
                    tone="dark"
                    className="h-full rounded-2xl border border-white/[0.12] bg-[#14171E] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E6482E]/70 hover:bg-[#171B24]"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(study)}
                      className="group flex h-full w-full flex-col justify-between p-6 text-left focus-visible:ring-2 focus-visible:ring-[#E6482E] sm:p-8 cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.07em] text-[#A1A7B3] uppercase">
                            <span className="text-[#F5F4F0] swiss-tabular">
                              {formattedIdx}
                            </span>
                            <span aria-hidden="true">/</span>
                            <span>{study.category}</span>
                          </div>
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#F5F4F0] transition-colors duration-200 group-hover:border-[#E6482E] group-hover:bg-[#E6482E] group-hover:text-white">
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>

                        <div className="mt-5 flex flex-wrap items-baseline gap-2.5">
                          <span className="font-mono text-2xl font-semibold text-[#F5F4F0] swiss-tabular sm:text-3xl">
                            37-Step Engine
                          </span>
                          <span className="font-mono text-[11px] tracking-[0.06em] text-[#A1A7B3] uppercase">
                            Self-Serve Portal
                          </span>
                        </div>

                        <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-[#F5F4F0] sm:text-[22px]">
                          {study.title}
                        </h3>

                        <div className="mt-4 space-y-3 border-t border-white/[0.08] pt-4">
                          <div>
                            <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                              The Problem
                            </span>
                            <p className="mt-1 text-sm leading-[1.65] text-[#A1A7B3]">
                              {study.plainProblem}
                            </p>
                          </div>
                          <div>
                            <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#F5F4F0] uppercase">
                              How I Analyzed It
                            </span>
                            <p className="mt-1 text-sm leading-[1.65] text-[#D2D6DF]">
                              {study.howIAnalyzed}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-7 w-full border-t border-white/[0.08] pt-4">
                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[11px] font-medium text-[#F5F4F0] swiss-tabular">
                            {study.specs.map((spec, specIdx) => (
                              <span
                                key={spec}
                                className="inline-flex items-center gap-1.5 whitespace-nowrap"
                              >
                                <span>{spec}</span>
                                {specIdx < study.specs.length - 1 && (
                                  <span aria-hidden="true" className="text-white/25">
                                    ·
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>

                          <span className="font-mono text-[11px] font-semibold text-[#A1A7B3] transition-colors group-hover:text-[#E6482E] whitespace-nowrap shrink-0">
                            Read Case Study →
                          </span>
                        </div>
                      </div>
                    </button>
                  </SpotlightCard>
                </EditorialReveal>
              );
            }

            // 4. CRM & Internal Operations Suite — Balanced Full-Width Architectural Band
            return (
              <EditorialReveal
                key={study.id}
                index={index}
                className="lg:col-span-12"
              >
                <SpotlightCard
                  tone="dark"
                  className="rounded-2xl border border-white/[0.12] bg-[#14171E] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E6482E]/70 hover:bg-[#171B24]"
                >
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(study)}
                    className="group block w-full p-6 text-left focus-visible:ring-2 focus-visible:ring-[#E6482E] sm:p-8 cursor-pointer"
                  >
                    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
                      <div className="lg:col-span-7">
                        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.07em] text-[#A1A7B3] uppercase">
                          <span className="text-[#F5F4F0] swiss-tabular">
                            {formattedIdx}
                          </span>
                          <span aria-hidden="true">/</span>
                          <span>{study.category}</span>
                        </div>
                        <h3 className="mt-3 text-xl font-bold tracking-[-0.02em] text-[#F5F4F0] sm:text-2xl">
                          {study.title}
                        </h3>

                        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-4 sm:grid-cols-2">
                          <div>
                            <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                              The Problem
                            </span>
                            <p className="mt-1 text-sm leading-[1.65] text-[#A1A7B3]">
                              {study.plainProblem}
                            </p>
                          </div>
                          <div>
                            <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#F5F4F0] uppercase">
                              How I Analyzed It
                            </span>
                            <p className="mt-1 text-sm leading-[1.65] text-[#D2D6DF]">
                              {study.howIAnalyzed}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex h-full flex-col justify-between gap-4 border-t border-white/[0.08] pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                        <div>
                          <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#A1A7B3] uppercase">
                            How the System Was Made
                          </span>
                          <p className="mt-1.5 text-sm leading-[1.65] text-[#F5F4F0]">
                            {study.howItWasMade}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3.5">
                          <span className="font-mono text-[11px] text-[#A1A7B3]">
                            {study.specs.join(' · ')}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#E6482E] whitespace-nowrap">
                            <span>Read Case Study</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                </SpotlightCard>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
