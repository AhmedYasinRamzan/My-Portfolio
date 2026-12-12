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

function TruthfulProofWidget({ project }: { project: FlagshipProject }) {
  if (project.proofMode === 'error-drop') {
    return (
      <div className="mt-4 rounded-2xl border border-white/10 bg-[#07080A]/70 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-xl font-semibold tracking-[-0.02em] text-[#F5F3EE] tabular-nums-strict sm:text-2xl">
            {project.proofFigure}
          </span>
          <span className="font-mono text-[10px] text-[#949AA6]">
            {project.proofCaption}
          </span>
        </div>
        {/* Truthful proportional before/after error comparison */}
        <div className="mt-3 space-y-2 font-mono text-[10px]">
          <div className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-[#949AA6]">Baseline</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/8">
              <div className="h-full w-[62%] rounded-full bg-white/30" />
            </div>
            <span className="w-10 text-right text-[#949AA6] tabular-nums-strict">
              12.3%
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-[#FF8C5A]">Comps Scout</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/8">
              <div className="h-full w-[28%] rounded-full bg-[#E85D2A]" />
            </div>
            <span className="w-10 text-right font-semibold text-[#F5F3EE] tabular-nums-strict">
              5.6%
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.proofMode === 'checks') {
    return (
      <div className="mt-4 rounded-2xl border border-white/10 bg-[#07080A]/70 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-xl font-semibold tracking-[-0.02em] text-[#F5F3EE] tabular-nums-strict sm:text-2xl">
            {project.proofFigure}
          </span>
          <span className="font-mono text-[10px] text-[#949AA6]">
            {project.proofCaption}
          </span>
        </div>
        {/* 18-segment verification tick strip representing 18/18 passing checks */}
        <div
          aria-hidden="true"
          className="mt-3 grid grid-cols-18 gap-1"
        >
          {Array.from({ length: 18 }).map((_, idx) => (
            <span
              key={idx}
              className="h-2 rounded-[2px] bg-[#E85D2A]"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 rounded-2xl border border-white/10 bg-[#07080A]/70 px-4 py-3.5">
      <span className="text-xl font-semibold tracking-[-0.02em] text-[#F5F3EE] tabular-nums-strict sm:text-2xl">
        {project.proofFigure}
      </span>
      <span className="font-mono text-[10.5px] text-[#D4D1C8]">
        {project.proofCaption}
      </span>
    </div>
  );
}

export function SelectedWorkBentoSection({
  onOpenProject,
}: SelectedWorkBentoSectionProps) {
  return (
    <section
      id="work"
      data-section-id="work"
      className="relative z-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-3 py-1 font-mono text-[10.5px] tracking-[0.1em] text-[#D4D1C8] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E85D2A]" aria-hidden="true" />
              03 / Selected Work
            </span>
            <h2 className="mt-4 text-3xl leading-[1.06] font-semibold tracking-[-0.03em] text-[#F5F3EE] sm:text-4xl lg:text-5xl">
              Systems built on{' '}
              <span className="font-editorial-italic text-[1.08em] text-[#FF6A33]">
                evidence,
              </span>{' '}
              not demos.
            </h2>
          </div>

          <p className="text-base leading-[1.7] text-[#B4BAC6] lg:col-span-5">
            Four flagship builds across property underwriting, commercial data
            enrichment, policy-grounded AI, and internal operations. Open any card for
            the full architecture and test evidence.
          </p>
        </div>

        {/* 4 De-cluttered Flagship Liquid Glass Cards */}
        <div className="space-y-5">
          {FLAGSHIP_PROJECTS.map((project) => (
            <LiquidGlassSurface
              key={project.id}
              variant="card"
              refract
              interactive
              className="p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-9">
                {/* Left: Concise Problem, Solution, Truthful Proof */}
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-[10.5px] tracking-[0.12em] uppercase">
                        <span className="text-[#FF6A33] tabular-nums-strict">
                          P{project.index}
                        </span>
                        <span aria-hidden="true" className="text-white/25">
                          /
                        </span>
                        <span className="text-[#B4BAC6]">{project.category}</span>
                      </div>

                      <span className="rounded-full border border-[#E85D2A]/45 bg-[#E85D2A]/14 px-3 py-1 font-mono text-[10px] text-[#FF8C5A]">
                        {project.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-[#F5F3EE] sm:text-[28px]">
                      {project.title}
                    </h3>

                    <TruthfulProofWidget project={project} />

                    <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.14em] text-[#949AA6] uppercase">
                          Problem
                        </p>
                        <p className="mt-1 text-sm leading-[1.65] text-[#D4D1C8]">
                          {project.problemSummary}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] tracking-[0.14em] text-[#949AA6] uppercase">
                          Solution
                        </p>
                        <p className="mt-1 text-sm leading-[1.65] text-[#F5F3EE]">
                          {project.oneLineSolution}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 bg-[#07080A]/65 px-2.5 py-1 font-mono text-[10px] text-[#D4D1C8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Compact Schematic + Single Clear CTA */}
                <div className="flex flex-col justify-between gap-5 border-t border-white/10 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <SystemDiagramSvg
                    diagramId={project.diagramId}
                    compactPreview
                    interactive={false}
                  />

                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] text-[#949AA6]">
                      {project.role}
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
