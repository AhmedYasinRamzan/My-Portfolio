import {
  Bot,
  CheckCircle2,
  Code2,
  Database,
  FileSpreadsheet,
  Layers,
  Quote,
  Webhook,
  Workflow,
} from 'lucide-react';
import {
  EXPERIENCE_ITEMS,
  FEATURED_TESTIMONIAL,
  PROFILE,
} from '../data/portfolioData';

const PROTOCOL_STEPS = [
  {
    timeline: 'Week 1',
    title: 'Look under the hood',
    body: 'I map how your business or agency actually runs today, spot where time and margin leak, and tell you straight what is worth automating—and what should just be cut or simplified.',
    guarantee: 'Honest call before any build',
  },
  {
    timeline: 'Weeks 2–3',
    title: 'Build and test on real data',
    body: 'Start with the highest-pain bottleneck. Engineer deterministic guardrails, deduplication, and human approval stops, then test every edge case against real historical records.',
    guarantee: 'Verified before Monday morning',
  },
  {
    timeline: 'Final week',
    title: 'Clean handover, zero lock-in',
    body: 'Every workflow, repository, API key, and account lives inside your environment—never held hostage in an agency sandbox—with plain-English docs your team can actually use.',
    guarantee: '100% client-owned stack',
  },
] as const;

const TOOL_LOGOS = [
  { name: 'n8n', icon: Workflow, color: '#EA4B71' },
  { name: 'TypeScript', icon: Code2, color: '#3178C6' },
  { name: 'React', icon: Layers, color: '#61DAFB' },
  { name: 'OpenAI / Claude / Gemini', icon: Bot, color: '#22C55E' },
  { name: 'REST & Webhooks', icon: Webhook, color: '#FF4F2B' },
  { name: 'Frappe & GoHighLevel', icon: Database, color: '#A78BFA' },
  { name: 'Google Sheets API', icon: FileSpreadsheet, color: '#34D399' },
] as const;

export function ProtocolSection() {
  return (
    <section
      id="protocol"
      className="relative border-t border-white/[0.08] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Process & Timelines */}
        <div className="border-b border-white/[0.08] pb-8">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#FF4F2B] uppercase">
            How engagements run
          </p>
          <div className="mt-2 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#F3F2EE] sm:text-5xl lg:col-span-7">
              Clear scope, fixed milestones,{' '}
              <span className="font-editorial font-normal italic text-[#F3F2EE]/90">
                no black boxes.
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#B5BAC5] sm:text-base lg:col-span-5">
              You know what happens in week one, what gets shipped in weeks two
              and three, and you own everything at handover.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROTOCOL_STEPS.map((step) => (
            <div
              key={step.timeline}
              className="flex flex-col justify-between rounded-3xl border border-white/[0.09] bg-[#0C0E13] p-7"
            >
              <div>
                <span className="inline-flex rounded-full border border-[#FF4F2B]/30 bg-[#FF4F2B]/10 px-3 py-1 text-xs font-semibold text-[#FF4F2B]">
                  {step.timeline}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#F3F2EE]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#B5BAC5]">
                  {step.body}
                </p>
              </div>

              <div className="mt-7 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-xs font-medium text-[#22C55E]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{step.guarantee}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Client Testimonial Slot (Ready for your real quote) */}
        <div className="mt-14">
          {FEATURED_TESTIMONIAL ? (
            <figure className="rounded-3xl border border-white/[0.1] bg-[#0C0E13] p-7 sm:p-9">
              <Quote className="h-6 w-6 text-[#FF4F2B]" aria-hidden="true" />
              <blockquote className="mt-4 max-w-[68ch] text-lg leading-relaxed text-[#F3F2EE] sm:text-xl">
                &ldquo;{FEATURED_TESTIMONIAL.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3.5">
                {FEATURED_TESTIMONIAL.avatarUrl && (
                  <img
                    src={FEATURED_TESTIMONIAL.avatarUrl}
                    alt={FEATURED_TESTIMONIAL.authorName}
                    className="h-11 w-11 rounded-full object-cover border border-white/15"
                  />
                )}
                <div>
                  <p className="text-sm font-semibold text-[#F3F2EE]">
                    {FEATURED_TESTIMONIAL.authorName}
                  </p>
                  <p className="text-xs text-[#B5BAC5]">
                    {FEATURED_TESTIMONIAL.authorRole} · {FEATURED_TESTIMONIAL.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          ) : (
            <div className="rounded-3xl border border-dashed border-white/[0.16] bg-[#0C0E13]/70 p-7 sm:p-8">
              <div className="flex items-start gap-3.5">
                <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#FF4F2B]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#F3F2EE]">
                    Client testimonial slot
                  </p>
                  <p className="mt-1 text-sm text-[#B5BAC5]">
                    Add a 2–3 sentence quote from your Emlak Realty supervisor or
                    a LinkedIn recommendation in{' '}
                    <code className="font-mono text-xs text-[#F3F2EE]">
                      FEATURED_TESTIMONIAL
                    </code>{' '}
                    inside{' '}
                    <code className="font-mono text-xs text-[#F3F2EE]">
                      src/data/portfolioData.ts
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* About & Experience with Real Portrait */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/[0.08] pt-14 lg:grid-cols-12 lg:items-start">
          {/* Portrait & Short Human Bio */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0C0E13]">
              <img
                src={PROFILE.portraitUrl}
                alt="Ahmed Yasin Ramzan"
                loading="lazy"
                className="aspect-[4/4.4] w-full object-cover object-top"
              />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-[#F3F2EE]">
              Ahmed Yasin Ramzan
            </h3>
            <p className="mt-2 text-sm leading-[1.7] text-[#B5BAC5]">
              My background combines software engineering, business analysis, and
              lead-generation ops. That mix means I look at your revenue and
              team reality first—before recommending any automation.
            </p>
          </div>

          {/* Plain "Experience" List Focused on What Was Delivered */}
          <div className="lg:col-span-8">
            <div className="border-b border-white/[0.08] pb-4">
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#F3F2EE]">
                Experience
              </h3>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {EXPERIENCE_ITEMS.map((item) => (
                <div key={`${item.index}-${item.role}`} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-base font-semibold text-[#F3F2EE]">
                      {item.company}
                    </p>
                    <p className="text-xs text-[#B5BAC5]">
                      {item.role}
                      {item.locationNote ? ` · ${item.locationNote}` : ''}
                    </p>
                  </div>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#B5BAC5]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Recognizable Tool Icons / Logos Strip */}
            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="text-xs font-semibold text-[#B5BAC5]">
                Tools I build with
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {TOOL_LOGOS.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <span
                      key={tool.name}
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#0C0E13] px-3.5 py-2 text-xs font-medium text-[#F3F2EE]"
                    >
                      <Icon
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: tool.color }}
                        aria-hidden="true"
                      />
                      <span>{tool.name}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
