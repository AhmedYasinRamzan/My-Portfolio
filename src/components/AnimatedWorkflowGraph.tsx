import { motion, useReducedMotion } from 'motion/react';

export interface WorkflowNodeSpec {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  stageThreshold: number; // 0..1 progress threshold when node ignites
  cx: number;
  cy: number;
  role: string;
  proof: string;
  isAiCore?: boolean;
}

export const WORKFLOW_GRAPH_NODES: WorkflowNodeSpec[] = [
  {
    id: 'ops-audit',
    code: '01',
    label: 'Ops Audit',
    shortLabel: 'Ops Audit',
    stageThreshold: 0.06,
    cx: 92,
    cy: 210,
    role: 'Map inputs, handoffs, and real bottlenecks before touching any tool.',
    proof: 'Emlak Realty ops diagnostics',
  },
  {
    id: 'data-intake',
    code: '02',
    label: 'Data Intake',
    shortLabel: 'Data Intake',
    stageThreshold: 0.24,
    cx: 248,
    cy: 210,
    role: 'Collect, parse, and normalize multi-source records without manual copy-paste.',
    proof: 'CRE Data Platform · Comps Scout',
  },
  {
    id: 'logic-ai-core',
    code: '03',
    label: 'Logic & AI Core',
    shortLabel: 'Logic & AI',
    stageThreshold: 0.42,
    cx: 404,
    cy: 210,
    role: 'Apply deterministic math guardrails, policy-backed RAG, and schema validation.',
    proof: '12.3% → 5.6% benchmark · 18/18 E2E',
    isAiCore: true,
  },
  {
    id: 'human-gate',
    code: '04',
    label: 'Human Gate',
    shortLabel: 'Human Gate',
    stageThreshold: 0.58,
    cx: 560,
    cy: 210,
    role: 'Pause for explicit approval or clarifying questions whenever risk is high.',
    proof: 'Wait + Approval · needs_info gate',
  },
  {
    id: 'workflow-crm',
    code: '05',
    label: 'Workflow & CRM',
    shortLabel: 'CRM & Flows',
    stageThreshold: 0.74,
    cx: 726,
    cy: 112,
    role: 'Orchestrate idempotent n8n pipelines, GoHighLevel sync, and targeted reminders.',
    proof: 'CRM & Internal Ops Suite',
  },
  {
    id: 'custom-software',
    code: '06',
    label: 'Custom Software',
    shortLabel: 'Software',
    stageThreshold: 0.74,
    cx: 726,
    cy: 308,
    role: 'Build React/TypeScript portals and backend logic where connectors stop.',
    proof: 'CRE Self-Serve Portal',
  },
  {
    id: 'verified-system',
    code: '07',
    label: 'Verified System',
    shortLabel: 'Verified',
    stageThreshold: 0.92,
    cx: 884,
    cy: 210,
    role: 'Deliver tested, inspectable systems verified on real data with zero lock-in.',
    proof: '19/19 & 18/18 automated checks',
  },
];

const EDGES: Array<{
  id: string;
  d: string;
  startAt: number;
  endAt: number;
}> = [
  { id: 'e1', d: 'M 134 210 L 206 210', startAt: 0.08, endAt: 0.24 },
  { id: 'e2', d: 'M 290 210 L 362 210', startAt: 0.26, endAt: 0.42 },
  { id: 'e3', d: 'M 446 210 L 518 210', startAt: 0.44, endAt: 0.58 },
  {
    id: 'e4-top',
    d: 'M 602 210 C 642 210, 644 112, 684 112',
    startAt: 0.6,
    endAt: 0.74,
  },
  {
    id: 'e4-bot',
    d: 'M 602 210 C 642 210, 644 308, 684 308',
    startAt: 0.6,
    endAt: 0.74,
  },
  {
    id: 'e5-top',
    d: 'M 768 112 C 808 112, 810 210, 842 210',
    startAt: 0.76,
    endAt: 0.92,
  },
  {
    id: 'e5-bot',
    d: 'M 768 308 C 808 308, 810 210, 842 210',
    startAt: 0.76,
    endAt: 0.92,
  },
];

interface AnimatedWorkflowGraphProps {
  mode: 'preloader' | 'interactive';
  /** Continuous 0..1 progress in preloader mode */
  progress?: number;
  selectedNodeId?: string;
  onSelectNode?: (node: WorkflowNodeSpec) => void;
  className?: string;
}

export function WorkflowNodeGlyph({
  id,
  isActive,
}: {
  id: string;
  isActive: boolean;
}) {
  const stroke = isActive ? '#F5F3EE' : '#949AA6';
  const accent = isActive ? '#FF6A33' : '#949AA6';

  switch (id) {
    case 'ops-audit':
      return (
        <g stroke={stroke} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="-10" r="4.5" />
          <circle cx="-9.5" cy="7.5" r="4.5" />
          <circle cx="9.5" cy="7.5" r="4.5" />
          <path d="M -2.5 -6 L -7 3.5" />
          <path d="M 2.5 -6 L 7 3.5" />
          <path d="M -4.8 7.5 L 4.8 7.5" />
        </g>
      );
    case 'data-intake':
      return (
        <g stroke={stroke} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M -9 -11 C -13 -11, -13 -6, -13 -3 C -13 -1, -15 0, -16.5 0 C -15 0, -13 1, -13 3 C -13 6, -13 11, -9 11" />
          <path d="M 9 -11 C 13 -11, 13 -6, 13 -3 C 13 -1, 15 0, 16.5 0 C 15 0, 13 1, 13 3 C 13 6, 13 11, 9 11" />
          <circle cx="-5.5" cy="0" r="1.4" fill={stroke} stroke="none" />
          <circle cx="0" cy="0" r="1.4" fill={accent} stroke="none" />
          <circle cx="5.5" cy="0" r="1.4" fill={stroke} stroke="none" />
        </g>
      );
    case 'logic-ai-core':
      return (
        <g stroke={stroke} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-10.5" y="-10.5" width="21" height="21" rx="3.5" />
          <path d="M -5 -15 V -10.5 M 0 -15 V -10.5 M 5 -15 V -10.5" />
          <path d="M -5 10.5 V 15 M 0 10.5 V 15 M 5 10.5 V 15" />
          <path d="M -15 -5 H -10.5 M -15 0 H -10.5 M -15 5 H -10.5" />
          <path d="M 10.5 -5 H 15 M 10.5 0 H 15 M 10.5 5 H 15" />
          <path d="M 1.5 -6 L -4 1 H 0.5 L -1.5 6 L 4 -1 H -0.5 Z" fill={accent} stroke="none" />
        </g>
      );
    case 'human-gate':
      return (
        <g stroke={stroke} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M -14 0 H -3 C 2 0, 3 -8, 10 -8 H 13" />
          <path d="M -3 0 C 2 0, 3 8, 10 8 H 13" />
          <path d="M 9.5 -11.5 L 13.5 -8 L 9.5 -4.5" />
          <path d="M 9.5 4.5 L 13.5 8 L 9.5 11.5" />
        </g>
      );
    case 'workflow-crm':
      return (
        <g stroke={stroke} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="-6" cy="-9" rx="7.5" ry="3.2" />
          <path d="M -13.5 -9 V 5 C -13.5 6.8, -10 8.2, -6 8.2 C -4 8.2, -2.2 7.9, -1 7.4" />
          <path d="M -13.5 -2 C -13.5 -0.3, -10 1, -6 1" />
          <rect x="0.5" y="-1" width="14" height="12" rx="2" fill="#0B0D11" />
          <circle cx="5.2" cy="4" r="1.8" />
          <path d="M 9.5 3.5 H 12.2 M 9.5 6.8 H 12.2" />
        </g>
      );
    case 'custom-software':
      return (
        <g stroke={stroke} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-13.5" y="-10" width="27" height="20" rx="3" />
          <path d="M -13.5 -4 H 13.5" />
          <path d="M -6.5 2 L -9.5 4.5 L -6.5 7" />
          <path d="M 6.5 2 L 9.5 4.5 L 6.5 7" />
          <path d="M 1.5 1.2 L -1.5 7.8" stroke={accent} />
        </g>
      );
    case 'verified-system':
    default:
      return (
        <g stroke={accent} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="12.5" />
          <path d="M -5.5 0.5 L -1.5 4.5 L 6.5 -4" />
        </g>
      );
  }
}

export function AnimatedWorkflowGraph({
  mode,
  progress = 1,
  selectedNodeId,
  onSelectNode,
  className = '',
}: AnimatedWorkflowGraphProps) {
  const prefersReduced = useReducedMotion();
  const effectiveProgress = mode === 'interactive' || prefersReduced ? 1 : progress;

  return (
    <div className={className}>
      {/* Desktop / Tablet Horizontal Animated SVG (sm+ in interactive mode, always in preloader) */}
      <div className={mode === 'interactive' ? 'hidden sm:block' : 'block'}>
        <svg
          viewBox="0 0 976 392"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Engineering workflow: Ops Audit to Data Intake to Logic and AI Core to Human Gate splitting into Workflow and CRM and Custom Software then converging at Verified System"
        >
          <defs>
            <radialGradient id="ai-ember-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF6A33" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#E85D2A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#E85D2A" stopOpacity="0" />
            </radialGradient>

            <pattern
              id="ember-halftone"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="3" cy="3" r="1.05" fill="#E85D2A" fillOpacity="0.45" />
            </pattern>

            <marker
              id="wf-arrow-muted"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path
                d="M 1 1.5 L 8.5 5 L 1 8.5"
                fill="none"
                stroke="rgba(148,154,166,0.4)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>

            <marker
              id="wf-arrow-ember"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path
                d="M 1 1.5 L 8.5 5 L 1 8.5"
                fill="none"
                stroke="#FF6A33"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {/* Connector Edges */}
          {EDGES.map((edge) => {
            const edgeFill = Math.max(
              0,
              Math.min(1, (effectiveProgress - edge.startAt) / (edge.endAt - edge.startAt))
            );
            const isLit = edgeFill > 0.02;

            return (
              <g key={edge.id}>
                <path
                  d={edge.d}
                  fill="none"
                  stroke="rgba(148, 154, 166, 0.22)"
                  strokeWidth="2.2"
                  markerEnd="url(#wf-arrow-muted)"
                />

                {isLit && (
                  <path
                    d={edge.d}
                    fill="none"
                    stroke="#E85D2A"
                    strokeWidth="2.3"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={1 - edgeFill}
                    markerEnd={edgeFill >= 0.92 ? 'url(#wf-arrow-ember)' : undefined}
                  />
                )}

                {/* Continuous GPU-only CSS automated signal pulse in interactive mode */}
                {mode === 'interactive' && !prefersReduced && (
                  <path
                    d={edge.d}
                    fill="none"
                    stroke="#FF9E70"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    className="workflow-signal-dash"
                    opacity="0.85"
                  />
                )}
              </g>
            );
          })}

          {/* 7 Renamed Engineering Workflow Nodes */}
          {WORKFLOW_GRAPH_NODES.map((node) => {
            const isDone = effectiveProgress >= node.stageThreshold;
            const isSelected = selectedNodeId === node.id;
            const isInteractive = mode === 'interactive' && Boolean(onSelectNode);

            return (
              <g
                key={node.id}
                transform={`translate(${node.cx}, ${node.cy})`}
                role={isInteractive ? 'button' : undefined}
                tabIndex={isInteractive ? 0 : undefined}
                aria-label={`${node.code} ${node.label}: ${node.role}`}
                aria-pressed={isInteractive ? isSelected : undefined}
                onClick={isInteractive ? () => onSelectNode?.(node) : undefined}
                onKeyDown={
                  isInteractive
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectNode?.(node);
                        }
                      }
                    : undefined
                }
                className={
                  isInteractive
                    ? 'cursor-pointer transition-opacity hover:opacity-100'
                    : undefined
                }
              >
                {node.isAiCore && isDone && (
                  <g className={prefersReduced ? undefined : 'ember-halo-pulse'}>
                    <rect
                      x="-54"
                      y="-54"
                      width="108"
                      height="108"
                      rx="22"
                      fill="url(#ai-ember-halo)"
                    />
                    <rect
                      x="-48"
                      y="-48"
                      width="96"
                      height="96"
                      rx="18"
                      fill="url(#ember-halftone)"
                      opacity="0.7"
                    />
                  </g>
                )}

                {isSelected && (
                  <rect
                    x="-46"
                    y="-46"
                    width="92"
                    height="92"
                    rx="18"
                    fill="none"
                    stroke="#F5F3EE"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                )}

                <motion.g
                  initial={false}
                  animate={{
                    scale: isDone ? 1 : 0.94,
                    opacity: isDone ? 1 : 0.55,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 280,
                    damping: 22,
                  }}
                >
                  <rect
                    x="-40"
                    y="-40"
                    width="80"
                    height="80"
                    rx="14"
                    fill={isDone ? '#0D0F13' : '#0A0B0E'}
                    stroke={
                      isSelected
                        ? '#F5F3EE'
                        : isDone
                          ? '#E85D2A'
                          : 'rgba(148, 154, 166, 0.28)'
                    }
                    strokeWidth={isSelected ? '2.4' : '1.9'}
                  />

                  <line
                    x1="-26"
                    y1="-38.5"
                    x2="26"
                    y2="-38.5"
                    stroke="rgba(255, 255, 255, 0.24)"
                    strokeWidth="1"
                  />

                  {node.id !== 'ops-audit' && (
                    <circle
                      cx="-40"
                      cy="0"
                      r="4.2"
                      fill="#0D0F13"
                      stroke={isDone ? '#E85D2A' : 'rgba(148, 154, 166, 0.35)'}
                      strokeWidth="2"
                    />
                  )}
                  {node.id !== 'verified-system' && (
                    <circle
                      cx="40"
                      cy="0"
                      r="4.2"
                      fill="#0D0F13"
                      stroke={isDone ? '#E85D2A' : 'rgba(148, 154, 166, 0.35)'}
                      strokeWidth="2"
                    />
                  )}

                  {/* Top-right Ember Completion Checkmark */}
                  <motion.g
                    initial={false}
                    animate={{
                      scale: isDone ? 1 : 0.3,
                      opacity: isDone ? 1 : 0,
                    }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    transform="translate(24, -24)"
                  >
                    <circle r="7.5" fill="#E85D2A" />
                    <path
                      d="M -3.2 0.2 L -0.8 2.6 L 3.4 -2.2"
                      fill="none"
                      stroke="#07080A"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.g>

                  <WorkflowNodeGlyph id={node.id} isActive={isDone} />
                </motion.g>

                <text
                  x="0"
                  y="62"
                  textAnchor="middle"
                  fill={isDone || isSelected ? '#F5F3EE' : '#949AA6'}
                  fontSize="13.5"
                  fontWeight={isSelected ? '600' : '500'}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Touch-Friendly 2-Column Node Grid (< 640px in interactive mode — >= 44px targets, zero tiny SVG text) */}
      {mode === 'interactive' && (
        <div className="grid grid-cols-2 gap-2 sm:hidden">
          {WORKFLOW_GRAPH_NODES.map((node) => {
            const isSelected = selectedNodeId === node.id;
            return (
              <button
                key={`mobile-node-${node.id}`}
                type="button"
                onClick={() => onSelectNode?.(node)}
                aria-pressed={isSelected}
                className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                  node.id === 'verified-system' ? 'col-span-2' : ''
                } ${
                  isSelected
                    ? 'border-[#E85D2A] bg-[#E85D2A]/18 text-[#F5F3EE]'
                    : 'border-white/10 bg-[#0D0F13] text-[#D4D1C8]'
                }`}
              >
                <span className="truncate text-xs font-semibold">
                  {node.shortLabel}
                </span>
                <span
                  className={`shrink-0 font-mono text-[10px] tabular-nums-strict ${
                    isSelected ? 'text-[#FF6A33]' : 'text-[#949AA6]'
                  }`}
                >
                  {node.code}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
