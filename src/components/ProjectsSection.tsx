import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROJECTS } from '../data/siteContent';
import {
  AtlasBlurReveal,
  AtlasLineDraw,
} from './AtlasMotionPrimitives';

const CASE_STUDY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ProjectsSectionProps {
  expandedProjectId: string | null;
  onToggleProject: (projectId: string) => void;
}

export function ProjectsSection({
  expandedProjectId,
  onToggleProject,
}: ProjectsSectionProps) {
  const prefersReduced = useReducedMotion();
  const activeIndex = Math.max(
    0,
    PROJECTS.findIndex((p) => p.id === expandedProjectId)
  );
  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="projects"
      className="relative z-20 bg-[#181818] px-4 py-28 sm:px-8 lg:py-44"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#999999] uppercase">
              Projects &amp; Case Studies
            </p>
            <AtlasBlurReveal
              text="Production builds & real work."
              className="mt-3 text-3xl font-medium leading-[0.98] tracking-[-0.035em] text-[#FFFDE0] uppercase sm:text-5xl"
            />
          </div>
          <p className="text-sm leading-relaxed font-light text-[#C0C0C0] sm:text-base lg:col-span-5">
            Select a project below to inspect the problem, process gap, what was
            built, tools used, result, and source/live links.
          </p>
        </div>
        <AtlasLineDraw />

        {/* Featured Showcase Frame (Atlas Motion-style crossfade) */}
        <div
          id={`project-${activeProject.id}`}
          className="mt-10 border border-[#FFFDE0]/[0.16] bg-[#121211]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeProject.id}
              id={`project-panel-${activeProject.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{
                duration: prefersReduced ? 0.01 : 0.38,
                ease: CASE_STUDY_EASE,
              }}
              className="p-6 sm:p-10"
            >
              {/* Top Spec Header */}
              <div className="flex flex-col gap-5 border-b border-[#FFFDE0]/[0.12] pb-7 lg:flex-row lg:items-end lg:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] tracking-[0.16em] uppercase">
                    <span className="font-medium text-[#FFFDE0] atlas-tabular">
                      0{activeIndex + 1} / 0{PROJECTS.length}
                    </span>
                    <span className="h-px w-5 bg-[#FFFDE0]/25" aria-hidden="true" />
                    <span className="text-[#999999]">
                      {activeProject.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-medium leading-[1.06] tracking-[-0.025em] text-[#FFFDE0] uppercase sm:text-4xl">
                    {activeProject.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {activeProject.toolsUsed.map((tool) => (
                    <span
                      key={tool}
                      className="border border-[#FFFDE0]/[0.18] bg-[#181818] px-3 py-1 text-[10px] tracking-[0.12em] text-[#EEE8E8] uppercase"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Structured Case Study Grid */}
              <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="border border-[#FFFDE0]/[0.1] bg-[#181818]/65 p-5 sm:p-6">
                  <p className="text-[10px] font-medium tracking-[0.16em] text-[#999999] uppercase">
                    Problem
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.75] font-light text-[#EEE8E8]">
                    {activeProject.problem}
                  </p>
                </div>

                <div className="border border-[#FFFDE0]/[0.1] bg-[#181818]/65 p-5 sm:p-6">
                  <p className="text-[10px] font-medium tracking-[0.16em] text-[#999999] uppercase">
                    Process Gap
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.75] font-light text-[#EEE8E8]">
                    {activeProject.processGap}
                  </p>
                </div>

                <div className="border border-[#FFFDE0]/[0.14] bg-[#181818] p-5 sm:p-6 md:col-span-2">
                  <p className="text-[10px] font-medium tracking-[0.16em] text-[#FFFDE0] uppercase">
                    What I Built
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.75] font-light text-[#FFFDE0] sm:text-base">
                    {activeProject.whatIBuilt}
                  </p>
                </div>

                <div className="border border-[#FFFDE0]/[0.1] bg-[#181818]/65 p-5 sm:p-6">
                  <p className="text-[10px] font-medium tracking-[0.16em] text-[#999999] uppercase">
                    Tools Used
                  </p>
                  <p className="mt-2.5 text-sm font-light text-[#EEE8E8]">
                    {activeProject.toolsUsed.join(' · ')}
                  </p>
                </div>

                <div className="border border-[#FFFDE0]/[0.1] bg-[#181818]/65 p-5 sm:p-6">
                  <p className="text-[10px] font-medium tracking-[0.16em] text-[#999999] uppercase">
                    Result
                  </p>
                  <p className="mt-2.5 inline-block border border-dashed border-[#FFFDE0]/30 bg-[#121211] px-3 py-1.5 text-xs tracking-[0.06em] text-[#FFFDE0]">
                    {activeProject.result}
                  </p>
                </div>
              </div>

              {/* Footer Action / Link */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#FFFDE0]/[0.12] pt-6">
                {activeProject.linkUrl ? (
                  <a
                    href={activeProject.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-10 items-center border border-[#FFFDE0]/35 bg-[#121211] text-[11px] font-medium tracking-[0.12em] text-[#FFFDE0] uppercase transition-colors hover:border-[#FFFDE0]"
                  >
                    <span className="px-4">
                      {activeProject.linkLabel ?? activeProject.linkUrl}
                    </span>
                    <span className="flex h-full w-10 items-center justify-center border-l border-[#FFFDE0]/35 transition-colors group-hover:bg-[#FFFDE0] group-hover:text-[#121211]">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                ) : (
                  <span className="inline-flex items-center border border-dashed border-[#FFFDE0]/25 px-4 py-2 text-xs text-[#C0C0C0]">
                    {activeProject.linkPlaceholder ?? '[Link to add]'}
                  </span>
                )}

                <span className="text-[10px] tracking-[0.16em] text-[#999999] uppercase atlas-tabular">
                  Case Study 0{activeIndex + 1}
                </span>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Bottom Horizontal Selector Strip */}
        <div
          role="tablist"
          aria-label="Project case study selector"
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROJECTS.map((project, index) => {
            const isActive = project.id === activeProject.id;

            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`project-panel-${project.id}`}
                onClick={() => onToggleProject(project.id)}
                className={`group flex flex-col justify-between border p-4 text-left transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'border-[#FFFDE0] bg-[#121211] opacity-100'
                    : 'border-[#FFFDE0]/[0.14] bg-[#121211]/70 opacity-45 hover:border-[#FFFDE0]/45 hover:opacity-85'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.16em] uppercase atlas-tabular">
                  <span className={isActive ? 'text-[#FFFDE0]' : 'text-[#999999]'}>
                    0{index + 1}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 transition-colors ${
                      isActive ? 'bg-[#FFFDE0]' : 'bg-[#FFFDE0]/25'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-3 text-sm font-medium leading-snug text-[#FFFDE0] line-clamp-2">
                  {project.title}
                </p>

                <p className="mt-2 text-[10px] tracking-[0.1em] text-[#999999] uppercase truncate">
                  {project.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
