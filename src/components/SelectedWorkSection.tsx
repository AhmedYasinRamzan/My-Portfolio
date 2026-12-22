import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  FLAGSHIP_PROJECTS,
  WORK_CATEGORIES,
  type FlagshipProject,
  type WorkCategory,
} from '../data/portfolioContent';
import { Reveal } from './Reveal';
import { SectionFrame } from './SectionFrame';

interface SelectedWorkSectionProps {
  selectedProjectId: string | null;
  onOpenProject: (
    project: FlagshipProject,
    triggerEl: HTMLButtonElement | null
  ) => void;
}

export function SelectedWorkSection({
  selectedProjectId,
  onOpenProject,
}: SelectedWorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | WorkCategory>('all');

  const filteredProjects =
    activeCategory === 'all'
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.workCategory === activeCategory);

  const countFor = (cat: 'all' | WorkCategory) =>
    cat === 'all'
      ? FLAGSHIP_PROJECTS.length
      : FLAGSHIP_PROJECTS.filter((p) => p.workCategory === cat).length;

  return (
    <SectionFrame
      id="work"
      eyebrow="03 Featured Work"
      headline="A few systems, built to solve real bottlenecks."
      subtitle="A quick look at the work. Open a case study to explore the decisions behind it."
    >
      {/* Category Filter Bar */}
      <Reveal>
        <div
          role="group"
          aria-label="Filter featured projects by category"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          {WORK_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`aigent-transition inline-flex h-9 items-center gap-2 rounded-[6px] border px-3.5 font-mono text-[11.5px] font-medium cursor-pointer ${
                  isSelected
                    ? 'border-[rgba(92,255,203,0.3)] bg-[rgba(92,255,203,0.045)] text-[rgba(237,237,248,0.9)]'
                    : 'border-[rgba(237,237,248,0.1)] bg-[#070713] text-[rgba(237,237,248,0.68)] hover:border-[rgba(237,237,248,0.24)] hover:text-[#EDEDF8]'
                }`}
              >
                <span>{category.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] tabular-nums-strict ${
                    isSelected
                      ? 'bg-[rgba(92,255,203,0.1)] text-[rgba(237,237,248,0.88)]'
                      : 'bg-[rgba(237,237,248,0.06)] text-[#8B94A7]'
                  }`}
                >
                  {countFor(category.id)}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Two-column project showcase with scannable outcomes */}
      <Reveal delay={0.06}>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {filteredProjects.map((project) => {
              const isHighlighted = selectedProjectId === project.id;
              return (
                <article
                  key={project.id}
                  id={`project-card-${project.id}`}
                  className={`relative flex h-full flex-col scroll-mt-24 rounded-[12px] border bg-[#070713] p-7 aigent-transition sm:p-8 ${
                    isHighlighted
                      ? 'border-[rgba(92,255,203,0.36)] shadow-[0_0_18px_rgba(92,255,203,0.06)]'
                      : 'border-[rgba(237,237,248,0.1)] hover:border-[rgba(92,255,203,0.34)]'
                  }`}
                >
                  {/* One clear title and outcome keep each project easy to scan. */}
                  <div className="flex flex-col items-start gap-3">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.05em] text-[#8B94A7] uppercase">
                        <span className="font-semibold text-[#5CFFCB] tabular-nums-strict">
                          {project.index}
                        </span>{' '}
                        / {project.category}
                      </p>
                      <h3 className="mt-2 text-[clamp(1.5rem,2.3vw,1.9rem)] font-semibold tracking-[-0.025em] text-[#EDEDF8]">
                        {project.title}
                      </h3>
                    </div>

                  </div>

                  {/* Single Scannable Outcome Line */}
                  <p className="mt-5 max-w-[58ch] text-[15px] leading-[1.75] text-[rgba(237,237,248,0.76)]">
                    {project.whatsAutomatedShort}
                  </p>

                  {/* Details open on demand inside the case study. */}
                  <div className="mt-auto border-t border-[rgba(237,237,248,0.07)] pt-6">
                    <button
                      type="button"
                      onClick={(e) => onOpenProject(project, e.currentTarget)}
                      className="aigent-transition inline-flex h-9.5 shrink-0 items-center justify-center gap-2 rounded-[6px] border border-[rgba(92,255,203,0.24)] bg-[rgba(92,255,203,0.035)] px-4 text-[12.5px] font-medium text-[#EDEDF8] hover:border-[rgba(92,255,203,0.48)] hover:bg-[rgba(92,255,203,0.08)] cursor-pointer"
                    >
                      <span>Explore this system</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#5CFFCB]" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
      </Reveal>
    </SectionFrame>
  );
}




