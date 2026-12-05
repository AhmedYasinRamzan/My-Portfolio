import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface PathLayerProps {
  position: number;
  reducedMotion: boolean;
  subtle?: boolean;
}

function FloatingPathSet({ position, reducedMotion, subtle }: PathLayerProps) {
  // 14 curated layered Bezier workflow curves per mirrored side (high visual depth, 60fps friendly)
  const paths = Array.from({ length: 14 }, (_, index) => {
    const i = index * 2.2;
    const isVermilion = index === 4 || (position === -1 && index === 10);
    const baseOpacity = subtle
      ? 0.08 + index * 0.011
      : 0.12 + index * 0.012;

    return {
      id: `${position}-${index}`,
      d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
        380 - i * 5 * position
      } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
        152 - i * 5 * position
      } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
        684 - i * 5 * position
      } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
      stroke: isVermilion ? '#E6482E' : '#1E293B',
      width: isVermilion ? 1.15 : 0.65 + index * 0.04,
      opacity: isVermilion ? (subtle ? 0.16 : 0.24) : Math.min(baseOpacity, 0.28),
      duration: 22 + (index % 5) * 4,
    };
  });

  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 696 316"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {paths.map((path) =>
        reducedMotion ? (
          <path
            key={path.id}
            d={path.d}
            stroke={path.stroke}
            strokeWidth={path.width}
            strokeOpacity={path.opacity}
          />
        ) : (
          <motion.path
            key={path.id}
            d={path.d}
            stroke={path.stroke}
            strokeWidth={path.width}
            strokeOpacity={path.opacity}
            initial={{ pathLength: 0.35, opacity: path.opacity * 0.75 }}
            animate={{
              pathLength: 1,
              opacity: [path.opacity * 0.65, path.opacity, path.opacity * 0.65],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: path.duration,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        )
      )}
    </svg>
  );
}

interface FloatingPathsBackgroundProps {
  subtle?: boolean;
}

export function FloatingPathsBackground({ subtle = false }: FloatingPathsBackgroundProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="absolute inset-0">
        <FloatingPathSet position={1} reducedMotion={reducedMotion} subtle={subtle} />
      </div>
      <div className="absolute inset-0">
        <FloatingPathSet position={-1} reducedMotion={reducedMotion} subtle={subtle} />
      </div>
    </div>
  );
}
