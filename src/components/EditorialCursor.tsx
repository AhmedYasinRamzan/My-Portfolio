import { useEffect, useRef, useState } from 'react';

function isNativeInputTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest('input, textarea, select, [contenteditable="true"]')
  );
}

export function EditorialCursor() {
  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const lastLabelRef = useRef<string>('');
  const visibleRef = useRef<boolean>(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    evaluate();
    finePointer.addEventListener('change', evaluate);
    reducedMotion.addEventListener('change', evaluate);

    return () => {
      finePointer.removeEventListener('change', evaluate);
      reducedMotion.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const setCursorVisibility = (show: boolean) => {
      const root = rootRef.current;
      if (!root || visibleRef.current === show) return;
      visibleRef.current = show;
      root.style.opacity = show ? '1' : '0';
    };

    const setCursorLabel = (label: string) => {
      if (lastLabelRef.current === label) return;
      lastLabelRef.current = label;

      const dot = dotRef.current;
      const ring = ringRef.current;
      const pill = pillRef.current;
      if (!dot || !ring || !pill) return;

      if (label) {
        pill.textContent = label;
        pill.style.opacity = '1';
        pill.style.transform = 'translate3d(14px, -12px, 0) scale(1)';
        ring.style.transform = 'translate3d(-50%, -50%, 0) scale(1.25)';
        ring.style.borderColor = 'rgba(230, 72, 46, 0.55)';
        dot.style.transform = 'translate3d(-50%, -50%, 0) scale(0.85)';
      } else {
        pill.style.opacity = '0';
        pill.style.transform = 'translate3d(10px, -12px, 0) scale(0.92)';
        ring.style.transform = 'translate3d(-50%, -50%, 0) scale(1)';
        ring.style.borderColor = 'rgba(17, 17, 17, 0.28)';
        dot.style.transform = 'translate3d(-50%, -50%, 0) scale(1)';
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        setCursorVisibility(false);
        return;
      }

      const root = rootRef.current;
      if (!root) return;

      // Pure GPU-composited transform update on pointermove (zero rAF idle loop, zero top/left)
      root.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;

      if (isNativeInputTarget(event.target)) {
        setCursorVisibility(false);
        setCursorLabel('');
        return;
      }

      setCursorVisibility(true);

      const cursorEl =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>('[data-cursor]')
          : null;
      const nextLabel = cursorEl?.dataset.cursor?.trim() || '';
      setCursorLabel(nextLabel);
    };

    const handlePointerLeave = () => {
      setCursorVisibility(false);
      setCursorLabel('');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[65] opacity-0 transition-opacity duration-150 will-change-transform"
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    >
      {/* 22px hairline ring */}
      <span
        ref={ringRef}
        className="absolute top-0 left-0 h-[22px] w-[22px] rounded-full border border-[#111111]/30 transition-[transform,border-color] duration-150 ease-out"
        style={{ transform: 'translate3d(-50%, -50%, 0)' }}
      />

      {/* 7px Signal Vermilion dot */}
      <span
        ref={dotRef}
        className="absolute top-0 left-0 h-[7px] w-[7px] rounded-full bg-[#E6482E] transition-transform duration-150 ease-out"
        style={{ transform: 'translate3d(-50%, -50%, 0)' }}
      />

      {/* Context-aware frosted hairline cue pill (no backdrop-filter for zero-lag compositing) */}
      <span
        ref={pillRef}
        className="absolute top-0 left-0 rounded-full border border-[#0F1115]/15 bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.08em] text-[#0F1115] shadow-sm whitespace-nowrap opacity-0 transition-[transform,opacity] duration-150 ease-out"
        style={{ transform: 'translate3d(10px, -12px, 0) scale(0.92)' }}
      />
    </div>
  );
}
