import { STACK_GROUPS } from '../data/portfolioData';
import {
  EditorialReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';

export function StackSection() {
  return (
    <section
      id="stack"
      data-theme="light"
      className="border-b border-[#0E1014]/[0.10] bg-[#F5F4F0] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#E6482E] uppercase">
              03 · Technical Stack
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#0E1014] sm:text-4xl lg:text-[42px]">
                The Toolkit Behind the Strategy
              </h2>
            </MaskedHeadline>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-[1.7] text-[#424752] sm:text-[15px]">
              Tools never lead the architecture—business constraints do. These are
              the production platforms I use to ship reliable, testable systems fast.
            </p>
          </div>
        </div>

        <HairlineRule className="mt-9" />

        {/* Swiss Horizontal Tabular Ledger */}
        <div className="mt-10 divide-y divide-[#0E1014]/[0.10] overflow-hidden rounded-2xl border border-[#0E1014]/[0.12] bg-white">
          {STACK_GROUPS.map((group, groupIndex) => (
            <EditorialReveal key={group.category} index={groupIndex}>
              <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-start lg:gap-10 lg:p-10">
                {/* Left Discipline Identity */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3 font-mono text-xs swiss-tabular">
                    <span className="font-semibold text-[#E6482E]">
                      0{groupIndex + 1}
                    </span>
                    <span aria-hidden="true" className="text-[#0E1014]/25">
                      /
                    </span>
                    <span className="text-[#424752]">
                      {group.items.length} Production Tools
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-[-0.02em] text-[#0E1014] sm:text-2xl">
                    {group.category}
                  </h3>
                  <p className="mt-2.5 max-w-[44ch] text-sm leading-[1.68] text-[#424752]">
                    {group.summary}
                  </p>
                </div>

                {/* Right Clean Typographic Tool Matrix */}
                <div className="lg:col-span-7">
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#0E1014]/[0.09] bg-[#F5F4F0]/65 px-4 py-3 font-mono text-xs font-medium text-[#0E1014] sm:text-[13px]"
                      >
                        <span>{item}</span>
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E1014]/25"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
