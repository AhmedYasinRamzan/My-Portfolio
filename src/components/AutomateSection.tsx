import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { AUTOMATION_AREAS } from '../data/siteContent';
import { AtlasRadialEmblem, CadCornerTicks } from './AtlasChrome';
import { AtlasCadReveal, AtlasLineDraw } from './AtlasMotionPrimitives';

export function AutomateSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const oddColumnY = useTransform(smooth, [0, 1], [32, -16]);
  const evenColumnY = useTransform(smooth, [0, 1], [-12, 24]);

  return (
    <section
      ref={sectionRef}
      id="automate"
      className="atlas-topo-bg relative z-20 border-b border-[#FFFDE0]/[0.12] bg-[#121211] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="pb-10">
          <p className="text-[11px] font-medium tracking-[0.16em] text-[#F65893] uppercase">
            03 — Capabilities
          </p>
          <h2 className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-3xl font-medium leading-[0.94] tracking-[-0.04em] text-[#FFFDE0] uppercase sm:text-5xl lg:text-6xl">
            <span>WHAT I</span>
            <AtlasRadialEmblem
              size={44}
              spinOnScroll
              className="inline-block text-[#FFFDE0]"
            />
            <span>CAN AUTOMATE</span>
          </h2>
          <AtlasLineDraw className="mt-8" />
        </div>

        {/* Staggered CAD-Bordered Cards with Opposing Scroll Parallax */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {AUTOMATION_AREAS.map((area, idx) => (
            <motion.div
              key={area.title}
              style={
                prefersReduced
                  ? undefined
                  : { y: idx % 2 === 1 ? oddColumnY : evenColumnY }
              }
              className="will-change-transform"
            >
              <AtlasCadReveal index={idx} className="h-full">
                <div className="cad-frame flex h-full flex-col justify-between p-6">
                  <CadCornerTicks />
                  <div>
                    <div className="flex items-center justify-between border-b border-[#FFFDE0]/[0.12] pb-3 text-[11px] tracking-[0.14em] text-[#999999] uppercase atlas-tabular">
                      <span>MODULE 0{idx + 1}</span>
                      <span
                        className="h-1.5 w-1.5 bg-[#F65893]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-5 text-base font-medium leading-snug tracking-[-0.01em] text-[#FFFDE0] uppercase">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.65] font-light text-[#C0C0C0]">
                      {area.description}
                    </p>
                  </div>
                </div>
              </AtlasCadReveal>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
