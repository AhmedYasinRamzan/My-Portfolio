import { CheckCircle2, Search, Scissors, ShieldCheck } from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioContent';
import { Reveal } from './Reveal';
import { SectionFrame } from './SectionFrame';

const STEP_ICONS = [Search, Scissors, ShieldCheck, CheckCircle2];

export function ProcessSection() {
  return (
    <>
      <SectionFrame
        id="process"
        eyebrow="01 How I Work"
        headline="Every reliable system is four moves."
        subtitle="Audit the real bottleneck first, then build guarded workflows with explicit human approval."
      >
        <Reveal>
          <div className="relative">
            <div aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 left-4 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[rgba(92,255,203,0.28)] to-transparent lg:block" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {PROCESS_STEPS.map((item, index) => {
                const Icon = STEP_ICONS[index] ?? CheckCircle2;
                return (
                  <article key={item.step} className="relative flex min-h-[250px] flex-col rounded-[8px] border border-[rgba(237,237,248,0.09)] bg-[#070713] p-6 transition-colors duration-300 hover:border-[rgba(92,255,203,0.3)]">
                    {index < PROCESS_STEPS.length - 1 && <span aria-hidden="true" className="absolute top-1/2 -right-[13px] z-10 hidden h-2 w-2 -translate-y-1/2 rounded-[2px] bg-[#5CFFCB] shadow-[0_0_10px_rgba(92,255,203,0.7)] lg:block" />}
                    <div className="flex items-center justify-between">
                      <Icon className="h-4.5 w-4.5 text-[#5CFFCB]" aria-hidden="true" />
                      <span className="font-mono text-[11px] text-[#8B94A7] tabular-nums-strict">{item.step}</span>
                    </div>
                    <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.02em] text-[#EDEDF8]">{item.title}</h3>
                    <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.65] text-[rgba(237,237,248,0.68)]">{item.description}</p>
                    <div className="mt-6 space-y-1.5 border-t border-[rgba(237,237,248,0.07)] pt-4 font-mono text-[11px] text-[#8B94A7]">
                      {item.tags.slice(0, 2).map((tag) => <div key={tag} className="flex items-center gap-2"><span aria-hidden="true" className="h-1 w-1 rounded-[1px] bg-[#38D6A4]" /><span>{tag}</span></div>)}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>
      </SectionFrame>

      <section aria-label="Business-first workflow philosophy" className="border-t border-[rgba(237,237,248,0.08)] bg-[#050614]">
        <div className="mx-auto w-full max-w-[1600px] border-x border-[rgba(237,237,248,0.08)] px-5 py-24 sm:px-8 sm:py-28 lg:px-14 xl:px-20 lg:py-32">
          <Reveal>
            <p className="relative max-w-[1120px] border-l-2 border-[#5CFFCB]/45 py-2 pl-6 font-[var(--font-display)] text-[clamp(1.8rem,3.5vw,3.25rem)] leading-[1.32] font-medium tracking-[-0.035em] text-[rgba(237,237,248,0.76)] sm:pl-9">
              First, I map how the work gets done. Then I remove unnecessary steps and automate what makes sense, with a person reviewing important decisions.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

