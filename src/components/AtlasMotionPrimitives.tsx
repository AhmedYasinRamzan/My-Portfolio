import { useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

const ATLAS_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Atlas Motion directional per-character vertical roll on hover (`.is-flipper`).
 * Direction follows cursor horizontal entry; respects prefers-reduced-motion
 * and exposes clean aria-label text for screen readers.
 */
export function AtlasFlipText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [reverse, setReverse] = useState(false);

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  const chars = Array.from(text);
  const total = Math.max(1, chars.length - 1);

  const handleMouseEnter = (e: MouseEvent<HTMLSpanElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const enteredFromRight = e.clientX > rect.left + rect.width / 2;
    setReverse(enteredFromRight);
  };

  return (
    <span
      onMouseEnter={handleMouseEnter}
      aria-label={text}
      className={`atlas-flip-word ${className}`}
    >
      {chars.map((char, idx) => {
        const order = reverse ? total - idx : idx;
        const delayMs = Math.min(order * 18, 220);
        const displayChar = char === ' ' ? '\u00A0' : char;
        return (
          <span
            key={`${idx}-${char}`}
            aria-hidden="true"
            className="atlas-flip-slot"
          >
            <span
              className="atlas-flip-track"
              style={{ '--char-delay': `${delayMs}ms` } as CSSProperties}
            >
              <span>{displayChar}</span>
              <span className="atlas-flip-clone-char">{displayChar}</span>
            </span>
          </span>
        );
      })}
    </span>
  );
}

/**
 * Atlas Motion scroll-reversible statement reveal (matches `#home-intro`):
 * characters unblur & fade in as the section enters, and re-blur as it exits.
 */
export function AtlasScrollBlurStatement({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 15%'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.28, 0.72, 1], [0.12, 1, 1, 0.12]);
  const filter = useTransform(
    scrollYProgress,
    [0, 0.28, 0.72, 1],
    ['blur(8px)', 'blur(0px)', 'blur(0px)', 'blur(8px)']
  );
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [28, 0, 0, -28]);

  if (prefersReduced) {
    return (
      <div ref={containerRef}>
        <p className={className}>{text}</p>
      </div>
    );
  }

  return (
    <div ref={containerRef}>
      <motion.p
        style={{ opacity, filter, y }}
        className={`will-change-transform ${className}`}
      >
        {text}
      </motion.p>
    </div>
  );
}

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
