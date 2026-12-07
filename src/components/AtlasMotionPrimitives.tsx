import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

const ATLAS_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Atlas Motion signature word-by-word opacity + blur + rise reveal.
 * Attaches useInView to a non-transformed outer wrapper so text never stays hidden.
 */
export function AtlasBlurReveal({
  text,
  className = '',
  as = 'h2',
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <div ref={ref}>
      <Tag className={className}>
        {words.map((word, idx) => (
          <motion.span
            key={`${word}-${idx}`}
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={
              isInView
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 18, filter: 'blur(6px)' }
            }
            transition={{
              duration: 0.55,
              delay: delay + Math.min(idx * 0.035, 0.45),
              ease: ATLAS_EASE,
            }}
            className="mr-[0.26em] inline-block will-change-transform"
          >
            {word}
          </motion.span>
        ))}
      </Tag>
    </div>
  );
}

/**
 * Architectural 1px hairline rule that draws left-to-right on scroll into view.
 */
export function AtlasLineDraw({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();

  return (
    <div ref={ref} className={`w-full overflow-hidden ${className}`}>
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? false : { scaleX: 0 }}
        animate={isInView || prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.75, ease: ATLAS_EASE }}
        className="h-px w-full origin-left bg-[#FFFDE0]/[0.16]"
      />
    </div>
  );
}

/**
 * Crisp CAD card / ledger row scroll reveal with staggered index delay.
 */
export function AtlasCadReveal({
  children,
  index = 0,
  className = '',
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        animate={
          isInView || prefersReduced
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 24 }
        }
        transition={{
          duration: 0.55,
          delay: Math.min(index * 0.06, 0.36),
          ease: ATLAS_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
