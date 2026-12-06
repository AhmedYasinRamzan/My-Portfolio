import { CheckCircle2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

const PROTOCOL_STEPS = [
  {
    num: '01',
    title: 'Look Under the Hood',
    body: 'I map how your business or agency actually runs today, spot where time and margin leak, and tell you straight what is worth automating—and what should just be cut or simplified.',
    guarantee: 'Honest call before any build',
  },
  {
    num: '02',
    title: 'Build & Test on Real Data',
    body: 'Start with the highest-pain bottleneck. Engineer deterministic guardrails, deduplication, and human approval stops, then test every edge case against real historical records.',
    guarantee: 'Verified before Monday morning',
  },
  {
    num: '03',
    title: 'Clean Handover, Zero Lock-In',
    body: 'Every workflow, repository, API key, and account lives inside your environment—never held hostage in an agency sandbox—with plain-English docs your team can actually use.',
    guarantee: '100% client-owned stack',
  },
] as const;

const CORE_STACK = [
  'n8n',
  'TypeScript',
  'React',
  'REST APIs & Webhooks',
  'RAG & Vector Search',
  'Frappe Helpdesk & Insights',
  'GoHighLevel',
  'Apify & Outscraper',
  'Google Sheets API',
] as const;

export function ProtocolSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="protocol" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1240px]">
        {/* Header */}
        <div className="border-b border-white/[0.08] pb-8">
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#FF4F2B] uppercase">
            NODE 03 · WORKING PROTOCOL &amp; TRACK RECORD
          </p>
          <div className="mt-2 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#F3F2EE] sm:text-5xl lg:col-span-7">
              Built for owners &amp; agencies who want{' '}
              <span className="font-editorial font-normal italic text-[#F3F2EE]/80">
                reliable operations.
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#8A909E] sm:text-base lg:col-span-5">
              My background spans software engineering, business analysis, and
              lead-generation ops—so I evaluate every bottleneck by revenue and
              risk first, not by which tool is trending.
            </p>
          </div>
        </div>

        {/* 3-Column Engagement Protocol */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROTOCOL_STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
              className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0C0E13] p-7"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-[#FF4F2B] swiss-tabular">
                  {step.num}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#F3F2EE]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#8A909E]">
                  {step.body}
                </p>
              </div>

              <div className="mt-7 flex items-center gap-2 border-t border-white/[0.07] pt-4 font-mono text-[10px] tracking-[0.08em] text-[#22C55E] uppercase">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{step.guarantee}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clean Horizontal Track Record */}
        <div className="mt-16">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#8A909E] uppercase">
              Background &amp; Roles
            </p>
            <p className="font-mono text-[10px] tracking-[0.1em] text-[#8A909E] uppercase">
              04 Verified Engagements
            </p>
          </div>

          <div className="divide-y divide-white/[0.07]">
            {EXPERIENCE_ITEMS.map((item) => (
              <div
                key={`${item.index}-${item.role}`}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <div className="flex items-center gap-3 md:col-span-4">
                  <span className="font-mono text-xs font-semibold text-[#FF4F2B] swiss-tabular">
                    {item.index}
                  </span>
                  <div>
                    <p className="text-base font-semibold text-[#F3F2EE]">
                      {item.role}
                    </p>
                    <p className="font-mono text-[11px] text-[#8A909E]">
                      {item.company}
                      {item.locationNote ? ` · ${item.locationNote}` : ''}
                    </p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#8A909E] md:col-span-8">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Compact Supporting Stack Strip */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-6">
          <span className="mr-2 font-mono text-[10px] tracking-[0.12em] text-[#8A909E] uppercase">
            Execution Stack:
          </span>
          {CORE_STACK.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-white/[0.08] bg-[#0C0E13] px-3 py-1 font-mono text-[11px] text-[#F3F2EE]/80"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
