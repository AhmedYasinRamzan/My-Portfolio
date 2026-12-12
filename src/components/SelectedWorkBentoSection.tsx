import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  FLAGSHIP_PROJECTS,
  type FlagshipProject,
} from '../data/portfolioContent';
import { LiquidGlassSurface } from './LiquidGlassSurface';

interface SelectedWorkBentoSectionProps {
  onOpenProject: (
    project: FlagshipProject,
    triggerEl: HTMLButtonElement | null
  ) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SelectedWorkBentoSection({
  onOpenProject,
}: SelectedWorkBentoSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="work"
      data-section-id="work"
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
          className="grid grid-cols-1 gap-6 pb-12 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10.5px] tracking-[0.12em] text-[#D6D3CB] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F95A1F]" aria-hidden="true" />
              03 / Selected Work
            </span>
            <h2 className="mt-4 text-3xl leading-[1.04] font-semibold tracking-[-0.035em] text-[#F5F3EE] sm:text-4xl lg:text-5xl">
              Flagship{' '}
              <span className="font-editorial-italic text-[1.08em] text-[#F95A1F]">
                systems.
              </span>
            </h2>
          </div>

          <p className="text-base leading-[1.68] text-[#B4BAC6] lg:col-span-5">
            Four production-grade workflows and internal platforms. Open any system to
            inspect the full node architecture and verified evidence.
          </p>
        </motion.div>

        {/* Stripped 2x2 Liquid-Glass Grid — ONLY Name, Proof Badge, 3 Clean Rows, and Inspect CTA */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FLAGSHIP_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={
                prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }
              }
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
              className="h-full"
            >
              <LiquidGlassSurface
                variant="card"
                refract
                interactive
                className="flex h-full flex-col justify-between rounded-[26px] p-6 sm:p-8"
              >
                <div className="flex h-full flex-col justify-between gap-7">
                  <div>
                    {/* Header: Upgraded System Name + 1 Compact Proof Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                      <h3 className="text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-[#F5F3EE]">
                        {project.title}
                      </h3>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F95A1F]/45 bg-[#F95A1F]/12 px-3 py-1 font-mono text-[10.5px] font-medium text-[#FF8A3D] tabular-nums-strict">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F95A1F]" aria-hidden="true" />
                        {project.proofBadge}
                      </span>
                    </div>

                    {/* Exactly 3 High-Impact Labeled Rows */}
                    <dl className="mt-6 space-y-5">
                      <div>
                        <dt className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#949AA6] uppercase">
                          What&apos;s Automated
                        </dt>
                        <dd className="mt-1.5 text-sm leading-[1.65] text-[#F5F3EE]">
                          {project.whatsAutomated}
                        </dd>
                      </div>

                      <div>
                        <dt className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#949AA6] uppercase">
                          The Reason
                        </dt>
                        <dd className="mt-1.5 text-sm leading-[1.65] text-[#D6D3CB]">
                          {project.theReason}
                        </dd>
                      </div>

                      <div>
                        <dt className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#949AA6] uppercase">
                          Implementation
                        </dt>
                        <dd className="mt-1.5 text-sm leading-[1.65] text-[#B4BAC6]">
                          {project.implementation}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Action Footer */}
                  <div className="border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={(e) => onOpenProject(project, e.currentTarget)}
                      className="ember-pill-cta tactile-btn group inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold cursor-pointer"
                    >
                      <span>Inspect architecture</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </LiquidGlassSurface>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
