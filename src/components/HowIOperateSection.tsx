import { ArrowRight } from 'lucide-react';
import { CONTRAST_ROWS, OPERATING_PRINCIPLES } from '../data/portfolioData';
import {
  EditorialReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';

export function HowIOperateSection() {
  return (
    <section
      id="operate"
      data-theme="light"
      className="border-b border-[#0E1014]/[0.10] bg-[#F5F4F0] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Part A: Sticky Editorial Thesis (Left) + Scrolling 01–03 Principles (Right) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#E6482E] uppercase">
              01 · Operating Philosophy
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#0E1014] sm:text-4xl lg:text-[42px]">
                How I Operate — Why I&apos;m Different
              </h2>
            </MaskedHeadline>

            <p className="mt-5 max-w-[46ch] text-sm leading-[1.72] text-[#424752] sm:text-[15px]">
              Speed without diagnosis creates expensive noise. Every engagement passes
              through three strategic filters before a single node is wired.
            </p>

            {/* Quiet Architectural Filter Ledger */}
            <div className="mt-8 border-t border-[#0E1014]/[0.12] pt-5">
              <p className="font-mono text-[10px] font-semibold tracking-[0.09em] text-[#424752] uppercase">
                Three-Filter Decision Sequence
              </p>
              <ol className="mt-3 space-y-2 font-mono text-xs text-[#0E1014]">
                {OPERATING_PRINCIPLES.map((p) => (
                  <li key={`index-${p.number}`} className="flex items-center gap-3">
                    <span className="font-semibold text-[#E6482E] swiss-tabular">
                      {p.number}
                    </span>
                    <span>{p.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {OPERATING_PRINCIPLES.map((principle, idx) => (
              <EditorialReveal key={principle.number} index={idx}>
                <article className="rounded-2xl border border-[#0E1014]/[0.11] bg-white p-6 sm:p-8 lg:p-9">
                  <div className="flex items-start justify-between gap-4 border-b border-[#0E1014]/[0.08] pb-5">
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-[#0E1014] sm:text-2xl">
                      {principle.title}
                    </h3>
                    <span className="font-mono text-3xl font-semibold leading-none tracking-[-0.04em] text-[#E6482E] swiss-tabular sm:text-4xl">
                      {principle.number}
                    </span>
                  </div>
                  <p className="mt-5 max-w-[56ch] text-sm leading-[1.72] text-[#424752] sm:text-[15px]">
                    {principle.description}
                  </p>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>

        <HairlineRule className="mt-16" />

        {/* Part B: Architectural Side-by-Side Comparison Ledger */}
        <EditorialReveal index={1} className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-[#0E1014]/[0.12] bg-white">
            <div className="grid grid-cols-1 border-b border-[#0E1014]/[0.10] md:grid-cols-2">
              <div className="border-b border-[#0E1014]/[0.08] bg-[#ECEAE4]/65 px-6 py-4 md:border-r md:border-b-0 sm:px-8">
                <span className="font-mono text-[11px] font-semibold tracking-[0.09em] text-[#424752] uppercase">
                  Typical Automation Builder
                </span>
              </div>
              <div className="bg-white px-6 py-4 sm:px-8">
                <span className="font-mono text-[11px] font-semibold tracking-[0.09em] text-[#E6482E] uppercase">
                  How I Operate
                </span>
              </div>
            </div>

            <div className="divide-y divide-[#0E1014]/[0.08]">
              {CONTRAST_ROWS.map((row) => (
                <div key={row.typical} className="grid grid-cols-1 md:grid-cols-2">
                  <div className="flex items-center justify-between gap-4 border-b border-[#0E1014]/[0.06] bg-[#ECEAE4]/30 px-6 py-5 text-sm text-[#424752] md:border-r md:border-b-0 sm:px-8 sm:text-[15px]">
                    <span>{row.typical}</span>
                    <ArrowRight
                      className="hidden h-4 w-4 shrink-0 text-[#424752]/40 md:block"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex items-center gap-3 bg-white px-6 py-5 text-sm font-semibold text-[#0E1014] sm:px-8 sm:text-[15px]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E6482E]"
                    />
                    <span>{row.ahmed}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
