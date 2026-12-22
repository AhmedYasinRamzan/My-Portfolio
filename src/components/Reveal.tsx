import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * True scroll-driven reveal wrapper.
 * - Immediately visible when reduced motion is enabled or IntersectionObserver is unavailable.
 * - Immediately visible on mount only when already inside the initial viewport.
 * - Below-the-fold sections remain hidden until scrolled into view (no premature timeout).
 * - Lightweight passive scroll check guarantees programmatic anchor jumps never leave content hidden.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  yOffset = 18,
}: RevealProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const shouldReduce = Boolean(prefersReduced);
  const isInView = useInView(outerRef, {
    once: true,
    amount: 0.08,
    margin: '0px 0px -40px 0px',
  });
  const [revealed, setRevealed] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (shouldReduce || isInView || revealed) {
      if (shouldReduce || isInView) {
        setRevealed(true);
      }
      return;
    }

    const checkViewport = () => {
      const el = outerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.96) {
        setRevealed(true);
      }
    };

    checkViewport();
    window.addEventListener('scroll', checkViewport, { passive: true });
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkViewport);
      window.removeEventListener('resize', checkViewport);
    };
  }, [shouldReduce, isInView, revealed]);

  const visible = shouldReduce || isInView || revealed;

  return (
    <div ref={outerRef} className={className}>
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, y: yOffset }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
        transition={
          shouldReduce
            ? { duration: 0 }
            : {
                duration: 0.52,
                delay,
                ease: [0.16, 1, 0.3, 1],
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
