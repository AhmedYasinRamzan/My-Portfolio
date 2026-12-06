import { useEffect, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

export interface CanvasNodeMeta {
  code: string;
  label: string;
  href: string;
  sectionId: string;
}

export const CANVAS_NODES: CanvasNodeMeta[] = [
  { code: '00', label: 'TRIGGER', href: '#hero', sectionId: 'hero' },
  { code: '01', label: 'DIAGNOSE', href: '#diagnose', sectionId: 'diagnose' },
  { code: '02', label: 'SYSTEMS', href: '#systems', sectionId: 'systems' },
  { code: '03', label: 'PROTOCOL', href: '#protocol', sectionId: 'protocol' },
  { code: '04', label: 'ENGAGE', href: '#contact', sectionId: 'contact' },
];

interface CanvasNavbarProps {
  onNavigate: (href: string) => void;
}

export function CanvasNavbar({ onNavigate }: CanvasNavbarProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [percent, setPercent] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const pct = Math.max(0, Math.min(100, Math.round(latest * 100)));
    setPercent((prev) => (prev === pct ? prev : pct));
  });

  useEffect(() => {
    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 100) {
        setActiveIndex(CANVAS_NODES.length - 1);
        return;
      }

      const threshold = window.innerHeight * 0.35;
      let current = 0;
      for (let i = 0; i < CANVAS_NODES.length; i++) {
        const el = document.getElementById(CANVAS_NODES[i].sectionId);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = i;
        }
      }
      setActiveIndex(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const current = CANVAS_NODES[activeIndex] ?? CANVAS_NODES[0];
  const isComplete = activeIndex === CANVAS_NODES.length - 1;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <div className="chrome-glass-dark relative mx-auto flex h-14 max-w-[1240px] items-center justify-between overflow-hidden rounded-full px-4 sm:px-6">
        {/* Left: Identity */}
        <button
          type="button"
          onClick={() => onNavigate('#hero')}
          className="group flex items-center gap-2.5 text-left cursor-pointer"
          aria-label="Return to top"
        >
          <span className="relative flex h-2.5 w-2.5 items-center justify-center">
            {!prefersReduced && (
              <span
                className={`signal-pulse-ring absolute inline-flex h-full w-full rounded-full ${
                  isComplete ? 'bg-[#22C55E]' : 'bg-[#FF4F2B]'
                }`}
              />
            )}
            <span
              className={`relative inline-flex h-2 w-2 rounded-full transition-colors duration-300 ${
                isComplete ? 'bg-[#22C55E]' : 'bg-[#FF4F2B]'
              }`}
            />
          </span>
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#F3F2EE] uppercase">
            Ahmed Yasin
          </span>
        </button>

        {/* Center: Live Scroll-Synced Node Sequence */}
        <nav
          aria-label="Workflow node navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {CANVAS_NODES.map((node, idx) => {
            const done = idx < activeIndex || (isComplete && idx === activeIndex);
            const active = idx === activeIndex;
            return (
              <button
                key={node.sectionId}
                type="button"
                onClick={() => onNavigate(node.href)}
                aria-current={active ? 'location' : undefined}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase transition-all duration-200 cursor-pointer ${
                  active
                    ? isComplete
                      ? 'bg-[#22C55E]/15 text-[#22C55E]'
                      : 'bg-white/[0.08] text-[#F3F2EE]'
                    : done
                      ? 'text-[#8A909E] hover:text-[#F3F2EE]'
                      : 'text-[#8A909E]/60 hover:text-[#F3F2EE]'
                }`}
              >
                {done && !active ? (
                  <Check className="h-3 w-3 text-[#22C55E]" aria-hidden="true" />
                ) : (
                  <span
                    className={`swiss-tabular ${
                      active
                        ? isComplete
                          ? 'text-[#22C55E]'
                          : 'text-[#FF4F2B]'
                        : 'text-[#8A909E]/70'
                    }`}
                  >
                    {node.code}
                  </span>
                )}
                <span>{node.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile Center: Compact Live Telemetry */}
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] uppercase md:hidden">
          <span className={isComplete ? 'text-[#22C55E]' : 'text-[#FF4F2B]'}>
            {current.code}/04
          </span>
          <span className="text-[#F3F2EE]">{current.label}</span>
          <span className="swiss-tabular text-[#8A909E]">{percent}%</span>
        </div>

        {/* Right: Direct Action + Live % */}
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[10px] tracking-[0.1em] text-[#8A909E] swiss-tabular lg:inline">
            {isComplete ? '100% · COMPLETE' : `${percent}% · LIVE`}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('#contact')}
            className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-[#F3F2EE] px-4 text-xs font-semibold text-[#06070A] transition-all duration-200 hover:bg-[#FF4F2B] hover:text-white cursor-pointer"
          >
            <span>Start Review</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Bottom Hairline Scroll-Completion Conduit */}
        <motion.div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left ${
            isComplete
              ? 'bg-[#22C55E]'
              : 'bg-gradient-to-r from-[#FF4F2B] via-[#FF7A59] to-[#22C55E]'
          }`}
          style={{ scaleX: prefersReduced ? 1 : smoothScaleX }}
        />
      </div>
    </header>
  );
}
