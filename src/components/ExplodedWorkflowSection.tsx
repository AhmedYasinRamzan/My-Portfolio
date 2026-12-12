import { useRef } from 'react';
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { PERSPECTIVE_CONTENT } from '../data/portfolioContent';
import {
  WORKFLOW_GRAPH_NODES,
  WorkflowNodeGlyph,
  type WorkflowNodeSpec,
} from './AnimatedWorkflowGraph';
import { LiquidGlassSurface } from './LiquidGlassSurface';
import { BrandChevronMark } from './RelayNavbar';

/**
 * Target exploded positions (in % offset from stage center) for the 6 surrounding nodes.
 * Center node (03 · Logic & AI Core) remains anchored at (0, 0) and rises forward in Z/scale.
 */
const EXPLODED_LAYOUT: Record<
  string,
  {
    assembledX: number;
    assembledY: number;
    explodedX: number;
    explodedY: number;
    tetherTo: [number, number]; // SVG viewBox 1000x560 endpoint
  }
> = {
  'ops-audit': {
    assembledX: -210,
    assembledY: -45,
    explodedX: -345,
    explodedY: -155,
    tetherTo: [165, 130],
  },
  'data-intake': {
    assembledX: -110,
    assembledY: 45,
    explodedX: -345,
    explodedY: 155,
    tetherTo: [165, 430],
  },
  'logic-ai-core': {
    assembledX: 0,
    assembledY: 0,
    explodedX: 0,
    explodedY: 0,
    tetherTo: [500, 280],
  },
  'human-gate': {
    assembledX: 110,
    assembledY: -45,
    explodedX: 0,
    explodedY: -195,
    tetherTo: [500, 95],
  },
  'workflow-crm': {
    assembledX: 195,
    assembledY: -65,
    explodedX: 345,
    explodedY: -155,
    tetherTo: [835, 130],
  },
  'custom-software': {
    assembledX: 195,
    assembledY: 65,
    explodedX: 345,
    explodedY: 155,
    tetherTo: [835, 430],
  },
  'verified-system': {
    assembledX: 0,
    assembledY: 85,
    explodedX: 0,
    explodedY: 195,
    tetherTo: [500, 465],
  },
};

function ExplodedDesktopNode({
  node,
  progress,
}: {
  node: WorkflowNodeSpec;
  progress: MotionValue<number>;
}) {
  const pos = EXPLODED_LAYOUT[node.id];
  const isCore = Boolean(node.isAiCore);

  const x = useTransform(progress, [0.06, 0.72], [pos.assembledX, pos.explodedX]);
  const y = useTransform(progress, [0.06, 0.72], [pos.assembledY, pos.explodedY]);
  const scale = useTransform(
    progress,
    [0.06, 0.72],
    isCore ? [0.92, 1.06] : [0.76, 1]
  );
  const detailOpacity = useTransform(progress, [0.28, 0.62], [0, 1]);

  return (
    <motion.div
      style={{ x, y, scale }}
      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform ${
        isCore ? 'z-30 w-[290px]' : 'z-20 w-[268px]'
      }`}
    >
      <LiquidGlassSurface
        variant={isCore ? 'strong' : 'card'}
        interactive
        className={`p-4 transition-shadow ${
          isCore
            ? 'ring-1 ring-[#E85D2A]/80 shadow-[0_0_50px_rgba(232,93,42,0.22)]'
            : 'ring-1 ring-white/12'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
              isCore
                ? 'border-[#E85D2A] bg-[#E85D2A]/16'
                : 'border-[#E85D2A]/50 bg-[#0D0F13]'
            }`}
          >
            <svg viewBox="-22 -22 44 44" className="h-6 w-6" aria-hidden="true">
              <WorkflowNodeGlyph id={node.id} isActive />
            </svg>
          </div>

          <div className="min-w-0">
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#FF6A33] uppercase tabular-nums-strict">
              Node {node.code}
            </span>
            <h3 className="truncate text-sm font-semibold text-[#F5F3EE]">
              {node.label}
            </h3>
          </div>
        </div>

        <motion.div style={{ opacity: detailOpacity }} className="mt-3">
          <p className="text-xs leading-[1.6] text-[#D4D1C8]">{node.role}</p>
          <p className="mt-2 border-t border-white/10 pt-2 font-mono text-[10px] text-[#949AA6]">
            ↳ {node.proof}
          </p>
        </motion.div>
      </LiquidGlassSurface>
    </motion.div>
  );
}

export function ExplodedWorkflowSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const tetherDraw = useTransform(smoothProgress, [0.12, 0.72], [0, 1]);
  const stageBadgeOpacity = useTransform(smoothProgress, [0, 0.15, 0.85, 1], [0.6, 1, 1, 0.7]);

  return (
    <section
      id="perspective"
      data-section-id="perspective"
      className="relative z-20 px-5 pt-20 pb-16 sm:px-8 sm:pt-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Integrated Signal Ember Thesis Header (zero dead gap to Exploded Stage) */}
        <div className="dot-matrix-ember rounded-[28px] bg-[#E85D2A] px-6 py-10 text-[#07080A] shadow-[0_24px_60px_rgba(232,93,42,0.2)] sm:px-10 sm:py-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#07080A] px-3 py-1">
                <BrandChevronMark size={18} />
                <span className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-[#F5F3EE] uppercase">
                  02 / Exploded Architecture
                </span>
              </div>

              <h2 className="mt-5 text-3xl leading-[1.02] font-semibold tracking-[-0.035em] text-[#07080A] sm:text-5xl">
                {PERSPECTIVE_CONTENT.headlineLead}{' '}
                <span className="font-editorial-italic text-[1.08em]">
                  {PERSPECTIVE_CONTENT.headlineItalic}
                </span>{' '}
                {PERSPECTIVE_CONTENT.headlineTrail}
              </h2>
            </div>

            <p className="max-w-[44ch] text-sm leading-[1.65] font-medium text-[#07080A] sm:text-base">
              {PERSPECTIVE_CONTENT.lead} Scroll to explode the 7-node workflow and
              inspect what each layer handles.
            </p>
          </div>
        </div>

        {/* Desktop Pinned 3D Exploded View Stage (lg+ & motion enabled) */}
        {!prefersReduced && (
          <div
            ref={stageRef}
            className="relative mt-6 hidden lg:block lg:h-[240vh]"
          >
            <div className="sticky top-20 flex h-[calc(100vh-6rem)] flex-col justify-between overflow-hidden rounded-[32px] border border-white/10 bg-[#07080A]/75 p-6 backdrop-blur-md">
              {/* Stage Top Bar */}
              <motion.div
                style={{ opacity: stageBadgeOpacity }}
                className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.12em] text-[#949AA6] uppercase"
              >
                <span className="inline-flex items-center gap-2 text-[#D4D1C8]">
                  <span className="h-2 w-2 rounded-full bg-[#E85D2A]" aria-hidden="true" />
                  Live 3D Disassembly · 7 Portfolio Nodes
                </span>
                <span>Scroll to separate layers</span>
              </motion.div>

              {/* Center Exploded Stage */}
              <div
                className="relative mx-auto h-[540px] w-full max-w-[1000px]"
                style={{ perspective: '1200px' }}
              >
                {/* Animated SVG Ember Tethers connecting Center Core to Exploded Nodes */}
                <svg
                  viewBox="0 0 1000 560"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {WORKFLOW_GRAPH_NODES.filter((n) => !n.isAiCore).map((node) => {
                    const [tx, ty] = EXPLODED_LAYOUT[node.id].tetherTo;
                    return (
                      <g key={`tether-${node.id}`}>
                        <motion.line
                          x1="500"
                          y1="280"
                          x2={tx}
                          y2={ty}
                          stroke="rgba(232, 93, 42, 0.55)"
                          strokeWidth="1.5"
                          strokeDasharray="5 5"
                          style={{ pathLength: tetherDraw }}
                        />
                        <circle
                          cx={tx}
                          cy={ty}
                          r="3.5"
                          fill="#E85D2A"
                          opacity="0.7"
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* 7 Exploding Liquid Glass Nodes */}
                {WORKFLOW_GRAPH_NODES.map((node) => (
                  <ExplodedDesktopNode
                    key={`exploded-${node.id}`}
                    node={node}
                    progress={smoothProgress}
                  />
                ))}
              </div>

              {/* Bottom Scroll Progress Track */}
              <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.1em] text-[#949AA6] uppercase">
                <span>Assembled</span>
                <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    style={{ scaleX: smoothProgress }}
                    className="h-full w-full origin-left bg-[#E85D2A]"
                  />
                </div>
                <span className="text-[#FF6A33]">Exploded</span>
              </div>
            </div>
          </div>
        )}

        {/* Mobile / Tablet & Reduced-Motion Clean Exploded Stack (always readable, zero pinning traps) */}
        <div
          className={`mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 ${
            prefersReduced ? 'lg:grid-cols-3' : 'lg:hidden'
          }`}
        >
          {WORKFLOW_GRAPH_NODES.map((node) => (
            <LiquidGlassSurface
              key={`stack-${node.id}`}
              variant={node.isAiCore ? 'strong' : 'card'}
              interactive
              className={`p-5 ${
                node.isAiCore ? 'ring-1 ring-[#E85D2A]/70 sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                    node.isAiCore
                      ? 'border-[#E85D2A] bg-[#E85D2A]/16'
                      : 'border-[#E85D2A]/45 bg-[#0D0F13]'
                  }`}
                >
                  <svg viewBox="-22 -22 44 44" className="h-5 w-5" aria-hidden="true">
                    <WorkflowNodeGlyph id={node.id} isActive />
                  </svg>
                </div>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#FF6A33] uppercase tabular-nums-strict">
                    Node {node.code}
                  </span>
                  <h3 className="text-sm font-semibold text-[#F5F3EE]">
                    {node.label}
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-xs leading-[1.65] text-[#D4D1C8]">
                {node.role}
              </p>
              <p className="mt-2.5 border-t border-white/10 pt-2 font-mono text-[10px] text-[#949AA6]">
                ↳ {node.proof}
              </p>
            </LiquidGlassSurface>
          ))}
        </div>
      </div>
    </section>
  );
}
