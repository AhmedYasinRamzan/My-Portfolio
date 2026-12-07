import { ABOUT_CONTENT, SKILL_GROUPS } from '../data/siteContent';
import { AtlasRadialEmblem, CadCornerTicks } from './AtlasChrome';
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
        className="relative z-20 border-b border-[#FFFDE0]/[0.12] bg-[#181818] px-4 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Atmospheric Painterly / Architectural Plate */}
          <div className="cad-frame atlas-dusk-horizon flex min-h-[280px] flex-col justify-between p-8 sm:min-h-[340px] lg:col-span-5">
            <CadCornerTicks />
            <div className="flex items-center justify-between text-[10px] tracking-[0.16em] text-[#FFFDE0]/75 uppercase">
              <span>06 — ABOUT</span>
              <span>PROFILE</span>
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
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#F65893] uppercase">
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

      {/* 8. Skills — CAD Capability Modules */}
      <section
        id="skills"
        className="atlas-topo-bg relative z-20 border-b border-[#FFFDE0]/[0.12] bg-[#121211] px-4 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="pb-8">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#F65893] uppercase">
              07 — Skills
            </p>
            <AtlasBlurReveal
              text="Tools & Capabilities."
              className="mt-3 text-3xl font-medium leading-[0.98] tracking-[-0.035em] text-[#FFFDE0] uppercase sm:text-5xl"
            />
          </div>
          <AtlasLineDraw />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <AtlasCadReveal key={group.category} index={idx} className="h-full">
              <div className="cad-frame h-full p-6">
                <CadCornerTicks />
                <div className="flex items-center justify-between border-b border-[#FFFDE0]/[0.12] pb-3 text-[10px] tracking-[0.14em] text-[#999999] uppercase atlas-tabular">
                  <span>GROUP 0{idx + 1}</span>
                  <span className="h-1.5 w-1.5 bg-[#F65893]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-medium tracking-[0.02em] text-[#FFFDE0] uppercase">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="border border-[#FFFDE0]/[0.16] bg-[#121211] px-3 py-1 text-xs font-light text-[#EEE8E8]"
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
