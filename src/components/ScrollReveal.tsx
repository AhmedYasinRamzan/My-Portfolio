import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

interface MaskedHeadlineProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function MaskedHeadline({
  children,
  className = '',
  delay = 0,
}: MaskedHeadlineProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  // Observe the non-transformed outer wrapper with amount: 'some' so headings ALWAYS reveal reliably
  const isInView = useInView(containerRef, { once: true, amount: 'some' });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
        transition={{
          duration: 0.62,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface HairlineRuleProps {
  className?: string;
  delay?: number;
  tone?: 'light' | 'dark';
}

export function HairlineRule({
  className = '',
  delay = 0,
  tone = 'light',
}: HairlineRuleProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 'some' });

  const lineColor = tone === 'dark' ? 'bg-white/[0.12]' : 'bg-[#0E1014]/[0.10]';

  if (prefersReduced) {
    return (
      <div
        aria-hidden="true"
        className={`h-px w-full ${lineColor} ${className}`}
      />
    );
  }

  return (
    <div ref={containerRef} aria-hidden="true" className={`w-full ${className}`}>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{
          duration: 0.72,
          delay,
          ease: EDITORIAL_EASE,
        }}
        className={`h-px w-full origin-left ${lineColor}`}
      />
    </div>
  );
}

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  index?: number;
}

export function EditorialReveal({
  children,
  className = '',
  index = 0,
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 'some' });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{
          duration: 0.55,
          delay: index * 0.07,
          ease: EDITORIAL_EASE,
        }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
