import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  FLAGSHIP_PROJECTS,
  USE_CASE_TABS,
  type FlagshipProject,
} from '../data/portfolioContent';
import { Reveal } from './Reveal';
import { SectionFrame } from './SectionFrame';

interface UseCasesSectionProps {
  onOpenProject: (
    project: FlagshipProject,
    triggerEl: HTMLButtonElement | null
  ) => void;
}

export function UseCasesSection({ onOpenProject }: UseCasesSectionProps) {
  const [activeTabId, setActiveTabId] = useState(USE_CASE_TABS[0].id);

  const activeTab =
    USE_CASE_TABS.find((tab) => tab.id === activeTabId) ?? USE_CASE_TABS[0];

  const handleOpenCaseStudy = (triggerEl: HTMLButtonElement | null) => {
    const target = FLAGSHIP_PROJECTS.find((p) => p.id === activeTab.projectId);
    if (target) {
      onOpenProject(target, triggerEl);
    }
  };

  const accentStroke = (accent?: 'lavender' | 'emerald' | 'ice') => {
    if (accent === 'lavender') return '#C4BDFF';
    if (accent === 'ice') return '#9EB7F8';
    return '#5CFFCB';
  };

  return (
    <SectionFrame
      id="use-cases"
      eyebrow="04 Use Cases"
      headline="One disciplined approach. Four operational domains."
      subtitle="Switch domains to see how the same audit-first, guardrail-driven pattern applies across real projects."
    >
      <Reveal>
        <div className="overflow-hidden rounded-[10px] border border-[rgba(237,237,248,0.1)] bg-[#070713]">
          {/* 4-Tab Bar (4 cols on desktop, 2x2 on mobile) */}
          <div
            role="tablist"
            aria-label="Operational use cases"
            className="grid grid-cols-2 border-b border-[rgba(237,237,248,0.08)] sm:grid-cols-4"
          >
            {USE_CASE_TABS.map((tab, idx) => {
              const isSelected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  id={`use-case-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`use-case-panel-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`aigent-transition relative px-4 py-4 text-center text-[13.5px] font-medium cursor-pointer ${
                    idx % 2 === 1 ? 'border-l border-[rgba(237,237,248,0.08)]' : ''
                  } ${idx >= 2 ? 'border-t border-[rgba(237,237,248,0.08)] sm:border-t-0' : ''} ${
                    idx > 0 ? 'sm:border-l sm:border-[rgba(237,237,248,0.08)]' : ''
                  } ${
                    isSelected
                      ? 'bg-[rgba(92,255,203,0.09)] text-[#5CFFCB]'
                      : 'bg-transparent text-[rgba(237,237,248,0.62)] hover:bg-[rgba(237,237,248,0.03)] hover:text-[#EDEDF8]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#5CFFCB]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Tab Detail Panel */}
          <div
            id={`use-case-panel-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`use-case-tab-${activeTab.id}`}
            className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10"
          >
            {/* Left: Outcome Copy & Metric Card */}
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.05em] text-[#8B94A7] uppercase">
                The outcome · {activeTab.eyebrow}
              </p>

              <h3 className="mt-3 text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#EDEDF8]">
                {activeTab.headline}
              </h3>

              <p className="mt-4 text-[15px] leading-[1.75] text-[rgba(237,237,248,0.76)]">
                {activeTab.id === 'ai-workflows'
                  ? 'A policy-aware assistant that checks its source material, asks when context is missing, and knows when to stop for a person.'
                  : activeTab.description}
              </p>

              {activeTab.id === 'ai-workflows' ? (
                <div className="mt-6 max-w-[46ch] border-l-2 border-[#5CFFCB]/55 py-1 pl-4 text-[13px] leading-[1.65] text-[#A8B4C2]">
                  The key design question: what should the system do when the documents do not support an answer?
                </div>
              ) : (
                <div className="mt-6 inline-block rounded-[8px] border border-[rgba(92,255,203,0.28)] bg-[#061515] px-5 py-4">
                  <p className="font-mono text-[clamp(1.4rem,2.2vw,1.85rem)] font-semibold tracking-[-0.02em] text-[#5CFFCB] tabular-nums-strict">
                    {activeTab.metricValue}
                  </p>
                  <p className="mt-1 text-[12px] text-[rgba(237,237,248,0.72)]">
                    {activeTab.metricLabel}
                  </p>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="button"
                  onClick={(e) => handleOpenCaseStudy(e.currentTarget)}
                  className="aigent-transition inline-flex h-10 items-center gap-2 rounded-[6px] border border-[rgba(237,237,248,0.16)] bg-[#0C0C1A] px-4 text-[13px] font-medium text-[#EDEDF8] hover:border-[rgba(92,255,203,0.45)] hover:text-[#5CFFCB] cursor-pointer"
                >
                  <span>Read {activeTab.projectTitle} case study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right: Dark Animated SVG Workflow Diagram */}
            <div className="rounded-[8px] border border-[rgba(237,237,248,0.08)] bg-[#050614] p-4 sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <span className="font-mono text-[11px] tracking-[0.04em] text-[#8B94A7] uppercase">
                  The workflow
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[rgba(92,255,203,0.28)] bg-[rgba(92,255,203,0.09)] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#5CFFCB]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-[1px] bg-[#5CFFCB]"
                  />
                  {activeTab.workflowBadge}
                </span>
              </div>

              {/* Desktop Horizontal Flow Visual */}
              <div className="hidden sm:block">
                <svg
                  viewBox="0 0 640 210"
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label={`${activeTab.projectTitle} workflow: ${activeTab.nodes.map((n) => n.label).join(' to ')}`}
                >
                  {/* Subtle radial glow behind center */}
                  <defs>
                    <radialGradient id={`uc-glow-${activeTab.id}`} cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#5CFFCB" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#5CFFCB" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="320" cy="105" rx="260" ry="88" fill={`url(#uc-glow-${activeTab.id})`} />

                  {/* Faint curved background guide branches */}
                  <path
                    d="M 88 105 C 165 40, 260 40, 320 105 C 380 170, 475 170, 552 105"
                    fill="none"
                    stroke="rgba(237,237,248,0.06)"
                    strokeWidth="1"
                  />
                  <path
                    d="M 88 105 C 165 170, 260 170, 320 105 C 380 40, 475 40, 552 105"
                    fill="none"
                    stroke="rgba(237,237,248,0.06)"
                    strokeWidth="1"
                  />

                  {/* Connecting main wire + animated beam */}
                  <line
                    x1="84"
                    y1="105"
                    x2="556"
                    y2="105"
                    stroke="rgba(237,237,248,0.16)"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="84"
                    y1="105"
                    x2="556"
                    y2="105"
                    stroke="#5CFFCB"
                    strokeWidth="2"
                    className="animate-beam-flow"
                  />

                  {/* 4 Stage Nodes */}
                  {activeTab.nodes.map((node, idx) => {
                    const cx = 84 + idx * 157;
                    const color = accentStroke(node.accent);
                    const isFirst = idx === 0;
                    const isLast = idx === activeTab.nodes.length - 1;
                    return (
                      <g key={node.label}>
                        <text
                          x={cx}
                          y={56}
                          textAnchor="middle"
                          fill="#EDEDF8"
                          fontSize="11.5"
                          fontWeight="600"
                          fontFamily="Inter, sans-serif"
                        >
                          {node.label}
                        </text>
                        <text
                          x={cx}
                          y={73}
                          textAnchor="middle"
                          fill={color}
                          fontSize="9.5"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {node.sublabel}
                        </text>

                        {/* Outer node ring */}
                        <circle
                          cx={cx}
                          cy={105}
                          r={isFirst ? 22 : isLast ? 18 : 16}
                          fill="#070713"
                          stroke={color}
                          strokeWidth={isFirst || idx === 2 ? 2.2 : 1.5}
                          strokeOpacity={0.9}
                        />
                        {/* Inner core dot */}
                        <circle
                          cx={cx}
                          cy={105}
                          r={isFirst ? 6 : 4.5}
                          fill={color}
                        />

                        <text
                          x={cx}
                          y={148}
                          textAnchor="middle"
                          fill={node.accent === 'emerald' && idx === 2 ? '#5CFFCB' : '#8B94A7'}
                          fontSize="9.5"
                          fontWeight={node.accent === 'emerald' && idx === 2 ? '600' : '400'}
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {node.accent === 'emerald' && idx === 2 ? 'GATE' : `0${idx + 1}`}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Mobile Vertical Flow Stack */}
              <div className="space-y-2 sm:hidden">
                {activeTab.nodes.map((node, idx) => {
                  const color = accentStroke(node.accent);
                  return (
                    <div key={`m-uc-${node.label}`}>
                      <div className="flex items-center justify-between gap-3 rounded-[6px] border border-[rgba(237,237,248,0.1)] bg-[#070713] px-3.5 py-2.5">
                        <div className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: color }}
                          />
                          <div>
                            <p className="text-[13px] font-medium text-[#EDEDF8]">
                              {node.label}
                            </p>
                            <p className="font-mono text-[10.5px] text-[#8B94A7]">
                              {node.sublabel}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-[10px] text-[#8B94A7]">
                          0{idx + 1}
                        </span>
                      </div>
                      {idx < activeTab.nodes.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="mx-auto h-2.5 w-px bg-[rgba(92,255,203,0.45)]"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="mt-3 border-t border-[rgba(237,237,248,0.07)] pt-3 text-center font-mono text-[10.5px] text-[#8B94A7]">
                {activeTab.footerTag}
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionFrame>
  );
}
