import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CAPABILITY_PILLARS,
  type CapabilityPillar,
} from '../data/portfolioContent';
import { LiquidGlassSurface } from './LiquidGlassSurface';

const EASE = [0.22, 1, 0.36, 1] as const;

export function CapabilitiesBentoSection() {
  const [activeId, setActiveId] = useState<CapabilityPillar['id']>('diagnostics');
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="capabilities"
      data-section-id="capabilities"
      className="relative z-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px]">
        <motion.div
          initial={
            prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }
          }
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: EASE }}
          className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10.5px] tracking-[0.12em] text-[#D6D3CB] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F95A1F]" aria-hidden="true" />
              04 / Capabilities
            </span>
            <h2 className="mt-4 text-3xl leading-[1.04] font-semibold tracking-[-0.035em] text-[#F5F3EE] sm:text-4xl lg:text-5xl">
              Three connected{' '}
              <span className="font-editorial-italic text-[1.08em] text-[#F95A1F]">
                disciplines.
              </span>
            </h2>
          </div>

          <p className="text-base leading-[1.68] text-[#B4BAC6] lg:col-span-5">
            Diagnostics first, guarded automation second, custom internal tools where
            connectors stop.
          </p>
        </motion.div>

        {/* 3 Tight Equal-Height Liquid-Glass Pillars */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
          {CAPABILITY_PILLARS.map((pillar) => {
            const isRevealed = activeId === pillar.id;

            return (
              <LiquidGlassSurface
                key={pillar.id}
                variant={isRevealed ? 'strong' : 'card'}
                refract
                interactive
                className={`h-full rounded-[26px] transition-all duration-300 ${
                  isRevealed
                    ? 'border-[#F95A1F]/60 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.75),0_0_40px_rgba(249,90,31,0.16)]'
                    : ''
                }`}
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveId(pillar.id)}
                  onFocus={() => setActiveId(pillar.id)}
                  onClick={() => setActiveId(pillar.id)}
                  aria-expanded={isRevealed}
                  className="relative flex h-full w-full flex-col justify-between p-7 text-left sm:p-8 cursor-pointer"
                >
                  <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      opacity: isRevealed ? 1 : 0,
                    }}
                    transition={{
                      duration: prefersReduced ? 0.01 : 0.35,
                      ease: EASE,
                    }}
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(249,90,31,0.14) 0%, rgba(249,90,31,0.03) 65%, transparent 100%)',
                    }}
                  />

                  <div className="relative z-10 flex h-full flex-col justify-between gap-7">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] uppercase">
                        <span className={isRevealed ? 'text-[#FF8A3D]' : 'text-[#949AA6]'}>
                          {pillar.index}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isRevealed
                              ? 'bg-[#F95A1F] shadow-[0_0_10px_#F95A1F]'
                              : 'bg-white/20'
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-5 text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-[#F5F3EE]">
                        {pillar.title}
                      </h3>

                      <p className="mt-3 text-sm leading-[1.68] text-[#D6D3CB]">
                        {pillar.summary}
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-white/10 pt-5">
                      {pillar.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-2.5 text-sm text-[#B4BAC6]"
                        >
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              isRevealed ? 'bg-[#F95A1F]' : 'bg-white/30'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              </LiquidGlassSurface>
            );
          })}
        </div>
      </div>
    </section>
  );
}
