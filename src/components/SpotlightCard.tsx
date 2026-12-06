import { useRef, type PointerEvent, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}

export function SpotlightCard({
  children,
  tone = 'light',
  className = '',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`group/spot relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100 ${
          tone === 'dark' ? 'spotlight-overlay-dark' : 'spotlight-overlay-light'
        }`}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
