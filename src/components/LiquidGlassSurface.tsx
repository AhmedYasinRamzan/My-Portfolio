import { useRef, type PointerEvent, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

interface LiquidGlassSurfaceProps {
  children: ReactNode;
  className?: string;
  variant?: 'card' | 'strong' | 'pill' | 'window';
  interactive?: boolean;
  refract?: boolean;
  tilt3d?: boolean;
}

/**
 * Reusable Liquid Glass & Glassmorphism surface primitive.
 *
 * - Combines smoked translucent glass, Fresnel top specular rim, ember bottom bounce,
 *   and progressive SVG <feDisplacementMap> refraction on Chromium.
 * - Pointer tracking updates CSS variables (--glass-x / --glass-y) directly on the DOM
 *   node for 60fps specular glare with zero React re-renders.
 * - Optional `tilt3d` adds Relay-style perspective spring tilt on desktop mice.
 * - Never applies Framer Motion `layout` on a backdrop-filter container to avoid Chrome flashes.
 */
export function LiquidGlassSurface({
  children,
  className = '',
  variant = 'card',
  interactive = true,
  refract = false,
  tilt3d = false,
}: LiquidGlassSurfaceProps) {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 170, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 170, damping: 24 });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !surfaceRef.current) return;
    const rect = surfaceRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (interactive) {
      surfaceRef.current.style.setProperty('--glass-x', `${x}px`);
      surfaceRef.current.style.setProperty('--glass-y', `${y}px`);
    }

    if (tilt3d && !prefersReduced) {
      const nx = x / Math.max(1, rect.width) - 0.5;
      const ny = y / Math.max(1, rect.height) - 0.5;
      rawRotateY.set(nx * 7);
      rawRotateX.set(-ny * 6);
    }
  };

  const handlePointerLeave = () => {
    if (tilt3d && !prefersReduced) {
      rawRotateX.set(0);
      rawRotateY.set(0);
    }
  };

  const baseClass =
    variant === 'pill'
      ? 'liquid-glass-pill rounded-full'
      : variant === 'strong'
        ? 'liquid-glass-strong rounded-3xl'
        : variant === 'window'
          ? 'liquid-glass-strong rounded-[26px]'
          : 'liquid-glass rounded-3xl';

  const combinedClass = [
    baseClass,
    refract ? 'liquid-glass-refract' : '',
    interactive ? 'liquid-glass-interactive' : '',
    'flex flex-col overflow-hidden',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (tilt3d && !prefersReduced) {
    return (
      <div style={{ perspective: '1200px' }}>
        <motion.div
          ref={surfaceRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className={combinedClass}
        >
          <span className="liquid-glass-rim" aria-hidden="true" />
          {interactive && <span className="liquid-glass-glare" aria-hidden="true" />}
          <div className="relative z-10 flex flex-1 flex-col">{children}</div>
        </motion.div>
      </div>
    );
  }

  return (
    <div
      ref={surfaceRef}
      onPointerMove={interactive ? handlePointerMove : undefined}
      className={combinedClass}
    >
      <span className="liquid-glass-rim" aria-hidden="true" />
      {interactive && <span className="liquid-glass-glare" aria-hidden="true" />}
      <div className="relative z-10 flex flex-1 flex-col">{children}</div>
    </div>
  );
}
