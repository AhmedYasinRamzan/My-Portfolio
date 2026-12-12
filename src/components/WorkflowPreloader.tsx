import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AnimatedWorkflowGraph } from './AnimatedWorkflowGraph';

const SESSION_KEY = 'ayr_workflow_preloader_seen_v3';

const STAGE_LABELS = [
  '01 / WEBHOOK TRIGGERED',
  '02 / PROCESSING DATA',
  '03 / RUNNING AI ANALYSIS',
  '04 / ROUTING INQUIRY',
  '05 / SYNCING CRM & ALERTS',
  '06 / SYSTEM READY',
] as const;

export function WorkflowPreloader() {
  const prefersReduced = useReducedMotion();
  const shouldBypass = Boolean(prefersReduced);

  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const [stage, setStage] = useState(0);

  const dismiss = useCallback(() => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage restriction
    }
  }, []);

  useEffect(() => {
    if (shouldBypass) {
      setVisible(false);
      return;
    }
    if (!visible) return;

    const scheduleMs = [0, 230, 470, 740, 1020, 1340];
    const timers: number[] = scheduleMs.map((delay, idx) =>
      window.setTimeout(() => setStage(idx), delay)
    );
    timers.push(window.setTimeout(() => dismiss(), 1780));

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, shouldBypass, dismiss]);

  if (shouldBypass) return null;

  const isComplete = stage >= 5;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="workflow-preloader"
          role="status"
          aria-live="polite"
          aria-busy={!isComplete}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(8px)', scale: 1.015 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="blueprint-grid-dark fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07080A] px-4 py-8 text-[#F5F3EE] sm:px-8"
        >
          {/* Ambient radial ember glow behind the workflow graph */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 45% at 50% 50%, rgba(232, 93, 42, 0.14), transparent 72%)',
            }}
          />

          <div className="relative z-10 w-full max-w-[980px]">
            {/* Top telemetry bar */}
            <div className="mb-6 flex items-center justify-between gap-4 px-2">
              <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-[#D4D1C8] uppercase tabular-nums-strict">
                <span
                  className={`inline-block h-2 w-2 rounded-full ${
                    isComplete ? 'bg-[#F5F3EE]' : 'bg-[#E85D2A]'
                  }`}
                  aria-hidden="true"
                />
                <span>{STAGE_LABELS[stage] ?? STAGE_LABELS[0]}</span>
              </div>

              <button
                type="button"
                onClick={dismiss}
                aria-label="Skip workflow intro animation"
                className="liquid-glass-pill px-3.5 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#D4D1C8] uppercase transition-colors hover:text-[#F5F3EE] cursor-pointer"
              >
                Skip
              </button>
            </div>

            {/* Liquid Glass frame holding the animated 7-node workflow */}
            <div className="liquid-glass-strong rounded-[28px] p-4 sm:p-8">
              <AnimatedWorkflowGraph mode="preloader" activeStage={stage} />
            </div>

            {/* Subtle progress bar */}
            <div className="mt-6 h-px w-full overflow-hidden bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: (stage + 1) / 6 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left bg-[#E85D2A]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
