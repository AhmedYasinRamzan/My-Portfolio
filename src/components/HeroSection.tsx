import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Play,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import {
  PROFILE,
  TRIAGE_SCENARIOS,
  type CaseStudy,
  type TriageTag,
} from '../data/portfolioData';
import { BottleneckSearchBar } from './BottleneckSearchBar';
import { FloatingPathsBackground } from './FloatingPathsBackground';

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
  onOpenCaseStudy: (study: CaseStudy) => void;
  onAuditProcess: (bottleneckText: string) => void;
}

function getTagStyles(tag: TriageTag): string {
  switch (tag) {
    case 'ELIMINATE':
      return 'border-black/10 bg-[#F1F3F6] text-[#3D434D]';
    case 'AUTOMATE':
      return 'border-[#0F1115] bg-[#0F1115] text-white';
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
  onOpenCaseStudy,
  onAuditProcess,
}: HeroSectionProps) {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(
    TRIAGE_SCENARIOS[0].id
  );
  const [workflowState, setWorkflowState] = useState<MiniWorkflowState>('idle');
  const timersRef = useRef<number[]>([]);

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
    }, 380);

    const t2 = window.setTimeout(() => {
      setWorkflowState('paused_gate');
    }, 820);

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
      id="top"
      className="relative overflow-hidden border-b border-black/[0.06] py-12 sm:py-16 lg:py-20"
    >
      {/* Ambient Floating Paths behind Hero glass panels */}
      <FloatingPathsBackground />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Client-Acquisition Positioning + Border Beam Bottleneck Bar */}
          <div className="flex flex-col lg:col-span-7">
            <p className="font-mono text-[11px] font-medium tracking-[0.09em] text-[#3D434D] sm:text-xs">
              {PROFILE.eyebrow}
            </p>

            <h1 className="mt-4 text-[clamp(2.4rem,4.9vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#0F1115]">
              Better Processes.
              <br />
              Better Business.
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-[1.68] text-[#3D434D] sm:text-[17px]">
              {PROFILE.subheadline}
            </p>

            <p className="mt-3.5 max-w-[58ch] font-mono text-xs leading-relaxed text-[#3D434D]">
              Production workflows &amp; software engineered with AI and near-zero manual
              coding — anchored in business ROI, guardrails, and verifiable tests.
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-cursor="AUDIT"
                onClick={() => onNavigate('#how-i-operate')}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#E6482E] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(230,72,46,0.24)] transition-colors duration-150 hover:bg-[#0F1115] hover:shadow-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>See How I Operate</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                data-cursor="COPY"
                onClick={() => void onCopyEmail()}
                className="glass-surface-lite inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium text-[#0F1115] transition-colors duration-150 hover:border-[#0F1115]/35 hover:bg-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span className="text-emerald-800">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#3D434D]" aria-hidden="true" />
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
                  className="glass-surface-lite inline-flex h-11 w-11 items-center justify-center rounded-full text-[#0F1115] transition-colors duration-150 hover:border-[#0F1115]/35 hover:bg-white hover:text-[#E6482E]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ahmed Yasin Ramzan on GitHub"
                  title="GitHub"
                  className="glass-surface-lite inline-flex h-11 w-11 items-center justify-center rounded-full text-[#0F1115] transition-colors duration-150 hover:border-[#0F1115]/35 hover:bg-white hover:text-[#E6482E]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Border Beam Client Bottleneck Finder */}
            <BottleneckSearchBar
              onOpenCaseStudy={onOpenCaseStudy}
              onAuditProcess={onAuditProcess}
            />
          </div>

          {/* Right Column: Interactive Liquid-Glass Mini-Workflow Triage Card */}
          <div className="flex flex-col lg:col-span-5">
            <div className="glass-panel flex flex-col justify-between overflow-hidden rounded-3xl">
              <div>
                {/* Card Header */}
                <div className="flex items-center justify-between border-b border-black/[0.06] bg-white/50 px-5 py-3.5">
                  <h2 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0F1115] uppercase">
                    HOW I DECIDE WHAT TO AUTOMATE
                  </h2>
                  <span className="font-mono text-[11px] text-[#3D434D] swiss-tabular">
                    Live Triage
                  </span>
                </div>

                {/* 3 Scenario Tabs */}
                <div
                  role="tablist"
                  aria-label="Operational automation scenarios"
                  className="grid grid-cols-3 border-b border-black/[0.06] bg-[#F1F3F6]/65"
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
                        className={`relative border-r border-black/[0.06] px-2.5 py-3 text-left font-mono text-[11px] leading-snug transition-colors duration-150 last:border-r-0 cursor-pointer sm:px-3 ${
                          isActive
                            ? 'bg-white/90 font-semibold text-[#0F1115]'
                            : 'text-[#3D434D] hover:bg-white/55 hover:text-[#0F1115]'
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

                {/* Live 3-Node Mini n8n Workflow Strip */}
                <div className="border-b border-black/[0.06] bg-white/55 px-4 py-4 sm:px-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.07em] text-[#3D434D] uppercase">
                      Interactive Execution Preview
                    </span>

                    <div className="flex items-center gap-1.5">
                      {workflowState !== 'idle' && (
                        <button
                          type="button"
                          onClick={handleResetWorkflow}
                          aria-label="Reset workflow preview"
                          className="inline-flex h-8 items-center gap-1 rounded-full border border-black/10 bg-white/80 px-2.5 font-mono text-[10px] font-medium text-[#3D434D] transition-colors hover:border-[#0F1115] hover:text-[#0F1115] cursor-pointer"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          <span>Reset</span>
                        </button>
                      )}

                      {workflowState === 'idle' && (
                        <button
                          type="button"
                          data-cursor="RUN"
                          onClick={handleRunTriage}
                          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#0F1115] px-3.5 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#E6482E] cursor-pointer"
                        >
                          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                          <span>Run Triage</span>
                        </button>
                      )}

                      {isRunning && (
                        <span className="inline-flex h-8 items-center rounded-full border border-[#E6482E]/30 bg-[#E6482E]/10 px-3 font-mono text-[10px] font-semibold text-[#C6351E]">
                          Running…
                        </span>
                      )}

                      {node3Paused && (
                        <button
                          type="button"
                          data-cursor="APPROVE"
                          onClick={handleApproveGate}
                          className="inline-flex h-8 items-center gap-1 rounded-full bg-[#E6482E] px-3.5 font-mono text-[11px] font-semibold text-white shadow-[0_4px_14px_rgba(230,72,46,0.3)] transition-colors hover:bg-[#0F1115] cursor-pointer"
                        >
                          <span>Approve →</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 3-Node Horizontal Flow */}
                  <div className="mt-3.5 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1 sm:gap-1.5">
                    {/* Node 1: ELIMINATE */}
                    <div
                      className={`rounded-xl border px-2 py-2.5 transition-colors duration-200 sm:px-2.5 ${
                        node1Done
                          ? 'border-black/15 bg-[#F1F3F6]/90 text-[#3D434D]'
                          : 'border-black/[0.08] bg-white/85 text-[#0F1115]'
                      }`}
                    >
                      <p className="font-mono text-[9px] font-semibold tracking-[0.06em] text-[#3D434D] uppercase">
                        {node1Done ? 'ELIMINATED' : '01 ELIMINATE'}
                      </p>
                      <p
                        className={`mt-1 truncate text-[11px] font-semibold ${
                          node1Done ? 'line-through text-[#3D434D]/75' : 'text-[#0F1115]'
                        }`}
                      >
                        {activeScenario.workflowSummary.eliminateLabel}
                      </p>
                    </div>

                    {/* Wire 1 */}
                    <div className="relative h-[2px] w-3 overflow-hidden bg-black/15 sm:w-5">
                      {node1Done && (
                        <span className="wire-pulse-animate absolute inset-0 bg-[#E6482E]" />
                      )}
                      {node2Active && (
                        <span className="absolute inset-0 bg-[#0F1115]/70" />
                      )}
                    </div>

                    {/* Node 2: AUTOMATE */}
                    <div
                      className={`rounded-xl border px-2 py-2.5 transition-colors duration-200 sm:px-2.5 ${
                        node2Active
                          ? 'border-[#0F1115] bg-[#0F1115] text-white'
                          : 'border-black/[0.08] bg-white/85 text-[#0F1115]'
                      }`}
                    >
                      <p
                        className={`font-mono text-[9px] font-semibold tracking-[0.06em] uppercase ${
                          node2Active ? 'text-white/75' : 'text-[#3D434D]'
                        }`}
                      >
                        {node2Active ? 'AUTOMATED' : '02 AUTOMATE'}
                      </p>
                      <p className="mt-1 truncate text-[11px] font-semibold">
                        {activeScenario.workflowSummary.automateLabel}
                      </p>
                    </div>

                    {/* Wire 2 */}
                    <div className="relative h-[2px] w-3 overflow-hidden bg-black/15 sm:w-5">
                      {workflowState === 'automating' && (
                        <span className="wire-pulse-animate absolute inset-0 bg-[#E6482E]" />
                      )}
                      {(node3Paused || node3Approved) && (
                        <span className="absolute inset-0 bg-[#E6482E]" />
                      )}
                    </div>

                    {/* Node 3: HUMAN GATE */}
                    <div
                      className={`rounded-xl border px-2 py-2.5 transition-colors duration-200 sm:px-2.5 ${
                        node3Approved
                          ? 'border-emerald-600/40 bg-emerald-50/90 text-emerald-950'
                          : node3Paused
                            ? 'border-[#E6482E] bg-[#FFF5F3] text-[#0F1115] shadow-[0_0_0_2px_rgba(230,72,46,0.14)]'
                            : 'border-black/[0.08] bg-white/85 text-[#0F1115]'
                      }`}
                    >
                      <p
                        className={`font-mono text-[9px] font-semibold tracking-[0.06em] uppercase ${
                          node3Approved
                            ? 'text-emerald-700'
                            : node3Paused
                              ? 'text-[#E6482E]'
                              : 'text-[#3D434D]'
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

                  {/* Paused Gate Callout */}
                  {node3Paused && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6482E]/30 bg-[#FFF5F3] px-3 py-2">
                      <div className="flex items-center gap-2 text-xs text-[#0F1115]">
                        <ShieldAlert
                          className="h-3.5 w-3.5 shrink-0 text-[#E6482E]"
                          aria-hidden="true"
                        />
                        <span>
                          Execution paused at <strong>Human Gate</strong> awaiting sign-off.
                        </span>
                      </div>
                      <button
                        type="button"
                        data-cursor="APPROVE"
                        onClick={handleApproveGate}
                        className="font-mono text-[11px] font-semibold text-[#E6482E] underline-offset-2 hover:underline cursor-pointer"
                      >
                        Approve →
                      </button>
                    </div>
                  )}

                  {/* Completed Banner + Conversion Link */}
                  {node3Approved && (
                    <div className="mt-3 space-y-2 rounded-xl border border-emerald-500/25 bg-emerald-50/80 px-3.5 py-2.5">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Completed Safely · Zero Unchecked Outputs</span>
                      </div>
                      <button
                        type="button"
                        data-cursor="AUDIT"
                        onClick={() => onNavigate('#contact')}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F1115] transition-colors hover:text-[#E6482E] cursor-pointer"
                      >
                        <span>
                          Want this level of control in your business? → Book a Process Audit
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Active Scenario Decision Rows */}
                <div
                  role="tabpanel"
                  id={`triage-panel-${activeScenario.id}`}
                  aria-labelledby={`triage-tab-${activeScenario.id}`}
                  className="divide-y divide-black/[0.06]"
                >
                  <div className="bg-[#F1F3F6]/45 px-5 py-2.5">
                    <p className="text-xs leading-relaxed text-[#3D434D]">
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
                        <span className="font-mono text-[11px] text-[#3D434D]">
                          {step.roleLabel}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-[#0F1115]">
                        {step.action}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#3D434D]">
                        {step.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Bottom Lens Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.06] bg-white/55 px-5 py-3 font-mono text-[10px] tracking-[0.06em] text-[#3D434D] uppercase">
                <span>Decision Lens</span>
                <span className="font-semibold text-[#0F1115]">
                  ELIMINATE · AUTOMATE · HUMAN-IN-THE-LOOP
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
