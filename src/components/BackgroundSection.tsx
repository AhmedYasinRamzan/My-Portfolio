import { useState } from 'react';
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PROFILE,
} from '../data/portfolioData';
import {
  EditorialReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';

export function BackgroundSection() {
  const [portraitError, setPortraitError] = useState(false);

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
              04 · Background &amp; Credentials
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#0E1014] sm:text-4xl lg:text-[42px]">
                Operational Roots, Engineering Execution
              </h2>
            </MaskedHeadline>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-[1.7] text-[#424752] sm:text-[15px]">
              Hands-on experience across web engineering, lead-generation funnels,
              digital strategy analysis, and US remote automation systems.
            </p>
          </div>
        </div>

        <HairlineRule className="mt-9" />

        {/* Editorial Timeline Left + Sticky Portrait & Credentials Monograph Right */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Experience Ledger Column */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-[#0E1014]/[0.12] bg-white">
              <div className="flex items-center justify-between border-b border-[#0E1014]/[0.08] bg-[#ECEAE4]/55 px-6 py-4 sm:px-8">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.09em] text-[#0E1014] uppercase">
                  Experience Ledger
                </h3>
                <span className="font-mono text-[11px] text-[#424752] swiss-tabular">
                  {EXPERIENCE_ITEMS.length} Roles
                </span>
              </div>

              <ol className="divide-y divide-[#0E1014]/[0.08]">
                {EXPERIENCE_ITEMS.map((item, idx) => (
                  <li key={`${item.index}-${item.company}-${item.role}`}>
                    <EditorialReveal index={idx}>
                      <div className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-12 sm:gap-6 sm:p-8 lg:py-9">
                        <div className="sm:col-span-4">
                          <span className="font-mono text-xs font-semibold text-[#E6482E] swiss-tabular">
                            {item.index}
                          </span>
                          <p className="mt-1.5 text-base font-bold text-[#0E1014]">
                            {item.company}
                          </p>
                          {item.locationNote && (
                            <p className="mt-1 font-mono text-[11px] text-[#424752]">
                              {item.locationNote}
                            </p>
                          )}
                        </div>

                        <div className="sm:col-span-8">
                          <h4 className="text-lg font-bold tracking-[-0.015em] text-[#0E1014]">
                            {item.role}
                          </h4>
                          <p className="mt-2.5 text-sm leading-[1.72] text-[#424752] sm:text-[15px]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </EditorialReveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Sticky Monograph Column: Studio Portrait + Education & Certification */}
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
            <EditorialReveal index={1}>
              <figure className="overflow-hidden rounded-2xl border border-[#0E1014]/[0.12] bg-white">
                <div className="p-2.5">
                  <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#0E1014]/[0.08] bg-[#14171E]">
                    {portraitError ? (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#14171E] p-6 text-center">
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
                <figcaption className="flex items-center justify-between gap-2 border-t border-[#0E1014]/[0.08] bg-[#ECEAE4]/45 px-5 py-3.5 font-mono text-[11px]">
                  <span className="font-semibold text-[#0E1014]">
                    Ahmed Yasin Ramzan
                  </span>
                  <span className="text-[#424752]">Multan · Remote</span>
                </figcaption>
              </figure>
            </EditorialReveal>

            <EditorialReveal index={2}>
              <div className="flex flex-col overflow-hidden rounded-2xl border border-[#0E1014]/[0.12] bg-white">
                <div className="border-b border-[#0E1014]/[0.08] bg-[#ECEAE4]/55 px-6 py-3.5">
                  <h3 className="font-mono text-[11px] font-semibold tracking-[0.09em] text-[#0E1014] uppercase">
                    Education &amp; Certification
                  </h3>
                </div>

                <div className="flex flex-col divide-y divide-[#0E1014]/[0.08]">
                  {EDUCATION_ITEMS.map((edu) => (
                    <div key={edu.title} className="p-6">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                        {edu.kind}
                      </p>
                      <h4 className="mt-2 text-base font-bold leading-snug text-[#0E1014]">
                        {edu.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#424752]">
                        {edu.institution}
                      </p>
                    </div>
                  ))}

                  <div className="bg-[#ECEAE4]/40 p-6">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#424752] uppercase">
                      Working Arrangement
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#0E1014]">
                      {PROFILE.footerNote}
                    </p>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
