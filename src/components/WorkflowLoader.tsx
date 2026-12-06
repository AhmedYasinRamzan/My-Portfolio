import { useCallback, useEffect, useState } from 'react';
import { Check, Cpu, SearchCheck, Zap } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const LOADER_SESSION_KEY = 'ayr_workflow_loader_seen_v2';

const WORKFLOW_NODES = [
  { id: 'trigger', label: 'Trigger', icon: Zap },
  { id: 'analyze', label: 'Analyze', icon: SearchCheck },
  { id: 'automate', label: 'Automate', icon: Cpu },
  { id: 'complete', label: 'Complete', icon: Check },
] as const;

export function WorkflowLoader() {
  const prefersReduced = useReducedMotion();
  const shouldReduceMotion = Boolean(prefersReduced);

  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }
      return window.sessionStorage.getItem(LOADER_SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [activeStep, setActiveStep] = useState(0);

  const dismissLoader = useCallback(() => {
    try {
      window.sessionStorage.setItem(LOADER_SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors in restricted iframes
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      dismissLoader();
      return;
    }
    if (!visible) return;

    try {
      window.sessionStorage.setItem(LOADER_SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors
    }

    const t1 = window.setTimeout(() => setActiveStep(1), 240);
    const t2 = window.setTimeout(() => setActiveStep(2), 520);
    const t3 = window.setTimeout(() => setActiveStep(3), 820);
    const t4 = window.setTimeout(() => setVisible(false), 1200);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissLoader();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.removeEventListener('keydown', handleKey);
    };
  }, [visible, shouldReduceMotion, dismissLoader]);

  const progressPercent = (activeStep / (WORKFLOW_NODES.length - 1)) * 100;
  const isComplete = activeStep === 3;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-busy={!isComplete}
          aria-label="Workflow completion intro animation"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -14,
            pointerEvents: 'none',
            transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
          }}
          className="ink-grid-bg fixed inset-0 z-[70] flex flex-col items-center justify-center px-6 text-[#F5F4F0]"
        >
          {/* Quiet non-blocking Skip affordance */}
          <button
            type="button"
            onClick={dismissLoader}
            aria-label="Skip workflow intro animation"
            className="absolute top-6 right-6 inline-flex h-9 items-center rounded-full border border-white/15 bg-white/[0.04] px-3.5 font-mono text-[11px] font-medium text-[#A1A7B3] transition-colors hover:border-white/35 hover:text-white cursor-pointer"
          >
            Skip
          </button>

          <div className="w-full max-w-[540px]">
            {/* Brand & Execution Label */}
            <div className="mb-8 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#F5F4F0] uppercase">
                AHMED YASIN RAMZAN
              </span>
              <span
                className={`font-mono text-[11px] font-medium transition-colors duration-300 ${
                  isComplete ? 'text-emerald-400' : 'text-[#E6482E]'
                }`}
              >
                {isComplete ? 'Workflow Complete' : 'Running Pipeline…'}
              </span>
            </div>

            {/* 4-Node Animated Beam Pipeline */}
            <div className="relative px-2 py-4">
              {/* Background Connector Track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[38px] right-10 left-10 h-[2px] rounded-full bg-white/[0.12]"
              />

              {/* Animated Glowing Beam Fill */}
              <motion.div
                aria-hidden="true"
                className={`pointer-events-none absolute top-[38px] left-10 h-[2px] rounded-full transition-colors duration-300 ${
                  isComplete
                    ? 'bg-gradient-to-r from-[#E6482E] via-amber-400 to-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.65)]'
                    : 'bg-gradient-to-r from-[#E6482E] to-amber-400 shadow-[0_0_12px_rgba(230,72,46,0.75)]'
                }`}
                initial={{ width: '0%' }}
                animate={{
                  width: `calc((100% - 80px) * ${progressPercent / 100})`,
                }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              />

              <div className="relative grid grid-cols-4 gap-2">
                {WORKFLOW_NODES.map((node, idx) => {
                  const Icon = node.icon;
                  const reached = idx <= activeStep;
                  const isFinalDone = idx === 3 && isComplete;

                  return (
                    <div
                      key={node.id}
                      className="flex flex-col items-center text-center"
                    >
                      <motion.div
                        animate={{
                          scale: idx === activeStep ? 1.08 : 1,
                        }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 sm:h-12 sm:w-12 ${
                          isFinalDone
                            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300 shadow-[0_0_24px_rgba(52,211,153,0.4)]'
                            : reached
                              ? 'border-[#E6482E] bg-[#1A1E27] text-[#E6482E] shadow-[0_0_20px_rgba(230,72,46,0.28)]'
                              : 'border-white/15 bg-[#14171E] text-[#A1A7B3]/55'
                        }`}
                      >
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                      </motion.div>

                      <span
                        className={`mt-3 font-mono text-[10px] font-semibold tracking-[0.06em] uppercase transition-colors duration-300 sm:text-[11px] ${
                          isFinalDone
                            ? 'text-emerald-300'
                            : reached
                              ? 'text-[#F5F4F0]'
                              : 'text-[#A1A7B3]/55'
                        }`}
                      >
                        {node.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-6 text-center font-mono text-[11px] text-[#A1A7B3]">
              Better Processes. Better Business.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
