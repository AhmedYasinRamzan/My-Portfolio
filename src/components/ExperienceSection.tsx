import { EXPERIENCE_LIST } from '../data/siteContent';
import {
  AtlasBlurReveal,
  AtlasCadReveal,
  AtlasLineDraw,
} from './AtlasMotionPrimitives';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="atlas-topo-bg relative z-20 border-b border-[#FFFDE0]/[0.12] bg-[#121211] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="pb-8">
          <p className="text-[11px] font-medium tracking-[0.16em] text-[#F65893] uppercase">
            05 — Experience
          </p>
          <AtlasBlurReveal
            text="Work History."
            className="mt-3 text-3xl font-medium leading-[0.98] tracking-[-0.035em] text-[#FFFDE0] uppercase sm:text-5xl"
          />
        </div>
        <AtlasLineDraw />

        <div className="divide-y divide-[#FFFDE0]/[0.12] border-b border-[#FFFDE0]/[0.12]">
          {EXPERIENCE_LIST.map((item, idx) => (
            <AtlasCadReveal key={`${item.company}-${item.role}`} index={idx}>
            <div
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.14em] uppercase">
                  <span className="text-[#F65893] atlas-tabular">0{idx + 1}</span>
                  <span className="text-[#999999]">{item.period}</span>
                </div>
                <h3 className="mt-2 text-xl font-medium text-[#FFFDE0]">
                  {item.company}
                </h3>
                <p className="mt-1 text-xs tracking-[0.08em] text-[#C0C0C0] uppercase">
                  {item.role}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
              </div>

              <p className="text-sm leading-[1.75] font-light text-[#EEE8E8]/90 md:col-span-8">
                {item.details}
              </p>
            </div>
            </AtlasCadReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
