import { useRef, useState, type PointerEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
} from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { PROFILE } from '../data/portfolioContent';
import { copyTextToClipboard } from '../lib/clipboard';

interface RelayHeroSectionProps {
  onNavigate: (href: string) => void;
  onNotify: (message: string, tone?: 'success' | 'info') => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function RelayHeroSection({
  onNavigate,
  onNotify,
}: RelayHeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const windowRef = useRef<HTMLDivElement>(null);
  const rawRotateY = useMotionValue(-8);
  const rawRotateX = useMotionValue(4);
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 24 });
  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 24 });

  const handleWindowMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !windowRef.current) return;
    const rect = windowRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    windowRef.current.style.setProperty('--glass-x', `${x}px`);
    windowRef.current.style.setProperty('--glass-y', `${y}px`);

    if (!prefersReduced) {
      const nx = x / Math.max(1, rect.width) - 0.5;
      const ny = y / Math.max(1, rect.height) - 0.5;
      rawRotateY.set(-8 + nx * 6);
      rawRotateX.set(4 - ny * 5);
    }
  };

  const handleWindowLeave = () => {
    if (!prefersReduced) {
      rawRotateY.set(-8);
      rawRotateX.set(4);
    }
  };

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(PROFILE.email);
    if (ok) {
      setCopiedEmail(true);
      onNotify(`Copied ${PROFILE.email}`, 'success');
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      onNotify(`Email: ${PROFILE.email}`, 'info');
    }
  };

  return (
    <section
      id="introduction"
      data-section-id="introduction"
      className="dot-matrix-dark relative z-20 flex min-h-screen items-center px-5 pt-32 pb-20 sm:px-8 lg:px-12 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-5">
          <motion.div
            initial={
              prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.45, ease: EASE }}
            className="liquid-glass-pill inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.04em] text-[#F5F3EE]"
          >
            <span
              className="h-2 w-2 rounded-full bg-[#F95A1F] shadow-[0_0_10px_#F95A1F]"
              aria-hidden="true"
            />
            <span>{PROFILE.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={
              prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
            className="mt-6 text-[clamp(2.45rem,4.7vw,4.15rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-[#F5F3EE]"
          >
            I fix broken operations with{' '}
            <span className="font-editorial-italic text-[1.1em] text-[#F95A1F]">
              AI and automation.
            </span>
          </motion.h1>

          <motion.p
            initial={
              prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
            className="mt-5 max-w-[46ch] text-base leading-[1.68] text-[#B4BAC6] sm:text-[17px]"
          >
            {PROFILE.subheadline}
          </motion.p>

          <motion.div
            initial={
              prefersReduced ? false : { opacity: 0, y: 14, filter: 'blur(4px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => onNavigate('#work')}
              className="ember-pill-cta tactile-btn group inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-semibold cursor-pointer"
            >
              <span>See flagship systems</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('#perspective')}
              className="liquid-glass-pill tactile-btn inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-medium text-[#F5F3EE] hover:border-white/25 cursor-pointer"
            >
              <span>How I work</span>
              <ArrowUpRight className="h-4 w-4 text-[#FF8A3D]" aria-hidden="true" />
            </button>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="mt-7 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5"
          >
            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 font-mono text-[11px] text-[#F5F3EE] hover:border-[#F95A1F]/60"
            >
              <FileDown className="h-3.5 w-3.5 text-[#F95A1F]" aria-hidden="true" />
              <span>CV (PDF)</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 font-mono text-[11px] text-[#D6D3CB] hover:border-white/25 hover:text-[#F5F3EE]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 font-mono text-[11px] text-[#D6D3CB] hover:border-white/25 hover:text-[#F5F3EE]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className={`tactile-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 font-mono text-[11px] cursor-pointer ${
                copiedEmail
                  ? 'border-[#F95A1F] bg-[#F95A1F]/16 text-[#FFF1E6]'
                  : 'border-white/10 bg-white/[0.04] text-[#D6D3CB] hover:border-white/25 hover:text-[#F5F3EE]'
              }`}
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#FF8A3D]" aria-hidden="true" />
                  <span>Copied ✓</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Pure Oversized Static Workflow Extending Larger Than the Liquid-Glass Frame */}
        <motion.div
          initial={
            prefersReduced ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }
          }
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
          className="lg:col-span-7 lg:pl-8"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            ref={windowRef}
            onPointerMove={handleWindowMove}
            onPointerLeave={handleWindowLeave}
            style={
              prefersReduced
                ? undefined
                : {
                    rotateY,
                    rotateX,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="liquid-glass liquid-glass-refract liquid-glass-interactive relative overflow-visible rounded-[28px] px-4 py-8 sm:px-6 sm:py-12"
          >
            <span className="liquid-glass-rim" aria-hidden="true" />
            <span className="liquid-glass-glare" aria-hidden="true" />

            {/* Desktop / Tablet Oversized Workflow — intentionally wider than the glass frame (-mx-8 lg:-mx-12) with STATIC lines & NO selection */}
            <div className="relative z-10 hidden sm:block sm:-mx-6 lg:-mx-11">
              <div className="relative flex h-[310px] w-full items-center justify-between">
                {/* Crisp Static Curved SVG Connectors (zero animation, zero dashes) */}
                <svg
                  viewBox="0 0 720 310"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                  aria-hidden="true"
                >
                  <path
                    d="M 162 155 C 218 155, 224 72, 276 72"
                    fill="none"
                    stroke="rgba(249, 90, 31, 0.65)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 162 155 C 218 155, 224 238, 276 238"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.24)"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M 468 72 C 512 72, 514 155, 554 155"
                    fill="none"
                    stroke="rgba(249, 90, 31, 0.65)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 468 238 C 512 238, 514 155, 554 155"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.24)"
                    strokeWidth="1.8"
                  />

                  <rect x="196" y="88" width="40" height="19" rx="9" fill="#0E1015" stroke="rgba(249,90,31,0.5)" strokeWidth="1" />
                  <text x="216" y="100.5" textAnchor="middle" fill="#FF8A3D" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                    true
                  </text>

                  <rect x="196" y="203" width="40" height="19" rx="9" fill="#0E1015" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
                  <text x="216" y="215.5" textAnchor="middle" fill="#949AA6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                    else
                  </text>
                </svg>

                {/* Entry Node — extends proudly past left edge of glass frame */}
                <div className="relative z-20 w-[184px] rounded-2xl border border-white/16 bg-[#101218]/94 px-4 py-4 shadow-[0_18px_42px_rgba(0,0,0,0.7)] backdrop-blur-xl">
                  <p className="text-sm font-semibold text-[#F5F3EE]">
                    Request received
                  </p>
                  <p className="mt-1 font-mono text-[10.5px] text-[#949AA6]">
                    webhook · intake
                  </p>
                </div>

                {/* Center Split Column */}
                <div className="relative z-20 flex flex-col gap-16">
                  <div className="w-[204px] rounded-2xl border border-[#F95A1F]/45 bg-[#12141B]/92 px-4 py-4 shadow-[0_16px_38px_rgba(0,0,0,0.68)] backdrop-blur-xl">
                    <p className="text-sm font-semibold text-[#F5F3EE]">
                      Policy &amp; RAG check
                    </p>
                    <p className="mt-1 font-mono text-[10.5px] text-[#FF8A3D]">
                      guardrails · schema
                    </p>
                  </div>

                  <div className="w-[204px] rounded-2xl border border-white/14 bg-[#101218]/92 px-4 py-4 shadow-[0_16px_38px_rgba(0,0,0,0.68)] backdrop-blur-xl">
                    <p className="text-sm font-semibold text-[#F5F3EE]">
                      Log &amp; sync CRM
                    </p>
                    <p className="mt-1 font-mono text-[10.5px] text-[#949AA6]">
                      n8n · GoHighLevel
                    </p>
                  </div>
                </div>

                {/* Right Gate Node — extends past right edge of glass frame */}
                <div className="relative z-20 w-[196px] rounded-2xl border border-[#F95A1F]/65 bg-[#151720]/94 px-4 py-4 shadow-[0_18px_44px_rgba(0,0,0,0.72),0_0_28px_rgba(249,90,31,0.22)] backdrop-blur-xl">
                  <p className="text-sm font-semibold text-[#F5F3EE]">
                    Human approval
                  </p>
                  <p className="mt-1 font-mono text-[10.5px] text-[#949AA6]">
                    waiting on a yes
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#F95A1F]/45 bg-[#F95A1F]/14 px-2.5 py-0.5 font-mono text-[9.5px] text-[#FF8A3D]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F95A1F]" aria-hidden="true" />
                    needs_info gate
                  </span>
                </div>
              </div>
            </div>

            {/* Mobile Clean Static 2x2 Stack (< 640px) */}
            <div className="relative z-10 grid grid-cols-2 gap-3 sm:hidden">
              <div className="rounded-2xl border border-white/14 bg-[#101218]/92 p-3.5">
                <p className="text-xs font-semibold text-[#F5F3EE]">Request received</p>
                <p className="mt-1 font-mono text-[10px] text-[#949AA6]">webhook · intake</p>
              </div>
              <div className="rounded-2xl border border-[#F95A1F]/40 bg-[#12141B]/92 p-3.5">
                <p className="text-xs font-semibold text-[#F5F3EE]">Policy &amp; RAG check</p>
                <p className="mt-1 font-mono text-[10px] text-[#FF8A3D]">guardrails · schema</p>
              </div>
              <div className="rounded-2xl border border-white/14 bg-[#101218]/92 p-3.5">
                <p className="text-xs font-semibold text-[#F5F3EE]">Log &amp; sync CRM</p>
                <p className="mt-1 font-mono text-[10px] text-[#949AA6]">n8n · GoHighLevel</p>
              </div>
              <div className="rounded-2xl border border-[#F95A1F]/60 bg-[#151720]/94 p-3.5">
                <p className="text-xs font-semibold text-[#F5F3EE]">Human approval</p>
                <p className="mt-1 font-mono text-[10px] text-[#FF8A3D]">needs_info gate</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
