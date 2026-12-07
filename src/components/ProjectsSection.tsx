import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PROJECTS } from '../data/siteContent';
import { CadCornerTicks } from './AtlasChrome';
import {
  AtlasBlurReveal,
  AtlasCadReveal,
  AtlasLineDraw,
} from './AtlasMotionPrimitives';

interface ProjectsSectionProps {
  expandedProjectId: string | null;
  onToggleProject: (projectId: string) => void;
}

export function ProjectsSection({
  expandedProjectId,
  onToggleProject,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative z-20 border-b border-[#FFFDE0]/[0.12] bg-[#181818] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#F65893] uppercase">
              04 — Projects &amp; Case Studies
            </p>
            <AtlasBlurReveal
              text="Production builds & real work."
              className="mt-3 text-3xl font-medium leading-[0.98] tracking-[-0.035em] text-[#FFFDE0] uppercase sm:text-5xl"
            />
          </div>
          <p className="text-sm leading-relaxed font-light text-[#C0C0C0] sm:text-base lg:col-span-5">
            Expand any project below to inspect the problem, process gap, what
            was built, tools used, result, and source/live links.
          </p>
        </div>
        <AtlasLineDraw />

        {/* Interactive CAD Spec-Sheet Case Studies */}
        <div className="mt-10 space-y-4">
          {PROJECTS.map((project, index) => {
            const isExpanded = expandedProjectId === project.id;

            return (
              <AtlasCadReveal key={project.id} index={index}>
              <article
                id={`project-${project.id}`}
                className="cad-frame overflow-hidden bg-[#121211]"
              >
                <CadCornerTicks />
                <button
                  type="button"
                  onClick={() => onToggleProject(project.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`project-panel-${project.id}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-6 text-left transition-colors hover:bg-[#1E1E1D] sm:px-8 sm:py-7 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] tracking-[0.14em] uppercase">
                      <span className="font-medium text-[#F65893] atlas-tabular">
                        0{index + 1}
                      </span>
                      <span className="text-[#999999]">{project.subtitle}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-[#FFFDE0] sm:text-2xl">
                      {project.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.toolsUsed.map((tool) => (
                        <span
                          key={tool}
                          className="border border-[#FFFDE0]/[0.16] bg-[#181818] px-2.5 py-1 text-[10px] tracking-[0.1em] text-[#EEE8E8] uppercase"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#FFFDE0]/25 text-[#FFFDE0] transition-all duration-200 ${
                      isExpanded ? 'rotate-180 border-[#F65893] bg-[#F65893] text-white' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                {isExpanded && (
                  <div
                    id={`project-panel-${project.id}`}
                    className="border-t border-[#FFFDE0]/[0.12] bg-[#181818]/90 px-5 py-7 sm:px-8 sm:py-8"
                  >
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="border border-[#FFFDE0]/[0.1] bg-[#121211] p-5">
                        <p className="text-[10px] font-medium tracking-[0.16em] text-[#F65893] uppercase">
                          Problem
                        </p>
                        <p className="mt-2.5 text-sm leading-[1.7] font-light text-[#EEE8E8]">
                          {project.problem}
                        </p>
                      </div>

                      <div className="border border-[#FFFDE0]/[0.1] bg-[#121211] p-5">
                        <p className="text-[10px] font-medium tracking-[0.16em] text-[#F65893] uppercase">
                          Process Gap
                        </p>
                        <p className="mt-2.5 text-sm leading-[1.7] font-light text-[#EEE8E8]">
                          {project.processGap}
                        </p>
                      </div>

                      <div className="border border-[#FFFDE0]/[0.1] bg-[#121211] p-5 md:col-span-2">
                        <p className="text-[10px] font-medium tracking-[0.16em] text-[#FFFDE0] uppercase">
                          What I Built
                        </p>
                        <p className="mt-2.5 text-sm leading-[1.7] font-light text-[#FFFDE0]">
                          {project.whatIBuilt}
                        </p>
                      </div>

                      <div className="border border-[#FFFDE0]/[0.1] bg-[#121211] p-5">
                        <p className="text-[10px] font-medium tracking-[0.16em] text-[#999999] uppercase">
                          Tools Used
                        </p>
                        <p className="mt-2.5 text-sm font-light text-[#EEE8E8]">
                          {project.toolsUsed.join(' · ')}
                        </p>
                      </div>

                      <div className="border border-[#FFFDE0]/[0.1] bg-[#121211] p-5">
                        <p className="text-[10px] font-medium tracking-[0.16em] text-[#999999] uppercase">
                          Result
                        </p>
                        <p className="mt-2.5 inline-block border border-dashed border-[#FFFDE0]/30 bg-[#181818] px-3 py-1.5 text-xs tracking-[0.06em] text-[#FFFDE0]">
                          {project.result}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#FFFDE0]/[0.12] pt-5">
                      {project.linkUrl ? (
                        <a
                          href={project.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex h-10 items-center border border-[#FFFDE0]/30 bg-[#121211] text-[11px] font-medium tracking-[0.12em] text-[#FFFDE0] uppercase transition-colors hover:border-[#FFFDE0]"
                        >
                          <span className="px-4">
                            {project.linkLabel ?? project.linkUrl}
                          </span>
                          <span className="flex h-full w-10 items-center justify-center border-l border-[#FFFDE0]/30 transition-colors group-hover:bg-[#FFFDE0] group-hover:text-[#121211]">
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center border border-dashed border-[#FFFDE0]/25 px-4 py-2 text-xs text-[#C0C0C0]">
                          {project.linkPlaceholder ?? '[Link to add]'}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </article>
              </AtlasCadReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
