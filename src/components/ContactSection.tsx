import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AUDIT_PAIN_OPTIONS, PROFILE } from '../data/portfolioData';
import { copyTextToClipboard } from '../lib/clipboard';
import {
  formatInquirySummary,
  isWebhookConfigured,
  openMailtoDraft,
  submitInquiry,
  validateInquiryPayload,
  type InquirySubmissionResult,
} from '../lib/inquirySubmit';
import {
  EditorialReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';

interface ContactSectionProps {
  onCopyEmail: () => Promise<void>;
  emailCopied: boolean;
  onDownloadCv: () => Promise<void>;
  cvDownloading: boolean;
  onNotify: (message: string) => void;
  prefilledBottleneck: string;
  prefilledCaseStudyId: string | null;
  prefillNonce: number;
}

const AUDIT_DELIVERABLES = [
  {
    num: '01',
    title: 'Workflow Friction Map',
    detail: 'Identify where manual hours and avoidable errors actually originate.',
  },
  {
    num: '02',
    title: 'Cut vs. Automate Split',
    detail: 'Clear breakdown of what to remove, automate, and keep human-led.',
  },
  {
    num: '03',
    title: 'Practical Next Steps',
    detail: 'A concrete, no-obligation blueprint tailored to your current stack.',
  },
] as const;

const ENGAGEMENT_STANDARDS = [
  'Honest call on whether automation is worth it',
  'You own 100% of accounts & code',
  'Plain-English handover, zero black boxes',
] as const;

export function ContactSection({
  onCopyEmail,
  emailCopied,
  onDownloadCv,
  cvDownloading,
  onNotify,
  prefilledBottleneck,
  prefilledCaseStudyId,
  prefillNonce,
}: ContactSectionProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedPainIds, setSelectedPainIds] = useState<string[]>([]);
  const [customNote, setCustomNote] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [failedSummary, setFailedSummary] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<InquirySubmissionResult | null>(null);
  const [briefCopied, setBriefCopied] = useState(false);
  const [justPrefilled, setJustPrefilled] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefillNonce === 0 || !prefilledBottleneck.trim()) return;
    setResult(null);
    setErrorMessage(null);
    setCustomNote(prefilledBottleneck.trim());

    if (prefilledCaseStudyId) {
      const matched = AUDIT_PAIN_OPTIONS.filter((opt) =>
        opt.relatedCaseStudyIds.includes(prefilledCaseStudyId)
      ).map((opt) => opt.id);
      if (matched.length > 0) {
        setSelectedPainIds(matched);
      }
    }

    setStep(1);
    setJustPrefilled(true);

    const clearHighlight = window.setTimeout(() => {
      setJustPrefilled(false);
    }, 2600);

    return () => {
      window.clearTimeout(clearHighlight);
    };
  }, [prefilledBottleneck, prefilledCaseStudyId, prefillNonce]);

  const togglePainOption = (id: string) => {
    setErrorMessage(null);
    setSelectedPainIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedOptions = AUDIT_PAIN_OPTIONS.filter((opt) =>
    selectedPainIds.includes(opt.id)
  );

  const buildCombinedBottleneck = (): string => {
    const parts: string[] = [];
    if (selectedOptions.length > 0) {
      parts.push(
        `Focus areas: ${selectedOptions.map((o) => o.title).join(', ')}.`
      );
    }
    if (customNote.trim()) {
      parts.push(customNote.trim());
    }
    return parts.join(' ');
  };

  const handleContinueToStep2 = () => {
    setErrorMessage(null);
    if (selectedPainIds.length === 0 && !customNote.trim()) {
      setErrorMessage(
        'Pick at least one focus area above or add a short note about your workflow.'
      );
      return;
    }
    setStep(2);
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 180);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setErrorMessage(null);
    setFailedSummary(null);

    const combinedBottleneck = buildCombinedBottleneck();
    const payload = {
      name,
      email,
      bottleneck: combinedBottleneck,
    };

    const validationError = validateInquiryPayload(payload);
    if (validationError) {
      if (!combinedBottleneck) {
        setStep(1);
      }
      setErrorMessage(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const submission = await submitInquiry(payload);
      setResult(submission);
      setFailedSummary(null);
      onNotify(
        submission.mode === 'webhook'
          ? 'Process audit request sent directly to Ahmed.'
          : 'Email draft prepared—send it in your mail app or copy the brief below.'
      );
    } catch {
      setFailedSummary(formatInquirySummary(payload));
      setErrorMessage(
        'Automatic submission failed. Your brief is preserved below—copy it to send directly or open a pre-filled email draft.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async (textOverride?: string) => {
    const summaryText = textOverride ?? result?.formattedSummary ?? failedSummary;
    if (!summaryText) return;
    const ok = await copyTextToClipboard(summaryText);
    if (ok) {
      setBriefCopied(true);
      onNotify('Process audit brief copied to clipboard.');
      window.setTimeout(() => setBriefCopied(false), 2000);
    } else {
      onNotify(`Could not access clipboard—email ${PROFILE.email} directly.`);
    }
  };

  const handleOpenMailFallback = () => {
    const combinedBottleneck = buildCombinedBottleneck();
    const payload = {
      name,
      email,
      bottleneck: combinedBottleneck,
    };
    const mailtoResult = openMailtoDraft(payload);
    setResult(mailtoResult);
    setErrorMessage(null);
    setFailedSummary(null);
    onNotify('Email draft prepared—send it in your mail app or copy the brief below.');
  };

  const handleResetForm = () => {
    setResult(null);
    setStep(1);
    setSelectedPainIds([]);
    setCustomNote('');
    setName('');
    setEmail('');
    setErrorMessage(null);
    setFailedSummary(null);
    setBriefCopied(false);
  };

  return (
    <footer
      id="contact"
      data-theme="light"
      className="paper-grid-bg pt-24 pb-14 sm:pt-28 lg:pt-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[11px] font-medium tracking-[0.09em] text-[#424752] uppercase">
            Free Process Audit · For Business Owners &amp; Agencies
          </span>
          <span className="font-mono text-[11px] text-[#424752]">
            Direct review by Ahmed Yasin Ramzan
          </span>
        </div>
        <HairlineRule className="mb-12" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Closing Thesis + Audit Deliverables + Direct Action Grid */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#E6482E] uppercase">
                05 · Free Process Audit
              </p>
              <MaskedHeadline className="mt-4">
                <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#0E1014] sm:text-4xl">
                  &ldquo;{PROFILE.closingHeadline}&rdquo;
                </h2>
              </MaskedHeadline>
              <p className="mt-4 text-sm leading-[1.72] text-[#424752] sm:text-[15px]">
                Whether you&apos;re a business owner fixing an internal bottleneck or an
                agency needing a dependable technical partner—pick what&apos;s slowing
                things down and I&apos;ll send back a plain-English breakdown.
              </p>

              {/* What You Receive in Your Free Audit */}
              <div className="mt-7 space-y-3 border-t border-[#0E1014]/[0.10] pt-6">
                <p className="font-mono text-[10px] font-semibold tracking-[0.09em] text-[#424752] uppercase">
                  What You Receive
                </p>
                {AUDIT_DELIVERABLES.map((item) => (
                  <div key={item.num} className="flex items-start gap-3">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-[#E6482E] swiss-tabular">
                      {item.num}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0E1014]">
                        {item.title}
                      </p>
                      <p className="text-xs leading-relaxed text-[#424752]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Engagement Standards */}
              <div className="mt-6 space-y-2 border-t border-[#0E1014]/[0.10] pt-5">
                <p className="font-mono text-[10px] font-semibold tracking-[0.09em] text-[#424752] uppercase">
                  Engagement Standards
                </p>
                <ul className="space-y-1.5">
                  {ENGAGEMENT_STANDARDS.map((standard) => (
                    <li
                      key={standard}
                      className="flex items-center gap-2 text-xs font-medium text-[#0E1014]"
                    >
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{standard}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Direct Action Grid (Balanced 2x2) */}
            <div className="mt-9 space-y-4">
              <p className="font-mono text-xs text-[#424752]">
                Direct email:{' '}
                <span className="font-semibold text-[#0E1014]">{PROFILE.email}</span>
              </p>

              <div className="grid max-w-[440px] grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => void onCopyEmail()}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0E1014] px-5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E6482E] whitespace-nowrap cursor-pointer"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => void onDownloadCv()}
                  disabled={cvDownloading}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#0E1014]/15 bg-white px-5 text-xs font-semibold text-[#0E1014] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E1014] disabled:opacity-60 whitespace-nowrap cursor-pointer"
                >
                  <Download className="h-4 w-4 shrink-0 text-[#424752]" aria-hidden="true" />
                  <span>{cvDownloading ? 'Checking PDF...' : 'Download Profile / CV'}</span>
                </button>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full border border-[#0E1014]/15 bg-white px-4 text-xs font-semibold text-[#0E1014] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E1014] hover:text-[#E6482E] whitespace-nowrap"
                >
                  <Linkedin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full border border-[#0E1014]/15 bg-white px-4 text-xs font-semibold text-[#0E1014] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E1014] hover:text-[#E6482E] whitespace-nowrap"
                >
                  <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Dark Ink Guided 2-Step Free Process Audit Builder */}
          <EditorialReveal index={1} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#0E1014] bg-[#0C0E12] p-6 text-[#F5F4F0] shadow-[0_24px_60px_rgba(14,16,20,0.18)] sm:p-8 lg:p-9">
              {/* Top Step Progress Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.10] pb-4">
                <div>
                  <h3 className="font-mono text-xs font-semibold tracking-[0.09em] text-[#F5F4F0] uppercase">
                    Guided Free Process Audit
                  </h3>
                  <p className="mt-1 text-xs text-[#A1A7B3]">
                    {result
                      ? result.mode === 'webhook'
                        ? 'Audit request sent'
                        : 'Email draft prepared — send from your mail app'
                      : step === 1
                        ? 'Step 1 of 2 · Tap what is slowing your team down'
                        : 'Step 2 of 2 · Where should I send your audit?'}
                  </p>
                </div>

                {!result && (
                  <div className="flex items-center gap-1.5" aria-label="Audit form step">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => {
                        setErrorMessage(null);
                        setFailedSummary(null);
                        setStep(1);
                      }}
                      className={`h-2 w-8 rounded-full transition-colors duration-300 disabled:opacity-50 cursor-pointer ${
                        step === 1 ? 'bg-[#E6482E]' : 'bg-emerald-400'
                      }`}
                      aria-label="Go to Step 1"
                    />
                    <span
                      className={`h-2 w-8 rounded-full transition-colors duration-300 ${
                        step === 2 ? 'bg-[#E6482E]' : 'bg-white/15'
                      }`}
                    />
                  </div>
                )}
              </div>

              {result ? (
                <div className="mt-6 space-y-4">
                  <div
                    className={`rounded-xl border p-4 ${
                      result.mode === 'webhook'
                        ? 'border-emerald-400/25 bg-emerald-500/10'
                        : 'border-amber-400/30 bg-amber-500/10'
                    }`}
                  >
                    <p
                      className={`font-mono text-xs font-semibold uppercase ${
                        result.mode === 'webhook'
                          ? 'text-emerald-300'
                          : 'text-amber-300'
                      }`}
                    >
                      {result.mode === 'webhook'
                        ? 'Audit Request Sent'
                        : 'Email Draft Prepared — Not Yet Sent'}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F5F4F0]">
                      {result.message}
                    </p>
                  </div>

                  <pre className="overflow-x-auto rounded-xl border border-white/[0.10] bg-[#14171E] p-4 font-mono text-xs leading-relaxed text-[#A1A7B3] whitespace-pre-wrap">
                    {result.formattedSummary}
                  </pre>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => void handleCopyBrief()}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#E6482E] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#F5F4F0] hover:text-[#0E1014] cursor-pointer"
                    >
                      {briefCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>

                    {result.mode === 'mailto' && (
                      <button
                        type="button"
                        onClick={handleOpenMailFallback}
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-transparent px-4 text-xs font-semibold text-[#F5F4F0] transition-colors hover:border-white/45 cursor-pointer"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Mail Draft Again</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex h-11 items-center rounded-full border border-white/15 bg-transparent px-4 text-xs font-semibold text-[#F5F4F0] transition-colors hover:border-white/45 cursor-pointer"
                    >
                      Start Another Audit
                    </button>
                  </div>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  {step === 1 ? (
                    <motion.div
                      key="audit-step-1"
                      initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, x: -10 }}
                      transition={{ duration: 0.22 }}
                      className="mt-6 space-y-5"
                    >
                      {/* 4 Clickable Pain Cards */}
                      <div>
                        <p className="mb-3 text-xs leading-relaxed text-[#A1A7B3]">
                          Bring one slow workflow, duplicate-prone CRM handoff, or
                          unreliable AI step — no technical specification required.
                        </p>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-medium tracking-[0.05em] text-[#A1A7B3] uppercase">
                            Select one or more focus areas
                          </span>
                          {justPrefilled && (
                            <span className="font-mono text-[10px] font-semibold text-[#E6482E]">
                              Pre-filled from case study
                            </span>
                          )}
                        </div>

                        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {AUDIT_PAIN_OPTIONS.map((option) => {
                            const selected = selectedPainIds.includes(option.id);
                            return (
                              <button
                                key={option.id}
                                type="button"
                                onClick={() => togglePainOption(option.id)}
                                aria-pressed={selected}
                                className={`flex min-h-[84px] flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                                  selected
                                    ? 'border-[#E6482E] bg-[#E6482E]/14 shadow-[0_0_0_1px_rgba(230,72,46,0.35)]'
                                    : 'border-white/[0.11] bg-[#14171E] hover:border-white/30 hover:bg-[#191D26]'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-sm font-bold text-[#F5F4F0]">
                                    {option.title}
                                  </span>
                                  <span
                                    className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                      selected
                                        ? 'border-[#E6482E] bg-[#E6482E] text-white'
                                        : 'border-white/25 bg-transparent'
                                    }`}
                                  >
                                    {selected && (
                                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                                    )}
                                  </span>
                                </div>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A7B3]">
                                  {option.subtitle}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Optional Quick Context Field */}
                      <div>
                        <label
                          htmlFor="audit-custom-note"
                          className="block font-mono text-[11px] font-medium tracking-[0.05em] text-[#A1A7B3] uppercase"
                        >
                          Optional quick context
                        </label>
                        <textarea
                          id="audit-custom-note"
                          rows={2}
                          value={customNote}
                          onChange={(e) => {
                            setErrorMessage(null);
                            setCustomNote(e.target.value);
                          }}
                          placeholder="e.g., Roughly 10 hours a week spent cleaning CRM leads and preparing daily sheets..."
                          className="mt-1.5 w-full resize-none rounded-xl border border-white/[0.12] bg-[#14171E] px-3.5 py-2.5 text-sm leading-relaxed text-[#F5F4F0] placeholder:text-[#A1A7B3]/50 transition-colors focus:border-[#E6482E] focus:outline-none"
                        />
                      </div>

                      {errorMessage && (
                        <p
                          role="alert"
                          className="rounded-xl border border-[#E6482E]/40 bg-[#E6482E]/12 px-3.5 py-2.5 text-xs font-medium text-[#FCA5A5]"
                        >
                          {errorMessage}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="font-mono text-[11px] text-[#A1A7B3]">
                          {selectedPainIds.length > 0
                            ? `${selectedPainIds.length} focus area${selectedPainIds.length > 1 ? 's' : ''} selected`
                            : 'Takes under 30 seconds'}
                        </span>
                        <button
                          type="button"
                          onClick={handleContinueToStep2}
                          className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#E6482E] px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5F4F0] hover:text-[#0E1014] whitespace-nowrap cursor-pointer"
                        >
                          <span>Continue to Step 2</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="audit-step-2"
                      onSubmit={handleSubmit}
                      noValidate
                      initial={prefersReduced ? false : { opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, x: 10 }}
                      transition={{ duration: 0.22 }}
                      className="mt-6 space-y-5"
                    >
                      {/* Live Summary of Step 1 Selection */}
                      <div className="rounded-xl border border-white/[0.10] bg-[#14171E] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                            Your Audit Focus
                          </span>
                          <button
                            type="button"
                            disabled={submitting}
                            onClick={() => {
                              setErrorMessage(null);
                              setFailedSummary(null);
                              setStep(1);
                            }}
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#A1A7B3] transition-colors hover:text-[#F5F4F0] disabled:opacity-50 cursor-pointer"
                          >
                            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                        </div>

                        {selectedOptions.length > 0 && (
                          <p className="mt-2 text-sm font-semibold text-[#F5F4F0]">
                            {selectedOptions.map((o) => o.title).join(' · ')}
                          </p>
                        )}
                        {customNote.trim() && (
                          <p className="mt-1 text-xs leading-relaxed text-[#A1A7B3]">
                            {customNote.trim()}
                          </p>
                        )}
                      </div>

                      {/* Name & Work Email */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="inquiry-name"
                            className="block font-mono text-[11px] font-medium tracking-[0.05em] text-[#A1A7B3] uppercase"
                          >
                            Your Name
                          </label>
                          <input
                            ref={nameInputRef}
                            id="inquiry-name"
                            name="name"
                            type="text"
                            required
                            disabled={submitting}
                            value={name}
                            onChange={(e) => {
                              setErrorMessage(null);
                              setName(e.target.value);
                            }}
                            placeholder="Jane Cooper"
                            className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#14171E] px-3.5 text-sm text-[#F5F4F0] placeholder:text-[#A1A7B3]/50 transition-colors focus:border-[#E6482E] focus:outline-none disabled:opacity-60"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="inquiry-email"
                            className="block font-mono text-[11px] font-medium tracking-[0.05em] text-[#A1A7B3] uppercase"
                          >
                            Work Email
                          </label>
                          <input
                            id="inquiry-email"
                            name="email"
                            type="email"
                            required
                            disabled={submitting}
                            value={email}
                            onChange={(e) => {
                              setErrorMessage(null);
                              setEmail(e.target.value);
                            }}
                            placeholder="jane@company.com"
                            className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#14171E] px-3.5 text-sm text-[#F5F4F0] placeholder:text-[#A1A7B3]/50 transition-colors focus:border-[#E6482E] focus:outline-none disabled:opacity-60"
                          />
                        </div>
                      </div>

                      {errorMessage && (
                        <div
                          role="alert"
                          className="space-y-3 rounded-xl border border-[#E6482E]/40 bg-[#E6482E]/12 px-3.5 py-3 text-xs font-medium text-[#FCA5A5]"
                        >
                          <p>{errorMessage}</p>
                          {failedSummary && (
                            <div className="flex flex-wrap items-center gap-2 pt-0.5">
                              <button
                                type="button"
                                onClick={() => void handleCopyBrief(failedSummary)}
                                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#E6482E] px-3.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#F5F4F0] hover:text-[#0E1014] cursor-pointer"
                              >
                                {briefCopied ? (
                                  <>
                                    <Check className="h-3 w-3" aria-hidden="true" />
                                    <span>Brief Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" aria-hidden="true" />
                                    <span>Copy Inquiry Brief</span>
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={handleOpenMailFallback}
                                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-3.5 text-[11px] font-semibold text-[#F5F4F0] transition-colors hover:border-white/45 cursor-pointer"
                              >
                                <Mail className="h-3 w-3" aria-hidden="true" />
                                <span>Open in Mail App</span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="font-mono text-[11px] text-[#A1A7B3]">
                          No obligation · Replies typically within 24 hours.
                        </span>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#E6482E] px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5F4F0] hover:text-[#0E1014] disabled:opacity-60 whitespace-nowrap cursor-pointer"
                        >
                          <Send className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {submitting
                              ? isWebhookConfigured()
                                ? 'Sending...'
                                : 'Preparing...'
                              : 'Request Free Process Audit'}
                          </span>
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              )}
            </div>
          </EditorialReveal>
        </div>

        <HairlineRule className="mt-16" />

        {/* Minimal Architectural Footer Bar */}
        <div className="flex flex-col items-start justify-between gap-3 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#424752]">{PROFILE.footerNote}</p>
          <p className="font-mono text-xs text-[#424752]">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
