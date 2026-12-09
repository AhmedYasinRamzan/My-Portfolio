import { ABOUT_CONTENT, SKILL_GROUPS } from '../data/siteContent';
import { AtlasRadialEmblem } from './AtlasChrome';
import {
  AtlasBlurReveal,
  AtlasCadReveal,
  AtlasLineDraw,
} from './AtlasMotionPrimitives';

export function AboutSkillsSection() {
  return (
    <>
      {/* 7. About — Atlas Thesis Asymmetric Editorial Split */}
      <section
        id="about"
        className="relative z-20 bg-[#181818] px-4 py-28 sm:px-8 lg:py-44"
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Atmospheric Painterly / Architectural Plate (quiet 1px hairline) */}
          <div className="atlas-dusk-horizon flex min-h-[280px] flex-col justify-between border border-[#FFFDE0]/[0.14] p-8 sm:min-h-[340px] lg:col-span-5">
            <div className="flex items-center justify-between text-[10px] tracking-[0.16em] text-[#999999] uppercase">
              <span>About</span>
              <span>Profile</span>
            </div>

            <div className="my-6 flex items-center justify-center">
              <AtlasRadialEmblem
                size={112}
                spinOnScroll
                className="text-[#FFFDE0]/80"
              />
            </div>

            <p className="text-[11px] tracking-[0.16em] text-[#FFFDE0] uppercase">
              Better Processes. Better Business.
            </p>
          </div>

          {/* Right: Editorial Bio */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#999999] uppercase">
              About
            </p>
            <AtlasBlurReveal
              text={ABOUT_CONTENT.heading}
              className="mt-3 text-3xl font-medium leading-[0.98] tracking-[-0.035em] text-[#FFFDE0] uppercase sm:text-5xl"
            />

            <div className="mt-7 space-y-5 border-t border-[#FFFDE0]/[0.12] pt-7">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-[1.8] font-light text-[#EEE8E8]/90"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Skills — Sticky Left Heading + 5 Balanced Hairline Rows */}
      <section
        id="skills"
        className="atlas-topo-bg relative z-20 bg-[#121211] px-4 py-28 sm:px-8 lg:py-44"
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Sticky Left Heading */}
          <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#999999] uppercase">
              Skills
            </p>
            <AtlasBlurReveal
              text="Tools & Capabilities."
              className="mt-3 text-3xl font-medium leading-[0.98] tracking-[-0.035em] text-[#FFFDE0] uppercase sm:text-5xl"
            />
            <div className="mt-6">
              <AtlasLineDraw />
            </div>
            <p className="mt-5 text-[11px] tracking-[0.14em] text-[#999999] uppercase atlas-tabular">
              0{SKILL_GROUPS.length} Core Disciplines
            </p>
          </div>

          {/* Right: 5 Balanced Divide-Y Hairline Rows */}
          <div className="divide-y divide-[#FFFDE0]/[0.12] border-t border-b border-[#FFFDE0]/[0.12] lg:col-span-8">
            {SKILL_GROUPS.map((group, idx) => (
              <AtlasCadReveal key={group.category} index={idx}>
                <div className="grid grid-cols-1 gap-5 py-7 sm:grid-cols-12 sm:items-start sm:py-8">
                  <div className="flex items-baseline gap-4 sm:col-span-5">
                    <span className="text-[11px] font-medium tracking-[0.16em] text-[#999999] uppercase atlas-tabular">
                      0{idx + 1}
                    </span>
                    <h3 className="text-base font-medium tracking-[0.02em] text-[#FFFDE0] uppercase">
                      {group.category}
                    </h3>
                  </div>

                  <ul className="flex flex-wrap gap-2 sm:col-span-7">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="border border-[#FFFDE0]/[0.16] bg-[#181818]/85 px-3 py-1.5 text-xs font-light text-[#EEE8E8]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </AtlasCadReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
