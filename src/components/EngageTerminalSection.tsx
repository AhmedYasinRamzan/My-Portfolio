import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { AUDIT_PAIN_OPTIONS, PROFILE } from '../data/portfolioData';
import { copyTextToClipboard } from '../lib/clipboard';
import {
  buildMailtoHref,
  isWebhookConfigured,
  submitInquiry,
  validateInquiryPayload,
  type InquirySubmissionResult,
} from '../lib/inquirySubmit';

interface EngageTerminalSectionProps {
  onCopyEmail: () => Promise<void>;
  emailCopied: boolean;
  onDownloadCv: () => Promise<void>;
  cvDownloading: boolean;
  onNotify: (message: string) => void;
  prefilledBottleneck: string;
  prefilledCaseStudyId: string | null;
  prefillNonce: number;
}

export function EngageTerminalSection({
  onCopyEmail,
  emailCopied,
  onDownloadCv,
  cvDownloading,
  onNotify,
  prefilledBottleneck,
  prefilledCaseStudyId,
  prefillNonce,
}: EngageTerminalSectionProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedPainIds, setSelectedPainIds] = useState<string[]>([]);
  const [customNote, setCustomNote] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<InquirySubmissionResult | null>(null);
  const [failedSummary, setFailedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (prefillNonce === 0) return;

    if (prefilledCaseStudyId) {
      const matched = AUDIT_PAIN_OPTIONS.filter((opt) =>
        opt.relatedCaseStudyIds.includes(prefilledCaseStudyId)
      ).map((opt) => opt.id);
      if (matched.length > 0) {
        setSelectedPainIds(matched);
      }
    }
    if (prefilledBottleneck) {
      setCustomNote(prefilledBottleneck);
    }
    setStep(1);
    setResult(null);
    setErrorMessage(null);
    setFailedSummary(null);
  }, [prefilledBottleneck, prefilledCaseStudyId, prefillNonce]);

  const togglePain = (id: string) => {
    setSelectedPainIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setErrorMessage(null);
  };

  const composeBottleneckSummary = () => {
    const selectedSnippets = AUDIT_PAIN_OPTIONS.filter((opt) =>
      selectedPainIds.includes(opt.id)
    ).map((opt) => opt.promptSnippet);

    const parts: string[] = [];
    if (selectedSnippets.length > 0) {
      parts.push(`Focus areas: ${selectedSnippets.join('; ')}`);
    }
    if (customNote.trim()) {
      parts.push(customNote.trim());
    }
    return parts.join('\n\n');
  };

  const handleContinue = () => {
    const combined = composeBottleneckSummary();
    if (!combined.trim()) {
      setErrorMessage(
        'Pick at least one bottleneck or write a quick note so I have context.'
      );
      return;
    }
    setErrorMessage(null);
    setStep(2);
  };

  const buildPayload = () => {
    const base = composeBottleneckSummary();
    const withCompany = company.trim()
      ? `Company / Agency: ${company.trim()}\n\n${base}`
      : base;
    return {
      name: name.trim(),
      email: email.trim(),
      bottleneck: withCompany,
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = buildPayload();

    const validationError = validateInquiryPayload(payload);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);
    setFailedSummary(null);

    try {
      const outcome = await submitInquiry(payload);
      setResult(outcome);
      onNotify(
        outcome.mode === 'webhook'
          ? 'Review request sent.'
          : 'Email draft prepared — send it from your mail app.'
      );
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Submission failed. You can copy your brief or open it in email below.';
      setErrorMessage(msg);
      setFailedSummary(
        `Name: ${payload.name}\nEmail: ${payload.email}\n\nBottleneck:\n${payload.bottleneck}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async (text: string) => {
    const ok = await copyTextToClipboard(text);
    onNotify(ok ? 'Brief copied to clipboard.' : 'Could not copy automatically.');
  };

  const currentPayload = buildPayload();

  return (
    <section
      id="contact"
      className="canvas-ambient-bottom relative px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-24"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Terminal Completion Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#22C55E] uppercase">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>NODE 04 · WORKFLOW COMPLETE — READY TO ENGAGE</span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Senior-Consultant Closing Pitch & Direct Links */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#F3F2EE] sm:text-5xl">
              Not sure what&apos;s worth automating yet?{' '}
              <span className="font-editorial font-normal italic text-[#FF4F2B]">
                Start there.
              </span>
            </h2>

            <p className="mt-5 text-base leading-[1.75] text-[#8A909E]">
              Whether you run a business or an agency delivering for clients, tell
              me where work is slowing down. I will look at the process and give
              you a straight answer on what to cut, what to keep human, and what
              actually deserves software.
            </p>

            {/* Direct Contact & CV Actions */}
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void onCopyEmail()}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.12] bg-[#0C0E13] px-5 text-xs font-medium text-[#F3F2EE] transition-colors hover:border-white/35 cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#22C55E]" />
                    <span className="text-[#22C55E]">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#8A909E]" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => void onDownloadCv()}
                disabled={cvDownloading}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.12] bg-[#0C0E13] px-5 text-xs font-medium text-[#F3F2EE] transition-colors hover:border-[#FF4F2B] disabled:opacity-60 cursor-pointer"
              >
                {cvDownloading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Download className="h-3.5 w-3.5 text-[#FF4F2B]" />
                )}
                <span>Download CV</span>
              </button>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/[0.1] px-4 font-mono text-[11px] text-[#8A909E] transition-colors hover:border-white/30 hover:text-[#F3F2EE]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/[0.1] px-4 font-mono text-[11px] text-[#8A909E] transition-colors hover:border-white/30 hover:text-[#F3F2EE]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right: Guided 2-Step Process Review Builder */}
          <div className="rounded-3xl border border-white/[0.1] bg-[#0C0E13] p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-4 font-mono text-[10px] tracking-[0.12em] uppercase">
              <span className="text-[#F3F2EE]">
                {result
                  ? 'REVIEW BRIEF READY'
                  : step === 1
                    ? 'STEP 01 / 02 · IDENTIFY THE BOTTLENECK'
                    : 'STEP 02 / 02 · WHERE SHOULD I REPLY?'}
              </span>
              <span className="text-[#8A909E]">
                {isWebhookConfigured() ? 'DIRECT SUBMIT' : 'EMAIL DRAFT'}
              </span>
            </div>

            {result ? (
              <div className="space-y-5">
                <div
                  className={`rounded-2xl border p-5 ${
                    result.mode === 'webhook'
                      ? 'border-[#22C55E]/35 bg-[#22C55E]/10'
                      : 'border-amber-400/35 bg-amber-400/10'
                  }`}
                >
                  <p className="font-mono text-xs font-semibold uppercase text-[#F3F2EE]">
                    {result.mode === 'webhook'
                      ? 'Process Review Request Sent'
                      : 'Email Draft Prepared — Not Yet Sent'}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F3F2EE]/85">
                    {result.message}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => void handleCopyBrief(result.formattedSummary)}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.14] px-5 text-xs font-medium text-[#F3F2EE] hover:border-white/40 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Brief</span>
                  </button>

                  {result.mode === 'mailto' && (
                    <a
                      href={buildMailtoHref(currentPayload)}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FF4F2B] px-5 text-xs font-semibold text-white hover:bg-[#F3F2EE] hover:text-[#06070A]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open Mail Draft</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setResult(null);
                      setStep(1);
                    }}
                    className="inline-flex h-11 items-center rounded-full px-4 text-xs text-[#8A909E] hover:text-[#F3F2EE] cursor-pointer"
                  >
                    Start another
                  </button>
                </div>
              </div>
            ) : step === 1 ? (
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {AUDIT_PAIN_OPTIONS.map((option) => {
                    const active = selectedPainIds.includes(option.id);
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => togglePain(option.id)}
                        className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#FF4F2B] bg-[#FF4F2B]/10 text-[#F3F2EE]'
                            : 'border-white/[0.08] bg-[#12151D] text-[#8A909E] hover:border-white/25 hover:text-[#F3F2EE]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#F3F2EE]">
                            {option.title}
                          </span>
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? 'border-[#FF4F2B] bg-[#FF4F2B] text-white'
                                : 'border-white/20'
                            }`}
                          >
                            {active && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#8A909E]">
                          {option.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label
                    htmlFor="custom-bottleneck"
                    className="block font-mono text-[10px] tracking-[0.1em] text-[#8A909E] uppercase"
                  >
                    Optional Context (Business or Agency Workflow)
                  </label>
                  <textarea
                    id="custom-bottleneck"
                    rows={3}
                    value={customNote}
                    onChange={(e) => {
                      setCustomNote(e.target.value);
                      setErrorMessage(null);
                    }}
                    placeholder="e.g. Our team spends hours reconciling CRM leads and client reports across three tools..."
                    className="mt-2 w-full rounded-2xl border border-white/[0.1] bg-[#06070A] px-4 py-3 text-sm text-[#F3F2EE] placeholder:text-[#8A909E]/50 focus:border-[#FF4F2B] focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-[#FF4F2B]/40 bg-[#FF4F2B]/10 p-3 text-xs text-[#F3F2EE]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4F2B]" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleContinue}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F3F2EE] px-6 text-sm font-semibold text-[#06070A] transition-all hover:bg-[#FF4F2B] hover:text-white cursor-pointer"
                >
                  <span>Continue to Contact Details</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] tracking-[0.1em] text-[#8A909E] uppercase"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      disabled={submitting}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.1] bg-[#06070A] px-3.5 text-sm text-[#F3F2EE] placeholder:text-[#8A909E]/50 focus:border-[#FF4F2B] focus:outline-none disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] tracking-[0.1em] text-[#8A909E] uppercase"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      disabled={submitting}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.1] bg-[#06070A] px-3.5 text-sm text-[#F3F2EE] placeholder:text-[#8A909E]/50 focus:border-[#FF4F2B] focus:outline-none disabled:opacity-50"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-mono text-[10px] tracking-[0.1em] text-[#8A909E] uppercase"
                  >
                    Business or Agency Name (Optional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    disabled={submitting}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Ops / Studio"
                    className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.1] bg-[#06070A] px-3.5 text-sm text-[#F3F2EE] placeholder:text-[#8A909E]/50 focus:border-[#FF4F2B] focus:outline-none disabled:opacity-50"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="space-y-3 rounded-xl border border-[#FF4F2B]/40 bg-[#FF4F2B]/10 p-3.5 text-xs text-[#F3F2EE]"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4F2B]" />
                      <span>{errorMessage}</span>
                    </div>
                    {failedSummary && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => void handleCopyBrief(failedSummary)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-[11px] font-medium hover:border-white cursor-pointer"
                        >
                          <Copy className="h-3 w-3" />
                          <span>Copy Inquiry Brief</span>
                        </button>
                        <a
                          href={buildMailtoHref(currentPayload)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#FF4F2B] px-3 py-1.5 text-[11px] font-semibold text-white"
                        >
                          <Mail className="h-3 w-3" />
                          <span>Open in Mail App</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => setStep(1)}
                    className="inline-flex h-12 items-center gap-1.5 rounded-full border border-white/[0.12] px-5 text-xs font-medium text-[#8A909E] hover:border-white/30 hover:text-[#F3F2EE] disabled:opacity-50 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#FF4F2B] px-6 text-sm font-semibold text-white transition-all hover:bg-[#F3F2EE] hover:text-[#06070A] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Process Review Request</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 font-mono text-[10px] tracking-[0.1em] text-[#8A909E] uppercase sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>{PROFILE.footerNote}</span>
        </footer>
      </div>
    </section>
  );
}
