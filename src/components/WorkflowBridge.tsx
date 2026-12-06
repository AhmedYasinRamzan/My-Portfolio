import { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export interface WorkflowBridgeProps {
  fromStep: string; // e.g. "01"
  toStep: string; // e.g. "02"
  label: string; // e.g. "DIAGNOSE → FILTER"
  gateNote: string; // e.g. "Only automate what passes the ROI & risk check"
  theme?: 'light' | 'dark' | 'light-to-dark' | 'dark-to-light';
}

type GateStatus = 'pending' | 'passing' | 'verified';

export function WorkflowBridge({
  fromStep,
  toStep,
  label,
  gateNote,
  theme = 'light',
}: WorkflowBridgeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [status, setStatus] = useState<GateStatus>(
    prefersReduced ? 'verified' : 'pending'
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 88%', 'end 42%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 30,
    restDelta: 0.001,
  });

  // Top conduit draws during first half of scroll; bottom conduit draws during second half
  const topLineScale = useTransform(smoothProgress, [0, 0.48], [0, 1]);
  const bottomLineScale = useTransform(smoothProgress, [0.52, 1], [0, 1]);
  const topPacketY = useTransform(smoothProgress, [0, 0.48], [0, 36]);
  const bottomPacketY = useTransform(smoothProgress, [0.52, 1], [0, 36]);
  const topPacketOpacity = useTransform(
    smoothProgress,
    [0.02, 0.08, 0.44, 0.5],
    [0, 1, 1, 0]
  );
  const bottomPacketOpacity = useTransform(
    smoothProgress,
    [0.52, 0.58, 0.94, 1],
    [0, 1, 1, 0]
  );

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReduced) {
      setStatus('verified');
      return;
    }
    const next: GateStatus =
      latest >= 0.82 ? 'verified' : latest >= 0.22 ? 'passing' : 'pending';
    setStatus((prev) => (prev === next ? prev : next));
  });

  const effectiveStatus: GateStatus = prefersReduced ? 'verified' : status;

  const isTopDark = theme === 'dark' || theme === 'dark-to-light';
  const isBottomDark = theme === 'dark' || theme === 'light-to-dark';
  const isCardDark = theme === 'dark' || theme === 'light-to-dark';

  const topTrackStroke = isTopDark
    ? 'rgba(255, 255, 255, 0.14)'
    : 'rgba(14, 16, 20, 0.14)';
  const bottomTrackStroke = isBottomDark
    ? 'rgba(255, 255, 255, 0.14)'
    : 'rgba(14, 16, 20, 0.14)';

  const activeStroke =
    effectiveStatus === 'verified'
      ? isCardDark
        ? '#34D399'
        : '#059669'
      : '#E6482E';

  const badgeBorderClasses =
    effectiveStatus === 'verified'
      ? isCardDark
        ? 'border-emerald-400/35 bg-[#14171E] text-[#F5F4F0] shadow-[0_12px_32px_rgba(0,0,0,0.4)]'
        : 'border-emerald-700/25 bg-white text-[#0E1014] shadow-[0_10px_28px_rgba(14,16,20,0.06)]'
      : effectiveStatus === 'passing'
        ? isCardDark
          ? 'border-[#E6482E]/55 bg-[#14171E] text-[#F5F4F0] shadow-[0_0_0_1px_rgba(230,72,46,0.2),0_12px_32px_rgba(0,0,0,0.45)]'
          : 'border-[#E6482E]/45 bg-white text-[#0E1014] shadow-[0_0_0_1px_rgba(230,72,46,0.14),0_10px_28px_rgba(14,16,20,0.06)]'
        : isCardDark
          ? 'border-white/12 bg-[#14171E] text-[#A1A7B3]'
          : 'border-[#0E1014]/12 bg-white text-[#424752]';

  const statusPillClasses =
    effectiveStatus === 'verified'
      ? isCardDark
        ? 'border-emerald-400/30 bg-emerald-500/12 text-emerald-300'
        : 'border-emerald-700/20 bg-emerald-50 text-emerald-700'
      : effectiveStatus === 'passing'
        ? isCardDark
          ? 'border-[#E6482E]/40 bg-[#E6482E]/15 text-[#F5F4F0]'
          : 'border-[#E6482E]/30 bg-[#E6482E]/8 text-[#E6482E]'
        : isCardDark
          ? 'border-white/12 bg-white/5 text-[#A1A7B3]'
          : 'border-[#0E1014]/10 bg-[#ECEAE4] text-[#424752]';

  return (
    <div
      ref={containerRef}
      data-theme={theme === 'dark' ? 'dark' : undefined}
      aria-label={`Workflow gate ${fromStep} to ${toStep}: ${label}`}
      className="relative w-full overflow-hidden"
    >
      {/* Split-Plane Architectural Polarity Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col"
      >
        <div
          className={`flex-1 ${
            isTopDark ? 'bg-[#0C0E12]' : 'bg-[#F5F4F0]'
          }`}
        />
        <div
          className={`flex-1 ${
            isBottomDark ? 'bg-[#0C0E12]' : 'bg-[#F5F4F0]'
          }`}
        />
      </div>

      {/* Central Architectural Horizon Hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 ${
          isTopDark !== isBottomDark
            ? 'bg-gradient-to-r from-transparent via-[#E6482E]/35 to-transparent'
            : isCardDark
              ? 'bg-white/10'
              : 'bg-[#0E1014]/10'
        }`}
      />

      {/* Centered Vertical SVG Conduit + Checkpoint Gate */}
      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-5 py-4 sm:px-8 sm:py-5">
        {/* Top Conduit Wire (fromStep -> gate) */}
        <div aria-hidden="true" className="relative h-9 w-6">
          <svg
            width="24"
            height="36"
            viewBox="0 0 24 36"
            className="overflow-visible"
          >
            <circle
              cx="12"
              cy="2"
              r="2.25"
              fill={
                effectiveStatus !== 'pending'
                  ? activeStroke
                  : topTrackStroke
              }
            />
            <line
              x1="12"
              y1="4"
              x2="12"
              y2="36"
              stroke={topTrackStroke}
              strokeWidth="1.5"
            />
            {prefersReduced ? (
              <line
                x1="12"
                y1="4"
                x2="12"
                y2="36"
                stroke={activeStroke}
                strokeWidth="1.75"
              />
            ) : (
              <motion.line
                x1="12"
                y1="4"
                x2="12"
                y2="36"
                stroke={activeStroke}
                strokeWidth="1.75"
                style={{ pathLength: topLineScale }}
                className="workflow-stroke-transition"
              />
            )}
          </svg>
          {!prefersReduced && (
            <motion.span
              style={{ y: topPacketY, opacity: topPacketOpacity }}
              className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#E6482E] shadow-[0_0_10px_rgba(230,72,46,0.85)]"
            />
          )}
        </div>

        {/* Checkpoint Gate Badge */}
        <div
          className={`relative flex max-w-full flex-col items-start gap-2 rounded-2xl border px-4 py-3 transition-colors duration-300 sm:flex-row sm:items-center sm:gap-4 sm:rounded-full sm:px-5 sm:py-2.5 ${badgeBorderClasses}`}
        >
          {/* Step Transition Index + Live Gate State */}
          <div className="flex items-center gap-2.5">
            <span
              className={`font-mono text-[10px] font-semibold tracking-[0.08em] swiss-tabular ${
                isCardDark ? 'text-[#A1A7B3]' : 'text-[#424752]'
              }`}
            >
              {fromStep}→{toStep}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.09em] uppercase transition-colors duration-300 ${statusPillClasses}`}
            >
              {effectiveStatus === 'verified' ? (
                <>
                  <Check className="h-2.5 w-2.5 stroke-[2.75]" aria-hidden="true" />
                  <span>VERIFIED</span>
                </>
              ) : effectiveStatus === 'passing' ? (
                <>
                  <span className="relative flex h-1.5 w-1.5 items-center justify-center">
                    {!prefersReduced && (
                      <span
                        aria-hidden="true"
                        className="workflow-signal-pulse absolute inline-flex h-full w-full rounded-full bg-[#E6482E]"
                      />
                    )}
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E6482E]" />
                  </span>
                  <span>PASSING</span>
                </>
              ) : (
                <>
                  <span
                    className={`h-1.5 w-1.5 rounded-full border ${
                      isCardDark ? 'border-white/40' : 'border-[#0E1014]/35'
                    }`}
                  />
                  <span>PENDING</span>
                </>
              )}
            </span>
          </div>

          {/* Hairline divider on sm+ */}
          <span
            aria-hidden="true"
            className={`hidden h-4 w-px sm:block ${
              isCardDark ? 'bg-white/12' : 'bg-[#0E1014]/12'
            }`}
          />

          {/* Label & Gate Note */}
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
            <span
              className={`font-mono text-[11px] font-semibold tracking-[0.07em] uppercase ${
                isCardDark ? 'text-[#F5F4F0]' : 'text-[#0E1014]'
              }`}
            >
              {label}
            </span>
            <span
              aria-hidden="true"
              className={`hidden text-[10px] sm:inline ${
                isCardDark ? 'text-white/25' : 'text-[#0E1014]/25'
              }`}
            >
              ·
            </span>
            <span
              className={`font-mono text-[11px] leading-snug ${
                isCardDark ? 'text-[#A1A7B3]' : 'text-[#424752]'
              }`}
            >
              {gateNote}
            </span>
          </div>
        </div>

        {/* Bottom Conduit Wire (gate -> toStep) */}
        <div aria-hidden="true" className="relative h-9 w-6">
          <svg
            width="24"
            height="36"
            viewBox="0 0 24 36"
            className="overflow-visible"
          >
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="32"
              stroke={bottomTrackStroke}
              strokeWidth="1.5"
            />
            {prefersReduced ? (
              <line
                x1="12"
                y1="0"
                x2="12"
                y2="32"
                stroke={activeStroke}
                strokeWidth="1.75"
              />
            ) : (
              <motion.line
                x1="12"
                y1="0"
                x2="12"
                y2="32"
                stroke={activeStroke}
                strokeWidth="1.75"
                style={{ pathLength: bottomLineScale }}
                className="workflow-stroke-transition"
              />
            )}
            <circle
              cx="12"
              cy="34"
              r="2.25"
              fill={
                effectiveStatus === 'verified'
                  ? activeStroke
                  : bottomTrackStroke
              }
            />
          </svg>
          {!prefersReduced && (
            <motion.span
              style={{ y: bottomPacketY, opacity: bottomPacketOpacity }}
              className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#E6482E] shadow-[0_0_10px_rgba(230,72,46,0.85)]"
            />
          )}
        </div>
      </div>
    </div>
  );
}
