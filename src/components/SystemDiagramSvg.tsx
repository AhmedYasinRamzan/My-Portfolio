import type { DiagramId } from '../data/portfolioData';

interface FlowNode {
  step: string;
  tag: 'AUTO' | 'GATE' | 'HUMAN' | 'DEDUP';
  title: string;
  subtitle: string;
  isHumanOrGate?: boolean;
}

interface DiagramSpec {
  caption: string;
  nodes: FlowNode[];
  loopLabel?: string;
  loopFromIndex?: number;
  loopToIndex?: number;
}

const DIAGRAM_SPECS: Record<DiagramId, DiagramSpec> = {
  'prompt-builder': {
    caption: '13-Node n8n RAG Pipeline · Mandatory Retrieval + needs_info Clarification Gate',
    nodes: [
      {
        step: 'N01',
        tag: 'AUTO',
        title: 'Doc Ingest',
        subtitle: 'PDF · CSV · TXT · MD',
      },
      {
        step: 'N02',
        tag: 'AUTO',
        title: 'Vector KB',
        subtitle: 'Mandatory Retrieval',
      },
      {
        step: 'N03',
        tag: 'GATE',
        title: 'needs_info Gate',
        subtitle: '1–3 Clarifying Qs',
        isHumanOrGate: true,
      },
      {
        step: 'N04',
        tag: 'AUTO',
        title: 'Schema Prompt',
        subtitle: 'JSON/XML · Validated',
      },
    ],
    loopLabel: 'If context thin → Ask human 1–3 questions & re-retrieve',
    loopFromIndex: 2,
    loopToIndex: 1,
  },
  'comps-scout': {
    caption: '37-Node Underwriting Pipeline · Statistical Guardrails + Mandatory Human Approval',
    nodes: [
      {
        step: 'N01',
        tag: 'AUTO',
        title: '4-Source Pull',
        subtitle: 'Realtor·Zillow·Redfin·Tax',
      },
      {
        step: 'N02',
        tag: 'AUTO',
        title: 'Guardrail Math',
        subtitle: '3-Comp · ±10% · Q1–Q3',
      },
      {
        step: 'N03',
        tag: 'GATE',
        title: 'Wait + Approval',
        subtitle: 'Human-in-the-Loop',
        isHumanOrGate: true,
      },
      {
        step: 'N04',
        tag: 'AUTO',
        title: 'Google Sheets',
        subtitle: 'Final Underwriting',
      },
    ],
    loopLabel: 'Edge case flagged → Analyst reviews & adjusts before release',
    loopFromIndex: 2,
    loopToIndex: 2,
  },
  scraper101: {
    caption: '37-Node Async Data Pipeline · Polling Webhooks + Detail Enrichment + USPS Dedup',
    nodes: [
      {
        step: 'N01',
        tag: 'AUTO',
        title: 'React / TS UI',
        subtitle: 'Async Job + Polling',
      },
      {
        step: 'N02',
        tag: 'AUTO',
        title: 'Parallel Apify',
        subtitle: 'n8n Data Tables',
      },
      {
        step: 'N03',
        tag: 'AUTO',
        title: 'Detail + Regex',
        subtitle: 'No Dropped Deals',
      },
      {
        step: 'N04',
        tag: 'DEDUP',
        title: 'USPS → Sheets',
        subtitle: 'Human Deal Review',
        isHumanOrGate: true,
      },
    ],
    loopLabel: 'Status polled asynchronously via webhooks until enrichment completes',
    loopFromIndex: 2,
    loopToIndex: 0,
  },
  'crm-ops': {
    caption: 'Connected Ops Suite · Deduplicated GHL Webhooks + Frappe Reporting + Human Sales',
    nodes: [
      {
        step: 'N01',
        tag: 'AUTO',
        title: 'Lead & Ticket',
        subtitle: 'Outscraper · Hooks',
      },
      {
        step: 'N02',
        tag: 'DEDUP',
        title: 'GHL Dedup Sync',
        subtitle: 'Zero Duplicates',
      },
      {
        step: 'N03',
        tag: 'AUTO',
        title: 'Frappe & Alerts',
        subtitle: 'Daily Ops · Showings',
      },
      {
        step: 'N04',
        tag: 'HUMAN',
        title: 'Human Team',
        subtitle: 'Client Conversations',
        isHumanOrGate: true,
      },
    ],
    loopLabel: 'Meeting vs. Showing branch logic triggers automated reminders',
    loopFromIndex: 2,
    loopToIndex: 1,
  },
};

interface SystemDiagramSvgProps {
  diagramId: DiagramId;
}

export function SystemDiagramSvg({ diagramId }: SystemDiagramSvgProps) {
  const spec = DIAGRAM_SPECS[diagramId];

  // Desktop horizontal layout math (viewBox: 640 x 190)
  const boxW = 140;
  const boxH = 84;
  const gapX = 20;
  const startX = 10;
  const startY = 34;

  // Mobile vertical layout math (viewBox: 320 x 430)
  const mBoxW = 280;
  const mBoxH = 74;
  const mGapY = 26;
  const mStartX = 20;
  const mStartY = 16;

  return (
    <div className="border border-[#E5E5E0] bg-[#F8F8F6] p-4 sm:p-5">
      {/* Legend Row */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5E0] pb-2.5">
        <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[#111111] uppercase">
          Architecture Flow
        </span>
        <div className="flex items-center gap-3 font-mono text-[10px] text-[#555555]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 border border-[#111111] bg-white" />
            Automated
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 border border-[#E6482E] bg-[#E6482E]/12" />
            Human / Gate
          </span>
        </div>
      </div>

      {/* Desktop & Tablet Horizontal SVG (sm+) */}
      <div className="hidden sm:block">
        <svg
          viewBox="0 0 640 182"
          className="h-auto w-full"
          role="img"
          aria-label={spec.caption}
        >
          <defs>
            <marker
              id={`arrow-ink-${diagramId}`}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#111111" />
            </marker>
            <marker
              id={`arrow-vermilion-${diagramId}`}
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

          {/* Subtle Swiss baseline ticks */}
          <line x1="10" y1="16" x2="630" y2="16" stroke="#E5E5E0" strokeWidth="1" />

          {spec.nodes.map((node, index) => {
            const x = startX + index * (boxW + gapX);
            const y = startY;
            const isGate = Boolean(node.isHumanOrGate);
            const strokeColor = isGate ? '#E6482E' : '#111111';
            const fillColor = isGate ? '#FFF7F5' : '#FFFFFF';
            const tagBg = isGate ? '#E6482E' : '#111111';

            return (
              <g key={node.step}>
                {/* Stage index above node */}
                <text
                  x={x}
                  y={12}
                  fill="#555555"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.step}
                </text>

                {/* Node box */}
                <rect
                  x={x}
                  y={y}
                  width={boxW}
                  height={boxH}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth={isGate ? 1.5 : 1}
                />

                {/* Top tag strip inside node */}
                <rect x={x + 10} y={y + 10} width={44} height={15} fill={tagBg} />
                <text
                  x={x + 32}
                  y={y + 20.5}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="8.5"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.tag}
                </text>

                {/* Node title */}
                <text
                  x={x + 10}
                  y={y + 47}
                  fill="#111111"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {node.title}
                </text>

                {/* Node subtitle */}
                <text
                  x={x + 10}
                  y={y + 66}
                  fill="#555555"
                  fontSize="9.2"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.subtitle}
                </text>

                {/* Horizontal connector arrow to next node */}
                {index < spec.nodes.length - 1 && (
                  <line
                    x1={x + boxW}
                    y1={y + boxH / 2}
                    x2={x + boxW + gapX - 2}
                    y2={y + boxH / 2}
                    stroke="#111111"
                    strokeWidth="1.2"
                    markerEnd={`url(#arrow-ink-${diagramId})`}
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
                  <>
                    <path
                      d={`M ${
                        startX + spec.loopFromIndex * (boxW + gapX) + boxW / 2
                      } ${startY + boxH} L ${
                        startX + spec.loopFromIndex * (boxW + gapX) + boxW / 2
                      } 146 L ${
                        startX + spec.loopToIndex * (boxW + gapX) + boxW / 2
                      } 146 L ${
                        startX + spec.loopToIndex * (boxW + gapX) + boxW / 2
                      } ${startY + boxH + 4}`}
                      fill="none"
                      stroke="#E6482E"
                      strokeWidth="1.2"
                      strokeDasharray="4 3"
                      markerEnd={`url(#arrow-vermilion-${diagramId})`}
                    />
                  </>
                ) : (
                  <line
                    x1={startX + spec.loopFromIndex * (boxW + gapX) + boxW / 2}
                    y1={startY + boxH}
                    x2={startX + spec.loopFromIndex * (boxW + gapX) + boxW / 2}
                    y2={146}
                    stroke="#E6482E"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                  />
                )}
                <text
                  x="320"
                  y="168"
                  textAnchor="middle"
                  fill="#C6351E"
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

      {/* Mobile Vertical SVG (< 640px) — Full-size legible text, zero tiny shrinking */}
      <div className="block sm:hidden">
        <svg
          viewBox="0 0 320 426"
          className="h-auto w-full"
          role="img"
          aria-label={spec.caption}
        >
          <defs>
            <marker
              id={`m-arrow-ink-${diagramId}`}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#111111" />
            </marker>
          </defs>

          {spec.nodes.map((node, index) => {
            const x = mStartX;
            const y = mStartY + index * (mBoxH + mGapY);
            const isGate = Boolean(node.isHumanOrGate);
            const strokeColor = isGate ? '#E6482E' : '#111111';
            const fillColor = isGate ? '#FFF7F5' : '#FFFFFF';
            const tagBg = isGate ? '#E6482E' : '#111111';

            return (
              <g key={`mobile-${node.step}`}>
                <rect
                  x={x}
                  y={y}
                  width={mBoxW}
                  height={mBoxH}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth={isGate ? 1.5 : 1}
                />

                {/* Step + Tag row */}
                <text
                  x={x + 14}
                  y={y + 22}
                  fill="#555555"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.step}
                </text>

                <rect x={x + mBoxW - 64} y={y + 10} width={50} height={17} fill={tagBg} />
                <text
                  x={x + mBoxW - 39}
                  y={y + 22}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.tag}
                </text>

                {/* Title */}
                <text
                  x={x + 14}
                  y={y + 44}
                  fill="#111111"
                  fontSize="13.5"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {node.title}
                </text>

                {/* Subtitle */}
                <text
                  x={x + 14}
                  y={y + 62}
                  fill="#555555"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.subtitle}
                </text>

                {/* Downward arrow */}
                {index < spec.nodes.length - 1 && (
                  <line
                    x1={x + mBoxW / 2}
                    y1={y + mBoxH}
                    x2={x + mBoxW / 2}
                    y2={y + mBoxH + mGapY - 3}
                    stroke="#111111"
                    strokeWidth="1.4"
                    markerEnd={`url(#m-arrow-ink-${diagramId})`}
                  />
                )}
              </g>
            );
          })}

          {/* Mobile Guardrail Footnote */}
          {spec.loopLabel && (
            <foreignObject x="20" y="394" width="280" height="32">
              <div className="font-mono text-[10px] leading-snug text-[#C6351E]">
                ↳ {spec.loopLabel}
              </div>
            </foreignObject>
          )}
        </svg>
      </div>

      <p className="mt-3 border-t border-[#E5E5E0] pt-2.5 font-mono text-[11px] leading-relaxed text-[#555555]">
        {spec.caption}
      </p>
    </div>
  );
}
