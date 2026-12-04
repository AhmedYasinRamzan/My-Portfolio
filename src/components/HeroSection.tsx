import { useState } from 'react';
import { ArrowDownRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import { PROFILE, TRIAGE_SCENARIOS, type TriageTag } from '../data/portfolioData';

interface HeroSectionProps {
  onNavigate: (href: string) => void;
  onCopyEmail: () => Promise<void>;
  emailCopied: boolean;
}

function getTagStyles(tag: TriageTag): string {
  switch (tag) {
    case 'ELIMINATE':
      return 'border-[#E5E5E0] bg-[#F8F8F6] text-[#555555]';
    case 'AUTOMATE':
      return 'border-[#111111] bg-[#111111] text-white';
    case 'GATE':
      return 'border-[#E6482E] bg-white text-[#E6482E]';
    case 'HUMAN-IN-THE-LOOP':
      return 'border-[#E6482E]/35 bg-[#E6482E]/10 text-[#C6351E]';
  }
}

export function HeroSection({
  onNavigate,
  onCopyEmail,
  emailCopied,
}: HeroSectionProps) {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(
    TRIAGE_SCENARIOS[0].id
  );

  const activeScenario =
    TRIAGE_SCENARIOS.find((s) => s.id === activeScenarioId) ?? TRIAGE_SCENARIOS[0];

  return (
    <section
      id="top"
      className="border-b border-[#E5E5E0] bg-[#F8F8F6] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Positioning */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.09em] text-[#555555] sm:text-xs">
                {PROFILE.eyebrow}
              </p>

              <h1 className="mt-5 text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#111111]">
                Better Processes.
                <br />
                Better Business.
              </h1>

              <p className="mt-6 max-w-[58ch] text-base leading-[1.68] text-[#555555] sm:text-[17px]">
                {PROFILE.subheadline}
              </p>

              <p className="mt-4 max-w-[58ch] font-mono text-xs leading-relaxed text-[#555555]">
                Production workflows &amp; software engineered with AI and near-zero manual
                coding — anchored in ROI, guardrails, and verifiable tests.
              </p>
            </div>

            {/* Action Row */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('#how-i-operate')}
                className="inline-flex h-11 items-center gap-2 bg-[#E6482E] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#111111] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>See How I Operate</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => void onCopyEmail()}
                className="inline-flex h-11 items-center gap-2 border border-[#E5E5E0] bg-white px-4 text-sm font-medium text-[#111111] transition-colors duration-150 hover:border-[#111111] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                    <span className="text-[#15803D]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#555555]" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ahmed Yasin Ramzan on LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#E5E5E0] bg-white text-[#111111] transition-colors duration-150 hover:border-[#111111] hover:text-[#E6482E]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ahmed Yasin Ramzan on GitHub"
                  title="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#E5E5E0] bg-white text-[#111111] transition-colors duration-150 hover:border-[#111111] hover:text-[#E6482E]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Automation Triage Card */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-[#E5E5E0] bg-white">
              {/* Card Top Header */}
              <div>
                <div className="flex items-center justify-between border-b border-[#E5E5E0] px-5 py-3.5">
                  <h2 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#111111] uppercase">
                    HOW I DECIDE WHAT TO AUTOMATE
                  </h2>
                  <span className="font-mono text-[11px] text-[#555555] swiss-tabular">
                    3 Scenarios
                  </span>
                </div>

                {/* Scenario Tabs */}
                <div
                  role="tablist"
                  aria-label="Operational automation scenarios"
                  className="grid grid-cols-3 border-b border-[#E5E5E0] bg-[#F8F8F6]"
                >
                  {TRIAGE_SCENARIOS.map((scenario) => {
                    const isActive = scenario.id === activeScenario.id;
                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        role="tab"
                        id={`triage-tab-${scenario.id}`}
                        aria-selected={isActive}
                        aria-controls={`triage-panel-${scenario.id}`}
                        onClick={() => setActiveScenarioId(scenario.id)}
                        className={`relative border-r border-[#E5E5E0] px-2.5 py-3 text-left font-mono text-[11px] leading-snug transition-colors duration-150 last:border-r-0 cursor-pointer sm:px-3 ${
                          isActive
                            ? 'bg-white font-semibold text-[#111111]'
                            : 'text-[#555555] hover:bg-white/60 hover:text-[#111111]'
                        }`}
                      >
                        <span>{scenario.tabLabel}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#E6482E]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Active Scenario Decision Rows */}
                <div
                  role="tabpanel"
                  id={`triage-panel-${activeScenario.id}`}
                  aria-labelledby={`triage-tab-${activeScenario.id}`}
                  className="divide-y divide-[#E5E5E0]"
                >
                  <div className="bg-[#F8F8F6]/50 px-5 py-3">
                    <p className="text-xs leading-relaxed text-[#555555]">
                      {activeScenario.contextLine}
                    </p>
                  </div>

                  {activeScenario.steps.map((step) => (
                    <div key={`${activeScenario.id}-${step.action}`} className="px-5 py-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] uppercase ${getTagStyles(
                            step.tag
                          )}`}
                        >
                          {step.tag}
                        </span>
                        <span className="font-mono text-[11px] text-[#555555]">
                          {step.roleLabel}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-[#111111]">
                        {step.action}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#555555]">
                        {step.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Bottom Lens Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E5E0] bg-[#F8F8F6] px-5 py-3 font-mono text-[10px] tracking-[0.06em] text-[#555555] uppercase">
                <span>Decision Lens</span>
                <span className="text-[#111111]">
                  ELIMINATE · AUTOMATE · HUMAN-IN-THE-LOOP
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
