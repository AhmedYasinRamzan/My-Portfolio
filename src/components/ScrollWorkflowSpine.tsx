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
  { num: '01', label: 'AUDIT', href: '#hero', sectionId: 'hero' },
  { num: '02', label: 'DIAGNOSE', href: '#operate', sectionId: 'operate' },
  { num: '03', label: 'SYSTEMS', href: '#systems', sectionId: 'systems' },
  { num: '04', label: 'STACK', href: '#stack', sectionId: 'stack' },
  { num: '05', label: 'HUMAN', href: '#background', sectionId: 'background' },
  { num: '06', label: 'EXECUTE', href: '#contact', sectionId: 'contact' },
];

interface ScrollWorkflowSpineProps {
  onNavigate: (href: string) => void;
}

export function ScrollWorkflowSpine({ onNavigate }: ScrollWorkflowSpineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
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
    const computeActiveSection = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near the very bottom, ensure the final EXECUTE node activates cleanly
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

    computeActiveSection();
    window.addEventListener('scroll', computeActiveSection, { passive: true });
    window.addEventListener('resize', computeActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', computeActiveSection);
      window.removeEventListener('resize', computeActiveSection);
    };
  }, []);

  return (
    <>
      {/* Mobile & Tablet (< xl): Sleek 2px Signal Vermilion Scroll-Execution Wire flush beneath header */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-[74px] right-4 left-4 z-30 h-[2px] overflow-hidden rounded-full bg-black/[0.06] sm:top-[84px] sm:right-8 sm:left-8 xl:hidden"
      >
        <motion.div
          className="h-full w-full origin-left bg-[#E6482E]"
          style={{ scaleX: prefersReduced ? scrollYProgress : smoothProgress }}
        />
      </div>

      {/* Desktop (xl+): Live Scroll-Synced Vertical Liquid Glass n8n Workflow Spine */}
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
            {/* Base hairline wire */}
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
                stroke="rgba(15, 17, 21, 0.14)"
                strokeWidth="1.5"
              />
            </svg>

            {/* Live Signal Vermilion drawn wire */}
            <motion.div
              className="absolute top-0 left-0 w-[2px] rounded-full bg-[#E6482E]"
              style={{
                height: prefersReduced ? `${(activeIndex / (SPINE_NODES.length - 1)) * trackHeight}px` : activeWireHeight,
              }}
            />

            {/* Glowing Data-Packet Dot riding tip of active wire */}
            {!prefersReduced && (
              <motion.span
                className="absolute -left-[3px] top-0 h-2 w-2 rounded-full bg-[#E6482E] shadow-[0_0_10px_rgba(230,72,46,0.85)]"
                style={{ y: packetY }}
              />
            )}
          </div>

          {/* 6 Interactive Workflow Nodes */}
          <nav aria-label="Workflow sections" className="relative flex flex-col gap-5">
            {SPINE_NODES.map((node, index) => {
              const isExecuted = index < activeIndex;
              const isActive = index === activeIndex;

              return (
                <button
                  key={node.sectionId}
                  type="button"
                  onClick={() => onNavigate(node.href)}
                  aria-current={isActive ? 'location' : undefined}
                  aria-label={`Jump to ${node.num} ${node.label}`}
                  className="group relative flex h-9 items-center gap-2.5 text-left cursor-pointer"
                >
                  {/* Node Circle */}
                  <span
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-semibold transition-[border-color,background-color,color,box-shadow] duration-200 swiss-tabular ${
                      isActive
                        ? 'border-[#E6482E] bg-white/95 text-[#E6482E] shadow-[0_0_0_3px_rgba(230,72,46,0.16),0_6px_18px_rgba(15,23,42,0.08)]'
                        : isExecuted
                          ? 'border-emerald-600/35 bg-white/90 text-emerald-700 shadow-[0_2px_10px_rgba(15,23,42,0.05)]'
                          : 'border-white/90 bg-white/70 text-[#3D434D]/75 ring-1 ring-black/[0.07] backdrop-blur-md group-hover:border-[#0F1115]/40 group-hover:text-[#0F1115]'
                    }`}
                  >
                    {isExecuted ? (
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                    ) : (
                      <span>{node.num}</span>
                    )}
                  </span>

                  {/* Frosted Glass Label Pill: Always expanded for Active, subtle hover reveal for others */}
                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.07em] uppercase whitespace-nowrap transition-[opacity,transform] duration-200 ${
                      isActive
                        ? 'glass-panel-strong translate-x-0 opacity-100 text-[#0F1115]'
                        : 'glass-surface-lite pointer-events-none -translate-x-1 opacity-0 text-[#3D434D] group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                  >
                    <span className={isActive ? 'text-[#E6482E]' : 'text-[#3D434D]/75'}>
                      {node.num}
                    </span>{' '}
                    {node.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
