import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CASE_STUDIES,
  SYSTEM_CATEGORIES,
  type CaseStudy,
  type SystemCategory,
} from '../data/portfolioData';

interface EditorialSystemsSectionProps {
  activeCategory: SystemCategory;
  onSelectCategory: (cat: SystemCategory) => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function EditorialSystemsSection({
  activeCategory,
  onSelectCategory,
  onSelectCaseStudy,
}: EditorialSystemsSectionProps) {
  const prefersReduced = useReducedMotion();

  const visibleStudies =
    activeCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === activeCategory);

  return (
    <section id="systems" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1240px]">
        {/* Header + Filter Row */}
        <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#FF4F2B] uppercase">
              NODE 02 · VERIFIED SYSTEMS
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F3F2EE] sm:text-5xl">
              Real bottlenecks,{' '}
              <span className="font-editorial font-normal italic text-[#F3F2EE]/80">
                solved cleanly.
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter case studies by category"
            className="flex flex-wrap gap-1.5"
          >
            {SYSTEM_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(category)}
                  className={`rounded-full border px-4 py-2 font-mono text-[11px] font-medium tracking-[0.06em] uppercase transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#F3F2EE] bg-[#F3F2EE] text-[#06070A]'
                      : 'border-white/[0.1] bg-[#0C0E13] text-[#8A909E] hover:border-white/30 hover:text-[#F3F2EE]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Monumental Editorial Interactive Rows (Duo Studio / CRZ inspired) */}
        <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
          {visibleStudies.map((study, index) => (
            <motion.button
              key={study.id}
              type="button"
              onClick={() => onSelectCaseStudy(study)}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
              className="group relative flex w-full flex-col gap-6 py-9 text-left transition-colors duration-300 hover:bg-white/[0.025] sm:px-4 sm:py-11 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 cursor-pointer"
            >
              {/* Index & Category */}
              <div className="flex items-center gap-4 lg:col-span-2">
                <span className="font-mono text-sm font-semibold text-[#FF4F2B] swiss-tabular">
                  0{index + 1}
                </span>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#8A909E] uppercase">
                  {study.category}
                </span>
              </div>

              {/* Title + Plain-English Outcome */}
              <div className="lg:col-span-6">
                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#F3F2EE] transition-colors duration-200 group-hover:text-white sm:text-3xl">
                  {study.title}
                </h3>
                <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-[#8A909E] sm:text-[15px]">
                  {study.summary}
                </p>
              </div>

              {/* Verified Outcome Chips + Arrow */}
              <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-4 lg:justify-end">
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {study.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full border border-white/[0.1] bg-[#0C0E13] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.04em] text-[#F3F2EE]/90 swiss-tabular"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-[#0C0E13] text-[#F3F2EE] transition-all duration-300 group-hover:border-[#FF4F2B] group-hover:bg-[#FF4F2B] group-hover:text-white">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
