import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

/**
 * Atlas-style floating right-edge warm-white scroll indicator pill
 * (matches Atlas Motion's #scroll-indicator__bar thumb tracking scroll).
 */
export function AtlasChrome() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });
  const thumbTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
  const thumbTranslateY = useTransform(smoothProgress, [0, 1], ['0%', '-100%']);

  return (
    <>
      {/* Subtle Architectural Outer Frame Lines (desktop only; dynamic viewfinder runs on canvas) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        <div className="mx-auto grid h-full max-w-[1360px] grid-cols-4 px-4 sm:grid-cols-8 sm:px-8 lg:grid-cols-12">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div
              key={idx}
              className="h-full border-l border-[#FFFDE0]/[0.03] last:border-r"
            />
          ))}
        </div>
      </div>

      {/* Right-Edge Floating Warm-White Scroll Pill Thumb */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-20 right-2 bottom-10 z-40 hidden w-[6px] sm:block"
      >
        <div className="relative h-full w-full bg-[#FFFDE0]/[0.06]">
          <motion.div
            className="absolute left-0 h-[140px] w-full bg-[#FFFDE0]/90 will-change-transform"
            style={
              prefersReduced
                ? { top: '0%' }
                : { top: thumbTop, y: thumbTranslateY }
            }
          />
        </div>
      </div>
    </>
  );
}

/**
 * 30-spoke radial stator precision ring SVG (inspired by Atlas Motion emblem).
 * Optionally rotates smoothly with page scroll.
 */
export function AtlasRadialEmblem({
  size = 28,
  spinOnScroll = false,
  className = '',
}: {
  size?: number;
  spinOnScroll?: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 240]);

  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      style={
        spinOnScroll && !prefersReduced
          ? { rotate }
          : undefined
      }
    >
      <circle
        cx="32"
        cy="32"
        r="28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.35"
      />
      <circle
        cx="32"
        cy="32"
        r="11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      {spokes.map((angle) => (
        <line
          key={angle}
          x1="32"
          y1="6"
          x2="32"
          y2="19"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeOpacity="0.85"
          transform={`rotate(${angle} 32 32)`}
        />
      ))}
    </motion.svg>
  );
}

/**
 * 8-point CAD anchor ticks for .cad-frame containers:
 * Top-left & bottom-right corners come from CSS ::before/::after;
 * this component adds top-right, bottom-left, and all 4 mid-edge 4px #FFFDE0 anchor dots.
 */
export function CadCornerTicks() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[2px] -right-[2px] h-[4px] w-[4px] bg-[#FFFDE0]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[2px] -left-[2px] h-[4px] w-[4px] bg-[#FFFDE0]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[2px] left-1/2 h-[4px] w-[4px] -translate-x-1/2 bg-[#FFFDE0]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[2px] left-1/2 h-[4px] w-[4px] -translate-x-1/2 bg-[#FFFDE0]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-[2px] h-[4px] w-[4px] -translate-y-1/2 bg-[#FFFDE0]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-[2px] h-[4px] w-[4px] -translate-y-1/2 bg-[#FFFDE0]"
      />
    </>
  );
}
