import { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { PERSPECTIVE_CONTENT } from '../data/portfolioContent';
import { LiquidGlassSurface } from './LiquidGlassSurface';
import { BrandChevronMark } from './RelayNavbar';

const EASE = [0.16, 1, 0.3, 1] as const;

export function PerspectivePlateSection() {
  const plateWrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardsInView = useInView(cardsRef, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();

  // Relay-style kinetic contrast plate expansion on scroll
  const { scrollYProgress } = useScroll({
    target: plateWrapperRef,
    offset: ['start 92%', 'end 20%'],
  });

  const plateScale = useTransform(
    scrollYProgress,
    [0, 0.38, 0.72, 1],
    [0.93, 1, 1, 0.96]
  );

  return (
    <section
      id="perspective"
      data-section-id="perspective"
      className="relative z-20 px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Relay Signature Mid-Page Kinetic Signal Ember Contrast Plate */}
        <div ref={plateWrapperRef}>
          <motion.div
            style={prefersReduced ? undefined : { scale: plateScale }}
            className="dot-matrix-ember relative overflow-hidden rounded-[32px] bg-[#E85D2A] px-7 py-14 text-[#07080A] shadow-[0_32px_80px_rgba(232,93,42,0.22)] will-change-transform sm:px-12 sm:py-20 lg:px-16"
          >
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <BrandChevronMark size={30} inverted />
                  <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#07080A]/75 uppercase">
                    {PERSPECTIVE_CONTENT.eyebrow}
                  </span>
                </div>

                <h2 className="mt-6 max-w-[16ch] text-4xl leading-[0.98] font-semibold tracking-[-0.035em] text-[#07080A] sm:text-5xl lg:text-6xl">
                  {PERSPECTIVE_CONTENT.headlineLead}{' '}
                  <span className="font-editorial-italic text-[1.08em]">
                    {PERSPECTIVE_CONTENT.headlineItalic}
                  </span>{' '}
                  {PERSPECTIVE_CONTENT.headlineTrail}
                </h2>
              </div>

              <p className="max-w-[40ch] text-base leading-[1.65] font-medium text-[#07080A]/80 sm:text-lg">
                {PERSPECTIVE_CONTENT.lead}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Three Liquid Glass Operating Principles (Blur-to-Sharp Settle) */}
        <div
          ref={cardsRef}
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {PERSPECTIVE_CONTENT.principles.map((principle, idx) => (
            <motion.div
              key={principle.number}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, y: 20, filter: 'blur(8px)' }
              }
              animate={
                cardsInView || prefersReduced
                  ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                  : { opacity: 0, y: 20, filter: 'blur(8px)' }
              }
              transition={{
                duration: 0.62,
                delay: idx * 0.08,
                ease: EASE,
              }}
            >
              <LiquidGlassSurface
                variant="card"
                refract
                interactive
                className="h-full p-7 sm:p-8"
              >
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-[#949AA6] uppercase tabular-nums-strict">
                  <span>Principle {principle.number}</span>
                  <span
                    className="h-2 w-2 rounded-full bg-[#E85D2A]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 text-xl leading-[1.22] font-semibold tracking-[-0.02em] text-[#F5F3EE]">
                  {principle.statement}
                </h3>

                <p className="mt-3 text-sm leading-[1.7] text-[#949AA6]">
                  {principle.detail}
                </p>
              </LiquidGlassSurface>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
