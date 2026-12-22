import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import {
  PROFILE,
  PROOF_METRICS,
} from '../data/portfolioContent';
import { WorkflowOrbCanvas } from './WorkflowOrbCanvas';

interface HeroSectionProps {
  onNavigate: (href: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const shouldReduce = Boolean(prefersReduced);

  return (
    <section
      id="introduction"
      className="hero-aurora-bg relative overflow-x-clip border-b border-[rgba(237,237,248,0.08)]"
    >
      {/* Subtle geometric grid backdrop */}
      <div
        aria-hidden="true"
        className="hero-grid-overlay pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto w-full max-w-[1600px] border-x border-[rgba(237,237,248,0.08)] px-5 pt-20 pb-0 sm:px-8 sm:pt-24 lg:px-14 xl:px-20 lg:pt-24">
        {/* Quiet Focal Stage: Portfolio-Specific 3D Workflow Signal Orb */}
        <div className="relative flex flex-col items-center justify-center py-2 sm:py-4">
          <WorkflowOrbCanvas />
        </div>

        {/* Split Oversized Display Typography + Focused Actions */}
        <div className="mt-2 grid grid-cols-1 gap-7 pb-12 sm:mt-4 sm:pb-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduce
                ? { duration: 0 }
                : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
            }
            className="lg:col-span-7"
          >
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] font-medium tracking-[0.04em] sm:text-[11.5px]">
              <span
                aria-hidden="true"
                className="animate-signal-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-[#5CFFCB]"
              />
              <span className="text-[#EDEDF8]">{PROFILE.name}</span>
              <span className="text-[#8B94A7]">·</span>
              <span className="text-[#5CFFCB]">{PROFILE.role}</span>
            </div>

            <h1 className="mt-4 text-[clamp(2.3rem,5.2vw,4.35rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-[#EDEDF8]">
              Operational clarity first.{' '}
              <span className="bg-gradient-to-r from-[#EDEDF8] via-[#5CFFCB] to-[#38D6A4] bg-clip-text text-transparent">
                Reliable AI systems
              </span>{' '}
              second.
            </h1>
          </motion.div>

          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduce
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }
            }
            className="lg:col-span-5 lg:pb-1"
          >
            <p className="max-w-[44ch] text-[15px] leading-[1.62] text-[rgba(237,237,248,0.72)]">
              {PROFILE.subheadline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('#work')}
                className="aigent-transition inline-flex h-11 items-center gap-2 rounded-[6px] border border-[rgba(92,255,203,0.45)] bg-[rgba(92,255,203,0.12)] px-5 text-sm font-medium text-[#EDEDF8] shadow-[0_0_24px_rgba(92,255,203,0.12)] hover:border-[#5CFFCB] hover:bg-[rgba(92,255,203,0.2)] cursor-pointer"
              >
                <span>Explore featured work</span>
                <ArrowDownRight className="h-4 w-4 text-[#5CFFCB]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('#contact')}
                className="aigent-transition inline-flex h-11 items-center gap-2 rounded-[6px] border border-[rgba(237,237,248,0.16)] bg-[#070713]/80 px-5 text-sm font-medium text-[#EDEDF8] hover:border-[rgba(237,237,248,0.34)] hover:bg-[#0C0C1A] cursor-pointer"
              >
                <span>Get in touch</span>
              </button>
            </div>

            <p className="mt-3.5 font-mono text-[11px] text-[#8B94A7]">
              {PROFILE.availability}
            </p>
          </motion.div>
        </div>

      </div>

      {/* Moving proof strip: every figure names what it measures. */}
      <div className="relative border-t border-[rgba(237,237,248,0.08)] bg-[#050614]/80 py-5 sm:py-6">
        <div className="mx-auto w-full max-w-[1600px] border-x border-[rgba(237,237,248,0.08)]">
          <div className="marquee-mask marquee-wrapper overflow-x-auto" tabIndex={0} aria-label="Verified project outcomes">
            <div className="animate-marquee-scroll flex w-max items-stretch gap-4 px-5 sm:gap-5 sm:px-8 lg:px-14 xl:px-20">
              {[...PROOF_METRICS, ...PROOF_METRICS].map((metric, index) => (
                <article
                  key={`${metric.value}-${index}`}
                  aria-hidden={index >= PROOF_METRICS.length}
                  className={`flex w-[300px] shrink-0 flex-col justify-center border-l border-[rgba(237,237,248,0.12)] py-3 pl-5 sm:w-[360px] sm:pl-7 ${index >= PROOF_METRICS.length ? 'marquee-duplicate' : ''}`}
                >
                  <p className="font-mono text-[clamp(1.25rem,2vw,1.55rem)] font-semibold tracking-[-0.025em] text-[#B5E8D8] tabular-nums-strict">
                    {metric.value}
                  </p>
                  <p className="mt-2 max-w-[38ch] text-[13px] leading-[1.5] text-[rgba(237,237,248,0.74)] sm:text-[14px]">
                    {metric.label}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
