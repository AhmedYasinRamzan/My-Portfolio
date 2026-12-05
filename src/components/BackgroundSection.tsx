import { useState } from 'react';
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PROFILE,
} from '../data/portfolioData';
import {
  GlassCardReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';

export function BackgroundSection() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="background"
      className="border-b border-black/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#E6482E] uppercase">
              04 · Background &amp; Credentials
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#0F1115] sm:text-4xl">
                Operational Roots, Engineering Execution
              </h2>
            </MaskedHeadline>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-relaxed text-[#3D434D] sm:text-[15px]">
              Hands-on experience across web engineering, lead-generation funnels,
              digital strategy analysis, and US remote automation systems.
            </p>
          </div>
        </div>

        <HairlineRule className="mt-8" />

        {/* Liquid Glass Timeline Spread */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Experience Column */}
          <GlassCardReveal index={0} className="lg:col-span-8">
            <div className="glass-panel overflow-hidden rounded-3xl">
              <div className="flex items-center justify-between border-b border-black/[0.06] bg-white/50 px-6 py-3.5 sm:px-8">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0F1115] uppercase">
                  Experience
                </h3>
                <span className="font-mono text-[11px] text-[#3D434D] swiss-tabular">
                  {EXPERIENCE_ITEMS.length} Roles
                </span>
              </div>

              <ol className="divide-y divide-black/[0.06]">
                {EXPERIENCE_ITEMS.map((item) => (
                  <li
                    key={`${item.index}-${item.company}-${item.role}`}
                    className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-12 sm:gap-6 sm:p-8"
                  >
                    <div className="sm:col-span-4">
                      <span className="font-mono text-xs font-medium text-[#E6482E] swiss-tabular">
                        {item.index}
                      </span>
                      <p className="mt-1 text-base font-bold text-[#0F1115]">
                        {item.company}
                      </p>
                      {item.locationNote && (
                        <p className="mt-0.5 font-mono text-[11px] text-[#3D434D]">
                          {item.locationNote}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-8">
                      <h4 className="text-base font-semibold text-[#0F1115]">
                        {item.role}
                      </h4>
                      <p className="mt-2 text-sm leading-[1.68] text-[#3D434D] sm:text-[15px]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </GlassCardReveal>

          {/* Right Column: Liquid Glass Portrait Card + Education & Certification */}
          <div className="space-y-6 lg:col-span-4">
            <GlassCardReveal index={1}>
              <figure className="glass-panel overflow-hidden rounded-3xl">
                <div className="p-2.5">
                  <div className="aspect-square w-full overflow-hidden rounded-2xl border border-black/[0.08] bg-[#141414]">
                    {portraitError ? (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#141414] p-6 text-center">
                        <span className="font-mono text-2xl font-semibold tracking-[0.08em] text-white">
                          AYR
                        </span>
                        <span className="mt-2 font-mono text-[11px] text-white/70">
                          Ahmed Yasin Ramzan
                        </span>
                      </div>
                    ) : (
                      <img
                        src={PROFILE.portraitUrl}
                        alt="Ahmed Yasin Ramzan, AI Automation Strategist and Business Systems Architect"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    )}
                  </div>
                </div>
                <figcaption className="flex items-center justify-between gap-2 border-t border-black/[0.06] bg-white/50 px-5 py-3 font-mono text-[11px]">
                  <span className="font-semibold text-[#0F1115]">
                    Ahmed Yasin Ramzan
                  </span>
                  <span className="text-[#3D434D]">Multan · Remote</span>
                </figcaption>
              </figure>
            </GlassCardReveal>

            <GlassCardReveal index={2}>
              <div className="glass-panel flex flex-col overflow-hidden rounded-3xl">
                <div className="border-b border-black/[0.06] bg-white/50 px-6 py-3.5">
                  <h3 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0F1115] uppercase">
                    Education &amp; Certification
                  </h3>
                </div>

                <div className="flex flex-col divide-y divide-black/[0.06]">
                  {EDUCATION_ITEMS.map((edu) => (
                    <div key={edu.title} className="p-6">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                        {edu.kind}
                      </p>
                      <h4 className="mt-2 text-base font-bold leading-snug text-[#0F1115]">
                        {edu.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#3D434D]">
                        {edu.institution}
                      </p>
                    </div>
                  ))}

                  <div className="bg-white/45 p-6">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#3D434D] uppercase">
                      Working Arrangement
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#0F1115]">
                      {PROFILE.footerNote}
                    </p>
                  </div>
                </div>
              </div>
            </GlassCardReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
