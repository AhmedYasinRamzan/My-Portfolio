import { useRef, useState, type PointerEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Minus,
  Plus,
  RotateCcw,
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

interface HeroFlowNode {
  id: 'intake' | 'policy' | 'crm' | 'approval';
  title: string;
  subtitle: string;
  pill?: string;
  enforces: string;
}

const HERO_FLOW_NODES: HeroFlowNode[] = [
  {
    id: 'intake',
    title: 'Request received',
    subtitle: 'webhook · intake',
    enforces:
      'Validates incoming webhook payloads, normalizes schema fields, and rejects malformed duplicates at entry.',
  },
  {
    id: 'policy',
    title: 'Policy & RAG check',
    subtitle: 'guardrails · schema',
    enforces:
      'Enforces mandatory internal SOP retrieval and JSON/XML schema validation before any AI draft runs.',
  },
  {
    id: 'crm',
    title: 'Log & sync CRM',
    subtitle: 'n8n · GoHighLevel',
    enforces:
      'Deduplicates contacts deterministically and routes clean records + reminders into GoHighLevel.',
  },
  {
    id: 'approval',
    title: 'Human approval',
    subtitle: 'waiting on a yes',
    pill: 'needs_info gate',
    enforces:
      'Halts execution for analyst sign-off or 1–3 clarifying questions whenever financial or policy risk is present.',
  },
];

const LAST_RUNS_LOG = [
  { time: '08:41:02', name: 'comps-engine', duration: '1.4 s' },
  { time: '09:18:07', name: 'policygate-ai', duration: '820 ms' },
  { time: '10:04:19', name: 'opscore-crm-sync', duration: '310 ms' },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function RelayHeroSection({
  onNavigate,
  onNotify,
}: RelayHeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [selectedNodeId, setSelectedNodeId] = useState<HeroFlowNode['id']>('approval');
  const [zoom, setZoom] = useState<number>(100);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const windowRef = useRef<HTMLDivElement>(null);
  const rawRotateY = useMotionValue(-8);
  const rawRotateX = useMotionValue(4);
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 24 });
  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 24 });

  const selectedNode =
    HERO_FLOW_NODES.find((n) => n.id === selectedNodeId) ?? HERO_FLOW_NODES[3];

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
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* LEFT COLUMN: Sharp, Zero-Fluff Positioning */}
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

          {/* Primary & Secondary CTAs */}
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

          {/* Clean, Understated Utility Links Row (Direct Static CV PDF + Copied ✓) */}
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

        {/* RIGHT COLUMN: Relay-Modeled 3D-Tilting Liquid-Glass Workflow Window */}
        <motion.div
          initial={
            prefersReduced ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }
          }
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
          className="lg:col-span-7 lg:pl-4"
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
            className="liquid-glass liquid-glass-refract liquid-glass-interactive relative rounded-[26px] p-4 sm:p-6"
          >
            <span className="liquid-glass-rim" aria-hidden="true" />
            <span className="liquid-glass-glare" aria-hidden="true" />

            <div className="relative z-10">
              {/* Top Bar inside Window */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5 font-mono text-[10.5px]">
                <span className="font-medium text-[#F5F3EE]">
                  ops-guardrail.flow
                </span>
                <span className="text-[#949AA6]">3 steps / 1 branch</span>
                <span className="inline-flex items-center gap-1.5 text-[#FF8A3D]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#F95A1F] shadow-[0_0_8px_#F95A1F]"
                    aria-hidden="true"
                  />
                  <span>running</span>
                </span>
              </div>

              {/* Main Canvas Stage: Mini Left Controls + Top-Right Zoom Pill + 4-Node Branching Flow */}
              <div className="relative mt-4 min-h-[250px] py-2">
                {/* Left-edge mini canvas controls (+, -, reset) */}
                <div
                  aria-label="Workflow canvas zoom controls"
                  className="hidden flex-col gap-1.5 sm:absolute sm:top-2 sm:left-0 sm:z-20 sm:flex"
                >
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(110, z + 5))}
                    aria-label="Zoom in workflow"
                    className="liquid-glass-pill tactile-btn inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#D6D3CB] hover:text-[#F5F3EE] cursor-pointer"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(90, z - 5))}
                    aria-label="Zoom out workflow"
                    className="liquid-glass-pill tactile-btn inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#D6D3CB] hover:text-[#F5F3EE] cursor-pointer"
                  >
                    <Minus className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(100)}
                    aria-label="Reset workflow zoom"
                    className="liquid-glass-pill tactile-btn inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#D6D3CB] hover:text-[#F5F3EE] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>

                {/* Top-right 100% Liquid-Glass Pill */}
                <div className="hidden sm:absolute sm:top-2 sm:right-0 sm:z-20 sm:block">
                  <span className="liquid-glass-pill inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[10px] text-[#D6D3CB] tabular-nums-strict">
                    {zoom}%
                  </span>
                </div>

                {/* Desktop/Tablet 4-Node Branching Workflow matching Relay Reference */}
                <div
                  className="hidden sm:block"
                  style={{
                    transform: `scale(${zoom / 100})`,
                    transformOrigin: 'center center',
                    transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <div className="relative mx-auto flex h-[238px] w-full items-center justify-between">
                    {/* Glowing Curved SVG Paths with Animated Light Pulses */}
                    <svg
                      viewBox="0 0 600 238"
                      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                      aria-hidden="true"
                    >
                      {/* Entry -> Policy & RAG check (top true branch) */}
                      <path
                        d="M 118 119 C 165 119, 175 56, 224 56"
                        fill="none"
                        stroke="rgba(249, 90, 31, 0.38)"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M 118 119 C 165 119, 175 56, 224 56"
                        fill="none"
                        stroke="#FFF1E6"
                        strokeWidth="1.8"
                        className="workflow-signal-dash"
                      />

                      {/* Entry -> Log & sync CRM (bottom else branch) */}
                      <path
                        d="M 118 119 C 165 119, 175 182, 224 182"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.18)"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M 118 119 C 165 119, 175 182, 224 182"
                        fill="none"
                        stroke="#FF8A3D"
                        strokeWidth="1.6"
                        className="workflow-signal-dash"
                      />

                      {/* Policy & RAG check -> Human approval */}
                      <path
                        d="M 384 56 C 425 56, 428 119, 460 119"
                        fill="none"
                        stroke="rgba(249, 90, 31, 0.45)"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M 384 56 C 425 56, 428 119, 460 119"
                        fill="none"
                        stroke="#FFF1E6"
                        strokeWidth="1.8"
                        className="workflow-signal-dash"
                      />

                      {/* Log & sync CRM -> Human approval */}
                      <path
                        d="M 384 182 C 425 182, 428 119, 460 119"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.18)"
                        strokeWidth="1.5"
                      />

                      {/* Branch labels [true] & [else] */}
                      <rect x="148" y="64" width="36" height="17" rx="8" fill="#0E1015" stroke="rgba(249,90,31,0.45)" strokeWidth="1" />
                      <text x="166" y="75.5" textAnchor="middle" fill="#FF8A3D" fontSize="9" fontFamily="JetBrains Mono, monospace">
                        true
                      </text>

                      <rect x="148" y="158" width="36" height="17" rx="8" fill="#0E1015" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                      <text x="166" y="169.5" textAnchor="middle" fill="#949AA6" fontSize="9" fontFamily="JetBrains Mono, monospace">
                        else
                      </text>
                    </svg>

                    {/* Entry Node — floating slightly across left edge for 3D depth */}
                    <button
                      type="button"
                      onClick={() => setSelectedNodeId('intake')}
                      aria-pressed={selectedNodeId === 'intake'}
                      className={`tactile-btn relative z-20 -ml-7 w-[156px] rounded-2xl border px-3.5 py-3 text-left backdrop-blur-xl cursor-pointer ${
                        selectedNodeId === 'intake'
                          ? 'border-[#F95A1F] bg-[#14161D]/92 shadow-[0_14px_34px_rgba(0,0,0,0.65),0_0_24px_rgba(249,90,31,0.22)]'
                          : 'border-white/14 bg-[#101218]/88 shadow-[0_14px_34px_rgba(0,0,0,0.6)] hover:border-white/25'
                      }`}
                    >
                      <p className="text-xs font-semibold text-[#F5F3EE]">
                        Request received
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#949AA6]">
                        webhook · intake
                      </p>
                    </button>

                    {/* Center Split Column: [true] Policy & RAG check + [else] Log & sync CRM */}
                    <div className="relative z-20 flex flex-col gap-12">
                      <button
                        type="button"
                        onClick={() => setSelectedNodeId('policy')}
                        aria-pressed={selectedNodeId === 'policy'}
                        className={`tactile-btn w-[172px] rounded-2xl border px-3.5 py-3 text-left backdrop-blur-xl cursor-pointer ${
                          selectedNodeId === 'policy'
                            ? 'border-[#F95A1F] bg-[#14161D]/92 shadow-[0_12px_30px_rgba(0,0,0,0.6),0_0_24px_rgba(249,90,31,0.2)]'
                            : 'border-white/12 bg-[#101218]/84 hover:border-white/25'
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#F5F3EE]">
                          Policy &amp; RAG check
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-[#FF8A3D]">
                          guardrails · schema
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedNodeId('crm')}
                        aria-pressed={selectedNodeId === 'crm'}
                        className={`tactile-btn w-[172px] rounded-2xl border px-3.5 py-3 text-left backdrop-blur-xl cursor-pointer ${
                          selectedNodeId === 'crm'
                            ? 'border-[#F95A1F] bg-[#14161D]/92 shadow-[0_12px_30px_rgba(0,0,0,0.6),0_0_24px_rgba(249,90,31,0.2)]'
                            : 'border-white/12 bg-[#101218]/84 hover:border-white/25'
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#F5F3EE]">
                          Log &amp; sync CRM
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-[#949AA6]">
                          n8n · GoHighLevel
                        </p>
                      </button>
                    </div>

                    {/* Right Converged Gate Node: Human approval */}
                    <button
                      type="button"
                      onClick={() => setSelectedNodeId('approval')}
                      aria-pressed={selectedNodeId === 'approval'}
                      className={`tactile-btn relative z-20 w-[166px] rounded-2xl border px-3.5 py-3 text-left backdrop-blur-xl cursor-pointer ${
                        selectedNodeId === 'approval'
                          ? 'border-[#F95A1F] bg-[#16171F]/92 shadow-[0_14px_34px_rgba(0,0,0,0.65),0_0_26px_rgba(249,90,31,0.28)]'
                          : 'border-[#F95A1F]/45 bg-[#12131A]/88 hover:border-[#F95A1F]'
                      }`}
                    >
                      <p className="text-xs font-semibold text-[#F5F3EE]">
                        Human approval
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#949AA6]">
                        waiting on a yes
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#F95A1F]/40 bg-[#F95A1F]/14 px-2 py-0.5 font-mono text-[9px] text-[#FF8A3D]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F95A1F]" aria-hidden="true" />
                        needs_info gate
                      </span>
                    </button>
                  </div>
                </div>

                {/* Mobile Clean 4-Node Touch Grid (< 640px) */}
                <div className="grid grid-cols-2 gap-2.5 sm:hidden">
                  {HERO_FLOW_NODES.map((node) => {
                    const active = selectedNodeId === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        aria-pressed={active}
                        className={`tactile-btn flex min-h-[56px] flex-col justify-between rounded-2xl border p-3 text-left cursor-pointer ${
                          active
                            ? 'border-[#F95A1F] bg-[#F95A1F]/14 text-[#F5F3EE]'
                            : 'border-white/10 bg-[#0E1015]/90 text-[#D6D3CB]'
                        }`}
                      >
                        <span className="text-xs font-semibold">{node.title}</span>
                        <span className="mt-1 font-mono text-[10px] text-[#949AA6]">
                          {node.subtitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compact Inline Node Inspector */}
              <div className="mt-2 rounded-xl border border-white/10 bg-[#08090B]/70 px-3.5 py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-medium tracking-[0.06em] text-[#FF8A3D] uppercase">
                    {selectedNode.title}
                  </span>
                  <span className="font-mono text-[9.5px] text-[#949AA6]">
                    click any node to inspect
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#D6D3CB]">
                  {selectedNode.enforces}
                </p>
              </div>

              {/* Bottom "last runs" Live Monospace Log */}
              <div className="mt-4 border-t border-white/10 pt-3.5">
                <p className="font-mono text-[9.5px] tracking-[0.14em] text-[#949AA6] uppercase">
                  last runs
                </p>
                <div className="mt-2 space-y-1.5 font-mono text-[11px] tabular-nums-strict">
                  {LAST_RUNS_LOG.map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between gap-3 text-[#D6D3CB]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F95A1F] shadow-[0_0_8px_#F95A1F]"
                          aria-hidden="true"
                        />
                        <span className="text-[#949AA6]">{row.time}</span>
                        <span className="truncate text-[#F5F3EE]">{row.name}</span>
                      </div>
                      <span className="shrink-0 text-[#949AA6]">{row.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
