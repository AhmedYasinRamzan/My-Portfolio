import { Activity } from 'lucide-react';
import { Reveal } from './Reveal';

const ACTIVITY_ITEMS = [
    { label: 'Policy documents ingested', detail: 'PolicyGate AI · PDF / CSV / TXT / MD' },
    { label: 'Policy lookup enforced', detail: 'PolicyGate AI · retrieval before generation' },
    { label: 'Missing context paused', detail: 'PolicyGate AI · 1–3 question gate' },
    { label: 'Output schema checked', detail: 'PolicyGate AI · JSON / XML' },
    { label: 'Human approval retained', detail: 'PolicyGate AI · final review stop' },
    { label: 'Four-source pull', detail: 'Comps Engine · listings + NY tax records' },
    { label: 'Comparable minimum enforced', detail: 'Comps Engine · 3-comp threshold' },
    { label: 'Lot adjustment capped', detail: 'Comps Engine · ±10% hard limit' },
    { label: 'Outliers bounded', detail: 'Comps Engine · Q1–Q3 median banding' },
    { label: 'Analyst sign-off required', detail: 'Comps Engine · Wait + Approval' },
] as const;

/** Portfolio proof ticker built from documented workflow steps, not simulated live events. */
export function WorkflowActivitySection() {
  return (
    <section aria-label="Verified workflow steps" className="border-b border-[rgba(237,237,248,0.08)] bg-[#050614] py-10 sm:py-12">
      <Reveal>
        <div className="mx-auto w-full max-w-[1600px] border-x border-[rgba(237,237,248,0.08)] px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.05em] text-[rgba(237,237,248,0.78)] uppercase">
              <Activity className="h-3.5 w-3.5 text-[#5CFFCB]" aria-hidden="true" />
              Workflow steps · from completed projects
            </p>
            <span className="font-mono text-[10px] text-[#8B94A7]">PolicyGate AI · Comps Engine</span>
          </div>
          <div className="marquee-mask marquee-wrapper workflow-step-window overflow-x-auto border-y border-[rgba(237,237,248,0.08)] py-4" tabIndex={0} aria-label="Workflow steps from completed projects">
            <div className="workflow-step-track animate-marquee-scroll flex w-max gap-3">
              {[...ACTIVITY_ITEMS, ...ACTIVITY_ITEMS].map((item, index) => (
                <div key={`${item.label}-${index}`} aria-hidden={index >= ACTIVITY_ITEMS.length} className={`flex min-w-[330px] items-center gap-4 rounded-lg border border-[rgba(237,237,248,0.1)] bg-[#070713] px-6 py-5 sm:min-w-[390px] sm:px-7 ${index >= ACTIVITY_ITEMS.length ? 'marquee-duplicate' : ''}`}>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#5CFFCB]/80" aria-hidden="true" />
                  <div>
                    <p className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDF8] sm:text-[16px]">{item.label}</p>
                    <p className="mt-1.5 font-mono text-[11.5px] text-[#A7B0C0] sm:text-[12px]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
