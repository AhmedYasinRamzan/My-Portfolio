import { FAQ_ITEMS } from '../data/siteContent';
import {
  AtlasBlurReveal,
  AtlasCadReveal,
  AtlasLineDraw,
} from './AtlasMotionPrimitives';

export function FaqSection() {
  return (
    <section
      id="faq"
      className="relative z-20 border-b border-[#FFFDE0]/[0.12] bg-[#181818] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="pb-8">
          <p className="text-[11px] font-medium tracking-[0.16em] text-[#F65893] uppercase">
            08 — FAQ
          </p>
          <AtlasBlurReveal
            text="Common Questions."
            className="mt-3 text-3xl font-medium leading-[0.98] tracking-[-0.035em] text-[#FFFDE0] uppercase sm:text-5xl"
          />
        </div>
        <AtlasLineDraw />

        <div className="divide-y divide-[#FFFDE0]/[0.12] border-b border-[#FFFDE0]/[0.12]">
          {FAQ_ITEMS.map((item, idx) => (
            <AtlasCadReveal key={item.question} index={idx}>
            <div
              className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="flex items-baseline gap-3 md:col-span-5">
                <span className="text-[11px] text-[#F65893] atlas-tabular">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-medium text-[#FFFDE0]">
                  {item.question}
                </h3>
              </div>
              <p className="inline-block w-fit border border-dashed border-[#FFFDE0]/25 bg-[#121211] px-3.5 py-2 text-xs text-[#C0C0C0] md:col-span-7">
                {item.answer}
              </p>
            </div>
            </AtlasCadReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
