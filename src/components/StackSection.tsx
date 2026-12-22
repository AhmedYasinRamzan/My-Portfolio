import { useState } from 'react';
import {
  ArrowUpRight,
  Database,
  FileText,
  Globe,
  Layers,
  Server,
  Webhook,
} from 'lucide-react';
import { STACK_GROUPS } from '../data/portfolioContent';
import { Reveal } from './Reveal';
import { SectionFrame } from './SectionFrame';

interface StackSectionProps {
  onSelectProject: (projectId: string) => void;
}

const INPUT_SOURCES = [
  { label: 'Webhooks & REST', sublabel: 'Event intake', icon: Webhook, groups: ['orchestration', 'crm-operations'] },
  { label: 'Listing Portals', sublabel: 'Realtor · Zillow · Redfin', icon: Globe, groups: ['data-collection'] },
  { label: 'NY State Tax', sublabel: 'Public records', icon: Database, groups: ['data-collection'] },
  { label: 'Internal Docs', sublabel: 'PDF · CSV · MD', icon: FileText, groups: ['ai-knowledge'] },
  { label: 'Apify & Outscraper', sublabel: 'Async actors', icon: Layers, groups: ['data-collection', 'crm-operations'] },
];

const OUTPUT_TARGETS = [
  { label: 'Claude / OpenAI', sublabel: 'Model-agnostic', groups: ['ai-knowledge'] },
  { label: 'Gemini & Vector KB', sublabel: 'RAG retrieval', groups: ['ai-knowledge'] },
  { label: 'GoHighLevel', sublabel: 'CRM & reminders', groups: ['crm-operations'] },
  { label: 'Frappe Helpdesk', sublabel: 'Tested prototype', groups: ['crm-operations'] },
  { label: 'Google Sheets API', sublabel: 'Structured exports', groups: ['data-collection', 'orchestration'] },
  { label: 'React / TS UI', sublabel: 'Operator portal', groups: ['software-dev'] },
];

export function StackSection({ onSelectProject }: StackSectionProps) {
  const [selectedGroupId, setSelectedGroupId] = useState<string>('orchestration');

  const activeGroup =
    STACK_GROUPS.find((g) => g.id === selectedGroupId) ?? STACK_GROUPS[0];

  const isHighlighted = (groups: string[]) => groups.includes(selectedGroupId);

  return (
    <SectionFrame
      id="stack"
      className="bg-[radial-gradient(ellipse_at_50%_48%,rgba(56,214,164,0.1),transparent_62%)]"
      eyebrow="02 Architecture & Stack"
      headline="Connect what you run. Keep the wiring visible."
      subtitle="Select a discipline below to trace how sources flow through the core into models, CRMs, and operator tools."
    >
      <Reveal>
        <div className="rounded-[14px] border border-[rgba(92,255,203,0.22)] bg-[#050614]/95 p-5 shadow-[0_28px_90px_rgba(0,0,0,0.28)] sm:p-8 lg:p-10">
          {/* Discipline Selector Pills */}
          <div
            role="tablist"
            aria-label="Filter stack architecture by discipline"
            className="mb-7 flex flex-wrap items-center gap-2 border-b border-[rgba(237,237,248,0.08)] pb-5"
          >
            {STACK_GROUPS.map((group) => {
              const active = group.id === selectedGroupId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroupId(group.id)}
                  className={`aigent-transition inline-flex h-8.5 items-center rounded-[6px] border px-3 font-mono text-[11px] font-medium cursor-pointer ${
                    active
                      ? 'border-[rgba(92,255,203,0.48)] bg-[rgba(92,255,203,0.12)] text-[#5CFFCB]'
                      : 'border-[rgba(237,237,248,0.1)] bg-[#070713] text-[rgba(237,237,248,0.62)] hover:border-[rgba(237,237,248,0.24)] hover:text-[#EDEDF8]'
                  }`}
                >
                  {group.title}
                </button>
              );
            })}
          </div>

          {/* Top Tier: Sources */}
          <div className="flex items-center justify-between gap-2 pb-3 font-mono text-[10.5px] text-[#8B94A7] uppercase">
            <span>Sources &amp; Triggers</span>
            <span className="text-[#5CFFCB] tabular-nums-strict">05 connected</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {INPUT_SOURCES.map((source) => {
              const Icon = source.icon;
              const active = isHighlighted(source.groups);
              return (
                <div
                  key={source.label}
                  className={`rounded-[7px] border p-3.5 text-center aigent-transition ${
                    active
                      ? 'border-[rgba(92,255,203,0.46)] bg-[#081517] opacity-100 shadow-[0_0_20px_rgba(92,255,203,0.08)]'
                      : 'border-[rgba(237,237,248,0.08)] bg-[#070713] opacity-45'
                  }`}
                >
                  <Icon
                    className={`mx-auto h-4 w-4 ${active ? 'text-[#5CFFCB]' : 'text-[#8B94A7]'}`}
                    aria-hidden="true"
                  />
                  <p className="mt-2 text-[12.5px] font-medium text-[#EDEDF8]">
                    {source.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#8B94A7]">
                    {source.sublabel}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Animated SVG Converging Wires (Desktop) */}
          <div aria-hidden="true" className="hidden lg:block">
            <svg viewBox="0 0 1000 58" className="h-[58px] w-full">
              {[100, 300, 500, 700, 900].map((x, idx) => {
                const active = isHighlighted(INPUT_SOURCES[idx].groups);
                return (
                  <g key={`top-wire-${x}`}>
                    <path
                      d={`M ${x} 0 L ${x} 26 L 500 26 L 500 58`}
                      fill="none"
                      stroke={active ? 'rgba(92,255,203,0.34)' : 'rgba(237,237,248,0.08)'}
                      strokeWidth={active ? '1.5' : '1'}
                    />
                    {active && (
                      <path
                        d={`M ${x} 0 L ${x} 26 L 500 26 L 500 58`}
                        fill="none"
                        stroke="#5CFFCB"
                        strokeWidth="1.8"
                        className="animate-beam-flow"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Vertical Connector */}
          <div
            aria-hidden="true"
            className="mx-auto my-3 h-7 w-px bg-gradient-to-b from-[rgba(237,237,248,0.12)] via-[#5CFFCB]/70 to-[rgba(237,237,248,0.12)] lg:hidden"
          />

          {/* Center Core Hub Node */}
          <div className="relative mx-auto max-w-[340px] rounded-[8px] border border-[rgba(92,255,203,0.45)] bg-[#0A1517] px-5 py-4 text-center shadow-[0_0_32px_rgba(92,255,203,0.14)]">
            <span aria-hidden="true" className="pointer-events-none absolute -top-[8px] -left-[4px] font-mono text-[12px] text-[#EDEDF8]/80">+</span>
            <span aria-hidden="true" className="pointer-events-none absolute -top-[8px] -right-[4px] font-mono text-[12px] text-[#EDEDF8]/80">+</span>
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-[8px] -left-[4px] font-mono text-[12px] text-[#EDEDF8]/80">+</span>
            <span aria-hidden="true" className="pointer-events-none absolute -right-[4px] -bottom-[8px] font-mono text-[12px] text-[#EDEDF8]/80">+</span>

            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.04em] text-[#5CFFCB] uppercase">
              <Server className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Orchestration Core</span>
            </div>
            <p className="mt-1 font-[var(--font-display)] text-[16px] font-semibold text-[#EDEDF8]">
              n8n · Python · TypeScript
            </p>
          </div>

          {/* Mobile Vertical Connector */}
          <div
            aria-hidden="true"
            className="mx-auto my-3 h-7 w-px bg-gradient-to-b from-[rgba(237,237,248,0.12)] via-[#5CFFCB]/70 to-[rgba(237,237,248,0.12)] lg:hidden"
          />

          {/* Animated SVG Fan-Out Wires (Desktop) */}
          <div aria-hidden="true" className="hidden lg:block">
            <svg viewBox="0 0 1000 58" className="h-[58px] w-full">
              {[83, 250, 417, 583, 750, 917].map((x, idx) => {
                const active = isHighlighted(OUTPUT_TARGETS[idx].groups);
                return (
                  <g key={`bot-wire-${x}`}>
                    <path
                      d={`M 500 0 L 500 32 L ${x} 32 L ${x} 58`}
                      fill="none"
                      stroke={active ? 'rgba(92,255,203,0.34)' : 'rgba(237,237,248,0.08)'}
                      strokeWidth={active ? '1.5' : '1'}
                    />
                    {active && (
                      <path
                        d={`M 500 0 L 500 32 L ${x} 32 L ${x} 58`}
                        fill="none"
                        stroke="#5CFFCB"
                        strokeWidth="1.8"
                        className="animate-beam-flow"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Bottom Tier: AI, CRM & Outputs */}
          <div className="flex items-center justify-between gap-2 pt-2 pb-3 font-mono text-[10.5px] text-[#8B94A7] uppercase lg:pt-0">
            <span>Models, CRM &amp; Operator Outputs</span>
            <span className="text-[#5CFFCB] tabular-nums-strict">06 integrations</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {OUTPUT_TARGETS.map((target) => {
              const active = isHighlighted(target.groups);
              return (
                <div
                  key={target.label}
                  className={`rounded-[7px] border p-3 text-center aigent-transition ${
                    active
                      ? 'border-[rgba(92,255,203,0.46)] bg-[#081517] opacity-100 shadow-[0_0_20px_rgba(92,255,203,0.08)]'
                      : 'border-[rgba(237,237,248,0.08)] bg-[#070713] opacity-45'
                  }`}
                >
                  <p className="text-[12px] font-medium text-[#EDEDF8]">
                    {target.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#8B94A7]">
                    {target.sublabel}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Compact Selected Discipline Readout Bar (Replaces Redundant 5-Row Table) */}
          <div className="mt-7 flex flex-col gap-4 rounded-[8px] border border-[rgba(237,237,248,0.08)] bg-[#070713] p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[56ch]">
              <p className="font-mono text-[10.5px] font-medium tracking-[0.05em] text-[#5CFFCB] uppercase">
                {activeGroup.title}
              </p>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[rgba(237,237,248,0.74)]">
                {activeGroup.purpose}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {activeGroup.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-[rgba(237,237,248,0.1)] bg-[#0C0C1A] px-2 py-0.5 font-mono text-[10.5px] text-[rgba(237,237,248,0.82)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:justify-end">
              <span className="font-mono text-[10.5px] text-[#8B94A7] uppercase">
                Applied in:
              </span>
              {activeGroup.relatedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onSelectProject(proj.id)}
                  className="aigent-transition inline-flex h-8.5 items-center gap-1 rounded-[6px] border border-[rgba(92,255,203,0.3)] bg-[rgba(92,255,203,0.08)] px-3 font-mono text-[11px] font-medium text-[#5CFFCB] hover:border-[#5CFFCB] hover:bg-[rgba(92,255,203,0.16)] cursor-pointer"
                >
                  <span>{proj.title}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </SectionFrame>
  );
}
