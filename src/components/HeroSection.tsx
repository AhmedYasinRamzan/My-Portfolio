import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Github,
  Linkedin,
  Loader2,
  Play,
  RotateCcw,
  Scissors,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { PROFILE, TRIAGE_SCENARIOS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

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

export function HeroSection({
  onNavigate,
  onCopyEmail,
  emailCopied,
}: HeroSectionProps) {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(
    TRIAGE_SCENARIOS[0].id
  );
  const [workflowState, setWorkflowState] = useState<MiniWorkflowState>('idle');
  const [isDesktop, setIsDesktop] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const timersRef = useRef<number[]>([]);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const line1X = useTransform(scrollYProgress, [0, 1], [0, -16]);
  const line2X = useTransform(scrollYProgress, [0, 1], [0, 16]);
  const triageY = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const triageOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const syncDesktop = () => setIsDesktop(mq.matches);
    syncDesktop();
    mq.addEventListener('change', syncDesktop);
    return () => mq.removeEventListener('change', syncDesktop);
  }, []);

  const enableScrollMotion = isDesktop && !prefersReduced;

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
      ref={heroRef}
      id="hero"
      data-theme="light"
      className="paper-grid-bg relative overflow-x-clip border-b border-[#0E1014]/[0.10] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Grounded Systems-First Thesis + Verified Proof Strip */}
          <div className="flex flex-col lg:col-span-7">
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
                style={enableScrollMotion ? { x: line1X } : undefined}
                className="block will-change-transform"
              >
                <motion.span
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.05, ease: EDITORIAL_EASE }}
                  className="block"
                >
                  Better Processes.
                </motion.span>
              </motion.span>
              <motion.span
                style={enableScrollMotion ? { x: line2X } : undefined}
                className="block will-change-transform"
              >
                <motion.span
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.14, ease: EDITORIAL_EASE }}
                  className="block text-[#0E1014]"
                >
                  Better Business<span className="text-[#E6482E]">.</span>
                </motion.span>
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
              Software engineering, business analysis, and workflow automation — building
              AI, data, and independent product systems anchored in real ROI and human
              oversight.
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
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#E6482E] px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0E1014] hover:shadow-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>See How I Operate</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => void onCopyEmail()}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[#0E1014]/15 bg-white px-5 text-sm font-medium text-[#0E1014] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E1014] hover:shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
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
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0E1014]/15 bg-white text-[#0E1014] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E1014] hover:text-[#E6482E]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ahmed Yasin Ramzan on GitHub"
                  title="GitHub"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0E1014]/15 bg-white text-[#0E1014] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E1014] hover:text-[#E6482E]"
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

          {/* Right Column: Clean, Instantly Obvious Interactive Process Triage Console */}
          <motion.div
            style={
              enableScrollMotion
                ? { y: triageY, opacity: triageOpacity }
                : undefined
            }
            className="flex flex-col lg:col-span-5"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EDITORIAL_EASE }}
            >
            <SpotlightCard
              tone="light"
              className="rounded-2xl border border-[#0E1014]/[0.12] bg-white shadow-[0_20px_55px_rgba(14,16,20,0.07)] transition-shadow duration-300 hover:shadow-[0_24px_65px_rgba(14,16,20,0.10)]"
            >
              {/* Clean Console Header */}
              <div className="flex items-center justify-between gap-2 border-b border-[#0E1014]/[0.08] bg-[#ECEAE4]/60 px-5 py-4">
                <div>
                  <h2 className="text-sm font-bold tracking-[-0.01em] text-[#0E1014]">
                    Try a Live Process Triage
                  </h2>
                  <p className="mt-0.5 text-xs text-[#424752]">
                    Pick an example, then press the button below.
                  </p>
                </div>
                {workflowState !== 'idle' && (
                  <button
                    type="button"
                    onClick={handleResetWorkflow}
                    aria-label="Reset interactive demo"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#0E1014]/15 bg-white px-3 font-mono text-[11px] font-medium text-[#424752] transition-colors hover:border-[#0E1014] hover:text-[#0E1014] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              {/* 3 Clean One-Tap Scenario Tabs */}
              <div className="px-5 pt-4">
                <div
                  role="tablist"
                  aria-label="Business workflow examples"
                  className="grid grid-cols-3 gap-1 rounded-xl bg-[#ECEAE4]/75 p-1"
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
                        className={`flex min-h-[40px] items-center justify-center rounded-lg px-2 text-center text-xs font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                          isActive
                            ? 'bg-white text-[#0E1014] shadow-sm'
                            : 'text-[#424752] hover:text-[#0E1014]'
                        }`}
                      >
                        {scenario.shortTabLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Visual 3-Step Horizontal Flow — Zero Clutter, Instant Comprehension */}
              <div
                role="tabpanel"
                id={`triage-panel-${activeScenario.id}`}
                aria-labelledby={`triage-tab-${activeScenario.id}`}
                className="px-5 pt-5 pb-5"
              >
                <div className="grid grid-cols-[1fr_14px_1fr_14px_1fr] items-center sm:grid-cols-[1fr_18px_1fr_18px_1fr]">
                  {/* Step 1: Cut Waste */}
                  <div
                    className={`flex min-h-[104px] flex-col justify-between rounded-xl border p-3 transition-all duration-300 ${
                      node1Done
                        ? 'border-[#0E1014]/15 bg-[#ECEAE4]/80 text-[#424752]'
                        : 'border-[#0E1014]/[0.11] bg-[#F5F4F0]/55 text-[#0E1014]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <Scissors
                        className={`h-4 w-4 ${
                          node1Done ? 'text-[#424752]' : 'text-[#0E1014]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[9px] font-semibold uppercase text-[#424752]">
                        {node1Done ? 'Cut' : '01'}
                      </span>
                    </div>
                    <div className="mt-2">
                      <p className="font-mono text-[9px] tracking-[0.04em] text-[#424752] uppercase">
                        Cut Waste
                      </p>
                      <p
                        className={`mt-0.5 text-xs font-bold leading-snug ${
                          node1Done ? 'line-through text-[#424752]/75' : 'text-[#0E1014]'
                        }`}
                      >
                        {activeScenario.workflowSummary.eliminateLabel}
                      </p>
                    </div>
                  </div>

                  {/* Connector 1 */}
                  <div className="relative h-[2px] w-full bg-[#0E1014]/15">
                    <span
                      className={`absolute inset-0 bg-[#E6482E] transition-opacity duration-300 ${
                        node1Done ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>

                  {/* Step 2: Automate */}
                  <div
                    className={`flex min-h-[104px] flex-col justify-between rounded-xl border p-3 transition-all duration-300 ${
                      node2Active
                        ? 'border-[#0E1014] bg-[#0E1014] text-white shadow-sm'
                        : 'border-[#0E1014]/[0.11] bg-[#F5F4F0]/55 text-[#0E1014]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <Cpu
                        className={`h-4 w-4 ${
                          node2Active ? 'text-[#E6482E]' : 'text-[#0E1014]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-mono text-[9px] font-semibold uppercase ${
                          node2Active ? 'text-white/75' : 'text-[#424752]'
                        }`}
                      >
                        {node2Active ? 'Ran' : '02'}
                      </span>
                    </div>
                    <div className="mt-2">
                      <p
                        className={`font-mono text-[9px] tracking-[0.04em] uppercase ${
                          node2Active ? 'text-white/70' : 'text-[#424752]'
                        }`}
                      >
                        Automate
                      </p>
                      <p className="mt-0.5 text-xs font-bold leading-snug">
                        {activeScenario.workflowSummary.automateLabel}
                      </p>
                    </div>
                  </div>

                  {/* Connector 2 */}
                  <div className="relative h-[2px] w-full bg-[#0E1014]/15">
                    <span
                      className={`absolute inset-0 bg-[#E6482E] transition-opacity duration-300 ${
                        node3Paused || node3Approved ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>

                  {/* Step 3: Human Check */}
                  <div
                    className={`flex min-h-[104px] flex-col justify-between rounded-xl border p-3 transition-all duration-300 ${
                      node3Approved
                        ? 'border-emerald-700/40 bg-emerald-50 text-emerald-950'
                        : node3Paused
                          ? 'border-[#E6482E] bg-[#FFF5F3] text-[#0E1014] shadow-[0_0_0_3px_rgba(230,72,46,0.14)]'
                          : 'border-[#0E1014]/[0.11] bg-[#F5F4F0]/55 text-[#0E1014]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <UserCheck
                        className={`h-4 w-4 ${
                          node3Approved
                            ? 'text-emerald-700'
                            : node3Paused
                              ? 'text-[#E6482E]'
                              : 'text-[#0E1014]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-mono text-[9px] font-semibold uppercase ${
                          node3Approved
                            ? 'text-emerald-700'
                            : node3Paused
                              ? 'text-[#E6482E]'
                              : 'text-[#424752]'
                        }`}
                      >
                        {node3Approved ? 'Done' : node3Paused ? 'Wait' : '03'}
                      </span>
                    </div>
                    <div className="mt-2">
                      <p
                        className={`font-mono text-[9px] tracking-[0.04em] uppercase ${
                          node3Approved
                            ? 'text-emerald-700'
                            : node3Paused
                              ? 'text-[#E6482E]'
                              : 'text-[#424752]'
                        }`}
                      >
                        Human Check
                      </p>
                      <p className="mt-0.5 text-xs font-bold leading-snug">
                        {activeScenario.workflowSummary.gateLabel}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Single Unmistakable Primary Action Zone (fixed height — zero layout shift) */}
                <div className="mt-5">
                  {workflowState === 'idle' && (
                    <button
                      type="button"
                      onClick={handleRunTriage}
                      className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0E1014] px-5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E6482E] cursor-pointer"
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span>Watch How It Works</span>
                    </button>
                  )}

                  {isRunning && (
                    <div className="flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-[#E6482E]/35 bg-[#FFF5F3] px-5 font-mono text-xs font-semibold text-[#C6351E]">
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>
                        {workflowState === 'eliminating'
                          ? 'Step 1: Removing wasted manual work…'
                          : 'Step 2: Running automation & pausing for your team…'}
                      </span>
                    </div>
                  )}

                  {node3Paused && (
                    <button
                      type="button"
                      onClick={handleApproveGate}
                      className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#E6482E] px-5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(230,72,46,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0E1014] cursor-pointer"
                    >
                      <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                      <span>Paused at Human Check — Click to Approve</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  )}

                  {node3Approved && (
                    <div className="flex h-12 w-full items-center justify-between gap-2 rounded-xl border border-emerald-700/30 bg-emerald-50 px-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                        <span>Completed Safely — Human Kept in Control</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('#contact')}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0E1014] transition-colors hover:text-[#E6482E] whitespace-nowrap cursor-pointer"
                      >
                        <span>Book Audit</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Single Crisp Plain-English Takeaway */}
                <p className="mt-4 border-t border-[#0E1014]/[0.08] pt-4 text-xs leading-relaxed text-[#424752] sm:text-[13px]">
                  {activeScenario.simpleTakeaway}
                </p>
              </div>
            </SpotlightCard>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
