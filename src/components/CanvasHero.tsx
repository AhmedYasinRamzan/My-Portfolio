import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface CanvasHeroProps {
  onNavigate: (href: string) => void;
  onCopyEmail: () => Promise<void>;
  emailCopied: boolean;
}

const PROOF_STATS = [
  { value: '12.3% → 5.6%', label: 'Valuation error across 142 closed sales' },
  { value: 'Zero', label: 'Duplicate CRM leads after webhook fix' },
  { value: '4 Sites → 1', label: 'Automated property & tax research' },
  { value: '100%', label: 'Client-owned accounts & code' },
] as const;

export function CanvasHero({
  onNavigate,
  onCopyEmail,
  emailCopied,
}: CanvasHeroProps) {
  return (
    <section
      id="hero"
      className="canvas-ambient-top relative px-5 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Crisp, human-readable eyebrow (immediate paint, zero opacity-0 flash) */}
        <p className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#0C0E13] px-3.5 py-1.5 text-xs font-medium text-[#B5BAC5]">
          <span className="h-2 w-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
          <span>Operations &amp; Automation Partner · For Founders &amp; Agencies</span>
        </p>

        {/* Monumental Editorial Display Headline */}
        <h1 className="mt-7 max-w-[16ch] text-[clamp(2.85rem,6.8vw,6.2rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-[#F3F2EE]">
          Fix the process.
          <span className="mt-1 block text-[#F3F2EE]">
            Automate what{' '}
            <span className="font-editorial font-normal italic text-[#FF4F2B]">
              pays
            </span>
            <span className="text-[#FF4F2B]">.</span>
          </span>
        </h1>

        {/* High-contrast body copy + Primary CTA */}
        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-white/[0.09] pt-8 lg:grid-cols-12 lg:items-end">
          <p className="max-w-[54ch] text-base leading-[1.75] text-[#B5BAC5] sm:text-lg lg:col-span-7">
            I don&apos;t sell generic workflows. I look inside how your business or
            agency actually operates, cut the steps that shouldn&apos;t exist, keep
            people in charge of real calls, and engineer tested systems only where
            they earn their keep.
          </p>

          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('#contact')}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#FF4F2B] px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F3F2EE] hover:text-[#06070A] cursor-pointer"
              >
                <span>Get a Free Process Review</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => void onCopyEmail()}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/[0.14] bg-[#0C0E13] px-5 text-sm font-medium text-[#F3F2EE] transition-colors hover:border-white/35 cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                    <span className="text-[#22C55E]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#B5BAC5]" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-[#B5BAC5]">
              Free · No pitch · I reply within 24 hours
            </p>
          </div>
        </div>

        {/* Outcome-Focused Proof Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.08] bg-[#0C0E13]/90 px-5 py-5"
            >
              <p className="font-mono text-xl font-semibold tracking-tight text-[#F3F2EE] swiss-tabular">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B5BAC5]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Clean Location Line */}
        <div className="mt-10 border-t border-white/[0.08] pt-5">
          <p className="text-xs text-[#B5BAC5]">{PROFILE.footerNote}</p>
        </div>
      </div>
    </section>
  );
}
