import { ArrowRight } from 'lucide-react';
import { CONTRAST_ROWS, OPERATING_PRINCIPLES } from '../data/portfolioData';

export function HowIOperateSection() {
  return (
    <section
      id="how-i-operate"
      className="border-b border-[#E5E5E0] bg-[#F8F8F6] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#E6482E] uppercase">
              01 · Operating Philosophy
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#111111] sm:text-4xl">
              How I Operate — Why I&apos;m Different
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-relaxed text-[#555555] sm:text-[15px]">
              Speed without diagnosis creates expensive noise. Every workflow passes
              through three strategic filters before a single node is wired.
            </p>
          </div>
        </div>

        {/* Part A: 3-Filter Operating Framework */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#E5E5E0] border border-[#E5E5E0] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
          {OPERATING_PRINCIPLES.map((principle) => (
            <article key={principle.number} className="flex flex-col p-6 sm:p-8">
              <span className="font-mono text-4xl font-semibold tracking-[-0.04em] text-[#111111] swiss-tabular sm:text-5xl">
                {principle.number}
              </span>
              <div className="mt-6 border-t border-[#E5E5E0] pt-5">
                <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#111111]">
                  <span className="font-mono text-sm font-medium text-[#E6482E] swiss-tabular">
                    {principle.number} /
                  </span>{' '}
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.68] text-[#555555] sm:text-[15px]">
                  {principle.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Part B: Clean Side-by-Side Contrast Strip */}
        <div className="mt-10 border border-[#E5E5E0] bg-white">
          <div className="grid grid-cols-1 border-b border-[#E5E5E0] bg-[#F8F8F6] md:grid-cols-2">
            <div className="border-b border-[#E5E5E0] px-6 py-3.5 md:border-r md:border-b-0 sm:px-8">
              <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#555555] uppercase">
                Typical Automation Builder
              </span>
            </div>
            <div className="px-6 py-3.5 sm:px-8">
              <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                How I Operate
              </span>
            </div>
          </div>

          <div className="divide-y divide-[#E5E5E0]">
            {CONTRAST_ROWS.map((row) => (
              <div
                key={row.typical}
                className="grid grid-cols-1 md:grid-cols-2"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E0]/70 px-6 py-5 text-sm text-[#555555] md:border-r md:border-b-0 sm:px-8 sm:text-[15px]">
                  <span>{row.typical}</span>
                  <ArrowRight
                    className="hidden h-4 w-4 shrink-0 text-[#555555]/50 md:block"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex items-center px-6 py-5 text-sm font-semibold text-[#111111] sm:px-8 sm:text-[15px]">
                  <span>{row.ahmed}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
