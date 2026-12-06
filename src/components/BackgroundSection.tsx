import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { EXPERIENCE_ITEMS, PROFILE } from '../data/portfolioData';
import {
  EditorialReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';
import { SpotlightCard } from './SpotlightCard';

export function BackgroundSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="background"
      data-theme="light"
      className="border-b border-[#0E1014]/[0.10] bg-[#F5F4F0] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#E6482E] uppercase">
              04 · Track Record
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#0E1014] sm:text-4xl lg:text-[42px]">
                Experience Across Engineering, Analysis &amp; Ops
              </h2>
            </MaskedHeadline>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-[1.7] text-[#424752] sm:text-[15px]">
              Hands-on delivery across software engineering, lead-generation
              operations, digital strategy, and US remote automation systems.
            </p>
          </div>
        </div>

        <HairlineRule className="mt-9" />

        {/* Senior-Consultant Positioning Note */}
        <div className="mt-8 rounded-2xl border border-[#0E1014]/[0.11] border-l-[3px] border-l-[#E6482E] bg-white px-5 py-4 sm:px-7 sm:py-5">
          <p className="text-sm leading-[1.72] text-[#0E1014] sm:text-[15px]">
            Most automation builders only connect tools, and most business analysts
            never ship production code. My background combines software engineering,
            business analysis, and marketing/lead-gen operations—so every system is
            designed around commercial reality first and built to hold up in
            production.
          </p>
        </div>

        {/* Streamlined Full-Width 4-Role Editorial Experience Timeline with Scroll-Drawn Spine */}
        <div ref={timelineRef} className="relative mt-10 lg:pl-8">
          {/* Desktop Scroll-Drawn 1px Hairline Spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-2 hidden w-px bg-[#0E1014]/[0.12] lg:block"
          >
            <motion.span
              style={prefersReduced ? { scaleY: 1 } : { scaleY: spineScaleY }}
              className="block h-full w-full origin-top bg-[#E6482E] will-change-transform"
            />
          </div>

          <div className="space-y-4">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <div
                key={`${item.index}-${item.company}-${item.role}`}
                className="relative"
              >
                {/* Quiet Architectural Node Marker on Desktop Timeline Spine */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-9 -left-[27px] hidden h-2 w-2 rounded-full border border-[#E6482E] bg-[#F5F4F0] lg:block"
                />

                <EditorialReveal index={idx}>
                  <SpotlightCard
                    tone="light"
                    className="rounded-2xl border border-[#0E1014]/[0.11] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E6482E]/45 hover:shadow-[0_14px_38px_rgba(14,16,20,0.07)]"
                  >
                    <article className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-12 sm:items-start sm:gap-8 sm:p-8 lg:py-9">
                      <div className="sm:col-span-4 lg:col-span-4">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm font-semibold text-[#E6482E] swiss-tabular">
                            {item.index}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px w-6 bg-[#0E1014]/15"
                          />
                          {item.locationNote && (
                            <span className="font-mono text-[11px] text-[#424752]">
                              {item.locationNote}
                            </span>
                          )}
                        </div>
                        <p className="mt-3 text-lg font-bold tracking-[-0.015em] text-[#0E1014]">
                          {item.company}
                        </p>
                      </div>

                      <div className="sm:col-span-8 lg:col-span-8">
                        <h3 className="text-lg font-bold tracking-[-0.015em] text-[#0E1014] sm:text-xl">
                          {item.role}
                        </h3>
                        <p className="mt-2.5 max-w-[64ch] text-sm leading-[1.72] text-[#424752] sm:text-[15px]">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </SpotlightCard>
                </EditorialReveal>
              </div>
            ))}
          </div>
        </div>

        {/* Quiet Working Arrangement Line */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#0E1014]/[0.08] pt-5 font-mono text-xs text-[#424752]">
          <span>Working Arrangement</span>
          <span className="font-medium text-[#0E1014]">{PROFILE.footerNote}</span>
        </div>
      </div>
    </section>
  );
}
