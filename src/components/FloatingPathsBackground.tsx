import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface PathLayerProps {
  position: number;
  reducedMotion: boolean;
  subtle?: boolean;
}

function FloatingPathSet({ position, reducedMotion, subtle }: PathLayerProps) {
  // 14 curated layered Bezier workflow curves per mirrored side (#64748B 0.18-0.32 + 2 subtle Vermilion 0.22)
  const paths = Array.from({ length: 14 }, (_, index) => {
    const i = index * 2.2;
    const isVermilion =
      (position === 1 && index === 4) || (position === -1 && index === 9);
    const slateOpacity = subtle
      ? Math.min(0.15 + index * 0.01, 0.26)
      : Math.min(0.18 + index * 0.011, 0.32);

    return {
      id: `${position}-${index}`,
      d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
        380 - i * 5 * position
      } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
        152 - i * 5 * position
      } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
        684 - i * 5 * position
      } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
      stroke: isVermilion ? '#E6482E' : '#64748B',
      width: isVermilion ? 1.35 : 0.75 + index * 0.045,
      opacity: isVermilion ? (subtle ? 0.18 : 0.22) : slateOpacity,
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
            initial={{ pathLength: 0.4, opacity: path.opacity * 0.85 }}
            animate={{
              pathLength: 1,
              opacity: [path.opacity * 0.78, path.opacity, path.opacity * 0.78],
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
