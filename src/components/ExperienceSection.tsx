import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  FAQ_ITEMS,
  FLAGSHIP_EXPERIENCE,
  FOUNDATIONAL_EXPERIENCE,
  VERIFICATION_STANDARDS,
} from '../data/portfolioContent';
import { Reveal } from './Reveal';
import { SectionFrame } from './SectionFrame';

export function ExperienceSection() {
  const allExperience = [...FLAGSHIP_EXPERIENCE, ...FOUNDATIONAL_EXPERIENCE];
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <SectionFrame
      id="experience"
      eyebrow="06 Experience & Verification"
      headline={<><span className="bg-gradient-to-r from-[#5CFFCB] to-[#9EB7F8] bg-clip-text text-transparent">Track record</span><br className="hidden sm:block" /> and engineering guardrails.</>}
      subtitle="Only verifiable roles, real systems, and honest scoping—no fabricated metrics or inflated claims."
    >
      {/* Part A: Experience Timeline */}
      <Reveal>
        <div className="divide-y divide-[rgba(237,237,248,0.08)] rounded-[10px] border border-[rgba(237,237,248,0.1)] bg-[#070713]">
          {allExperience.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 gap-4 p-5 sm:p-6 md:grid-cols-12 md:gap-8"
            >
              {/* Left: Period & Location */}
              <div className="md:col-span-3">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-[2px] ${
                      item.featured
                        ? 'bg-[#5CFFCB] shadow-[0_0_10px_rgba(92,255,203,0.65)]'
                        : 'bg-[rgba(237,237,248,0.28)]'
                    }`}
                  />
                  <p className="font-mono text-[12px] font-medium text-[#EDEDF8] tabular-nums-strict">
                    {item.period}
                  </p>
                </div>
                <p className="mt-1 pl-4 font-mono text-[11px] text-[#8B94A7]">
                  {item.location}
                </p>
              </div>

              {/* Right: Role, Company, Summary, Scope Tags */}
              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h3 className="text-[16.5px] font-semibold tracking-[-0.015em] text-[#EDEDF8]">
                    {item.role}
                  </h3>
                  <span className="font-mono text-[12px] text-[#5CFFCB]">
                    {item.company}
                  </span>
                </div>

                <p className="mt-2 max-w-[68ch] text-[14px] leading-[1.65] text-[rgba(237,237,248,0.72)]">
                  {item.summary}
                </p>

                {item.scopeTags && item.scopeTags.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {item.scopeTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[rgba(237,237,248,0.1)] bg-[#0C0C1A] px-2 py-0.5 font-mono text-[10.5px] text-[rgba(237,237,248,0.76)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Part B: 3x2 Engineering Guardrails & Verification Grid */}
      <Reveal delay={0.06}>
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.06em] text-[#8B94A7] uppercase">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-[1px] bg-[#5CFFCB]"
            />
            <span>Reliability &amp; Verification Standards</span>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-[10px] border border-[rgba(237,237,248,0.09)] bg-[#050614] sm:grid-cols-2 lg:grid-cols-3">
            {VERIFICATION_STANDARDS.map((item, idx) => (
              <div
                key={item.id}
                className={`border-[rgba(237,237,248,0.08)] p-5 sm:p-6 ${
                  idx > 0 ? 'border-t' : ''
                } ${idx >= 2 ? 'sm:border-t' : 'sm:border-t-0'} ${
                  idx % 2 === 1 ? 'sm:border-l' : 'sm:border-l-0'
                } ${idx >= 3 ? 'lg:border-t' : 'lg:border-t-0'} ${
                  idx % 3 !== 0 ? 'lg:border-l' : 'lg:border-l-0'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-[2px] bg-[#38D6A4]"
                />
                <h4 className="mt-3 font-[var(--font-display)] text-[14.5px] font-semibold text-[#EDEDF8]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[rgba(237,237,248,0.62)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Part C: Grounded Quick Answers Accordion */}
      <Reveal delay={0.1}>
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.06em] text-[#8B94A7] uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#5CFFCB]"
              />
              <span>Quick Answers</span>
            </div>
            <h3 className="mt-3 text-[24px] leading-[1.2] font-semibold tracking-[-0.025em] text-[#EDEDF8]">
              How engagements &amp; validation work.
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#8B94A7]">
              Common questions on process, human boundaries, and validation scope.
            </p>
          </div>

          <div className="divide-y divide-[rgba(237,237,248,0.08)] overflow-hidden rounded-[10px] border border-[rgba(237,237,248,0.1)] bg-[#070713] lg:col-span-8">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    id={`faq-btn-${faq.id}`}
                    onClick={() => toggleFaq(faq.id)}
                    className="aigent-transition flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[rgba(237,237,248,0.02)] cursor-pointer sm:px-6"
                  >
                    <span className="font-[var(--font-display)] text-[14.5px] font-medium text-[#EDEDF8]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#5CFFCB] aigent-transition ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
                      className="border-t border-[rgba(237,237,248,0.06)] bg-[#050614] px-5 py-4 text-[13.5px] leading-[1.65] text-[rgba(237,237,248,0.72)] sm:px-6"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </SectionFrame>
  );
}
