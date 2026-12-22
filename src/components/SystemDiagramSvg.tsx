import { useEffect, useState } from 'react';
import { Cpu, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { DiagramId } from '../data/portfolioContent';

interface FlowNode {
  step: string;
  tag: 'AUTO' | 'GATE' | 'HUMAN' | 'DEDUP';
  title: string;
  subtitle: string;
  isHumanOrGate?: boolean;
  stageRole: string;
  guardrail: string;
  humanBoundary: string;
}

interface DiagramSpec {
  caption: string;
  previewBadge: string;
  nodes: FlowNode[];
  loopLabel?: string;
  loopFromIndex?: number;
  loopToIndex?: number;
}

const DIAGRAM_SPECS: Record<DiagramId, DiagramSpec> = {
  'comps-engine': {
    caption:
      '37-Node Underwriting Pipeline · Statistical Guardrails + Mandatory Human Approval',
    previewBadge: 'Wait + Human Approval',
    nodes: [
      {
        step: 'N01',
        tag: 'AUTO',
        title: '4-Source Pull',
        subtitle: 'Realtor · Zillow · Tax',
        stageRole:
          'Pulls Realtor, Zillow, Redfin, and New York State tax records into structured Google Sheets.',
        guardrail:
          'Replaces manual multi-tab portal research and inconsistent copy-pasting.',
        humanBoundary:
          'Automated multi-source intake across listing and public-record sources.',
      },
      {
        step: 'N02',
        tag: 'AUTO',
        title: 'Guardrail Math',
        subtitle: '3-Comp · ±10% · Q1–Q3',
        stageRole:
          'Applies deterministic underwriting calculations across retrieved comparables and tax attributes.',
        guardrail:
          'Enforces 3-comp minimums, ±10% lot-size adjustment caps, and Q1–Q3 median banding (19/19 tests; 12.3% → 5.6% error on 142-sale benchmark).',
        humanBoundary:
          'Deterministic calculations remove spreadsheet formula drift prior to analyst review.',
      },
      {
        step: 'N03',
        tag: 'GATE',
        title: 'Wait + Approval',
        subtitle: 'Human-in-the-Loop',
        isHumanOrGate: true,
        stageRole:
          'Halts the 37-node workflow at a mandatory Wait + human approval checkpoint before release.',
        guardrail:
          'Hard stop ensures atypical parcels and pricing calls never dispatch unchecked.',
        humanBoundary:
          'Human analyst evaluates flagged edge cases, neighborhood context, and final valuation.',
      },
      {
        step: 'N04',
        tag: 'AUTO',
        title: 'Google Sheets',
        subtitle: 'Final Underwriting',
        stageRole:
          'Writes approved underwriting figures into structured, auditable Google Sheets tables.',
        guardrail:
          'Downstream release executes only after explicit Wait + Human Approval clears.',
        humanBoundary:
          'Analyst owns the final verified underwriting sheet for acquisition decisions.',
      },
    ],
    loopLabel: 'Edge case flagged → Analyst reviews & adjusts before release',
    loopFromIndex: 2,
    loopToIndex: 2,
  },
  'dealflow-harvester': {
    caption:
      '37-Node Async Data Platform · Polling Webhooks + Detail Enrichment + USPS Dedup',
    previewBadge: 'Async Polling + USPS Dedup',
    nodes: [
      {
        step: 'N01',
        tag: 'AUTO',
        title: 'React / TS UI',
        subtitle: 'Async Job + Polling',
        stageRole:
          'Self-serve React and TypeScript search portal allowing analysts to launch commercial listing runs.',
        guardrail:
          'Uses asynchronous job dispatch and polling webhooks so multi-page runs never time out.',
        humanBoundary:
          'Analysts configure search parameters and monitor live job status directly.',
      },
      {
        step: 'N02',
        tag: 'AUTO',
        title: 'Parallel Apify',
        subtitle: 'n8n Data Tables',
        stageRole:
          'Coordinates parallel Apify actors via n8n Data Tables inside a 37-node async pipeline.',
        guardrail:
          'Replaces brittle synchronous scrapes and tracks concurrent extraction state reliably.',
        humanBoundary:
          'Background orchestration removes hours of manual listing checks.',
      },
      {
        step: 'N03',
        tag: 'AUTO',
        title: 'Detail + Regex',
        subtitle: 'Full-Spec Recovery',
        stageRole:
          'Fetches full listing detail pages and runs regex description parsing before filtering applies.',
        guardrail:
          'Prevents naive filters on incomplete preview cards from silently dropping qualified properties.',
        humanBoundary:
          'Automated enrichment recovers structured fields buried in listing descriptions.',
      },
      {
        step: 'N04',
        tag: 'DEDUP',
        title: 'USPS → Sheets',
        subtitle: 'Human Deal Review',
        isHumanOrGate: true,
        stageRole:
          'Deduplicates listings via USPS address matching and exports clean deal spreadsheets.',
        guardrail:
          'Collapses multi-listing duplicates prior to analyst review.',
        humanBoundary:
          'Analysts review clean, deduplicated spreadsheets to qualify deals and lead outreach.',
      },
    ],
    loopLabel: 'Status polled asynchronously via webhooks until enrichment completes',
    loopFromIndex: 2,
    loopToIndex: 0,
  },
  'policygate-ai': {
    caption:
      '13-Node n8n RAG Pipeline · Mandatory Policy Lookup + needs_info Clarification Gate',
    previewBadge: 'needs_info Gate Active',
    nodes: [
      {
        step: 'N01',
        tag: 'AUTO',
        title: 'Doc Ingest',
        subtitle: 'PDF · CSV · TXT · MD',
        stageRole:
          'Ingests internal PDF, CSV, TXT, and Markdown files into a domain-agnostic vector knowledge base.',
        guardrail:
          'Eliminates ad-hoc copy-pasting of internal files into standalone chat windows.',
        humanBoundary:
          'Operators govern which approved internal policies and SOPs enter the knowledge base.',
      },
      {
        step: 'N02',
        tag: 'AUTO',
        title: 'Vector KB',
        subtitle: 'Mandatory Retrieval',
        stageRole:
          'Enforces mandatory policy and SOP lookup against indexed documentation before generation runs.',
        guardrail:
          'Prevents ungrounded single-shot model responses that ignore internal rules.',
        humanBoundary:
          'Deterministic retrieval grounded strictly in internal documentation.',
      },
      {
        step: 'N03',
        tag: 'GATE',
        title: 'needs_info Gate',
        subtitle: '1–3 Clarifying Qs',
        isHumanOrGate: true,
        stageRole:
          'Branches execution whenever request details or supporting policy evidence are incomplete.',
        guardrail:
          'Pauses to ask 1–3 targeted clarifying questions instead of letting the model invent missing facts.',
        humanBoundary:
          'Human operator supplies missing context and retains full strategic control.',
      },
      {
        step: 'N04',
        tag: 'AUTO',
        title: 'Schema Prompt',
        subtitle: 'JSON/XML · Validated',
        stageRole:
          'Formats and validates structured JSON/XML prompt outputs compatible with ChatGPT, Gemini, and Claude.',
        guardrail:
          'Verified with 9/9 code-node checks and 18/18 end-to-end automated checks.',
        humanBoundary:
          'Operator reviews and approves the validated output before use.',
      },
    ],
    loopLabel: 'If context is incomplete → Ask 1–3 clarifying questions & re-retrieve',
    loopFromIndex: 2,
    loopToIndex: 1,
  },
  'opscore-crm': {
    caption:
      'Operational Automation Layer · GHL Deduplication + Reminders + Tested Frappe Helpdesk Prototype',
    previewBadge: 'Deduplicated Hooks + Human Sales',
    nodes: [
      {
        step: 'N01',
        tag: 'AUTO',
        title: 'Lead Intake',
        subtitle: 'Zillow · Outscraper',
        stageRole:
          'Collects Zillow rental leads and Outscraper prospecting records into normalized middleware.',
        guardrail:
          'Replaces manual copying from listing sources into spreadsheets and CRM fields.',
        humanBoundary:
          'Automated intake normalizes incoming fields prior to CRM routing.',
      },
      {
        step: 'N02',
        tag: 'DEDUP',
        title: 'GHL Middleware',
        subtitle: 'Idempotent Webhooks',
        stageRole:
          'Connects n8n middleware to GoHighLevel with deterministic duplicate-prevention checks.',
        guardrail:
          'Blocks duplicate lead records at the webhook layer before downstream triggers fire.',
        humanBoundary:
          'Removes recurring manual CRM deduplication from daily operations.',
      },
      {
        step: 'N03',
        tag: 'AUTO',
        title: 'Ops & Reporting',
        subtitle: 'Reminders · Prototype',
        stageRole:
          'Routes separate meeting vs. showing reminders alongside a completed, tested Frappe Helpdesk & Insights ticketing and daily reporting prototype.',
        guardrail:
          'Separates completed CRM/reminder workflows from the tested Helpdesk prototype scope.',
        humanBoundary:
          'Provides structured operational visibility without manual status chasing.',
      },
      {
        step: 'N04',
        tag: 'HUMAN',
        title: 'Human Team',
        subtitle: 'Client Conversations',
        isHumanOrGate: true,
        stageRole:
          'Clean operational handoff to team members for live client communication and deal work.',
        guardrail:
          'Automation remains scoped to administrative hygiene — never auto-piloting client relationships.',
        humanBoundary:
          'All client conversations, negotiations, and showings stay 100% human-led.',
      },
    ],
    loopLabel: 'Meeting vs. Showing branch logic triggers targeted reminder workflows',
    loopFromIndex: 2,
    loopToIndex: 1,
  },
};

interface SystemDiagramSvgProps {
  diagramId: DiagramId;
  interactive?: boolean;
  compactPreview?: boolean;
}

export function SystemDiagramSvg({
  diagramId,
  interactive = true,
  compactPreview = false,
}: SystemDiagramSvgProps) {
  const spec = DIAGRAM_SPECS[diagramId];
  const defaultIndex = Math.max(
    0,
    spec.nodes.findIndex((n) => n.isHumanOrGate)
  );
  const [selectedIndex, setSelectedIndex] = useState<number>(defaultIndex);

  useEffect(() => {
    const nextDefault = Math.max(
      0,
      DIAGRAM_SPECS[diagramId].nodes.findIndex((n) => n.isHumanOrGate)
    );
    setSelectedIndex(nextDefault);
  }, [diagramId]);

  const activeNode = spec.nodes[selectedIndex] ?? spec.nodes[0];

  if (compactPreview) {
    return (
      <div className="rounded-[8px] border border-[rgba(237,237,248,0.1)] bg-[#050614] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,237,248,0.08)] pb-2.5">
          <span className="font-mono text-[10px] tracking-[0.08em] text-[#8B94A7] uppercase">
            System Schematic
          </span>
          <span className="font-mono text-[10px] font-medium text-[#5CFFCB]">
            {spec.previewBadge}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {spec.nodes.map((node) => {
            const isGate = Boolean(node.isHumanOrGate);
            return (
              <div
                key={`preview-${node.step}`}
                className={`rounded-[6px] border p-2.5 ${
                  isGate
                    ? 'border-[rgba(92,255,203,0.34)] bg-[rgba(92,255,203,0.07)]'
                    : 'border-[rgba(237,237,248,0.1)] bg-[#070713]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[9.5px] text-[#8B94A7] tabular-nums-strict">
                    {node.step}
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[8.5px] font-medium uppercase ${
                      isGate
                        ? 'bg-[#5CFFCB] text-[#01010E]'
                        : 'bg-[rgba(237,237,248,0.08)] text-[rgba(237,237,248,0.78)]'
                    }`}
                  >
                    {node.tag}
                  </span>
                </div>
                <p className="mt-1.5 truncate text-xs font-semibold text-[#EDEDF8]">
                  {node.title}
                </p>
                <p className="mt-0.5 truncate font-mono text-[10px] text-[#8B94A7]">
                  {node.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {spec.loopLabel && (
          <p className="mt-3 border-t border-[rgba(237,237,248,0.08)] pt-2.5 font-mono text-[10px] leading-relaxed text-[rgba(237,237,248,0.7)]">
            ↳ {spec.loopLabel}
          </p>
        )}
      </div>
    );
  }

  const boxW = 140;
  const boxH = 86;
  const gapX = 20;
  const startX = 10;
  const startY = 34;

  return (
    <div className="rounded-[8px] border border-[rgba(237,237,248,0.1)] bg-[#050614] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(237,237,248,0.08)] pb-3.5">
        <div>
          <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#EDEDF8] uppercase">
            Architecture Schematic
          </span>
          {interactive && (
            <p className="mt-0.5 font-mono text-[11px] text-[#8B94A7]">
              Select any node (N01–N04) to inspect its stage role, guardrail, and human boundary
            </p>
          )}
        </div>

        <div className="flex items-center gap-4 font-mono text-[10.5px] text-[rgba(237,237,248,0.72)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-[3px] border border-[rgba(237,237,248,0.2)] bg-[#0C0C1A]" />
            Automated
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-[3px] border border-[#5CFFCB] bg-[rgba(92,255,203,0.14)]" />
            Gate / Human
          </span>
        </div>
      </div>

      {/* Desktop & Tablet Horizontal Interactive SVG */}
      <div className="mt-4 hidden sm:block">
        <svg
          viewBox="0 0 640 184"
          className="h-auto w-full select-none"
          role="img"
          aria-label={spec.caption}
        >
          <defs>
            <marker
              id={`arrow-muted-${diagramId}`}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 7 4 L 0 7 z" fill="rgba(237,237,248,0.38)" />
            </marker>
            <marker
              id={`arrow-emerald-${diagramId}`}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#5CFFCB" />
            </marker>
          </defs>

          <line
            x1="10"
            y1="16"
            x2="630"
            y2="16"
            stroke="rgba(237,237,248,0.1)"
            strokeWidth="1"
          />

          {spec.nodes.map((node, index) => {
            const x = startX + index * (boxW + gapX);
            const y = startY;
            const isGate = Boolean(node.isHumanOrGate);
            const isSelected = interactive && index === selectedIndex;
            const isUpstream = interactive && index < selectedIndex;

            const strokeColor = isSelected
              ? '#5CFFCB'
              : isGate
                ? 'rgba(92,255,203,0.45)'
                : isUpstream
                  ? 'rgba(158,183,248,0.45)'
                  : 'rgba(237,237,248,0.16)';

            const fillColor = isSelected
              ? isGate
                ? '#081718'
                : '#0C121D'
              : isGate
                ? '#061114'
                : '#070713';

            const tagBg = isSelected
              ? '#5CFFCB'
              : isGate
                ? 'rgba(92,255,203,0.16)'
                : 'rgba(237,237,248,0.08)';
            const tagText = isSelected
              ? '#01010E'
              : isGate
                ? '#5CFFCB'
                : 'rgba(237,237,248,0.78)';
            const wireLit = interactive && index < selectedIndex;

            return (
              <g key={node.step}>
                <text
                  x={x}
                  y={12}
                  fill={isSelected ? '#5CFFCB' : '#8B94A7'}
                  fontSize="9.5"
                  fontWeight={isSelected ? '600' : '400'}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.step}
                </text>

                <g
                  role={interactive ? 'button' : undefined}
                  tabIndex={interactive ? 0 : undefined}
                  aria-label={`${node.step} ${node.title}: ${node.subtitle}`}
                  aria-pressed={interactive ? isSelected : undefined}
                  onClick={interactive ? () => setSelectedIndex(index) : undefined}
                  onKeyDown={
                    interactive
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedIndex(index);
                          }
                        }
                      : undefined
                  }
                  className={interactive ? 'cursor-pointer outline-none' : undefined}
                >
                  {isSelected && (
                    <rect
                      x={x - 3}
                      y={y - 3}
                      width={boxW + 6}
                      height={boxH + 6}
                      rx={10}
                      fill="none"
                      stroke="rgba(92,255,203,0.28)"
                      strokeWidth="2"
                    />
                  )}

                  <rect
                    x={x}
                    y={y}
                    width={boxW}
                    height={boxH}
                    rx={8}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isSelected ? 1.6 : 1}
                  />

                  <rect
                    x={x + 10}
                    y={y + 10}
                    width={44}
                    height={16}
                    rx={4}
                    fill={tagBg}
                  />
                  <text
                    x={x + 32}
                    y={y + 21}
                    textAnchor="middle"
                    fill={tagText}
                    fontSize="8.5"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.tag}
                  </text>

                  {isSelected && (
                    <circle cx={x + boxW - 14} cy={y + 18} r={3.2} fill="#5CFFCB" />
                  )}

                  <text
                    x={x + 10}
                    y={y + 49}
                    fill="#EDEDF8"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Inter, sans-serif"
                  >
                    {node.title}
                  </text>

                  <text
                    x={x + 10}
                    y={y + 68}
                    fill="#8B94A7"
                    fontSize="9.2"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.subtitle}
                  </text>
                </g>

                {index < spec.nodes.length - 1 && (
                  <line
                    x1={x + boxW}
                    y1={y + boxH / 2}
                    x2={x + boxW + gapX - 2}
                    y2={y + boxH / 2}
                    stroke={wireLit ? '#5CFFCB' : 'rgba(237,237,248,0.22)'}
                    strokeWidth={wireLit ? '1.6' : '1.2'}
                    markerEnd={
                      wireLit
                        ? `url(#arrow-emerald-${diagramId})`
                        : `url(#arrow-muted-${diagramId})`
                    }
                  />
                )}
              </g>
            );
          })}

          {spec.loopLabel &&
            typeof spec.loopFromIndex === 'number' &&
            typeof spec.loopToIndex === 'number' && (
              <g>
                {spec.loopFromIndex !== spec.loopToIndex ? (
                  <path
                    d={`M ${
                      startX + spec.loopFromIndex * (boxW + gapX) + boxW / 2
                    } ${startY + boxH} L ${
                      startX + spec.loopFromIndex * (boxW + gapX) + boxW / 2
                    } 148 L ${
                      startX + spec.loopToIndex * (boxW + gapX) + boxW / 2
                    } 148 L ${
                      startX + spec.loopToIndex * (boxW + gapX) + boxW / 2
                    } ${startY + boxH + 4}`}
                    fill="none"
                    stroke="#5CFFCB"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                    markerEnd={`url(#arrow-emerald-${diagramId})`}
                  />
                ) : (
                  <line
                    x1={startX + spec.loopFromIndex * (boxW + gapX) + boxW / 2}
                    y1={startY + boxH}
                    x2={startX + spec.loopFromIndex * (boxW + gapX) + boxW / 2}
                    y2={148}
                    stroke="#5CFFCB"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                  />
                )}
                <text
                  x="320"
                  y="170"
                  textAnchor="middle"
                  fill="#5CFFCB"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {spec.loopLabel}
                </text>
              </g>
            )}
        </svg>
      </div>

      {/* Mobile Interactive Vertical Node Stepper */}
      <div className="mt-4 space-y-2 sm:hidden">
        {spec.nodes.map((node, index) => {
          const isGate = Boolean(node.isHumanOrGate);
          const isSelected = interactive && index === selectedIndex;

          return (
            <div key={`mobile-step-${node.step}`} className="relative">
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-pressed={isSelected}
                className={`aigent-transition flex min-h-[54px] w-full items-center justify-between gap-3 rounded-[6px] border px-3.5 py-3 text-left cursor-pointer ${
                  isSelected
                    ? 'border-[rgba(92,255,203,0.58)] bg-[#081718]'
                    : isGate
                      ? 'border-[rgba(92,255,203,0.26)] bg-[#061114]'
                      : 'border-[rgba(237,237,248,0.1)] bg-[#070713]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[10.5px] font-medium tabular-nums-strict ${
                        isSelected ? 'text-[#5CFFCB]' : 'text-[#8B94A7]'
                      }`}
                    >
                      {node.step}
                    </span>
                    <span className="truncate text-sm font-semibold text-[#EDEDF8]">
                      {node.title}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-[#8B94A7]">
                    {node.subtitle}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase ${
                    isSelected
                      ? 'bg-[#5CFFCB] text-[#01010E]'
                      : isGate
                        ? 'bg-[rgba(92,255,203,0.16)] text-[#5CFFCB]'
                        : 'bg-[rgba(237,237,248,0.08)] text-[rgba(237,237,248,0.78)]'
                  }`}
                >
                  {node.tag}
                </span>
              </button>

              {index < spec.nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`mx-auto h-2.5 w-px ${
                    index < selectedIndex ? 'bg-[#5CFFCB]' : 'bg-[rgba(237,237,248,0.18)]'
                  }`}
                />
              )}
            </div>
          );
        })}

        {spec.loopLabel && (
          <p className="pt-1 font-mono text-[10.5px] leading-relaxed text-[#5CFFCB]">
            ↳ {spec.loopLabel}
          </p>
        )}
      </div>

      {/* Live Selected Node Inspector Panel */}
      {interactive && activeNode && (
        <div className="mt-5 rounded-[8px] border border-[rgba(237,237,248,0.09)] bg-[#070713] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(237,237,248,0.08)] pb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center rounded bg-[#5CFFCB] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#01010E] tabular-nums-strict">
                {activeNode.step}
              </span>
              <span className="text-sm font-semibold text-[#EDEDF8]">
                {activeNode.title}
              </span>
              <span className="hidden font-mono text-[11px] text-[#8B94A7] sm:inline">
                · {activeNode.subtitle}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {spec.nodes.map((node, idx) => (
                <button
                  key={`pill-${node.step}`}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`aigent-transition inline-flex h-7 items-center justify-center rounded px-2 font-mono text-[10.5px] font-medium tabular-nums-strict cursor-pointer ${
                    idx === selectedIndex
                      ? 'bg-[rgba(92,255,203,0.16)] text-[#5CFFCB] border border-[rgba(92,255,203,0.4)]'
                      : 'bg-[#0C0C1A] text-[#8B94A7] border border-[rgba(237,237,248,0.08)] hover:text-[#EDEDF8]'
                  }`}
                >
                  {node.step}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-medium tracking-[0.06em] text-[#8B94A7] uppercase">
                <Cpu className="h-3.5 w-3.5 text-[#9EB7F8]" aria-hidden="true" />
                <span>Stage Role</span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[rgba(237,237,248,0.72)]">
                {activeNode.stageRole}
              </p>
            </div>

            <div className="border-t border-[rgba(237,237,248,0.08)] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-medium tracking-[0.06em] text-[#8B94A7] uppercase">
                <ShieldCheck className="h-3.5 w-3.5 text-[#38D6A4]" aria-hidden="true" />
                <span>Guardrail</span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[rgba(237,237,248,0.72)]">
                {activeNode.guardrail}
              </p>
            </div>

            <div className="border-t border-[rgba(237,237,248,0.08)] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-medium tracking-[0.06em] text-[#5CFFCB] uppercase">
                <ShieldAlert className="h-3.5 w-3.5 text-[#5CFFCB]" aria-hidden="true" />
                <span>Human Boundary</span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#EDEDF8]">
                {activeNode.humanBoundary}
              </p>
            </div>
          </div>
        </div>
      )}

      <p className="mt-4 border-t border-[rgba(237,237,248,0.08)] pt-3 font-mono text-[11px] leading-relaxed text-[#8B94A7]">
        {spec.caption}
      </p>
    </div>
  );
}
