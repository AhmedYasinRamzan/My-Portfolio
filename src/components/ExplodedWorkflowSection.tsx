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
 * Tightly minimized starting cluster -> clean 7-node exploded layout
 * triggered across one single scroll gesture.
 */
const EXPLODED_LAYOUT: Record<
  string,
  {
    assembledX: number;
    assembledY: number;
    explodedX: number;
    explodedY: number;
    tetherTo: [number, number];
  }
> = {
  'ops-audit': {
    assembledX: -190,
    assembledY: -62,
    explodedX: -345,
    explodedY: -155,
    tetherTo: [165, 130],
  },
  'data-intake': {
    assembledX: -190,
    assembledY: 62,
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
    assembledX: 0,
    assembledY: -94,
    explodedX: 0,
    explodedY: -195,
    tetherTo: [500, 95],
  },
  'workflow-crm': {
    assembledX: 190,
    assembledY: -62,
    explodedX: 345,
    explodedY: -155,
    tetherTo: [835, 130],
  },
  'custom-software': {
    assembledX: 190,
    assembledY: 62,
    explodedX: 345,
    explodedY: 155,
    tetherTo: [835, 430],
  },
  'verified-system': {
    assembledX: 0,
    assembledY: 94,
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

  // Single-scroll expansion: minimized cluster -> full exploded cards
  const x = useTransform(progress, [0.06, 0.48], [pos.assembledX, pos.explodedX]);
  const y = useTransform(progress, [0.06, 0.48], [pos.assembledY, pos.explodedY]);
  const scale = useTransform(
    progress,
    [0.06, 0.48],
    isCore ? [0.76, 1.04] : [0.64, 1]
  );

  // Body description stays completely collapsed while minimized, then smoothly expands
  const bodyMaxHeight = useTransform(progress, [0.2, 0.48], [0, 96]);
  const bodyOpacity = useTransform(progress, [0.24, 0.48], [0, 1]);
  const bodyMarginTop = useTransform(progress, [0.2, 0.48], [0, 12]);

  return (
    <motion.div
      style={{ x, y, scale }}
      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform ${
        isCore ? 'z-30 w-[280px]' : 'z-20 w-[262px]'
      }`}
    >
      <LiquidGlassSurface
        variant={isCore ? 'strong' : 'card'}
        interactive
        className={`rounded-[20px] p-3.5 transition-shadow ${
          isCore
            ? 'border-[#F95A1F]/75 shadow-[0_0_48px_rgba(249,90,31,0.22)]'
            : ''
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
              isCore
                ? 'border-[#F95A1F] bg-[#F95A1F]/16'
                : 'border-[#F95A1F]/45 bg-[#08090B]'
            }`}
          >
            <svg viewBox="-22 -22 44 44" className="h-5 w-5" aria-hidden="true">
              <WorkflowNodeGlyph id={node.id} isActive />
            </svg>
          </div>

          <div className="min-w-0">
            <span className="font-mono text-[9.5px] tracking-[0.12em] text-[#FF8A3D] uppercase tabular-nums-strict">
              Node {node.code}
            </span>
            <h3 className="truncate text-sm font-semibold text-[#F5F3EE]">
              {node.label}
            </h3>
          </div>
        </div>

        <motion.div
          style={{
            maxHeight: bodyMaxHeight,
            opacity: bodyOpacity,
            marginTop: bodyMarginTop,
          }}
          className="overflow-hidden"
        >
          <p className="text-xs leading-[1.6] text-[#D6D3CB]">{node.role}</p>
        </motion.div>
      </LiquidGlassSurface>
    </motion.div>
  );
}

export function ExplodedWorkflowSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // Compact single-scroll track: starts minimized on entry, explodes in one scroll gesture
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 25%', 'end 95%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 25,
    restDelta: 0.001,
  });

  const tetherDraw = useTransform(smoothProgress, [0.1, 0.48], [0, 1]);
  const stageBadgeOpacity = useTransform(
    smoothProgress,
    [0, 0.15, 0.85, 1],
    [0.65, 1, 1, 0.75]
  );

  return (
    <section
      id="perspective"
      data-section-id="perspective"
      className="relative z-20 px-5 pt-20 pb-16 sm:px-8 sm:pt-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Integrated Safety-Orange Thesis Header */}
        <motion.div
          initial={
            prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }
          }
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="dot-matrix-ember rounded-[28px] bg-[#F95A1F] px-6 py-10 text-[#08090B] shadow-[0_24px_64px_rgba(249,90,31,0.22)] sm:px-10 sm:py-12"
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#08090B] px-3 py-1">
                <BrandChevronMark size={18} />
                <span className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-[#F5F3EE] uppercase">
                  {PERSPECTIVE_CONTENT.eyebrow}
                </span>
              </div>

              <h2 className="mt-5 text-3xl leading-[1.02] font-semibold tracking-[-0.035em] text-[#08090B] sm:text-5xl">
                {PERSPECTIVE_CONTENT.headlineLead}{' '}
                <span className="font-editorial-italic text-[1.08em]">
                  {PERSPECTIVE_CONTENT.headlineItalic}
                </span>{' '}
                {PERSPECTIVE_CONTENT.headlineTrail}
              </h2>
            </div>

            <p className="max-w-[44ch] text-sm leading-[1.65] font-medium text-[#08090B] sm:text-base">
              {PERSPECTIVE_CONTENT.lead}
            </p>
          </div>
        </motion.div>

        {/* Desktop Single-Scroll 3D Exploded View Stage */}
        {!prefersReduced && (
          <div
            ref={stageRef}
            className="relative mt-6 hidden lg:block lg:h-[122vh]"
          >
            <div className="liquid-glass sticky top-28 flex h-[calc(100vh-8rem)] min-h-[540px] flex-col justify-between overflow-hidden rounded-[32px] p-6">
              <motion.div
                style={{ opacity: stageBadgeOpacity }}
                className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.12em] text-[#949AA6] uppercase"
              >
                <span className="inline-flex items-center gap-2 text-[#D6D3CB]">
                  <span
                    className="h-2 w-2 rounded-full bg-[#F95A1F] shadow-[0_0_8px_#F95A1F]"
                    aria-hidden="true"
                  />
                  Live 3D Disassembly · 7 Portfolio Nodes
                </span>
                <span>Scroll once to expand nodes</span>
              </motion.div>

              <div
                className="relative mx-auto my-auto h-[500px] w-full max-w-[1000px]"
                style={{ perspective: '1200px' }}
              >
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
                          stroke="rgba(249, 90, 31, 0.5)"
                          strokeWidth="1.5"
                          strokeDasharray="5 5"
                          style={{ pathLength: tetherDraw }}
                        />
                        <circle
                          cx={tx}
                          cy={ty}
                          r="3.2"
                          fill="#FF8A3D"
                          opacity="0.75"
                        />
                      </g>
                    );
                  })}
                </svg>

                {WORKFLOW_GRAPH_NODES.map((node) => (
                  <ExplodedDesktopNode
                    key={`exploded-${node.id}`}
                    node={node}
                    progress={smoothProgress}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile / Tablet & Reduced-Motion Clean Stack (No proof footer line) */}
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
              className={`rounded-2xl p-5 ${
                node.isAiCore
                  ? 'border-[#F95A1F]/70 sm:col-span-2 lg:col-span-1'
                  : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                    node.isAiCore
                      ? 'border-[#F95A1F] bg-[#F95A1F]/16'
                      : 'border-[#F95A1F]/45 bg-[#08090B]'
                  }`}
                >
                  <svg viewBox="-22 -22 44 44" className="h-5 w-5" aria-hidden="true">
                    <WorkflowNodeGlyph id={node.id} isActive />
                  </svg>
                </div>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#FF8A3D] uppercase tabular-nums-strict">
                    Node {node.code}
                  </span>
                  <h3 className="text-sm font-semibold text-[#F5F3EE]">
                    {node.label}
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-xs leading-[1.65] text-[#D6D3CB]">
                {node.role}
              </p>
            </LiquidGlassSurface>
          ))}
        </div>
      </div>
    </section>
  );
}
