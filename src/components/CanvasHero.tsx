import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface CanvasHeroProps {
  onNavigate: (href: string) => void;
  onCopyEmail: () => Promise<void>;
  emailCopied: boolean;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const PROOF_STATS = [
  { value: '04', label: 'Live Client Systems' },
  { value: '12.3% → 5.6%', label: 'Valuation Error Cut (142 Sales)' },
  { value: '18 / 18', label: 'Verified AI Policy Checks' },
  { value: '100%', label: 'Client-Owned Stack' },
] as const;

export function CanvasHero({
  onNavigate,
  onCopyEmail,
  emailCopied,
}: CanvasHeroProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="canvas-ambient-top relative flex min-h-screen flex-col justify-between px-5 pt-28 pb-10 sm:px-8 sm:pt-36"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center">
        {/* Node 00 Port Eyebrow */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/[0.09] bg-[#0C0E13] px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.14em] text-[#8A909E] uppercase sm:text-[11px]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF4F2B]" />
          <span className="text-[#F3F2EE]">NODE 00 · TRIGGER</span>
          <span className="hidden text-white/20 sm:inline">/</span>
          <span className="hidden sm:inline">FOR FOUNDERS &amp; AGENCIES</span>
        </motion.div>

        {/* Monumental Editorial Display Headline */}
        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
          className="mt-8 max-w-[16ch] text-[clamp(3.1rem,7.5vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[#F3F2EE]"
        >
          Fix the process.
          <span className="mt-1 block text-[#F3F2EE]/90">
            Automate what{' '}
            <span className="font-editorial font-normal italic text-[#FF4F2B]">
              pays
            </span>
            <span className="text-[#FF4F2B]">.</span>
          </span>
        </motion.h1>

        {/* Crisp Senior-Consultant Positioning */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
          className="mt-9 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-12 lg:items-end"
        >
          <p className="max-w-[54ch] text-base leading-[1.7] text-[#8A909E] sm:text-lg lg:col-span-7">
            I don&apos;t sell generic workflows. I look inside how your business or
            agency actually operates, cut the steps that shouldn&apos;t exist, keep
            people in charge of real calls, and engineer tested systems only where
            they earn their keep.
          </p>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('#contact')}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#FF4F2B] px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F3F2EE] hover:text-[#06070A] cursor-pointer"
            >
              <span>Request a Process Review</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => void onCopyEmail()}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/[0.12] bg-[#0C0E13] px-5 text-sm font-medium text-[#F3F2EE] transition-all duration-200 hover:border-white/30 cursor-pointer"
            >
              {emailCopied ? (
                <>
                  <Check className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                  <span className="text-[#22C55E]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#8A909E]" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Minimal Proof Strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: EASE }}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {PROOF_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.07] bg-[#0C0E13]/80 px-4 py-4"
            >
              <p className="font-mono text-lg font-semibold tracking-tight text-[#F3F2EE] swiss-tabular sm:text-xl">
                {stat.value}
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.06em] text-[#8A909E] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Scroll Trigger Port */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="mx-auto mt-14 flex w-full max-w-[1240px] items-center justify-between border-t border-white/[0.07] pt-5"
      >
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#8A909E] uppercase">
          {PROFILE.footerNote}
        </span>

        <button
          type="button"
          onClick={() => onNavigate('#diagnose')}
          className="group inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.14em] text-[#F3F2EE] uppercase transition-colors hover:text-[#FF4F2B] cursor-pointer"
        >
          <span>Scroll to execute workflow</span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </motion.div>
    </section>
  );
}
