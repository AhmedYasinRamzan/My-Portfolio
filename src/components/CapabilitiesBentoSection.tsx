import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CAPABILITY_PILLARS,
  type CapabilityPillar,
} from '../data/portfolioContent';
import { LiquidGlassSurface } from './LiquidGlassSurface';

const EASE = [0.16, 1, 0.3, 1] as const;

export function CapabilitiesBentoSection() {
  const [activeId, setActiveId] = useState<CapabilityPillar['id']>('systems');
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="capabilities"
      data-section-id="capabilities"
      className="relative z-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-3 py-1 font-mono text-[10.5px] tracking-[0.1em] text-[#D4D1C8] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E85D2A]" aria-hidden="true" />
              04 / Capabilities
            </span>
            <h2 className="mt-4 text-3xl leading-[1.06] font-semibold tracking-[-0.03em] text-[#F5F3EE] sm:text-4xl lg:text-5xl">
              Three connected{' '}
              <span className="font-editorial-italic text-[1.08em] text-[#FF6A33]">
                engineering
              </span>{' '}
              paths.
            </h2>
          </div>

          <p className="text-base leading-[1.7] text-[#B4BAC6] lg:col-span-5">
            Process analysis, workflow automation, and software development operate as
            one continuous capability. Select or focus any pillar to inspect its scope.
          </p>
        </div>

        {/* Equal-Height 3-Column Liquid Glass Curtain-Reveal Bento */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
          {CAPABILITY_PILLARS.map((pillar) => {
            const isRevealed = activeId === pillar.id;

            return (
              <LiquidGlassSurface
                key={pillar.id}
                variant={isRevealed ? 'strong' : 'card'}
                refract
                interactive
                className={`h-full transition-all duration-300 ${
                  isRevealed
                    ? 'ring-1 ring-[#E85D2A]/60'
                    : 'hover:ring-1 hover:ring-white/20'
                }`}
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveId(pillar.id)}
                  onFocus={() => setActiveId(pillar.id)}
                  onClick={() => setActiveId(pillar.id)}
                  aria-expanded={isRevealed}
                  className="relative flex h-full w-full flex-col justify-between p-7 text-left sm:p-8 lg:min-h-[430px] cursor-pointer"
                >
                  <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      y: isRevealed ? '0%' : '100%',
                      opacity: isRevealed ? 1 : 0,
                    }}
                    transition={{
                      duration: prefersReduced ? 0.01 : 0.42,
                      ease: EASE,
                    }}
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(232,93,42,0.13) 0%, rgba(232,93,42,0.03) 65%, transparent 100%)',
                    }}
                  />

                  <div className="relative z-10 flex h-full flex-col justify-between gap-7">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] uppercase tabular-nums-strict">
                        <span className={isRevealed ? 'text-[#FF6A33]' : 'text-[#949AA6]'}>
                          Branch {pillar.index}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isRevealed
                              ? 'bg-[#E85D2A] shadow-[0_0_10px_#E85D2A]'
                              : 'bg-white/25'
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-5 text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-[#F5F3EE]">
                        {pillar.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-[#D4D1C8]">
                        {pillar.tagline}
                      </p>

                      <p className="mt-3 text-sm leading-[1.68] text-[#B4BAC6]">
                        {pillar.summary}
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-5">
                      <ul className="space-y-2">
                        {pillar.focusAreas.map((area) => (
                          <li
                            key={area}
                            className="flex items-center gap-2.5 text-sm text-[#D4D1C8]"
                          >
                            <span
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                isRevealed ? 'bg-[#E85D2A]' : 'bg-white/30'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-5 font-mono text-[10.5px] text-[#949AA6]">
                        ↳ {pillar.boundaryNote}
                      </p>
                    </div>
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
