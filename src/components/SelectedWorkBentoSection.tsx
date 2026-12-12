import { ArrowUpRight } from 'lucide-react';
import {
  FLAGSHIP_PROJECTS,
  type FlagshipProject,
} from '../data/portfolioContent';
import { LiquidGlassSurface } from './LiquidGlassSurface';
import { SystemDiagramSvg } from './SystemDiagramSvg';

interface SelectedWorkBentoSectionProps {
  onOpenProject: (
    project: FlagshipProject,
    triggerEl: HTMLButtonElement | null
  ) => void;
}

export function SelectedWorkBentoSection({
  onOpenProject,
}: SelectedWorkBentoSectionProps) {
  return (
    <section
      id="work"
      data-section-id="work"
      className="relative z-20 px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-1 gap-6 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] tracking-[0.1em] text-[#949AA6] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E85D2A]" aria-hidden="true" />
              04 / Selected Work
            </span>
            <h2 className="mt-4 text-3xl leading-[1.06] font-semibold tracking-[-0.03em] text-[#F5F3EE] sm:text-4xl lg:text-5xl">
              Systems we did{' '}
              <span className="font-editorial-italic text-[1.08em] text-[#FF6A33]">
                not
              </span>{' '}
              have to guess about.
            </h2>
          </div>

          <p className="text-base leading-[1.7] text-[#949AA6] lg:col-span-5">
            Four flagship builds spanning property underwriting, commercial data
            enrichment, policy-grounded AI, and internal operations. Open any card for
            the full architecture and verified evidence.
          </p>
        </div>

        {/* 4 Flagship Liquid Glass Project Spreads */}
        <div className="space-y-6">
          {FLAGSHIP_PROJECTS.map((project) => (
            <LiquidGlassSurface
              key={project.id}
              variant="card"
              refract
              interactive
              className="p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Left: Problem, Solution, Verified Proof Bar */}
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.12em] uppercase">
                        <span className="text-[#FF6A33] tabular-nums-strict">
                          P{project.index}
                        </span>
                        <span aria-hidden="true" className="text-white/25">
                          /
                        </span>
                        <span className="text-[#949AA6]">{project.category}</span>
                      </div>

                      <span className="rounded-full border border-[#E85D2A]/40 bg-[#E85D2A]/12 px-3 py-1 font-mono text-[10px] text-[#FF8C5A]">
                        {project.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-[#F5F3EE] sm:text-3xl">
                      {project.title}
                    </h3>

                    {/* Relay-style bold evidence metric + ember progress bar */}
                    <div className="mt-5 rounded-2xl border border-white/8 bg-[#07080A]/65 p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-2xl font-semibold tracking-[-0.03em] text-[#F5F3EE] tabular-nums-strict sm:text-3xl">
                          {project.proofFigure}
                        </span>
                        <span className="font-mono text-[10.5px] text-[#949AA6]">
                          {project.proofCaption}
                        </span>
                      </div>
                      <div
                        aria-hidden="true"
                        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                      >
                        <div
                          style={{ width: `${project.proofFillPercent}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#E85D2A] to-[#FF8C5A]"
                        />
                      </div>
                    </div>

                    <div className="mt-5 space-y-3.5">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.14em] text-[#949AA6] uppercase">
                          Problem
                        </p>
                        <p className="mt-1 text-sm leading-[1.68] text-[#D4D1C8]">
                          {project.problemSummary}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] tracking-[0.14em] text-[#949AA6] uppercase">
                          Engineered Solution
                        </p>
                        <p className="mt-1 text-sm leading-[1.68] text-[#F5F3EE]">
                          {project.oneLineSolution}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-mono text-[10.5px] text-[#949AA6]">
                      Role: <span className="text-[#D4D1C8]">{project.role}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-[#07080A]/60 px-2.5 py-1 font-mono text-[10px] text-[#949AA6]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Compact Schematic + Case Study Action */}
                <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <SystemDiagramSvg
                    diagramId={project.diagramId}
                    compactPreview
                    interactive={false}
                  />

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-mono text-[10.5px] text-[#949AA6]">
                      {project.previewMetric}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => onOpenProject(project, e.currentTarget)}
                      className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#E85D2A] px-5 text-xs font-semibold text-[#07080A] transition-colors hover:bg-[#FF6A33] cursor-pointer"
                    >
                      <span>Explore case study</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </LiquidGlassSurface>
          ))}
        </div>
      </div>
    </section>
  );
}
