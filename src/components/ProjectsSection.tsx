import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROJECTS } from '../data/siteContent';
import {
  AtlasBlurReveal,
  AtlasFlipText,
  AtlasLineDraw,
} from './AtlasMotionPrimitives';

const CASE_STUDY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ProjectsSectionProps {
  expandedProjectId: string | null;
  onToggleProject: (projectId: string) => void;
}

interface SchematicNode {
  id: string;
  label: string;
  sub: string;
}

const PROJECT_SCHEMATICS: Record<
  string,
  { code: string; caption: string; nodes: SchematicNode[] }
> = {
  'whatsapp-media-pipeline': {
    code: 'SYS-01 · PYTHON BATCH PIPELINE',
    caption: 'ZERO-MANUAL CHAT PARSING & PER-STUDENT FOLDER ROUTING',
    nodes: [
      { id: '01', label: 'RAW EXPORT', sub: 'WhatsApp logs + photos' },
      { id: '02', label: 'LOG PARSER', sub: 'Python ingestion' },
      { id: '03', label: 'NAME MATCH', sub: 'Pattern resolution' },
      { id: '04', label: '23 FOLDERS', sub: 'Sorted per student' },
    ],
  },
  'real-estate-crm': {
    code: 'SYS-02 · MULTI-PLATFORM LEAD ENGINE',
    caption: 'SCRAPE → NORMALIZE → GOHIGHLEVEL ROUTING & NOTIFICATIONS',
    nodes: [
      { id: '01', label: 'SCRAPERS', sub: 'Apify + Outscraper' },
      { id: '02', label: 'ORCHESTRATION', sub: 'n8n workflows' },
      { id: '03', label: 'CRM ROUTING', sub: 'GoHighLevel owners' },
      { id: '04', label: 'VISIBILITY', sub: 'Alerts + 16-wk Gantt' },
    ],
  },
  'my-uni-groups': {
    code: 'SYS-03 · ANDROID NOTIFICATION EXTRACTOR',
    caption: 'FILTERED GROUP LISTENER → DEADLINE EXTRACTION → ROOM DB',
    nodes: [
      { id: '01', label: 'GROUP ALERTS', sub: 'Selected chats only' },
      { id: '02', label: 'EXTRACTOR', sub: 'Kotlin deadline parser' },
      { id: '03', label: 'LOCAL STORE', sub: 'Room persistence' },
      { id: '04', label: 'TASK VIEW', sub: 'Jetpack Compose UI' },
    ],
  },
  'dyes-and-threads': {
    code: 'SYS-04 · DIRECT-TO-BUYER BRAND OPS',
    caption: 'HAND-PRINTED COTTON TEXTILES · POSITIONING → PRICING → CHANNELS',
    nodes: [
      { id: '01', label: 'CRAFT SUPPLY', sub: 'Hand-printed cotton' },
      { id: '02', label: 'POSITIONING', sub: 'Brand & catalog' },
      { id: '03', label: 'PRICING', sub: 'Structured tiers' },
      { id: '04', label: 'CHANNELS', sub: 'dyesandthreads.pk' },
    ],
  },
};

function ProjectArchitectureSchematic({ projectId }: { projectId: string }) {
  const schematic =
    PROJECT_SCHEMATICS[projectId] ?? PROJECT_SCHEMATICS['whatsapp-media-pipeline'];

  return (
    <div className="mb-7 border border-[#FFFDE0]/[0.12] bg-[#161615] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-medium tracking-[0.16em] text-[#999999] uppercase">
        <span className="text-[#FFFDE0]">{schematic.code}</span>
        <span>{schematic.caption}</span>
      </div>

      {/* Crisp Monochrome CAD Node-Link Architecture Stage */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {schematic.nodes.map((node, idx) => (
          <div
            key={node.id}
            className="relative flex flex-col justify-between border border-[#FFFDE0]/[0.16] bg-[#121211] p-4"
          >
            <div className="flex items-center justify-between text-[10px] tracking-[0.14em] text-[#999999] uppercase atlas-tabular">
              <span>NODE {node.id}</span>
              <span
                className={`h-1.5 w-1.5 ${
                  idx === schematic.nodes.length - 1
                    ? 'bg-[#FFFDE0]'
                    : 'bg-[#FFFDE0]/40'
                }`}
                aria-hidden="true"
              />
            </div>
            <p className="mt-3 text-xs font-medium tracking-[0.08em] text-[#FFFDE0] uppercase">
              {node.label}
            </p>
            <p className="mt-1 text-xs font-light text-[#C0C0C0]">{node.sub}</p>

            {/* Horizontal CAD connector hairline on desktop */}
            {idx < schematic.nodes.length - 1 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 -right-3 hidden h-px w-3 bg-[#FFFDE0]/40 lg:block"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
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
      className="relative z-20 bg-[#181818]/92 px-4 py-28 sm:px-8 lg:py-44"
    >
      <div className="mx-auto max-w-[1360px]">
        <div
          data-viewfinder-target="projects"
          className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#999999] uppercase">
              Projects &amp; Case Studies
            </p>
            <AtlasBlurReveal
              text="Production builds & real work."
              className="mt-3 text-3xl font-medium leading-[0.94] tracking-[-0.035em] text-[#FFFDE0] uppercase sm:text-5xl lg:text-6xl"
            />
          </div>
          <p className="text-sm leading-relaxed font-light text-[#C0C0C0] sm:text-base lg:col-span-5">
            Select a project below to inspect the problem, process gap, what was
            built, tools used, result, and source/live links.
          </p>
        </div>
        <AtlasLineDraw />

        {/* Featured Showcase Frame (Atlas Motion-style blur-wipe crossfade) */}
        <div
          id={`project-${activeProject.id}`}
          className="mt-10 border border-[#FFFDE0]/[0.16] bg-[#121211]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeProject.id}
              id={`project-panel-${activeProject.id}`}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, filter: 'blur(8px)', scale: 0.985 }
              }
              animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, filter: 'blur(8px)', scale: 0.985 }
              }
              transition={{
                duration: prefersReduced ? 0.01 : 0.42,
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

              {/* Visual CAD System Architecture Preview */}
              <div className="mt-7">
                <ProjectArchitectureSchematic projectId={activeProject.id} />
              </div>

              {/* Structured Case Study Grid */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
                    className="group group/flip inline-flex h-10 items-center border border-[#FFFDE0]/35 bg-[#121211] text-[11px] font-medium tracking-[0.12em] text-[#FFFDE0] uppercase transition-colors hover:border-[#FFFDE0]"
                  >
                    <span className="px-4">
                      <AtlasFlipText
                        text={activeProject.linkLabel ?? activeProject.linkUrl}
                      />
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
