import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AnimatedWorkflowGraph, WORKFLOW_GRAPH_NODES } from './AnimatedWorkflowGraph';

const SESSION_KEY = 'ayr_workflow_preloader_seen_v4';
const DURATION_MS = 1350;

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

  const [progress, setProgress] = useState(0);

  const dismiss = useCallback(() => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage restrictions
    }
  }, []);

  useEffect(() => {
    if (shouldBypass) {
      setVisible(false);
      return;
    }
    if (!visible) return;

    let rafId = 0;
    let closeTimer = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const linear = Math.min(1, (now - startTime) / DURATION_MS);
      // Smooth easeInOutCubic curve for fluid mechanical progression
      const eased =
        linear < 0.5
          ? 4 * linear * linear * linear
          : 1 - Math.pow(-2 * linear + 2, 3) / 2;

      setProgress(eased);

      if (linear < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        closeTimer = window.setTimeout(() => dismiss(), 240);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, shouldBypass, dismiss]);

  if (shouldBypass) return null;

  const activeNode =
    [...WORKFLOW_GRAPH_NODES]
      .reverse()
      .find((n) => progress >= n.stageThreshold) ?? WORKFLOW_GRAPH_NODES[0];
  const pct = Math.min(100, Math.round(progress * 100));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="workflow-preloader-fluid"
          role="status"
          aria-live="polite"
          aria-busy={pct < 100}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18, scale: 0.985 }}
          transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
          className="blueprint-grid-dark fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07080A] px-4 py-8 text-[#F5F3EE] sm:px-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 45% at 50% 50%, rgba(232, 93, 42, 0.14), transparent 72%)',
            }}
          />

          <div className="relative z-10 w-full max-w-[980px]">
            <div className="mb-5 flex items-center justify-between gap-4 px-1">
              <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.12em] text-[#D4D1C8] uppercase tabular-nums-strict">
                <span
                  className="inline-block h-2 w-2 rounded-full bg-[#E85D2A]"
                  aria-hidden="true"
                />
                <span>
                  {activeNode.code} / {activeNode.label}
                </span>
                <span className="text-[#949AA6]">· {pct}%</span>
              </div>

              <button
                type="button"
                onClick={dismiss}
                aria-label="Skip workflow intro animation"
                className="liquid-glass-pill inline-flex min-h-[40px] items-center px-4 font-mono text-[10.5px] tracking-[0.12em] text-[#D4D1C8] uppercase transition-colors hover:text-[#F5F3EE] cursor-pointer"
              >
                Skip
              </button>
            </div>

            <div className="liquid-glass-strong rounded-[28px] p-4 sm:p-8">
              <AnimatedWorkflowGraph mode="preloader" progress={progress} />
            </div>

            <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                style={{ transform: `scaleX(${progress})` }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#E85D2A] to-[#FF8C5A] will-change-transform"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
