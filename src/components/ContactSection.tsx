import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Send,
} from 'lucide-react';
import { CLOSING_CONTENT, NAV_ITEMS, PROFILE } from '../data/portfolioContent';
import { copyTextToClipboard } from '../lib/clipboard';
import { handleCvDownload } from '../lib/cvDownload';
import {
  formatInquirySummary,
  isWebhookConfigured,
  openMailtoDraft,
  submitInquiry,
  validateInquiryPayload,
  type InquirySubmissionResult,
} from '../lib/inquirySubmit';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  prefillText: string;
  onClearPrefill: () => void;
  onNavigate: (href: string) => void;
  onNotify: (text: string, tone?: 'success' | 'info') => void;
}

export function ContactSection({
  prefillText,
  onClearPrefill,
  onNavigate,
  onNotify,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bottleneck, setBottleneck] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [failedSummary, setFailedSummary] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] =
    useState<InquirySubmissionResult | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (!prefillText) return;
    setBottleneck(prefillText);
    setSubmissionResult(null);
    setErrorMessage(null);
    setFailedSummary(null);
    onClearPrefill();
  }, [prefillText, onClearPrefill]);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(PROFILE.email);
    if (ok) {
      setCopiedEmail(true);
      onNotify(`Copied ${PROFILE.email}`, 'success');
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } else {
      onNotify(`Email: ${PROFILE.email}`, 'info');
    }
  };

  const handleDownloadCv = async () => {
    const result = await handleCvDownload();
    onNotify(result.message, result.status === 'downloaded' ? 'success' : 'info');
  };

  const handleCopyBrief = async (summaryOverride?: string) => {
    const text = summaryOverride ?? submissionResult?.formattedSummary;
    if (!text) return;
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedBrief(true);
      onNotify('Copied inquiry brief to clipboard', 'success');
      window.setTimeout(() => setCopiedBrief(false), 2200);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setFailedSummary(null);

    const payload = { name, email, bottleneck };
    const validationError = validateInquiryPayload(payload);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitInquiry(payload);
      setSubmissionResult(result);
      onNotify(
        result.mode === 'webhook'
          ? 'Inquiry sent successfully.'
          : 'Mail draft opened with your inquiry brief.',
        'success'
      );
      if (result.mode === 'webhook') {
        setName('');
        setEmail('');
        setBottleneck('');
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Could not reach the inquiry endpoint.';
      setFailedSummary(formatInquirySummary(payload));
      setErrorMessage(
        `${message} You can copy the brief or open a pre-filled email draft below.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleMailtoFallback = () => {
    const payload = { name, email, bottleneck };
    const result = openMailtoDraft(payload);
    setSubmissionResult(result);
    setErrorMessage(null);
    setFailedSummary(null);
    onNotify('Opened email draft in your mail app.', 'info');
  };

  const webhookEnabled = isWebhookConfigured();
  const hasError = Boolean(errorMessage);

  return (
    <section
      id="contact"
      className="footer-aurora-bg relative border-t border-[rgba(237,237,248,0.08)]"
    >
      <div className="relative mx-auto w-full max-w-[1600px] border-x border-[rgba(237,237,248,0.08)] px-5 pt-24 pb-14 sm:px-8 sm:pt-28 sm:pb-16 lg:px-14 xl:px-20 lg:pt-36">
        {/* Corner + markers */}
        <span aria-hidden="true" className="pointer-events-none absolute -top-[9px] -left-[5px] font-mono text-[13px] text-[#EDEDF8]/65">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -top-[9px] -right-[5px] font-mono text-[13px] text-[#EDEDF8]/65">+</span>

        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left 5 Columns: Closing Invitation & Direct Contact */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.06em] text-[#8B94A7] uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#5CFFCB]"
                />
                <span>{CLOSING_CONTENT.eyebrow}</span>
              </div>

              <h2 className="mt-5 max-w-[11ch] text-[clamp(2.8rem,5.4vw,5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-[#EDEDF8]">
                {CLOSING_CONTENT.headlineLead}{' '}
                <span className="bg-gradient-to-r from-[#5CFFCB] to-[#38D6A4] bg-clip-text text-transparent">
                  {CLOSING_CONTENT.headlineItalic}
                </span>
              </h2>

              <p className="mt-5 font-[var(--font-display)] text-[20px] font-medium text-[rgba(237,237,248,0.9)]">
                {CLOSING_CONTENT.subheadline}
              </p>

              <p className="mt-5 max-w-[48ch] text-[16px] leading-[1.75] text-[rgba(237,237,248,0.7)]">
                {CLOSING_CONTENT.note}
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="aigent-transition inline-flex h-10 items-center gap-2 rounded-[6px] border border-[rgba(92,255,203,0.36)] bg-[rgba(92,255,203,0.09)] px-3.5 text-xs font-medium text-[#EDEDF8] hover:border-[#5CFFCB] hover:bg-[rgba(92,255,203,0.16)] cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-[#5CFFCB]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#5CFFCB]" aria-hidden="true" />
                    )}
                    <span className="font-mono break-all">{PROFILE.email}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadCv}
                    className="aigent-transition inline-flex h-10 items-center gap-2 rounded-[6px] border border-[rgba(237,237,248,0.14)] bg-[#070713] px-3.5 text-xs font-medium text-[#EDEDF8] hover:border-[rgba(237,237,248,0.3)] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5 text-[#8B94A7]" aria-hidden="true" />
                    <span>Download CV</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-[12px]">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="aigent-transition inline-flex items-center gap-1 text-[rgba(237,237,248,0.72)] hover:text-[#5CFFCB]"
                  >
                    <span>Email directly</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aigent-transition inline-flex items-center gap-1 text-[rgba(237,237,248,0.72)] hover:text-[#5CFFCB]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aigent-transition inline-flex items-center gap-1 text-[rgba(237,237,248,0.72)] hover:text-[#5CFFCB]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aigent-transition inline-flex items-center gap-1 text-[rgba(237,237,248,0.72)] hover:text-[#5CFFCB]"
                  >
                    <span>Open CV PDF</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-8 space-y-2 border-t border-[rgba(237,237,248,0.08)] pt-4 font-mono text-[11.5px]">
                <p className="inline-flex items-center gap-2 text-[#5CFFCB]">
                  <span
                    aria-hidden="true"
                    className="animate-signal-pulse h-1.5 w-1.5 rounded-full bg-[#5CFFCB]"
                  />
                  <span>{PROFILE.availability}</span>
                </p>
                <p className="text-[#8B94A7]">{PROFILE.locationNote}</p>
              </div>
            </div>

            {/* Right 7 Columns: Obsidian Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[16px] border border-[rgba(92,255,203,0.18)] bg-[linear-gradient(145deg,rgba(12,20,28,0.98),rgba(7,7,19,0.96)_42%)] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.5),0_0_60px_rgba(56,214,164,0.06)] sm:p-10 lg:p-12">
                <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,237,248,0.08)] pb-4">
                  <div>
                    <h3 className="text-[22px] font-semibold tracking-[-0.025em] text-[#EDEDF8]">
                      Start with the bottleneck
                    </h3>
                    <p className="mt-0.5 text-[12.5px] text-[#8B94A7]">
                      {webhookEnabled
                        ? 'Submits directly to my intake webhook.'
                        : `Prepares a pre-filled email draft to ${PROFILE.email}.`}
                    </p>
                  </div>
                  <span className="rounded border border-[rgba(92,255,203,0.28)] bg-[rgba(92,255,203,0.08)] px-2 py-0.5 font-mono text-[10px] font-medium text-[#5CFFCB] uppercase">
                    Direct
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[rgba(237,237,248,0.78)] uppercase"
                      >
                        Name
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        disabled={submitting}
                        aria-invalid={hasError && !name.trim() ? true : undefined}
                        aria-describedby={hasError ? 'inquiry-error-banner' : undefined}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="aigent-transition mt-1.5 block h-10 w-full rounded-[6px] border border-[rgba(237,237,248,0.14)] bg-[#050614] px-3 text-sm text-[#EDEDF8] placeholder:text-[#8B94A7]/70 focus:border-[#5CFFCB] focus:bg-[#0A1018] disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[rgba(237,237,248,0.78)] uppercase"
                      >
                        Work Email
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        disabled={submitting}
                        aria-invalid={hasError && !email.trim() ? true : undefined}
                        aria-describedby={hasError ? 'inquiry-error-banner' : undefined}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="aigent-transition mt-1.5 block h-10 w-full rounded-[6px] border border-[rgba(237,237,248,0.14)] bg-[#050614] px-3 text-sm text-[#EDEDF8] placeholder:text-[#8B94A7]/70 focus:border-[#5CFFCB] focus:bg-[#0A1018] disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-bottleneck"
                      className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[rgba(237,237,248,0.78)] uppercase"
                    >
                      Process / Bottleneck
                    </label>
                    <textarea
                      id="inquiry-bottleneck"
                      name="bottleneck"
                      rows={4}
                      required
                      disabled={submitting}
                      aria-invalid={hasError && !bottleneck.trim() ? true : undefined}
                      aria-describedby={hasError ? 'inquiry-error-banner' : undefined}
                      value={bottleneck}
                      onChange={(e) => setBottleneck(e.target.value)}
                      placeholder="Describe the workflow, manual handoff, data pipeline, or internal tool you want to simplify or automate..."
                      className="aigent-transition mt-1.5 block w-full rounded-[6px] border border-[rgba(237,237,248,0.14)] bg-[#050614] px-3 py-2.5 text-sm leading-relaxed text-[#EDEDF8] placeholder:text-[#8B94A7]/70 focus:border-[#5CFFCB] focus:bg-[#0A1018] disabled:opacity-60"
                    />
                  </div>

                  {errorMessage && (
                    <div
                      id="inquiry-error-banner"
                      role="alert"
                      className="rounded-[6px] border border-[rgba(255,90,90,0.35)] bg-[rgba(255,90,90,0.10)] p-3.5 text-xs leading-relaxed text-[#FFB4B4]"
                    >
                      <p>{errorMessage}</p>
                      {(failedSummary || webhookEnabled) && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-3">
                          {failedSummary && (
                            <button
                              type="button"
                              onClick={() => handleCopyBrief(failedSummary)}
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#EDEDF8] underline cursor-pointer"
                            >
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy inquiry brief</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={handleMailtoFallback}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#5CFFCB] underline cursor-pointer"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Open pre-filled email draft instead</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {submissionResult && (
                    <div
                      role="status"
                      className={`rounded-[6px] border p-4 text-xs leading-relaxed ${
                        submissionResult.mode === 'webhook'
                          ? 'border-[rgba(92,255,203,0.36)] bg-[rgba(92,255,203,0.09)] text-[#5CFFCB]'
                          : 'border-[rgba(251,191,36,0.35)] bg-[rgba(251,191,36,0.09)] text-[#FDE68A]'
                      }`}
                    >
                      <p className="font-medium">{submissionResult.message}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyBrief()}
                          className="aigent-transition inline-flex items-center gap-1.5 rounded border border-[rgba(237,237,248,0.2)] bg-[#070713] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#EDEDF8] hover:border-[#5CFFCB] cursor-pointer"
                        >
                          {copiedBrief ? (
                            <Check className="h-3 w-3 text-[#5CFFCB]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3 w-3 text-[#8B94A7]" aria-hidden="true" />
                          )}
                          <span>{copiedBrief ? 'Copied brief' : 'Copy formatted brief'}</span>
                        </button>
                        {submissionResult.mode === 'mailto' && (
                          <button
                            type="button"
                            onClick={handleMailtoFallback}
                            className="aigent-transition inline-flex items-center gap-1.5 rounded border border-[rgba(237,237,248,0.16)] bg-[#070713] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#EDEDF8] hover:border-[#5CFFCB] cursor-pointer"
                          >
                            <Mail className="h-3 w-3 text-[#5CFFCB]" aria-hidden="true" />
                            <span>Open mail draft again</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-mono text-[11px] text-[#8B94A7]">
                      Direct reply · No auto-responders
                    </span>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="aigent-transition inline-flex h-10 items-center gap-2 rounded-[6px] border border-[rgba(92,255,203,0.48)] bg-[rgba(92,255,203,0.14)] px-5 text-sm font-medium text-[#EDEDF8] hover:border-[#5CFFCB] hover:bg-[rgba(92,255,203,0.24)] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5 text-[#5CFFCB]" aria-hidden="true" />
                      <span>
                        {submitting
                          ? 'Sending...'
                          : webhookEnabled
                            ? 'Send Inquiry'
                            : 'Draft Inquiry Email'}
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Minimal Architectural Footer */}
        <footer className="mt-20 border-t border-[rgba(237,237,248,0.08)] pt-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <p className="font-[var(--font-display)] text-[15px] font-semibold text-[#EDEDF8]">
                {PROFILE.name}
              </p>
              <p className="mt-1.5 max-w-[36ch] text-[13px] leading-relaxed text-[#8B94A7]">
                {PROFILE.role}. Business-first process audits, deterministic AI workflows, CRM automations, and custom internal tools.
              </p>
            </div>

            <div className="sm:col-span-4">
              <p className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-[#8B94A7] uppercase">
                Sections
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
                {NAV_ITEMS.map((item) => (
                  <li key={`footer-${item.id}`}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.href);
                      }}
                      className="aigent-transition text-[rgba(237,237,248,0.68)] hover:text-[#5CFFCB]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-3">
              <p className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-[#8B94A7] uppercase">
                Links
              </p>
              <ul className="mt-3 space-y-2 text-[13px]">
                <li>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aigent-transition inline-flex items-center gap-1 text-[rgba(237,237,248,0.68)] hover:text-[#5CFFCB]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aigent-transition inline-flex items-center gap-1 text-[rgba(237,237,248,0.68)] hover:text-[#5CFFCB]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aigent-transition inline-flex items-center gap-1 text-[rgba(237,237,248,0.68)] hover:text-[#5CFFCB]"
                  >
                    <span>CV (PDF)</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[rgba(237,237,248,0.08)] pt-6 sm:flex-row sm:items-center">
            <p className="font-mono text-[11.5px] text-[#8B94A7]">
              © {new Date().getFullYear()} {PROFILE.name}. All content grounded in verified work.
            </p>

            <button
              type="button"
              onClick={() => onNavigate('#introduction')}
              className="aigent-transition inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium text-[rgba(237,237,248,0.72)] hover:text-[#5CFFCB] cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
