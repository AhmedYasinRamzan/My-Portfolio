import { EXPERIENCE_MILESTONES } from '../data/portfolioContent';
import { LiquidGlassSurface } from './LiquidGlassSurface';

export function ExperienceTimelineSection() {
  const featuredRole = EXPERIENCE_MILESTONES.find((m) => m.featured);
  const earlierRoles = EXPERIENCE_MILESTONES.filter((m) => !m.featured);

  return (
    <section
      id="experience"
      data-section-id="experience"
      className="relative z-20 px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-1 gap-6 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] tracking-[0.1em] text-[#949AA6] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E85D2A]" aria-hidden="true" />
              05 / Experience
            </span>
            <h2 className="mt-4 text-3xl leading-[1.06] font-semibold tracking-[-0.03em] text-[#F5F3EE] sm:text-4xl lg:text-5xl">
              From web foundations to{' '}
              <span className="font-editorial-italic text-[1.08em] text-[#FF6A33]">
                systems
              </span>{' '}
              engineering.
            </h2>
          </div>

          <p className="text-base leading-[1.7] text-[#949AA6] lg:col-span-5">
            Progression across software development, business operations, digital
            acquisition, and independent automation engineering.
          </p>
        </div>

        {/* Featured Milestone — Emlak Realty */}
        {featuredRole && (
          <LiquidGlassSurface
            variant="strong"
            refract
            interactive
            className="p-7 ring-1 ring-[#E85D2A]/45 sm:p-10"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.1em] text-[#FF8C5A] uppercase tabular-nums-strict">
                  <span className="h-2 w-2 rounded-full bg-[#E85D2A]" aria-hidden="true" />
                  <span>{featuredRole.period}</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span className="text-[#949AA6]">{featuredRole.location}</span>
                </div>

                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-[#F5F3EE] sm:text-3xl">
                  {featuredRole.company}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-[#D4D1C8]">
                  {featuredRole.role}
                </p>
              </div>

              <p className="border-t border-white/10 pt-5 text-base leading-[1.75] text-[#D4D1C8] lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                {featuredRole.summary}
              </p>
            </div>
          </LiquidGlassSurface>
        )}

        {/* Earlier Roles — 3-Column Liquid Glass Progression */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {earlierRoles.map((role) => (
            <LiquidGlassSurface
              key={role.id}
              variant="card"
              interactive
              className="p-6 sm:p-7"
            >
              <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.1em] text-[#949AA6] uppercase tabular-nums-strict">
                <span>{role.period}</span>
                <span className="text-[#E85D2A]">{role.index}</span>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#F5F3EE]">
                {role.company}
              </h3>

              <p className="mt-1 text-xs font-medium text-[#D4D1C8]">
                {role.role}
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#949AA6] uppercase">
                {role.location}
              </p>

              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-[1.68] text-[#949AA6]">
                {role.summary}
              </p>
            </LiquidGlassSurface>
          ))}
        </div>
      </div>
    </section>
  );
}
