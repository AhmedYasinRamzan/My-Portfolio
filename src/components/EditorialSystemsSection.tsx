import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';

interface EditorialSystemsSectionProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

const DEFAULT_HEADLINE_RESULTS: Record<string, { headline: string; sub: string }> = {
  'ai-prompt-builder': {
    headline: 'Policy-checked AI',
    sub: 'Stops off-policy guessing · 18/18 checks passing',
  },
  'comps-scout': {
    headline: '−54% valuation error',
    sub: '12.3% → 5.6% across 142 closed sales',
  },
  scraper101: {
    headline: 'Manual tabs → 1 portal',
    sub: 'Self-serve commercial deal search + USPS dedup',
  },
  'crm-ops-suite': {
    headline: 'Zero duplicate leads',
    sub: 'Deduplicated GHL webhooks + Frappe daily reports',
  },
};

export function EditorialSystemsSection({
  onSelectCaseStudy,
}: EditorialSystemsSectionProps) {
  return (
    <section
      id="systems"
      className="relative bg-[#F5F4F0] px-5 py-20 text-[#0E1014] sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section Header (No unnecessary filter tabs for 4 studies) */}
        <div className="flex flex-col gap-4 border-b border-[#0E1014]/12 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
              Case studies
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#0E1014] sm:text-5xl">
              Real bottlenecks,{' '}
              <span className="font-editorial font-normal italic text-[#0E1014]/80">
                solved cleanly.
              </span>
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm leading-relaxed text-[#424752]">
            Click any project to inspect the full operational diagnosis, what was
            deliberately left manual, and the verified system architecture.
          </p>
        </div>

        {/* Result-First Clickable Case Study Rows */}
        <div className="divide-y divide-[#0E1014]/12 border-b border-[#0E1014]/12">
          {CASE_STUDIES.map((study, index) => {
            const fallback = DEFAULT_HEADLINE_RESULTS[study.id] ?? {
              headline: study.specs[0] ?? study.category,
              sub: study.specs.slice(1).join(' · '),
            };
            const headlineResult = study.headlineResult ?? fallback.headline;

            return (
              <button
                key={study.id}
                type="button"
                onClick={() => onSelectCaseStudy(study)}
                className="group relative z-10 flex w-full flex-col gap-6 py-8 text-left transition-colors duration-200 hover:bg-[#ECEAE4]/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6482E] sm:px-4 sm:py-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 cursor-pointer"
              >
                {/* Screenshot / Visual Proof Slot (Ready for your PNGs) */}
                <div className="lg:col-span-3">
                  {study.thumbnailUrl ? (
                    <div className="overflow-hidden rounded-2xl border border-[#0E1014]/12 bg-white shadow-sm">
                      <img
                        src={study.thumbnailUrl}
                        alt={`${study.title} interface preview`}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#0E1014]/20 bg-white/80 p-4 text-center">
                      <ImageIcon
                        className="h-5 w-5 text-[#424752]/60"
                        aria-hidden="true"
                      />
                      <span className="mt-2 text-xs font-medium text-[#424752]">
                        Project screenshot slot
                      </span>
                      <span className="mt-0.5 font-mono text-[10px] text-[#424752]/70">
                        0{index + 1} · {study.diagramId}
                      </span>
                    </div>
                  )}
                </div>

                {/* Biggest Text = Business Result, Title + Summary Underneath */}
                <div className="lg:col-span-6">
                  <p className="text-2xl font-bold tracking-[-0.03em] text-[#0E1014] sm:text-3xl">
                    {headlineResult}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-[#0E1014]/85 sm:text-lg">
                    {study.title}
                  </h3>
                  <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[#424752]">
                    {study.summary}
                  </p>
                  <p className="mt-2.5 text-xs font-medium text-[#E6482E]">
                    {study.payoffNote ?? fallback.sub}
                  </p>
                </div>

                {/* Right Action Cue */}
                <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#0E1014]/15 bg-white px-4 py-2 text-xs font-semibold text-[#0E1014] transition-all duration-200 group-hover:border-[#E6482E] group-hover:bg-[#E6482E] group-hover:text-white">
                    <span>Inspect system</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
