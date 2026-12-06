import { useRef, useState } from 'react';
import { Check, Cpu, Scissors, ShieldCheck } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface DecisionBranch {
  id: 'cut' | 'human' | 'automate';
  index: string;
  tag: string;
  headline: string;
  body: string;
  example: string;
  metricTag: string;
  accent: string;
}

const BRANCHES: DecisionBranch[] = [
  {
    id: 'cut',
    index: '01',
    tag: 'ELIMINATE FIRST',
    headline: 'Cut the work that only exists because tools do not talk.',
    body: 'Before writing a single line of code, we strip out duplicate entry, manual status chasing, and redundant spreadsheets. Automating waste just produces noise faster.',
    example:
      'Removed manual CRM lead cleanup and daily status chasing before touching a single webhook.',
    metricTag: 'WASTE REMOVED',
    accent: '#F3F2EE',
  },
  {
    id: 'human',
    index: '02',
    tag: 'PROTECT HUMAN JUDGMENT',
    headline: 'Keep people in charge of every call that carries real risk.',
    body: 'Pricing, client trust, and edge cases never run on blind autopilot. High-stakes steps pause at explicit human approval gates or clarification loops so bad data never ships.',
    example:
      'Mandatory analyst sign-off on property underwriting; AI pauses to ask 1–3 questions instead of guessing.',
    metricTag: 'HUMAN GATE LOCKED',
    accent: '#FF4F2B',
  },
  {
    id: 'automate',
    index: '03',
    tag: 'AUTOMATE WHAT PAYS',
    headline: 'Engineer repeatable work with strict guardrails and tests.',
    body: 'Only once a step is clean, frequent, and worth maintaining do we automate it—backed by deterministic math caps, deduplication, automated test checks, and full client ownership.',
    example:
      '142-sale underwriting benchmark (12.3% → 5.6% error), 19/19 tests, 18/18 AI policy checks.',
    metricTag: 'VERIFIED IN PROD',
    accent: '#22C55E',
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function ScrollDiagnosticEngine() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  // Drive 3 SVG branches sequentially as user scrolls through the pinned viewport
  const branch1Draw = useTransform(smoothProgress, [0.02, 0.3], [0, 1]);
  const branch2Draw = useTransform(smoothProgress, [0.34, 0.62], [0, 1]);
  const branch3Draw = useTransform(smoothProgress, [0.66, 0.94], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    setActiveIdx((prev) => (prev === next ? prev : next));
  });

  const active = BRANCHES[activeIdx] ?? BRANCHES[0];

  const handleSelectBranch = (idx: number) => {
    setActiveIdx(idx);
    const el = containerRef.current;
    if (!el || window.innerWidth < 1024) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetFrac = idx === 0 ? 0.14 : idx === 1 ? 0.5 : 0.88;
    window.scrollTo({
      top: sectionTop + scrollable * targetFrac,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const BranchIcon =
    active.id === 'cut'
      ? Scissors
      : active.id === 'human'
        ? ShieldCheck
        : Cpu;

  return (
    <section
      ref={containerRef}
      id="diagnose"
      className="relative px-5 py-20 sm:px-8 lg:min-h-[250vh] lg:py-0"
    >
      {/* Sticky Full-Viewport Stage on Desktop (Apple-style scroll-with-content) */}
      <div className="mx-auto max-w-[1240px] lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-24">
        {/* Header Bar */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#FF4F2B] uppercase">
              NODE 01 · DIAGNOSTIC FILTER
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#F3F2EE] sm:text-4xl">
              How I decide what gets built.
            </h2>
          </div>

          {/* Interactive Step Selector */}
          <div
            role="tablist"
            aria-label="Diagnostic filter stages"
            className="flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0C0E13] p-1"
          >
            {BRANCHES.map((b, idx) => {
              const isSelected = idx === activeIdx;
              const isDone = idx < activeIdx;
              return (
                <button
                  key={b.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectBranch(idx)}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.08em] uppercase transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#F3F2EE] text-[#06070A]'
                      : isDone
                        ? 'text-[#22C55E] hover:text-[#F3F2EE]'
                        : 'text-[#8A909E] hover:text-[#F3F2EE]'
                  }`}
                >
                  {isDone ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <span className="swiss-tabular">{b.index}</span>
                  )}
                  <span className="hidden sm:inline">{b.id}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Scroll-Driven Canvas */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Morphing Editorial Copy synced with scroll */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-[#0C0E13] px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase">
                  <BranchIcon
                    className="h-3.5 w-3.5"
                    style={{ color: active.accent }}
                    aria-hidden="true"
                  />
                  <span style={{ color: active.accent }}>
                    {active.index} · {active.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F3F2EE] sm:text-4xl">
                  {active.headline}
                </h3>

                <p className="mt-5 text-base leading-[1.75] text-[#8A909E]">
                  {active.body}
                </p>

                <div className="mt-7 rounded-2xl border border-white/[0.08] bg-[#0C0E13] p-5">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-[#8A909E] uppercase">
                    In Practice
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F3F2EE]/90">
                    {active.example}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Live Scroll-Drawn Branching Workflow Graph */}
          <div className="rounded-3xl border border-white/[0.08] bg-[#0C0E13]/90 p-6 sm:p-8 lg:col-span-6">
            <div className="mb-5 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-[#8A909E] uppercase">
              <span>LIVE DECISION ROUTER</span>
              <span className="swiss-tabular text-[#F3F2EE]">
                BRANCH 0{activeIdx + 1} / 03
              </span>
            </div>

            <div className="relative">
              {/* Desktop SVG Branching Circuit */}
              <svg
                viewBox="0 0 520 300"
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Live decision workflow routing an operational bottleneck into Eliminate, Keep Human, and Automate branches"
              >
                {/* Incoming Input Node */}
                <rect
                  x="8"
                  y="118"
                  width="124"
                  height="64"
                  rx="14"
                  fill="#12151D"
                  stroke="rgba(243,242,238,0.22)"
                  strokeWidth="1.5"
                />
                <text
                  x="70"
                  y="144"
                  textAnchor="middle"
                  fill="#8A909E"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="1.2"
                >
                  INCOMING
                </text>
                <text
                  x="70"
                  y="163"
                  textAnchor="middle"
                  fill="#F3F2EE"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Bottleneck
                </text>

                {/* Base Dashed Tracks */}
                <path
                  d="M 132 150 C 190 150, 200 50, 268 50"
                  fill="none"
                  stroke="rgba(243,242,238,0.12)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 132 150 L 268 150"
                  fill="none"
                  stroke="rgba(243,242,238,0.12)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 132 150 C 190 150, 200 250, 268 250"
                  fill="none"
                  stroke="rgba(243,242,238,0.12)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Animated Scroll-Drawn Signal Paths */}
                <motion.path
                  d="M 132 150 C 190 150, 200 50, 268 50"
                  fill="none"
                  stroke="#F3F2EE"
                  strokeWidth="2.2"
                  style={prefersReduced ? undefined : { pathLength: branch1Draw }}
                />
                <motion.path
                  d="M 132 150 L 268 150"
                  fill="none"
                  stroke="#FF4F2B"
                  strokeWidth="2.2"
                  style={prefersReduced ? undefined : { pathLength: branch2Draw }}
                />
                <motion.path
                  d="M 132 150 C 190 150, 200 250, 268 250"
                  fill="none"
                  stroke="#22C55E"
                  strokeWidth="2.2"
                  style={prefersReduced ? undefined : { pathLength: branch3Draw }}
                />

                {/* 3 Output Branch Nodes */}
                {[
                  { y: 18, idx: 0, title: '01 · Eliminate', sub: 'Cut waste first', color: '#F3F2EE' },
                  { y: 118, idx: 1, title: '02 · Keep Human', sub: 'Approval & trust gates', color: '#FF4F2B' },
                  { y: 218, idx: 2, title: '03 · Automate', sub: 'Tested & client-owned', color: '#22C55E' },
                ].map((node) => {
                  const isActiveNode = activeIdx === node.idx;
                  const isCompletedNode = activeIdx > node.idx;
                  return (
                    <g
                      key={node.title}
                      onClick={() => handleSelectBranch(node.idx)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="268"
                        y={node.y}
                        width="240"
                        height="64"
                        rx="14"
                        fill={isActiveNode ? '#161A24' : '#0F1218'}
                        stroke={
                          isActiveNode
                            ? node.color
                            : isCompletedNode
                              ? 'rgba(34,197,94,0.45)'
                              : 'rgba(243,242,238,0.12)'
                        }
                        strokeWidth={isActiveNode ? '2' : '1.2'}
                      />
                      <circle
                        cx="290"
                        cy={node.y + 32}
                        r="5"
                        fill={
                          isActiveNode
                            ? node.color
                            : isCompletedNode
                              ? '#22C55E'
                              : 'rgba(243,242,238,0.22)'
                        }
                      />
                      <text
                        x="306"
                        y={node.y + 28}
                        fill="#F3F2EE"
                        fontSize="13"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {node.title}
                      </text>
                      <text
                        x="306"
                        y={node.y + 46}
                        fill="#8A909E"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.sub}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <p className="mt-4 font-mono text-[10px] tracking-[0.08em] text-[#8A909E] uppercase">
              Scroll to advance branches or click any node to inspect
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
