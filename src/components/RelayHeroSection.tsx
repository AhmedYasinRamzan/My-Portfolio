import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioContent';
import {
  AnimatedWorkflowGraph,
  WORKFLOW_GRAPH_NODES,
  type WorkflowNodeSpec,
} from './AnimatedWorkflowGraph';
import { LiquidGlassSurface } from './LiquidGlassSurface';

interface RelayHeroSectionProps {
  onNavigate: (href: string) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const RECENT_BUILDS_LOG = [
  { code: 'P01', name: 'comps-scout', metric: '5.6% benchmark' },
  { code: 'P02', name: 'cre-data-platform', metric: '37 nodes async' },
  { code: 'P03', name: 'policy-first-ai', metric: '18/18 checks' },
] as const;

export function RelayHeroSection({ onNavigate }: RelayHeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [selectedNode, setSelectedNode] = useState<WorkflowNodeSpec>(
    WORKFLOW_GRAPH_NODES[2] // AI Analysis highlighted by default
  );

  return (
    <section
      id="introduction"
      data-section-id="introduction"
      className="dot-matrix-dark relative z-20 flex min-h-screen items-center px-5 pt-28 pb-16 sm:px-8 lg:px-12 lg:pt-32 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Positioning */}
        <div className="lg:col-span-6">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#D4D1C8] backdrop-blur-md"
          >
            <span
              className="h-2 w-2 rounded-full bg-[#E85D2A] shadow-[0_0_10px_#E85D2A]"
              aria-hidden="true"
            />
            <span>{PROFILE.role}</span>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.72, delay: 0.08, ease: EASE }}
            className="mt-6 text-[clamp(2.55rem,5.2vw,4.5rem)] leading-[1.01] font-semibold tracking-[-0.035em] text-[#F5F3EE]"
          >
            I engineer systems that make operations{' '}
            <span className="font-editorial-italic text-[1.08em] text-[#FF6A33]">
              work better.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.68, delay: 0.16, ease: EASE }}
            className="mt-6 max-w-[52ch] text-base leading-[1.7] text-[#949AA6] sm:text-lg"
          >
            {PROFILE.narrative}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => onNavigate('#work')}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#E85D2A] px-6 text-sm font-semibold text-[#07080A] shadow-[0_10px_30px_rgba(232,93,42,0.3)] transition-colors hover:bg-[#FF6A33] cursor-pointer"
            >
              <span>Explore my work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('#contact')}
              className="liquid-glass-pill inline-flex min-h-[48px] items-center gap-2 px-6 text-sm font-medium text-[#F5F3EE] transition-colors hover:text-[#FF6A33] cursor-pointer"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="h-4 w-4 text-[#949AA6]" aria-hidden="true" />
            </button>
          </motion.div>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-6 font-mono text-[11px] tracking-[0.04em] text-[#949AA6]"
          >
            {PROFILE.name} · systems engineering / workflow automation / software
          </motion.p>
        </div>

        {/* Right Column: Relay-style 3D-Tilting Liquid Glass Live Workflow Window */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.16, ease: EASE }}
          className="lg:col-span-6"
        >
          <LiquidGlassSurface
            variant="window"
            refract
            interactive
            tilt3d
            className="p-4 sm:p-6"
          >
            {/* Window Top Telemetry Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5 font-mono text-[10.5px]">
              <div className="flex items-center gap-2 text-[#D4D1C8]">
                <span
                  className="h-2 w-2 rounded-full bg-[#E85D2A]"
                  aria-hidden="true"
                />
                <span>inquiry-routing.flow</span>
                <span className="text-[#949AA6]">· 7 nodes / 1 split</span>
              </div>
              <span className="rounded-full border border-[#E85D2A]/40 bg-[#E85D2A]/12 px-2.5 py-0.5 text-[10px] text-[#FF8C5A]">
                live graph
              </span>
            </div>

            {/* Interactive 7-Node Animated Workflow Graph (recreated from uploaded image) */}
            <div className="mt-4 rounded-2xl border border-white/8 bg-[#07080A]/75 p-3 sm:p-4">
              <AnimatedWorkflowGraph
                mode="interactive"
                selectedNodeId={selectedNode.id}
                onSelectNode={setSelectedNode}
              />
            </div>

            {/* Live Selected Node Inspector */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#07080A]/70 px-3.5 py-2.5">
              <div className="min-w-0">
                <span className="font-mono text-[10px] tracking-[0.08em] text-[#FF6A33] uppercase">
                  {selectedNode.label}
                </span>
                <p className="mt-0.5 text-xs text-[#D4D1C8]">
                  {selectedNode.role}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[10px] text-[#949AA6] tabular-nums-strict">
                {selectedNode.latency}
              </span>
            </div>

            {/* Compact Mono Verification Log (echoing Relay's last runs list) */}
            <div className="mt-3.5 border-t border-white/10 pt-3">
              <p className="font-mono text-[9.5px] tracking-[0.14em] text-[#949AA6] uppercase">
                verified flagship builds
              </p>
              <div className="mt-2 space-y-1.5 font-mono text-[11px] tabular-nums-strict">
                {RECENT_BUILDS_LOG.map((entry) => (
                  <div
                    key={entry.code}
                    className="flex items-center justify-between gap-2 text-[#D4D1C8]"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[#E85D2A]">{entry.code}</span>
                      <span>{entry.name}</span>
                    </span>
                    <span className="text-[#949AA6]">{entry.metric}</span>
                  </div>
                ))}
              </div>
            </div>
          </LiquidGlassSurface>
        </motion.div>
      </div>
    </section>
  );
}
