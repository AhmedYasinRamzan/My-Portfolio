import { STACK_GROUPS } from '../data/portfolioData';
import {
  GlassCardReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';

export function StackSection() {
  return (
    <section
      id="stack"
      className="border-b border-black/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#E6482E] uppercase">
              03 · Technical Stack
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#0F1115] sm:text-4xl">
                The Toolkit Behind the Strategy
              </h2>
            </MaskedHeadline>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-relaxed text-[#3D434D] sm:text-[15px]">
              Tools never lead the architecture—business constraints do. These are
              the production platforms I use to ship reliable, testable systems fast.
            </p>
          </div>
        </div>

        <HairlineRule className="mt-8" />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STACK_GROUPS.map((group, groupIndex) => (
            <GlassCardReveal key={group.category} index={groupIndex} className="h-full">
              <div className="glass-panel flex h-full flex-col rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#3D434D] swiss-tabular">
                    0{groupIndex + 1}
                  </span>
                  <span className="font-mono text-[11px] text-[#3D434D] swiss-tabular">
                    {group.items.length} tools
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold tracking-[-0.015em] text-[#0F1115]">
                  {group.category}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#3D434D] sm:text-sm">
                  {group.summary}
                </p>

                <ul className="mt-6 divide-y divide-black/[0.06] border-t border-black/[0.06]">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between py-2.5 font-mono text-xs text-[#0F1115] sm:text-[13px]"
                    >
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCardReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
