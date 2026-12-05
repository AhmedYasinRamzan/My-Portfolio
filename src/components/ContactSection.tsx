import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { copyTextToClipboard } from '../lib/clipboard';
import {
  submitInquiry,
  type InquirySubmissionResult,
} from '../lib/inquirySubmit';
import { FloatingPathsBackground } from './FloatingPathsBackground';
import {
  GlassCardReveal,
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
  prefillNonce: number;
}

export function ContactSection({
  onCopyEmail,
  emailCopied,
  onDownloadCv,
  cvDownloading,
  onNotify,
  prefilledBottleneck,
  prefillNonce,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bottleneck, setBottleneck] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<InquirySubmissionResult | null>(null);
  const [briefCopied, setBriefCopied] = useState(false);
  const [justPrefilled, setJustPrefilled] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (prefillNonce === 0 || !prefilledBottleneck.trim()) return;
    setResult(null);
    setErrorMessage(null);
    setBottleneck(prefilledBottleneck.trim());
    setJustPrefilled(true);

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);

    const clearHighlight = window.setTimeout(() => {
      setJustPrefilled(false);
    }, 2400);

    return () => {
      window.clearTimeout(focusTimer);
      window.clearTimeout(clearHighlight);
    };
  }, [prefilledBottleneck, prefillNonce]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!name.trim() || !email.trim() || !bottleneck.trim()) {
      setErrorMessage(
        'Please fill in your name, work email, and the manual process you want audited.'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage('Please enter a valid work email address.');
      return;
    }

    setSubmitting(true);
    try {
      const submission = await submitInquiry({ name, email, bottleneck });
      setResult(submission);
      onNotify(
        submission.mode === 'webhook'
          ? 'Process audit request sent directly to Ahmed.'
          : 'Audit brief opened in your mail app—ready to send.'
      );
    } catch {
      setErrorMessage(
        'Could not send automatically. Please copy the email address directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    if (!result) return;
    const ok = await copyTextToClipboard(result.formattedSummary);
    if (ok) {
      setBriefCopied(true);
      onNotify('Process audit brief copied to clipboard.');
      window.setTimeout(() => setBriefCopied(false), 2000);
    }
  };

  const handleResetForm = () => {
    setResult(null);
    setName('');
    setEmail('');
    setBottleneck('');
    setErrorMessage(null);
    setBriefCopied(false);
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden pt-20 pb-12 sm:pt-24"
    >
      {/* Subtle Floating Paths behind Contact glass panels */}
      <FloatingPathsBackground subtle />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Strategic Closing Headline + Balanced 2x2 Action Grid */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#E6482E] uppercase">
                05 · Free Process Audit
              </p>
              <MaskedHeadline className="mt-4">
                <h2 className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#0F1115] sm:text-4xl">
                  &ldquo;{PROFILE.closingHeadline}&rdquo;
                </h2>
              </MaskedHeadline>
              <p className="mt-5 max-w-[50ch] text-sm leading-[1.68] text-[#3D434D] sm:text-[15px]">
                Tell me which manual workflow is slowing your team down. I&apos;ll map
                what should be eliminated, what belongs in a tested AI pipeline, and
                where your team should keep final sign-off.
              </p>
            </div>

            {/* Direct Action Grid (Balanced 2x2 so GitHub never orphans alone) */}
            <div className="mt-8 space-y-4">
              <p className="font-mono text-xs text-[#3D434D]">
                Direct email:{' '}
                <span className="font-semibold text-[#0F1115]">{PROFILE.email}</span>
              </p>

              <div className="grid max-w-[440px] grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  data-cursor="COPY"
                  onClick={() => void onCopyEmail()}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0F1115] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#E6482E] whitespace-nowrap cursor-pointer"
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
                  className="glass-surface-lite inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-xs font-semibold text-[#0F1115] transition-colors hover:border-[#0F1115]/30 hover:bg-white disabled:opacity-60 whitespace-nowrap cursor-pointer"
                >
                  <Download className="h-4 w-4 shrink-0 text-[#3D434D]" aria-hidden="true" />
                  <span>{cvDownloading ? 'Checking PDF...' : 'Download Profile / CV'}</span>
                </button>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface-lite inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold text-[#0F1115] transition-colors hover:border-[#0F1115]/30 hover:bg-white hover:text-[#E6482E] whitespace-nowrap"
                >
                  <Linkedin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface-lite inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold text-[#0F1115] transition-colors hover:border-[#0F1115]/30 hover:bg-white hover:text-[#E6482E] whitespace-nowrap"
                >
                  <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Request a Free Process Audit Liquid Glass Form */}
          <GlassCardReveal index={1} className="lg:col-span-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] pb-4">
                <h3 className="font-mono text-xs font-semibold tracking-[0.08em] text-[#0F1115] uppercase">
                  Request a Free Process Audit
                </h3>
                <span className="font-mono text-[11px] text-[#3D434D]">
                  No-obligation diagnosis
                </span>
              </div>

              {result ? (
                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-emerald-500/25 bg-emerald-50/85 p-4">
                    <p className="font-mono text-xs font-semibold text-emerald-800 uppercase">
                      Audit Request Prepared
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#0F1115]">
                      {result.message}
                    </p>
                  </div>

                  <pre className="overflow-x-auto rounded-2xl border border-black/[0.08] bg-white/80 p-4 font-mono text-xs leading-relaxed text-[#3D434D] whitespace-pre-wrap">
                    {result.formattedSummary}
                  </pre>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      data-cursor="COPY"
                      onClick={() => void handleCopyBrief()}
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0F1115] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#E6482E] cursor-pointer"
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

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex h-10 items-center rounded-full border border-black/10 bg-white/85 px-4 text-xs font-semibold text-[#0F1115] transition-colors hover:border-[#0F1115] cursor-pointer"
                    >
                      Submit Another Process
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[#0F1115] uppercase"
                      >
                        Your Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="inquiry-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Cooper"
                        className="mt-1.5 h-11 w-full rounded-xl border border-black/10 bg-white/80 px-3.5 text-sm text-[#0F1115] placeholder:text-[#3D434D]/55 transition-colors focus:border-[#0F1115] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[#0F1115] uppercase"
                      >
                        Work Email
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        className="mt-1.5 h-11 w-full rounded-xl border border-black/10 bg-white/80 px-3.5 text-sm text-[#0F1115] placeholder:text-[#3D434D]/55 transition-colors focus:border-[#0F1115] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="inquiry-bottleneck"
                        className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[#0F1115] uppercase"
                      >
                        What manual process is costing your team the most time right now?
                      </label>
                      {justPrefilled && (
                        <span className="font-mono text-[10px] font-semibold text-[#E6482E] whitespace-nowrap">
                          Prefilled
                        </span>
                      )}
                    </div>
                    <textarea
                      id="inquiry-bottleneck"
                      name="bottleneck"
                      rows={4}
                      required
                      value={bottleneck}
                      onChange={(e) => setBottleneck(e.target.value)}
                      placeholder="e.g., Duplicate leads in CRM, hours spent pulling comps across portals, or inconsistent AI drafts..."
                      className={`mt-1.5 w-full resize-y rounded-xl border bg-white/80 px-3.5 py-3 text-sm leading-relaxed text-[#0F1115] placeholder:text-[#3D434D]/55 transition-colors focus:border-[#0F1115] focus:bg-white focus:outline-none ${
                        justPrefilled
                          ? 'border-[#E6482E] ring-2 ring-[#E6482E]/20'
                          : 'border-black/10'
                      }`}
                    />
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[#E6482E]/35 bg-[#FFF5F3] px-3.5 py-2.5 text-xs font-medium text-[#C6351E]"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-mono text-[11px] text-[#3D434D]">
                      Replies typically within 24 hours.
                    </span>
                    <button
                      type="submit"
                      data-cursor="AUDIT"
                      disabled={submitting}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#E6482E] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(230,72,46,0.24)] transition-colors hover:bg-[#0F1115] hover:shadow-md disabled:opacity-60 whitespace-nowrap cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{submitting ? 'Preparing...' : 'Request Process Audit'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </GlassCardReveal>
        </div>

        <HairlineRule className="mt-16" />

        {/* Minimal Footer Bar */}
        <div className="flex flex-col items-start justify-between gap-3 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#3D434D]">{PROFILE.footerNote}</p>
          <p className="font-mono text-xs text-[#3D434D]">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
