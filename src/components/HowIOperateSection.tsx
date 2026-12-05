import { ArrowRight } from 'lucide-react';
import { CONTRAST_ROWS, OPERATING_PRINCIPLES } from '../data/portfolioData';
import {
  GlassCardReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';

export function HowIOperateSection() {
  return (
    <section
      id="operate"
      className="border-b border-black/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#E6482E] uppercase">
              01 · Operating Philosophy
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#0F1115] sm:text-4xl">
                How I Operate — Why I&apos;m Different
              </h2>
            </MaskedHeadline>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-relaxed text-[#3D434D] sm:text-[15px]">
              Speed without diagnosis creates expensive noise. Every engagement passes
              through three strategic filters before a single node is wired.
            </p>
          </div>
        </div>

        <HairlineRule className="mt-8" />

        {/* Part A: 3-Filter Operating Framework (Weighted Glass Cards with 70ms Stagger) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {OPERATING_PRINCIPLES.map((principle, idx) => (
            <GlassCardReveal key={principle.number} index={idx} className="h-full">
              <article className="glass-panel flex h-full flex-col rounded-3xl p-6 sm:p-8">
                <span className="font-mono text-4xl font-semibold tracking-[-0.04em] text-[#0F1115] swiss-tabular sm:text-5xl">
                  {principle.number}
                </span>
                <div className="mt-6 border-t border-black/[0.06] pt-5">
                  <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#0F1115]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.68] text-[#3D434D] sm:text-[15px]">
                    {principle.description}
                  </p>
                </div>
              </article>
            </GlassCardReveal>
          ))}
        </div>

        {/* Part B: Clean Side-by-Side Contrast Strip */}
        <GlassCardReveal index={1} className="mt-8">
          <div className="glass-panel overflow-hidden rounded-3xl">
            <div className="grid grid-cols-1 border-b border-black/[0.06] bg-white/50 md:grid-cols-2">
              <div className="border-b border-black/[0.06] px-6 py-3.5 md:border-r md:border-b-0 sm:px-8">
                <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#3D434D] uppercase">
                  Typical Automation Builder
                </span>
              </div>
              <div className="px-6 py-3.5 sm:px-8">
                <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                  How I Operate
                </span>
              </div>
            </div>

            <div className="divide-y divide-black/[0.06]">
              {CONTRAST_ROWS.map((row) => (
                <div key={row.typical} className="grid grid-cols-1 md:grid-cols-2">
                  <div className="flex items-center justify-between gap-4 border-b border-black/[0.05] px-6 py-5 text-sm text-[#3D434D] md:border-r md:border-b-0 sm:px-8 sm:text-[15px]">
                    <span>{row.typical}</span>
                    <ArrowRight
                      className="hidden h-4 w-4 shrink-0 text-[#3D434D]/45 md:block"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex items-center px-6 py-5 text-sm font-semibold text-[#0F1115] sm:px-8 sm:text-[15px]">
                    <span>{row.ahmed}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCardReveal>
      </div>
    </section>
  );
}
