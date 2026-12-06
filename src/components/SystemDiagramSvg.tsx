import { useEffect, useState } from 'react';
import { ShieldCheck, ShieldAlert, Cpu } from 'lucide-react';
import type { DiagramId } from '../data/portfolioData';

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
  'prompt-builder': {
    caption: '13-Node n8n RAG Pipeline · Mandatory Retrieval + needs_info Clarification Gate',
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
          'Eliminates ad-hoc copy-pasting of company files into standalone chat windows.',
        humanBoundary:
          'Automated ingestion; operators govern which approved internal SOPs enter the knowledge base.',
      },
      {
        step: 'N02',
        tag: 'AUTO',
        title: 'Vector KB',
        subtitle: 'Mandatory Retrieval',
        stageRole:
          'Enforces mandatory policy and SOP lookup against indexed documentation before any generation step runs.',
        guardrail:
          'Prevents ungrounded single-shot LLM responses that ignore internal rules.',
        humanBoundary:
          'Deterministic retrieval grounded strictly in company-owned documentation.',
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
          'Pauses and asks 1–3 targeted clarifying questions instead of letting the LLM guess or hallucinate.',
        humanBoundary:
          'Human operator supplies missing context and retains full control of final strategic direction.',
      },
      {
        step: 'N04',
        tag: 'AUTO',
        title: 'Schema Prompt',
        subtitle: 'JSON/XML · Validated',
        stageRole:
          'Formats and validates structured JSON/XML prompt outputs tailored for ChatGPT, Gemini, and Claude.',
        guardrail:
          'Verified with 9/9 code-node checks and 18/18 end-to-end automated checks before handoff.',
        humanBoundary:
          'Operator reviews and deploys the validated, model-ready prompt output.',
      },
    ],
    loopLabel: 'If context thin → Ask human 1–3 questions & re-retrieve',
    loopFromIndex: 2,
    loopToIndex: 1,
  },
  'comps-scout': {
    caption: '37-Node Underwriting Pipeline · Statistical Guardrails + Mandatory Human Approval',
    previewBadge: 'Wait + Human Approval',
    nodes: [
      {
        step: 'N01',
        tag: 'AUTO',
        title: '4-Source Pull',
        subtitle: 'Realtor · Zillow · Tax',
        stageRole:
          'Pulls Realtor, Zillow, Redfin, and NY State tax records automatically into structured Google Sheets.',
        guardrail:
          'Eliminates hours of manual multi-tab portal research and ad-hoc spreadsheet copy-pasting.',
        humanBoundary:
          'Automated multi-source intake across four listing and public tax portals.',
      },
      {
        step: 'N02',
        tag: 'AUTO',
        title: 'Guardrail Math',
        subtitle: '3-Comp · ±10% · Q1–Q3',
        stageRole:
          'Applies deterministic underwriting calculations across retrieved comps and tax attributes.',
        guardrail:
          'Enforces 3-comp minimums, ±10% lot-size adjustment caps, and Q1–Q3 median banding (19/19 tests passing; 12.3% → 5.6% error across 142 closed sales).',
        humanBoundary:
          'Deterministic math removes spreadsheet formula drift prior to analyst sign-off.',
      },
      {
        step: 'N03',
        tag: 'GATE',
        title: 'Wait + Approval',
        subtitle: 'Human-in-the-Loop',
        isHumanOrGate: true,
        stageRole:
          'Halts the 37-node workflow at a mandatory Wait + human approval checkpoint before external dispatch.',
        guardrail:
          'Hard stop ensures high-stakes valuations and atypical parcels are never sent blindly.',
        humanBoundary:
          'Human analyst evaluates flagged edge cases, neighborhood nuance, and final pricing calls.',
      },
      {
        step: 'N04',
        tag: 'AUTO',
        title: 'Google Sheets',
        subtitle: 'Final Underwriting',
        stageRole:
          'Publishes approved underwriting figures into clean, auditable Google Sheets tables.',
        guardrail:
          'Executes downstream release only after explicit Wait + Human Approval clears.',
        humanBoundary:
          'Team owns the final verified underwriting sheet ready for acquisition decisions.',
      },
    ],
    loopLabel: 'Edge case flagged → Analyst reviews & adjusts before release',
    loopFromIndex: 2,
    loopToIndex: 2,
  },
  scraper101: {
    caption: '37-Node Async Data Pipeline · Polling Webhooks + Detail Enrichment + USPS Dedup',
    previewBadge: 'Async Polling + USPS Dedup',
    nodes: [
      {
        step: 'N01',
        tag: 'AUTO',
        title: 'React / TS UI',
        subtitle: 'Async Job + Polling',
        stageRole:
          'Self-serve React + TypeScript search portal allowing team members to launch commercial listing runs.',
        guardrail:
          'Uses async job dispatch and polling webhooks so long-running scrapes never block or time out.',
        humanBoundary:
          'Team members configure searches and monitor live progress without engineering intervention.',
      },
      {
        step: 'N02',
        tag: 'AUTO',
        title: 'Parallel Apify',
        subtitle: 'n8n Data Tables',
        stageRole:
          'Coordinates parallel Apify actors via n8n Data Tables inside a 37-node async backend pipeline.',
        guardrail:
          'Replaces brittle synchronous scrapes and tracks concurrent extraction state reliably.',
        humanBoundary:
          'Automated background orchestration eliminates hours of repetitive manual portal browsing.',
      },
      {
        step: 'N03',
        tag: 'AUTO',
        title: 'Detail + Regex',
        subtitle: 'No Dropped Deals',
        stageRole:
          'Enriches full listing detail pages and runs regex description parsing before filtering criteria apply.',
        guardrail:
          'Solves the blind spot where incomplete raw search cards cause naive filters to silently drop valid commercial deals.',
        humanBoundary:
          'Automated enrichment preserves qualified deals hidden inside unstructured listing descriptions.',
      },
      {
        step: 'N04',
        tag: 'DEDUP',
        title: 'USPS → Sheets',
        subtitle: 'Human Deal Review',
        isHumanOrGate: true,
        stageRole:
          'Deduplicates listings via USPS address matching and exports clean deal spreadsheets to Google Sheets.',
        guardrail:
          'Removes duplicate multi-listing noise automatically prior to analyst review.',
        humanBoundary:
          'Team members review clean, enriched, deduplicated spreadsheets to qualify and pursue deals.',
      },
    ],
    loopLabel: 'Status polled asynchronously via webhooks until enrichment completes',
    loopFromIndex: 2,
    loopToIndex: 0,
  },
  'crm-ops': {
    caption: 'Connected Ops Suite · Deduplicated GHL Webhooks + Frappe Reporting + Human Sales',
    previewBadge: 'Deduplicated Hooks + Human Sales',
    nodes: [
      {
        step: 'N01',
        tag: 'AUTO',
        title: 'Lead & Ticket',
        subtitle: 'Outscraper · Hooks',
        stageRole:
          'Connects Outscraper prospecting pipelines and internal operational ticket intake into one flow.',
        guardrail:
          'Eliminates manual lead entry and ad-hoc ticket chasing across disconnected tools.',
        humanBoundary:
          'Automated intake normalizes incoming records before they reach CRM or helpdesk stages.',
      },
      {
        step: 'N02',
        tag: 'DEDUP',
        title: 'GHL Dedup Sync',
        subtitle: 'Zero Duplicates',
        stageRole:
          'Hardens GoHighLevel (GHL) webhook integrations with deterministic duplicate prevention.',
        guardrail:
          'Verified for webhook idempotency under duplicate events so CRM lead pipelines stay clean.',
        humanBoundary:
          'Automated deduplication removes manual CRM cleanup from daily sales administration.',
      },
      {
        step: 'N03',
        tag: 'AUTO',
        title: 'Frappe & Alerts',
        subtitle: 'Daily Ops · Showings',
        stageRole:
          'Drives Frappe Helpdesk & Insights daily executive reporting plus meeting vs. showing reminder routing.',
        guardrail:
          'Replaces fragmented daily status chasing with scheduled executive digests and accurate client reminders.',
        humanBoundary:
          'Leadership receives trustworthy daily visibility without manual status follow-ups.',
      },
      {
        step: 'N04',
        tag: 'HUMAN',
        title: 'Human Team',
        subtitle: 'Client Conversations',
        isHumanOrGate: true,
        stageRole:
          'Clean operational handoff to sales and client-service operators for live relationship work.',
        guardrail:
          'Automation stays confined to administrative plumbing—never auto-piloting sensitive client relationships.',
        humanBoundary:
          'Client conversations, negotiations, and high-trust relationship management remain 100% human-led.',
      },
    ],
    loopLabel: 'Meeting vs. Showing branch logic triggers automated reminders',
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

  // Compact Dark-Ink Preview for Flagship Spread on SystemsSection
  if (compactPreview) {
    return (
      <div className="rounded-xl border border-white/[0.10] bg-[#0C0E12] p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
          <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#A1A7B3] uppercase">
            Live Architecture Schematic
          </span>
          <span className="font-mono text-[10px] font-medium text-[#E6482E]">
            {spec.previewBadge}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {spec.nodes.map((node) => {
            const isGate = Boolean(node.isHumanOrGate);
            return (
              <div
                key={`preview-${node.step}`}
                className={`rounded-lg border p-3 ${
                  isGate
                    ? 'border-[#E6482E] bg-[#E6482E]/12'
                    : 'border-white/[0.10] bg-[#14171E]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[9px] text-[#A1A7B3] swiss-tabular">
                    {node.step}
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[8px] font-semibold uppercase ${
                      isGate
                        ? 'bg-[#E6482E] text-white'
                        : 'bg-white/10 text-[#F5F4F0]'
                    }`}
                  >
                    {node.tag}
                  </span>
                </div>
                <p className="mt-2 truncate text-xs font-bold text-[#F5F4F0]">
                  {node.title}
                </p>
                <p className="mt-0.5 truncate font-mono text-[9.5px] text-[#A1A7B3]">
                  {node.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {spec.loopLabel && (
          <p className="mt-3.5 border-t border-white/[0.08] pt-3 font-mono text-[10px] leading-relaxed text-[#E6482E]">
            ↳ {spec.loopLabel}
          </p>
        )}
      </div>
    );
  }

  // Desktop horizontal SVG geometry (viewBox: 640 x 186)
  const boxW = 140;
  const boxH = 86;
  const gapX = 20;
  const startX = 10;
  const startY = 34;

  return (
    <div className="rounded-2xl border border-white/[0.10] bg-[#14171E] p-4 sm:p-6">
      {/* Header + Interactive Node Stepper Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
        <div>
          <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#F5F4F0] uppercase">
            Interactive Architecture Flow
          </span>
          {interactive && (
            <p className="mt-0.5 font-mono text-[10px] text-[#A1A7B3]">
              Click any node (N01–N04) to inspect rules &amp; human control boundaries
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 font-mono text-[10px] text-[#A1A7B3]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 border border-white/30 bg-[#1A1E27]" />
            Automated
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 border border-[#E6482E] bg-[#E6482E]/25" />
            Human / Gate
          </span>
        </div>
      </div>

      {/* Desktop & Tablet Horizontal Interactive SVG (sm+) */}
      <div className="mt-4 hidden sm:block">
        <svg
          viewBox="0 0 640 184"
          className="h-auto w-full select-none"
          role="img"
          aria-label={spec.caption}
        >
          <defs>
            <marker
              id={`arrow-silver-${diagramId}`}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#64748B" />
            </marker>
            <marker
              id={`arrow-vermilion-dark-${diagramId}`}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#E6482E" />
            </marker>
          </defs>

          {/* Subtle Swiss baseline */}
          <line
            x1="10"
            y1="16"
            x2="630"
            y2="16"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />

          {spec.nodes.map((node, index) => {
            const x = startX + index * (boxW + gapX);
            const y = startY;
            const isGate = Boolean(node.isHumanOrGate);
            const isSelected = interactive && index === selectedIndex;
            const isUpstream = interactive && index < selectedIndex;

            const strokeColor = isSelected
              ? '#E6482E'
              : isGate
                ? 'rgba(230, 72, 46, 0.72)'
                : isUpstream
                  ? 'rgba(245, 244, 240, 0.4)'
                  : 'rgba(255, 255, 255, 0.16)';

            const fillColor = isSelected
              ? isGate
                ? 'rgba(230, 72, 46, 0.18)'
                : '#1F2430'
              : isGate
                ? 'rgba(230, 72, 46, 0.08)'
                : '#0C0E12';

            const tagBg = isGate || isSelected ? '#E6482E' : '#262C3A';
            const wireLit = interactive && index < selectedIndex;

            return (
              <g key={node.step}>
                {/* Stage index above node */}
                <text
                  x={x}
                  y={12}
                  fill={isSelected ? '#E6482E' : '#A1A7B3'}
                  fontSize="9"
                  fontWeight={isSelected ? '600' : '400'}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.step}
                </text>

                {/* Interactive Clickable Node Box */}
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
                  className={interactive ? 'cursor-pointer focus:outline-none' : undefined}
                >
                  {/* Selection halo */}
                  {isSelected && (
                    <rect
                      x={x - 3}
                      y={y - 3}
                      width={boxW + 6}
                      height={boxH + 6}
                      rx={10}
                      fill="none"
                      stroke="rgba(230, 72, 46, 0.35)"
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
                    strokeWidth={isSelected ? 1.8 : isGate ? 1.4 : 1}
                  />

                  {/* Top tag strip inside node */}
                  <rect x={x + 10} y={y + 10} width={44} height={16} rx={3} fill={tagBg} />
                  <text
                    x={x + 32}
                    y={y + 21}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="8.5"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.tag}
                  </text>

                  {/* Active dot indicator */}
                  {isSelected && (
                    <circle cx={x + boxW - 14} cy={y + 18} r={3.5} fill="#E6482E" />
                  )}

                  {/* Node title */}
                  <text
                    x={x + 10}
                    y={y + 49}
                    fill="#F5F4F0"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {node.title}
                  </text>

                  {/* Node subtitle */}
                  <text
                    x={x + 10}
                    y={y + 68}
                    fill="#A1A7B3"
                    fontSize="9.2"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.subtitle}
                  </text>
                </g>

                {/* Horizontal connector arrow to next node (illuminated in Signal Vermilion upstream) */}
                {index < spec.nodes.length - 1 && (
                  <line
                    x1={x + boxW}
                    y1={y + boxH / 2}
                    x2={x + boxW + gapX - 2}
                    y2={y + boxH / 2}
                    stroke={wireLit ? '#E6482E' : 'rgba(161, 167, 179, 0.45)'}
                    strokeWidth={wireLit ? '1.8' : '1.2'}
                    markerEnd={
                      wireLit
                        ? `url(#arrow-vermilion-dark-${diagramId})`
                        : `url(#arrow-silver-${diagramId})`
                    }
                  />
                )}
              </g>
            );
          })}

          {/* Feedback / Guardrail Loop Footer Path */}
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
                    stroke="#E6482E"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                    markerEnd={`url(#arrow-vermilion-dark-${diagramId})`}
                  />
                ) : (
                  <line
                    x1={startX + spec.loopFromIndex * (boxW + gapX) + boxW / 2}
                    y1={startY + boxH}
                    x2={startX + spec.loopFromIndex * (boxW + gapX) + boxW / 2}
                    y2={148}
                    stroke="#E6482E"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                  />
                )}
                <text
                  x="320"
                  y="170"
                  textAnchor="middle"
                  fill="#F07B67"
                  fontSize="10"
                  fontWeight="500"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {spec.loopLabel}
                </text>
              </g>
            )}
        </svg>
      </div>

      {/* Mobile Interactive Vertical Node Stepper (< 640px — >= 48px touch targets, zero tiny text) */}
      <div className="mt-4 space-y-2.5 sm:hidden">
        {spec.nodes.map((node, index) => {
          const isGate = Boolean(node.isHumanOrGate);
          const isSelected = interactive && index === selectedIndex;

          return (
            <div key={`mobile-step-${node.step}`} className="relative">
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-pressed={isSelected}
                className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#E6482E] bg-[#E6482E]/14'
                    : isGate
                      ? 'border-[#E6482E]/45 bg-[#E6482E]/6'
                      : 'border-white/[0.10] bg-[#0C0E12]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[10px] font-semibold swiss-tabular ${
                        isSelected ? 'text-[#E6482E]' : 'text-[#A1A7B3]'
                      }`}
                    >
                      {node.step}
                    </span>
                    <span className="truncate text-sm font-bold text-[#F5F4F0]">
                      {node.title}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-[#A1A7B3]">
                    {node.subtitle}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded px-2 py-0.5 font-mono text-[9px] font-semibold uppercase ${
                    isGate || isSelected
                      ? 'bg-[#E6482E] text-white'
                      : 'bg-white/10 text-[#F5F4F0]'
                  }`}
                >
                  {node.tag}
                </span>
              </button>

              {index < spec.nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`mx-auto h-2.5 w-[2px] ${
                    index < selectedIndex ? 'bg-[#E6482E]' : 'bg-white/15'
                  }`}
                />
              )}
            </div>
          );
        })}

        {spec.loopLabel && (
          <p className="pt-1 font-mono text-[10.5px] leading-relaxed text-[#F07B67]">
            ↳ {spec.loopLabel}
          </p>
        )}
      </div>

      {/* Live Selected Node Inspector Panel */}
      {interactive && activeNode && (
        <div className="mt-5 rounded-xl border border-white/[0.10] bg-[#0C0E12] p-4 sm:p-5">
          {/* Quick step selector bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center rounded bg-[#E6482E] px-2 py-0.5 font-mono text-[10px] font-semibold text-white swiss-tabular">
                {activeNode.step}
              </span>
              <span className="text-sm font-bold text-[#F5F4F0]">
                {activeNode.title}
              </span>
              <span className="hidden font-mono text-[11px] text-[#A1A7B3] sm:inline">
                · {activeNode.subtitle}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {spec.nodes.map((node, idx) => (
                <button
                  key={`pill-${node.step}`}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`inline-flex h-7 items-center justify-center rounded-md px-2 font-mono text-[10px] font-semibold transition-colors swiss-tabular cursor-pointer ${
                    idx === selectedIndex
                      ? 'bg-[#E6482E] text-white'
                      : 'bg-white/[0.06] text-[#A1A7B3] hover:bg-white/12 hover:text-[#F5F4F0]'
                  }`}
                >
                  {node.step}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Part Verified Node Specification */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#A1A7B3] uppercase">
                <Cpu className="h-3.5 w-3.5 text-[#A1A7B3]" aria-hidden="true" />
                <span>Stage Role</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F5F4F0]">
                {activeNode.stageRole}
              </p>
            </div>

            <div className="border-t border-white/[0.07] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#A1A7B3] uppercase">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>Guardrail</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F5F4F0]">
                {activeNode.guardrail}
              </p>
            </div>

            <div className="border-t border-white/[0.07] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#E6482E] uppercase">
                <ShieldAlert className="h-3.5 w-3.5 text-[#E6482E]" aria-hidden="true" />
                <span>Human Boundary</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F5F4F0]">
                {activeNode.humanBoundary}
              </p>
            </div>
          </div>
        </div>
      )}

      <p className="mt-4 border-t border-white/[0.08] pt-3 font-mono text-[11px] leading-relaxed text-[#A1A7B3]">
        {spec.caption}
      </p>
    </div>
  );
}
