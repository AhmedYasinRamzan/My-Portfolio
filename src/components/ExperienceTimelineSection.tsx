import { motion, useReducedMotion } from 'motion/react';
import {
  FLAGSHIP_EXPERIENCE,
  FOUNDATIONAL_EXPERIENCE,
} from '../data/portfolioContent';
import { LiquidGlassSurface } from './LiquidGlassSurface';

const EASE = [0.22, 1, 0.36, 1] as const;

export function ExperienceTimelineSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      data-section-id="experience"
      className="relative z-20 px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Oversized Editorial Centerpiece Header */}
        <motion.div
          initial={
            prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }
          }
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: EASE }}
          className="pb-14"
        >
          <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.14em] text-[#D6D3CB] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#F95A1F] shadow-[0_0_8px_#F95A1F]"
              aria-hidden="true"
            />
            05 / Experience
          </span>

          <h2 className="mt-6 text-[clamp(2.5rem,5.4vw,4.65rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-[#F5F3EE]">
            Where I&apos;ve{' '}
            <span className="font-editorial-italic text-[1.08em] text-[#F95A1F]">
              engineered
            </span>{' '}
            real operations.
          </h2>
        </motion.div>

        {/* UNIFIED VERTICAL LIGHT-RAIL SPINE CONNECTING ALL 5 EXPERIENCE ROLES */}
        <div className="relative pl-6 sm:pl-10">
          {/* Continuous Glowing Vertical Safety-Orange Light-Rail Spine */}
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-1.5 w-[2px] rounded-full bg-gradient-to-b from-[#FFF1E6] via-[#F95A1F] to-[#F95A1F]/35 shadow-[0_0_16px_rgba(249,90,31,0.7)] sm:left-2.5"
          />

          <div className="space-y-6">
            {/* TOP FLAGSHIP TIER: EMLAK REALTY (2 Distinct Prominent Role Cards) */}
            {FLAGSHIP_EXPERIENCE.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, y: 16, filter: 'blur(6px)' }
                }
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
                className="relative"
              >
                {/* Flagship Spine Node Anchor */}
                <span
                  aria-hidden="true"
                  className="absolute top-10 -left-[23px] h-3.5 w-3.5 rounded-full border-2 border-[#08090B] bg-[#FFF1E6] shadow-[0_0_14px_3px_#F95A1F] sm:-left-[37px]"
                />

                <LiquidGlassSurface
                  variant="strong"
                  refract
                  interactive
                  className="rounded-[28px] border-l-[3px] border-l-[#F95A1F] p-7 sm:p-10 lg:p-12"
                >
                  <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.1em] text-[#FF8A3D] uppercase tabular-nums-strict">
                        <span>{item.period}</span>
                        <span aria-hidden="true" className="text-white/25">
                          ·
                        </span>
                        <span className="text-[#B4BAC6]">{item.location}</span>
                      </div>

                      <h3 className="mt-3 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#F5F3EE] sm:text-4xl">
                        {item.company}
                      </h3>

                      <p className="mt-2 text-base font-medium text-[#FFF1E6]">
                        {item.role}
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                      <p className="text-base leading-[1.75] text-[#D6D3CB] sm:text-[17px]">
                        {item.summary}
                      </p>

                      {item.scopeTags && item.scopeTags.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-2">
                          {item.scopeTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[#F95A1F]/35 bg-[#F95A1F]/10 px-3 py-1 font-mono text-[10.5px] font-medium text-[#FFF1E6]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </LiquidGlassSurface>
              </motion.div>
            ))}

            {/* FOUNDATIONAL EXPERIENCE TIER: Connected on the Exact Same Vertical Spine */}
            {FOUNDATIONAL_EXPERIENCE.map((role, idx) => (
              <motion.div
                key={role.id}
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, y: 16, filter: 'blur(6px)' }
                }
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                className="relative"
              >
                {/* Matched Spine Node Anchor */}
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[22px] h-3 w-3 rounded-full border-2 border-[#08090B] bg-[#F95A1F] shadow-[0_0_10px_2px_rgba(249,90,31,0.65)] sm:-left-[36px]"
                />

                <LiquidGlassSurface
                  variant="card"
                  refract
                  interactive
                  className="rounded-[24px] border-l-[3px] border-l-[#F95A1F]/55 p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] tracking-[0.08em] text-[#949AA6] uppercase tabular-nums-strict">
                        <span>{role.period}</span>
                        <span aria-hidden="true" className="text-white/25">
                          ·
                        </span>
                        <span className="text-[#FF8A3D]">{role.location}</span>
                      </div>

                      <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-[#F5F3EE]">
                        {role.company}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-[#D6D3CB]">
                        {role.role}
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-4 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                      <p className="text-sm leading-[1.7] text-[#B4BAC6] sm:text-[15px]">
                        {role.summary}
                      </p>
                    </div>
                  </div>
                </LiquidGlassSurface>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
