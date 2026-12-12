import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const SESSION_KEY = 'ayr_liquid_preloader_v5';
const DURATION_MS = 1200;
const NODE_THRESHOLDS = [0.05, 0.35, 0.68, 0.96];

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
      const eased =
        linear < 0.5
          ? 4 * linear * linear * linear
          : 1 - Math.pow(-2 * linear + 2, 3) / 2;

      setProgress(eased);

      if (linear < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        closeTimer = window.setTimeout(() => dismiss(), 160);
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

  const pct = Math.min(100, Math.round(progress * 100));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="compact-beam-preloader"
          role="status"
          aria-live="polite"
          aria-busy={pct < 100}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08, filter: 'blur(10px)' }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08090B] px-4"
        >
          {/* Ambient ember glow that blooms as beam completes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: 0.35 + progress * 0.65,
              background:
                'radial-gradient(ellipse 46% 32% at 50% 50%, rgba(249, 90, 31, 0.18), transparent 72%)',
            }}
          />

          {/* Compact Liquid-Glass Capsule (~300px x ~72px) */}
          <div className="liquid-glass-strong relative z-10 flex h-[74px] w-full max-w-[304px] flex-col justify-between rounded-full px-6 py-3.5">
            <span className="liquid-glass-rim" aria-hidden="true" />

            {/* 4 Minimal Nodes Connected by a Hairline Light-Beam Rail */}
            <div className="relative flex items-center justify-between pt-0.5">
              {/* Hairline base rail */}
              <div
                aria-hidden="true"
                className="absolute inset-x-1.5 top-1/2 h-px -translate-y-1/2 bg-white/12"
              />
              {/* Glowing orange-to-white continuous beam shooting across nodes */}
              <div
                aria-hidden="true"
                style={{ transform: `scaleX(${progress})` }}
                className="absolute inset-x-1.5 top-1/2 h-[2px] -translate-y-1/2 origin-left bg-gradient-to-r from-[#F95A1F] via-[#FF8A3D] to-[#FFF1E6] shadow-[0_0_12px_rgba(249,90,31,0.85)] will-change-transform"
              />

              {NODE_THRESHOLDS.map((thresh, idx) => {
                const lit = progress >= thresh;
                return (
                  <span
                    key={idx}
                    aria-hidden="true"
                    className={`relative z-10 h-2.5 w-2.5 rounded-full transition-all duration-150 ${
                      lit
                        ? 'scale-110 bg-[#FFF1E6] shadow-[0_0_10px_2px_#FF8A3D,0_0_18px_4px_rgba(249,90,31,0.75)]'
                        : 'border border-white/25 bg-[#0E1015]'
                    }`}
                  />
                );
              })}
            </div>

            {/* Precision Beam Bar + Monospace Percentage */}
            <div className="flex items-center gap-3">
              <div className="beam-track flex-1">
                <div
                  style={{ width: `${Math.max(4, pct)}%` }}
                  className="beam-fill"
                />
              </div>
              <span className="w-9 text-right font-mono text-[10px] font-medium text-[#D6D3CB] tabular-nums-strict">
                {pct}%
              </span>
            </div>
          </div>

          {/* Subtle Skip Trigger Below Capsule */}
          <button
            type="button"
            onClick={dismiss}
            aria-label="Skip intro animation"
            className="tactile-btn relative z-10 mt-4 rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#949AA6] uppercase hover:text-[#F5F3EE] cursor-pointer"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
