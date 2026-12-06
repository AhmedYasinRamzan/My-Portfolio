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

interface CircuitConnectorProps {
  fromNode: string;
  toNode: string;
  signalLabel: string;
  isFinal?: boolean;
}

export function CircuitConnector({
  fromNode,
  toNode,
  signalLabel,
  isFinal = false,
}: CircuitConnectorProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<'idle' | 'flowing' | 'verified'>(
    prefersReduced ? 'verified' : 'idle'
  );

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 86%', 'end 44%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const lineLength = useTransform(smooth, [0, 1], [0, 1]);
  const dotY = useTransform(smooth, [0, 1], [0, 112]);
  const dotOpacity = useTransform(smooth, [0.02, 0.1, 0.9, 1], [0, 1, 1, 0]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReduced) {
      setStage('verified');
      return;
    }
    const next: 'idle' | 'flowing' | 'verified' =
      latest >= 0.8 ? 'verified' : latest >= 0.18 ? 'flowing' : 'idle';
    setStage((prev) => (prev === next ? prev : next));
  });

  const effective = prefersReduced ? 'verified' : stage;
  const strokeColor =
    effective === 'verified' ? '#22C55E' : '#FF4F2B';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative mx-auto flex h-36 max-w-[1240px] items-center justify-center px-5"
    >
      {/* Vertical Precision Circuit Wire */}
      <div className="relative flex h-full w-12 items-center justify-center">
        <svg
          width="2"
          height="112"
          viewBox="0 0 2 112"
          className="overflow-visible"
        >
          <line
            x1="1"
            y1="0"
            x2="1"
            y2="112"
            stroke="rgba(243,242,238,0.12)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <motion.line
            x1="1"
            y1="0"
            x2="1"
            y2="112"
            stroke={strokeColor}
            strokeWidth="2"
            style={prefersReduced ? undefined : { pathLength: lineLength }}
          />
        </svg>

        {!prefersReduced && (
          <motion.span
            className="absolute top-3 h-2.5 w-2.5 rounded-full bg-[#FF4F2B] shadow-[0_0_16px_rgba(255,79,43,0.95)]"
            style={{ y: dotY, opacity: dotOpacity }}
          />
        )}
      </div>

      {/* Inline Architectural Port Pill */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors duration-300 ${
          effective === 'verified'
            ? 'border-[#22C55E]/35 bg-[#0C0E13] text-[#F3F2EE]'
            : effective === 'flowing'
              ? 'border-[#FF4F2B]/50 bg-[#0C0E13] text-[#F3F2EE]'
              : 'border-white/[0.08] bg-[#0C0E13] text-[#8A909E]'
        }`}
      >
        <span
          className={`flex h-4 w-4 items-center justify-center rounded-full ${
            effective === 'verified'
              ? 'bg-[#22C55E]/20 text-[#22C55E]'
              : effective === 'flowing'
                ? 'bg-[#FF4F2B]/20 text-[#FF4F2B]'
                : 'bg-white/[0.06] text-[#8A909E]'
          }`}
        >
          {effective === 'verified' ? (
            <Check className="h-2.5 w-2.5 stroke-[3]" />
          ) : (
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
          )}
        </span>

        <span className="swiss-tabular text-[#8A909E]">
          {fromNode} → {toNode}
        </span>

        <span className="hidden text-[#F3F2EE]/90 sm:inline">
          · {signalLabel}
        </span>

        <span
          className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${
            effective === 'verified'
              ? 'bg-[#22C55E]/15 text-[#22C55E]'
              : effective === 'flowing'
                ? 'bg-[#FF4F2B]/15 text-[#FF4F2B]'
                : 'bg-white/[0.05] text-[#8A909E]'
          }`}
        >
          {effective === 'verified'
            ? isFinal
              ? 'COMPLETE'
              : 'PASSED'
            : effective === 'flowing'
              ? 'RUNNING'
              : 'WAIT'}
        </span>
      </div>
    </div>
  );
}
