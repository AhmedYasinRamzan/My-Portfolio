import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Play,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  PROFILE,
  TRIAGE_SCENARIOS,
  type TriageTag,
} from '../data/portfolioData';

type MiniWorkflowState =
  | 'idle'
  | 'eliminating'
  | 'automating'
  | 'paused_gate'
  | 'approved';

interface HeroSectionProps {
  onNavigate: (href: string) => void;
  onCopyEmail: () => Promise<void>;
  emailCopied: boolean;
}

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

const HERO_PROOF_METRICS = [
  { value: '04', label: 'Production Systems' },
  { value: '12.3% → 5.6%', label: 'Underwriting Error' },
  { value: '18 / 18', label: 'RAG E2E Checks' },
] as const;

function getTagStyles(tag: TriageTag): string {
  switch (tag) {
    case 'ELIMINATE':
      return 'border-[#0E1014]/12 bg-[#ECEAE4] text-[#424752]';
    case 'AUTOMATE':
      return 'border-[#0E1014] bg-[#0E1014] text-[#F5F4F0]';
    case 'GATE':
      return 'border-[#E6482E] bg-white text-[#E6482E]';
    case 'HUMAN-IN-THE-LOOP':
      return 'border-[#E6482E]/35 bg-[#E6482E]/10 text-[#C6351E]';
  }
}

export function HeroSection({
  onNavigate,
  onCopyEmail,
  emailCopied,
}: HeroSectionProps) {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(
    TRIAGE_SCENARIOS[0].id
  );
  const [workflowState, setWorkflowState] = useState<MiniWorkflowState>('idle');
  const timersRef = useRef<number[]>([]);
  const prefersReduced = useReducedMotion();

  const clearWorkflowTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearWorkflowTimers();
  }, []);

  const activeScenario =
    TRIAGE_SCENARIOS.find((s) => s.id === activeScenarioId) ?? TRIAGE_SCENARIOS[0];

  const handleSelectScenario = (scenarioId: string) => {
    clearWorkflowTimers();
    setActiveScenarioId(scenarioId);
    setWorkflowState('idle');
  };

  const handleRunTriage = () => {
    clearWorkflowTimers();
    setWorkflowState('eliminating');

    const t1 = window.setTimeout(() => {
      setWorkflowState('automating');
    }, 360);

    const t2 = window.setTimeout(() => {
      setWorkflowState('paused_gate');
    }, 800);

    timersRef.current = [t1, t2];
  };

  const handleApproveGate = () => {
    clearWorkflowTimers();
    setWorkflowState('approved');
  };

  const handleResetWorkflow = () => {
    clearWorkflowTimers();
    setWorkflowState('idle');
  };

  const node1Done = workflowState !== 'idle';
  const node2Active =
    workflowState === 'automating' ||
    workflowState === 'paused_gate' ||
    workflowState === 'approved';
  const node3Paused = workflowState === 'paused_gate';
  const node3Approved = workflowState === 'approved';
  const isRunning =
    workflowState === 'eliminating' || workflowState === 'automating';

  return (
    <section
      id="hero"
      data-theme="light"
      className="paper-grid-bg relative border-b border-[#0E1014]/[0.10] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Singular Editorial Thesis + Verified Proof Strip */}
          <div className="flex flex-col lg:col-span-7 lg:pt-2">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="font-mono text-[11px] font-medium tracking-[0.1em] text-[#424752] uppercase sm:text-xs"
            >
              {PROFILE.eyebrow}
            </motion.p>

            <h1 className="mt-5 text-[clamp(2.85rem,5.7vw,4.95rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#0E1014]">
              <motion.span
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: EDITORIAL_EASE }}
                className="block"
              >
                Better Processes.
              </motion.span>
              <motion.span
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: EDITORIAL_EASE }}
                className="block text-[#0E1014]"
              >
                Better Business<span className="text-[#E6482E]">.</span>
              </motion.span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EDITORIAL_EASE }}
              className="mt-7 max-w-[56ch] text-base leading-[1.7] text-[#424752] sm:text-[18px]"
            >
              {PROFILE.subheadline}
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EDITORIAL_EASE }}
              className="mt-4 max-w-[56ch] font-mono text-xs leading-relaxed text-[#424752]"
            >
              Production workflows &amp; software engineered with AI and near-zero manual
              coding — anchored in business ROI, guardrails, and verifiable tests.
            </motion.p>

            {/* Primary & Direct Action Row */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => onNavigate('#operate')}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#E6482E] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0E1014] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>See How I Operate</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => void onCopyEmail()}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[#0E1014]/15 bg-white px-5 text-sm font-medium text-[#0E1014] transition-colors duration-150 hover:border-[#0E1014] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span className="text-emerald-800">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#424752]" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ahmed Yasin Ramzan on LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0E1014]/15 bg-white text-[#0E1014] transition-colors duration-150 hover:border-[#0E1014] hover:text-[#E6482E]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ahmed Yasin Ramzan on GitHub"
                  title="GitHub"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0E1014]/15 bg-white text-[#0E1014] transition-colors duration-150 hover:border-[#0E1014] hover:text-[#E6482E]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Architectural Proof Strip — 100% Real Verified Numbers */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: EDITORIAL_EASE }}
              className="mt-10 grid max-w-[560px] grid-cols-3 gap-4 border-t border-[#0E1014]/[0.12] pt-6 sm:gap-6"
            >
              {HERO_PROOF_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={
                    idx > 0
                      ? 'border-l border-[#0E1014]/[0.10] pl-4 sm:pl-6'
                      : ''
                  }
                >
                  <p className="font-mono text-base font-semibold tracking-[-0.02em] text-[#0E1014] swiss-tabular sm:text-xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.06em] text-[#424752] uppercase sm:text-[11px]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Precision Architectural Live Triage Workbench */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EDITORIAL_EASE }}
            className="flex flex-col lg:col-span-5"
          >
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0E1014]/[0.12] bg-white shadow-[0_18px_50px_rgba(14,16,20,0.06)]">
              <div>
                {/* Workbench Header */}
                <div className="flex items-center justify-between border-b border-[#0E1014]/[0.08] bg-[#ECEAE4]/65 px-5 py-3.5">
                  <h2 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0E1014] uppercase">
                    HOW I DECIDE WHAT TO AUTOMATE
                  </h2>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#424752] swiss-tabular">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#E6482E]"
                    />
                    Live Triage
                  </span>
                </div>

                {/* 3 Scenario Tabs */}
                <div
                  role="tablist"
                  aria-label="Operational automation scenarios"
                  className="grid grid-cols-3 border-b border-[#0E1014]/[0.08] bg-[#F5F4F0]"
                >
                  {TRIAGE_SCENARIOS.map((scenario) => {
                    const isActive = scenario.id === activeScenario.id;
                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        role="tab"
                        id={`triage-tab-${scenario.id}`}
                        aria-selected={isActive}
                        aria-controls={`triage-panel-${scenario.id}`}
                        onClick={() => handleSelectScenario(scenario.id)}
                        className={`relative flex min-h-[48px] items-center justify-center border-r border-[#0E1014]/[0.08] px-2.5 py-2.5 text-center font-mono text-[11px] leading-snug transition-colors duration-150 last:border-r-0 cursor-pointer sm:px-3 ${
                          isActive
                            ? 'bg-white font-semibold text-[#0E1014]'
                            : 'text-[#424752] hover:bg-white/70 hover:text-[#0E1014]'
                        }`}
                      >
                        <span>{scenario.tabLabel}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#E6482E]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Live 3-Node Mini Workflow Execution Strip */}
                <div className="border-b border-[#0E1014]/[0.08] bg-white px-5 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.07em] text-[#424752] uppercase">
                      Interactive Execution Preview
                    </span>

                    <div className="flex items-center gap-1.5">
                      {workflowState !== 'idle' && (
                        <button
                          type="button"
                          onClick={handleResetWorkflow}
                          aria-label="Reset workflow preview"
                          className="inline-flex h-8 items-center gap-1 rounded-full border border-[#0E1014]/15 bg-white px-2.5 font-mono text-[10px] font-medium text-[#424752] transition-colors hover:border-[#0E1014] hover:text-[#0E1014] cursor-pointer"
                        >
                          <RotateCcw className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>Reset</span>
                        </button>
                      )}

                      {workflowState === 'idle' && (
                        <button
                          type="button"
                          onClick={handleRunTriage}
                          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#0E1014] px-3.5 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#E6482E] whitespace-nowrap cursor-pointer"
                        >
                          <Play className="h-3 w-3 shrink-0 fill-current" aria-hidden="true" />
                          <span>Run Triage</span>
                        </button>
                      )}

                      {isRunning && (
                        <span className="inline-flex h-8 items-center gap-2 rounded-full border border-[#E6482E]/35 bg-[#FFF5F3] px-3 font-mono text-[10px] font-semibold text-[#C6351E] whitespace-nowrap">
                          <Loader2
                            className="h-3 w-3 shrink-0 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Running…</span>
                        </span>
                      )}

                      {node3Paused && (
                        <button
                          type="button"
                          onClick={handleApproveGate}
                          className="inline-flex h-8 items-center gap-1 rounded-full bg-[#E6482E] px-3.5 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#0E1014] whitespace-nowrap cursor-pointer"
                        >
                          <span>Approve →</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 3-Node Horizontal Flow */}
                  <div className="mt-3.5 grid grid-cols-[1fr_14px_1fr_14px_1fr] items-center sm:grid-cols-[1fr_18px_1fr_18px_1fr]">
                    {/* Node 1: ELIMINATE */}
                    <div
                      className={`min-w-0 rounded-xl border px-2.5 py-2.5 transition-[border-color,background-color,color] duration-200 ${
                        node1Done
                          ? 'border-[#0E1014]/15 bg-[#ECEAE4] text-[#424752]'
                          : 'border-[#0E1014]/[0.12] bg-[#F5F4F0]/60 text-[#0E1014]'
                      }`}
                    >
                      <p className="truncate font-mono text-[9px] font-semibold tracking-[0.05em] text-[#424752] uppercase">
                        {node1Done ? 'ELIMINATED' : '01 ELIMINATE'}
                      </p>
                      <p
                        className={`mt-1 truncate text-[11px] font-semibold ${
                          node1Done ? 'line-through text-[#424752]/75' : 'text-[#0E1014]'
                        }`}
                      >
                        {activeScenario.workflowSummary.eliminateLabel}
                      </p>
                    </div>

                    {/* Wire 1 */}
                    <div className="relative h-[2px] w-full bg-[#0E1014]/15">
                      <span
                        className={`absolute inset-0 bg-[#E6482E] transition-opacity duration-200 ${
                          node1Done ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </div>

                    {/* Node 2: AUTOMATE */}
                    <div
                      className={`min-w-0 rounded-xl border px-2.5 py-2.5 transition-[border-color,background-color,color] duration-200 ${
                        node2Active
                          ? 'border-[#0E1014] bg-[#0E1014] text-white'
                          : 'border-[#0E1014]/[0.12] bg-[#F5F4F0]/60 text-[#0E1014]'
                      }`}
                    >
                      <p
                        className={`truncate font-mono text-[9px] font-semibold tracking-[0.05em] uppercase ${
                          node2Active ? 'text-white/75' : 'text-[#424752]'
                        }`}
                      >
                        {node2Active ? 'AUTOMATED' : '02 AUTOMATE'}
                      </p>
                      <p className="mt-1 truncate text-[11px] font-semibold">
                        {activeScenario.workflowSummary.automateLabel}
                      </p>
                    </div>

                    {/* Wire 2 */}
                    <div className="relative h-[2px] w-full bg-[#0E1014]/15">
                      <span
                        className={`absolute inset-0 bg-[#E6482E] transition-opacity duration-200 ${
                          node3Paused || node3Approved ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </div>

                    {/* Node 3: HUMAN GATE */}
                    <div
                      className={`min-w-0 rounded-xl border px-2.5 py-2.5 transition-[border-color,background-color,color] duration-200 ${
                        node3Approved
                          ? 'border-emerald-700/35 bg-emerald-50 text-emerald-950'
                          : node3Paused
                            ? 'border-[#E6482E] bg-[#FFF5F3] text-[#0E1014]'
                            : 'border-[#0E1014]/[0.12] bg-[#F5F4F0]/60 text-[#0E1014]'
                      }`}
                    >
                      <p
                        className={`truncate font-mono text-[9px] font-semibold tracking-[0.05em] uppercase ${
                          node3Approved
                            ? 'text-emerald-700'
                            : node3Paused
                              ? 'text-[#E6482E]'
                              : 'text-[#424752]'
                        }`}
                      >
                        {node3Approved
                          ? 'APPROVED'
                          : node3Paused
                            ? 'PAUSED · GATE'
                            : '03 HUMAN GATE'}
                      </p>
                      <p className="mt-1 truncate text-[11px] font-semibold">
                        {activeScenario.workflowSummary.gateLabel}
                      </p>
                    </div>
                  </div>

                  {/* Stable-Height Execution Status Slot (zero layout shift) */}
                  <div
                    className={`mt-3 flex min-h-[64px] flex-col justify-center rounded-xl border px-3.5 py-2.5 transition-[border-color,background-color] duration-200 ${
                      node3Approved
                        ? 'border-emerald-600/25 bg-emerald-50'
                        : node3Paused
                          ? 'border-[#E6482E]/35 bg-[#FFF5F3]'
                          : 'border-[#0E1014]/[0.08] bg-[#F5F4F0]'
                    }`}
                  >
                    {workflowState === 'idle' && (
                      <p className="text-xs leading-relaxed text-[#424752]">
                        Click <strong className="font-semibold text-[#0E1014]">Run Triage</strong> to watch wasted steps get cut, deterministic work run, and execution pause for human sign-off.
                      </p>
                    )}

                    {isRunning && (
                      <p className="font-mono text-[11px] text-[#424752]">
                        {workflowState === 'eliminating'
                          ? '01 / Stripping redundant manual step…'
                          : '02 / Running deterministic pipeline & routing to Human Gate…'}
                      </p>
                    )}

                    {node3Paused && (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs text-[#0E1014]">
                          <ShieldAlert
                            className="h-3.5 w-3.5 shrink-0 text-[#E6482E]"
                            aria-hidden="true"
                          />
                          <span>
                            Paused at <strong>Human Gate</strong> awaiting sign-off.
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleApproveGate}
                          className="font-mono text-[11px] font-semibold text-[#E6482E] underline-offset-2 hover:underline whitespace-nowrap cursor-pointer"
                        >
                          Approve →
                        </button>
                      </div>
                    )}

                    {node3Approved && (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Completed Safely · Zero Unchecked Outputs</span>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs text-[#424752]">
                            Want this level of control in your business?
                          </span>
                          <button
                            type="button"
                            onClick={() => onNavigate('#contact')}
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0E1014] transition-colors hover:text-[#E6482E] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Book a Process Audit</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Active Scenario Decision Breakdown */}
                <div
                  role="tabpanel"
                  id={`triage-panel-${activeScenario.id}`}
                  aria-labelledby={`triage-tab-${activeScenario.id}`}
                  className="divide-y divide-[#0E1014]/[0.07]"
                >
                  <div className="bg-[#F5F4F0]/75 px-5 py-2.5">
                    <p className="text-xs leading-relaxed text-[#424752]">
                      {activeScenario.contextLine}
                    </p>
                  </div>

                  {activeScenario.steps.map((step) => (
                    <div
                      key={`${activeScenario.id}-${step.action}`}
                      className="px-5 py-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] uppercase ${getTagStyles(
                            step.tag
                          )}`}
                        >
                          {step.tag}
                        </span>
                        <span className="font-mono text-[11px] text-[#424752]">
                          {step.roleLabel}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-[#0E1014]">
                        {step.action}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#424752]">
                        {step.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Bottom Lens Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0E1014]/[0.08] bg-[#ECEAE4]/55 px-5 py-3 font-mono text-[10px] tracking-[0.06em] text-[#424752] uppercase">
                <span>Decision Lens</span>
                <span className="font-semibold text-[#0E1014]">
                  ELIMINATE · AUTOMATE · HUMAN-IN-THE-LOOP
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
