import { EDUCATION_ITEMS, EXPERIENCE_ITEMS } from '../data/portfolioData';

export function BackgroundSection() {
  return (
    <section
      id="background"
      className="border-b border-[#E5E5E0] bg-[#F8F8F6] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#E6482E] uppercase">
              04 · Background &amp; Credentials
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#111111] sm:text-4xl">
              Operational Roots, Engineering Execution
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-relaxed text-[#555555] sm:text-[15px]">
              Hands-on experience across web engineering, lead-generation funnels,
              and US remote automation systems.
            </p>
          </div>
        </div>

        {/* Swiss Timeline Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Experience Column */}
          <div className="lg:col-span-8">
            <div className="border border-[#E5E5E0] bg-white">
              <div className="border-b border-[#E5E5E0] bg-[#F8F8F6] px-6 py-3.5 sm:px-8">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#111111] uppercase">
                  Experience
                </h3>
              </div>

              <ol className="divide-y divide-[#E5E5E0]">
                {EXPERIENCE_ITEMS.map((item) => (
                  <li
                    key={`${item.company}-${item.role}`}
                    className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-12 sm:gap-6 sm:p-8"
                  >
                    <div className="sm:col-span-4">
                      <span className="font-mono text-xs font-medium text-[#E6482E] swiss-tabular">
                        {item.index}
                      </span>
                      <p className="mt-1 text-base font-bold text-[#111111]">
                        {item.company}
                      </p>
                      {item.locationNote && (
                        <p className="mt-0.5 font-mono text-[11px] text-[#555555]">
                          {item.locationNote}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-8">
                      <h4 className="text-base font-semibold text-[#111111]">
                        {item.role}
                      </h4>
                      <p className="mt-2 text-sm leading-[1.68] text-[#555555] sm:text-[15px]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Education & Certification Column */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col border border-[#E5E5E0] bg-white">
              <div className="border-b border-[#E5E5E0] bg-[#F8F8F6] px-6 py-3.5">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#111111] uppercase">
                  Education &amp; Certification
                </h3>
              </div>

              <div className="flex flex-1 flex-col divide-y divide-[#E5E5E0]">
                {EDUCATION_ITEMS.map((edu) => (
                  <div key={edu.title} className="p-6">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                      {edu.kind}
                    </p>
                    <h4 className="mt-2 text-base font-bold leading-snug text-[#111111]">
                      {edu.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                      {edu.institution}
                    </p>
                  </div>
                ))}

                <div className="mt-auto bg-[#F8F8F6] p-6">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#555555] uppercase">
                    Working Arrangement
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#111111]">
                    Multan, Pakistan · Remote collaboration with US &amp; international teams
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
