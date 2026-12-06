import { useEffect, useState } from 'react';
import { ArrowDown, Check } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface WorkflowStage {
  code: string;
  name: string;
  href: string;
  sectionId: string;
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  { code: '01/06', name: 'DIAGNOSE', href: '#hero', sectionId: 'hero' },
  { code: '02/06', name: 'FILTER', href: '#operate', sectionId: 'operate' },
  { code: '03/06', name: 'SYSTEMS', href: '#systems', sectionId: 'systems' },
  { code: '04/06', name: 'CAPABILITIES', href: '#stack', sectionId: 'stack' },
  { code: '05/06', name: 'TRACK RECORD', href: '#background', sectionId: 'background' },
  { code: '06/06', name: 'ENGAGE', href: '#contact', sectionId: 'contact' },
];

const PIPELINE_WIDTH = 96;
const NODE_POSITIONS = [4, 22, 40, 58, 76, 92];

export function PageWorkflowCanvas({
  onNavigate,
}: {
  onNavigate: (href: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [overDark, setOverDark] = useState(false);
  const [percent, setPercent] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const activeLineX2 = useTransform(
    smoothProgress,
    [0, 1],
    [4, PIPELINE_WIDTH - 4]
  );

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextPct = Math.max(0, Math.min(100, Math.round(latest * 100)));
    setPercent((prev) => (prev === nextPct ? prev : nextPct));
  });

  useEffect(() => {
    const computeTelemetry = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Sample polarity at the bottom floating pill's vertical position
      const pillSampleY = window.innerHeight - 44;
      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-theme="dark"]'
      );
      let isDark = false;
      darkSections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= pillSampleY && rect.bottom >= pillSampleY) {
          isDark = true;
        }
      });
      setOverDark(isDark);

      if (docHeight - scrollBottom < 90) {
        setActiveIndex(WORKFLOW_STAGES.length - 1);
        return;
      }

      const threshold = window.innerHeight * 0.36;
      let current = 0;
      for (let i = 0; i < WORKFLOW_STAGES.length; i++) {
        const el = document.getElementById(WORKFLOW_STAGES[i].sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = i;
        }
      }
      setActiveIndex(current);
    };

    computeTelemetry();
    window.addEventListener('scroll', computeTelemetry, { passive: true });
    window.addEventListener('resize', computeTelemetry, { passive: true });

    return () => {
      window.removeEventListener('scroll', computeTelemetry);
      window.removeEventListener('resize', computeTelemetry);
    };
  }, []);

  const currentStage = WORKFLOW_STAGES[activeIndex];
  const isComplete = activeIndex === WORKFLOW_STAGES.length - 1;
  const nextStage = isComplete
    ? WORKFLOW_STAGES[WORKFLOW_STAGES.length - 1]
    : WORKFLOW_STAGES[activeIndex + 1];

  const reducedLineWidth =
    (activeIndex / (WORKFLOW_STAGES.length - 1)) * (PIPELINE_WIDTH - 8);

  return (
    <div
      aria-label="Live workflow execution telemetry"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-5 sm:px-5"
    >
      <div
        className={`pointer-events-auto flex items-center gap-2.5 rounded-full py-1.5 pr-1.5 pl-3 transition-colors duration-500 sm:gap-3.5 sm:pl-4 ${
          overDark
            ? 'chrome-glass-dark text-[#F5F4F0]'
            : 'chrome-glass-light text-[#0E1014]'
        }`}
      >
        {/* Status Indicator: EXECUTING (Vermilion) -> WORKFLOW COMPLETE (Emerald) */}
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
            {!isComplete && !prefersReduced && (
              <span
                aria-hidden="true"
                className="workflow-signal-pulse absolute inline-flex h-full w-full rounded-full bg-[#E6482E]"
              />
            )}
            <span
              className={`relative inline-flex h-2 w-2 rounded-full transition-colors duration-300 ${
                isComplete
                  ? overDark
                    ? 'bg-emerald-400'
                    : 'bg-emerald-600'
                  : 'bg-[#E6482E]'
              }`}
            />
          </span>

          <span
            className={`hidden font-mono text-[10px] font-semibold tracking-[0.08em] uppercase sm:inline ${
              isComplete
                ? overDark
                  ? 'text-emerald-300'
                  : 'text-emerald-700'
                : overDark
                  ? 'text-[#A1A7B3]'
                  : 'text-[#424752]'
            }`}
          >
            {isComplete ? 'WORKFLOW COMPLETE' : 'EXECUTING'}
          </span>
        </div>

        {/* Hairline Divider */}
        <span
          aria-hidden="true"
          className={`hidden h-3.5 w-px sm:block ${
            overDark ? 'bg-white/15' : 'bg-[#0E1014]/12'
          }`}
        />

        {/* Active Stage Code & Name */}
        <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] uppercase swiss-tabular sm:text-[11px]">
          <span
            className={
              isComplete
                ? overDark
                  ? 'text-emerald-300'
                  : 'text-emerald-700'
                : 'text-[#E6482E]'
            }
          >
            {currentStage.code}
          </span>
          <span className="whitespace-nowrap">{currentStage.name}</span>
        </div>

        {/* Compact Live SVG Mini-Pipeline Progress Bar */}
        <div className="hidden items-center gap-2.5 md:flex">
          <span
            aria-hidden="true"
            className={`h-3.5 w-px ${
              overDark ? 'bg-white/15' : 'bg-[#0E1014]/12'
            }`}
          />

          <svg
            width={PIPELINE_WIDTH}
            height="14"
            viewBox={`0 0 ${PIPELINE_WIDTH} 14`}
            aria-hidden="true"
            className="overflow-visible"
          >
            {/* Base track */}
            <line
              x1="4"
              y1="7"
              x2={PIPELINE_WIDTH - 4}
              y2="7"
              stroke={
                overDark
                  ? 'rgba(255, 255, 255, 0.16)'
                  : 'rgba(14, 16, 20, 0.14)'
              }
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Scroll-linked animated fill */}
            {prefersReduced ? (
              <line
                x1="4"
                y1="7"
                x2={4 + reducedLineWidth}
                y2="7"
                stroke={isComplete ? '#10B981' : '#E6482E'}
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            ) : (
              <motion.line
                x1="4"
                y1="7"
                x2={activeLineX2}
                y2="7"
                stroke={isComplete ? '#10B981' : '#E6482E'}
                strokeWidth="1.75"
                strokeLinecap="round"
                className="workflow-stroke-transition"
              />
            )}

            {/* 6 Pipeline Stage Nodes */}
            {NODE_POSITIONS.map((cx, idx) => {
              const nodeDone = idx < activeIndex || (isComplete && idx === activeIndex);
              const nodeActive = idx === activeIndex && !isComplete;

              return (
                <circle
                  key={WORKFLOW_STAGES[idx].sectionId}
                  cx={cx}
                  cy="7"
                  r={nodeActive ? 3.2 : 2.3}
                  fill={
                    nodeDone
                      ? overDark
                        ? '#34D399'
                        : '#059669'
                      : nodeActive
                        ? '#E6482E'
                        : overDark
                          ? '#14171E'
                          : '#F5F4F0'
                  }
                  stroke={
                    nodeDone
                      ? overDark
                        ? '#34D399'
                        : '#059669'
                      : nodeActive
                        ? '#E6482E'
                        : overDark
                          ? 'rgba(255,255,255,0.32)'
                          : 'rgba(14,16,20,0.28)'
                  }
                  strokeWidth="1.25"
                />
              );
            })}
          </svg>
        </div>

        {/* Tabular Percentage */}
        <span
          className={`font-mono text-[10px] font-medium swiss-tabular sm:text-[11px] ${
            overDark ? 'text-[#A1A7B3]' : 'text-[#424752]'
          }`}
        >
          {percent}%
        </span>

        {/* Next-Stage Action Button */}
        <button
          type="button"
          onClick={() => onNavigate(nextStage.href)}
          aria-label={
            isComplete
              ? 'Jump to Engage section'
              : `Next stage: ${nextStage.code} ${nextStage.name}`
          }
          title={
            isComplete
              ? 'Workflow complete — Engage'
              : `Next: ${nextStage.code} ${nextStage.name}`
          }
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 cursor-pointer ${
            isComplete
              ? overDark
                ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                : 'border-emerald-700/25 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
              : overDark
                ? 'border-white/15 bg-white/8 text-[#F5F4F0] hover:border-[#E6482E] hover:bg-[#E6482E] hover:text-white'
                : 'border-[#0E1014]/12 bg-[#0E1014] text-[#F5F4F0] hover:border-[#E6482E] hover:bg-[#E6482E]'
          }`}
        >
          {isComplete ? (
            <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
          ) : (
            <ArrowDown className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
