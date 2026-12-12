import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Copy,
  FileDown,
  Github,
  Linkedin,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioContent';
import { copyTextToClipboard } from '../lib/clipboard';
import { handleCvDownload } from '../lib/cvDownload';
import {
  AnimatedWorkflowGraph,
  WORKFLOW_GRAPH_NODES,
  type WorkflowNodeSpec,
} from './AnimatedWorkflowGraph';
import { LiquidGlassSurface } from './LiquidGlassSurface';

interface RelayHeroSectionProps {
  onNavigate: (href: string) => void;
  onNotify: (message: string, tone?: 'success' | 'info') => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function RelayHeroSection({
  onNavigate,
  onNotify,
}: RelayHeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [selectedNode, setSelectedNode] = useState<WorkflowNodeSpec>(
    WORKFLOW_GRAPH_NODES[2] // Logic & AI Core
  );

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(PROFILE.email);
    onNotify(
      ok ? `Copied ${PROFILE.email}` : `Email: ${PROFILE.email}`,
      ok ? 'success' : 'info'
    );
  };

  const handleCv = async () => {
    const outcome = await handleCvDownload();
    onNotify(
      outcome.message,
      outcome.status === 'downloaded' ? 'success' : 'info'
    );
  };

  return (
    <section
      id="introduction"
      data-section-id="introduction"
      className="dot-matrix-dark relative z-20 flex min-h-screen items-center px-5 pt-28 pb-16 sm:px-8 lg:px-12 lg:pt-32 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Immediate Identity + Primary CTAs + Recruiter Quick Links */}
        <div className="lg:col-span-6">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/14 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#F5F3EE] backdrop-blur-md"
          >
            <span
              className="h-2 w-2 rounded-full bg-[#E85D2A] shadow-[0_0_10px_#E85D2A]"
              aria-hidden="true"
            />
            <span>
              {PROFILE.name} · {PROFILE.role}
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: EASE }}
            className="mt-6 text-[clamp(2.5rem,5vw,4.35rem)] leading-[1.01] font-semibold tracking-[-0.035em] text-[#F5F3EE]"
          >
            I engineer systems that make operations{' '}
            <span className="font-editorial-italic text-[1.08em] text-[#FF6A33]">
              work better.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
            className="mt-6 max-w-[52ch] text-base leading-[1.7] text-[#B4BAC6] sm:text-lg"
          >
            {PROFILE.narrative}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => onNavigate('#work')}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#E85D2A] px-6 text-sm font-semibold text-[#07080A] shadow-[0_10px_30px_rgba(232,93,42,0.3)] transition-colors hover:bg-[#FF6A33] cursor-pointer"
            >
              <span>Explore flagship work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('#perspective')}
              className="liquid-glass-pill inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-medium text-[#F5F3EE] transition-colors hover:text-[#FF6A33] cursor-pointer"
            >
              <span>See exploded workflow</span>
              <ArrowUpRight className="h-4 w-4 text-[#949AA6]" aria-hidden="true" />
            </button>
          </motion.div>

          {/* Above-the-Fold Quick Action Bar for Recruiters & Founders */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="mt-7 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5"
          >
            <button
              type="button"
              onClick={handleCv}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-3.5 font-mono text-[11px] text-[#F5F3EE] transition-colors hover:border-[#E85D2A] cursor-pointer"
            >
              <FileDown className="h-3.5 w-3.5 text-[#E85D2A]" aria-hidden="true" />
              <span>CV (PDF)</span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-3.5 font-mono text-[11px] text-[#D4D1C8] transition-colors hover:border-[#E85D2A] hover:text-[#F5F3EE]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-3.5 font-mono text-[11px] text-[#D4D1C8] transition-colors hover:border-[#E85D2A] hover:text-[#F5F3EE]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-3.5 font-mono text-[11px] text-[#D4D1C8] transition-colors hover:border-[#E85D2A] hover:text-[#F5F3EE] cursor-pointer"
            >
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>Copy email</span>
            </button>
          </motion.div>
        </div>

        {/* Right Column: 3D-Tilting Liquid Glass Live Workflow Window */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.14, ease: EASE }}
          className="lg:col-span-6"
        >
          <LiquidGlassSurface
            variant="window"
            refract
            interactive
            tilt3d
            className="p-4 sm:p-6"
          >
            {/* Window Top Telemetry Strip with Clear Click Affordance */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5 font-mono text-[10.5px]">
              <div className="flex items-center gap-2 text-[#F5F3EE]">
                <span
                  className="h-2 w-2 rounded-full bg-[#E85D2A]"
                  aria-hidden="true"
                />
                <span>engineering-system.flow</span>
              </div>
              <span className="rounded-full border border-[#E85D2A]/45 bg-[#E85D2A]/14 px-2.5 py-0.5 text-[10px] text-[#FF8C5A]">
                Click any node to inspect
              </span>
            </div>

            {/* Interactive 7-Node Animated Workflow Graph (horizontal SVG sm+, 2-col touch grid mobile) */}
            <div className="mt-4 rounded-2xl border border-white/8 bg-[#07080A]/75 p-3 sm:p-4">
              <AnimatedWorkflowGraph
                mode="interactive"
                selectedNodeId={selectedNode.id}
                onSelectNode={setSelectedNode}
              />
            </div>

            {/* Live Selected Node Inspector */}
            <div className="mt-3.5 rounded-xl border border-white/12 bg-[#07080A]/80 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#FF6A33] uppercase">
                  Node {selectedNode.code} · {selectedNode.label}
                </span>
                <span className="font-mono text-[10px] text-[#949AA6]">
                  {selectedNode.proof}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#D4D1C8]">
                {selectedNode.role}
              </p>
            </div>
          </LiquidGlassSurface>
        </motion.div>
      </div>
    </section>
  );
}
