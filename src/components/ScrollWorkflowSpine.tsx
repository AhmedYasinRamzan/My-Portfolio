import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface SpineNode {
  num: string;
  label: string;
  href: string;
  sectionId: string;
}

const SPINE_NODES: SpineNode[] = [
  { num: '01', label: 'DIAGNOSE', href: '#hero', sectionId: 'hero' },
  { num: '02', label: 'METHOD', href: '#operate', sectionId: 'operate' },
  { num: '03', label: 'SYSTEMS', href: '#systems', sectionId: 'systems' },
  { num: '04', label: 'CAPABILITIES', href: '#stack', sectionId: 'stack' },
  { num: '05', label: 'BACKGROUND', href: '#background', sectionId: 'background' },
  { num: '06', label: 'ENGAGE', href: '#contact', sectionId: 'contact' },
];

export function ScrollWorkflowSpine({
  onNavigate,
}: {
  onNavigate: (href: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [overDark, setOverDark] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Track geometry for the 6 nodes (6 nodes * 56px spacing = 280px span between center 0 and center 5)
  const trackHeight = 280;
  const activeWireHeight = useTransform(smoothProgress, [0, 1], [0, trackHeight]);
  const packetY = useTransform(smoothProgress, [0, 1], [0, trackHeight]);

  useEffect(() => {
    const computeSpineState = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      const midY = window.innerHeight * 0.5;
      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-theme="dark"]'
      );
      let isDark = false;
      darkSections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= midY) {
          isDark = true;
        }
      });
      setOverDark(isDark);

      if (docHeight - scrollBottom < 90) {
        setActiveIndex(SPINE_NODES.length - 1);
        return;
      }

      const threshold = window.innerHeight * 0.34;
      let current = 0;

      for (let i = 0; i < SPINE_NODES.length; i++) {
        const el = document.getElementById(SPINE_NODES[i].sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = i;
        }
      }

      setActiveIndex(current);
    };

    computeSpineState();
    window.addEventListener('scroll', computeSpineState, { passive: true });
    window.addEventListener('resize', computeSpineState, { passive: true });

    return () => {
      window.removeEventListener('scroll', computeSpineState);
      window.removeEventListener('resize', computeSpineState);
    };
  }, []);

  const isWorkflowDone = activeIndex === SPINE_NODES.length - 1;

  return (
    /* Desktop (xl+): Polarity-Adaptive Live Scroll-Synced Vertical Workflow Execution Rail */
    <aside
      aria-label="Page workflow progress navigation"
      className="fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 xl:flex"
    >
      <div className="relative flex flex-col items-start">
        {/* Vertical SVG Connector Wire & Glowing Data-Packet Dot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[18px] left-[17px] w-[2px]"
          style={{ height: `${trackHeight}px` }}
        >
          <svg
            width="2"
            height={trackHeight}
            viewBox={`0 0 2 ${trackHeight}`}
            className="overflow-visible"
          >
            <line
              x1="1"
              y1="0"
              x2="1"
              y2={trackHeight}
              stroke={
                overDark
                  ? 'rgba(255, 255, 255, 0.16)'
                  : 'rgba(14, 16, 20, 0.14)'
              }
              strokeWidth="1.5"
              className="transition-colors duration-500"
            />
          </svg>

          <motion.div
            className={`absolute top-0 left-0 w-[2px] rounded-full transition-colors duration-500 ${
              isWorkflowDone
                ? 'bg-gradient-to-b from-emerald-500 via-emerald-400 to-emerald-500'
                : 'bg-gradient-to-b from-emerald-500 via-[#E6482E] to-[#E6482E]'
            }`}
            style={{
              height: prefersReduced
                ? `${(activeIndex / (SPINE_NODES.length - 1)) * trackHeight}px`
                : activeWireHeight,
            }}
          />

          {!prefersReduced && (
            <motion.span
              className={`absolute -left-[3px] top-0 h-2 w-2 rounded-full transition-colors duration-500 ${
                isWorkflowDone
                  ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]'
                  : 'bg-[#E6482E] shadow-[0_0_10px_rgba(230,72,46,0.9)]'
              }`}
              style={{ y: packetY }}
            />
          )}
        </div>

        {/* 6 Interactive Workflow Nodes */}
        <nav aria-label="Workflow sections" className="relative flex flex-col gap-5">
          {SPINE_NODES.map((node, index) => {
            const isExecuted =
              index < activeIndex || (isWorkflowDone && index === activeIndex);
            const isActive = index === activeIndex && !isWorkflowDone;

            const nodeCircleClasses = isActive
              ? overDark
                ? 'border-[#E6482E] bg-[#14171E] text-[#E6482E] shadow-[0_0_0_3px_rgba(230,72,46,0.22),0_8px_20px_rgba(0,0,0,0.45)]'
                : 'border-[#E6482E] bg-white text-[#E6482E] shadow-[0_0_0_3px_rgba(230,72,46,0.16),0_6px_18px_rgba(14,16,20,0.08)]'
              : isExecuted
                ? overDark
                  ? 'border-emerald-400/45 bg-[#14171E] text-emerald-300'
                  : 'border-emerald-700/35 bg-white text-emerald-700'
                : overDark
                  ? 'border-white/15 bg-[#14171E]/80 text-[#A1A7B3] backdrop-blur-md group-hover:border-white/45 group-hover:text-[#F5F4F0]'
                  : 'border-[#0E1014]/14 bg-[#F5F4F0]/90 text-[#424752] backdrop-blur-md group-hover:border-[#0E1014]/45 group-hover:text-[#0E1014]';

            const pillClasses =
              isActive || (isWorkflowDone && index === activeIndex)
                ? overDark
                  ? 'chrome-glass-dark translate-x-0 opacity-100 text-[#F5F4F0]'
                  : 'chrome-glass-light translate-x-0 opacity-100 text-[#0E1014]'
                : overDark
                  ? 'chrome-glass-dark pointer-events-none -translate-x-1 opacity-0 text-[#A1A7B3] group-hover:translate-x-0 group-hover:opacity-100'
                  : 'chrome-glass-light pointer-events-none -translate-x-1 opacity-0 text-[#424752] group-hover:translate-x-0 group-hover:opacity-100';

            return (
              <button
                key={node.sectionId}
                type="button"
                onClick={() => onNavigate(node.href)}
                aria-current={index === activeIndex ? 'location' : undefined}
                aria-label={`Jump to ${node.num} ${node.label}`}
                className="group relative flex h-9 items-center gap-2.5 text-left cursor-pointer"
              >
                <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center">
                  {/* Live Vermilion execution pulse ring on the currently active node */}
                  {isActive && !prefersReduced && (
                    <span
                      aria-hidden="true"
                      className="workflow-signal-pulse pointer-events-none absolute inset-0 rounded-full border border-[#E6482E]/70"
                    />
                  )}
                  <span
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[10px] font-semibold transition-all duration-500 swiss-tabular ${nodeCircleClasses}`}
                  >
                    {isExecuted ? (
                      <Check
                        className="h-3.5 w-3.5 stroke-[2.5]"
                        aria-hidden="true"
                      />
                    ) : (
                      <span>{node.num}</span>
                    )}
                  </span>
                </span>

                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.07em] uppercase whitespace-nowrap transition-all duration-500 ${pillClasses}`}
                >
                  <span
                    className={
                      isActive
                        ? 'text-[#E6482E]'
                        : isExecuted
                          ? overDark
                            ? 'text-emerald-300'
                            : 'text-emerald-700'
                          : overDark
                            ? 'text-[#A1A7B3]'
                            : 'text-[#424752]'
                    }
                  >
                    {node.num}
                  </span>{' '}
                  {node.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Completion Counter: X/6 -> DONE ✓ */}
        <div className="mt-4 flex items-center pl-0.5">
          <div
            aria-live="polite"
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.07em] uppercase transition-colors duration-500 swiss-tabular ${
              isWorkflowDone
                ? overDark
                  ? 'chrome-glass-dark border-emerald-400/35 text-emerald-300'
                  : 'chrome-glass-light border-emerald-700/25 text-emerald-700'
                : overDark
                  ? 'chrome-glass-dark text-[#A1A7B3]'
                  : 'chrome-glass-light text-[#424752]'
            }`}
          >
            {isWorkflowDone ? (
              <>
                <span>DONE</span>
                <Check className="h-3 w-3 stroke-[2.6]" aria-hidden="true" />
              </>
            ) : (
              <span>
                <span className="text-[#E6482E]">{activeIndex + 1}</span>/
                {SPINE_NODES.length}
              </span>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
