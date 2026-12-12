import { useState } from 'react';
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { CLOSING_CONTENT, PROFILE } from '../data/portfolioContent';
import { copyTextToClipboard } from '../lib/clipboard';
import { handleCvDownload } from '../lib/cvDownload';
import {
  isWebhookConfigured,
  openMailtoDraft,
  submitInquiry,
  type InquirySubmissionResult,
} from '../lib/inquirySubmit';
import { LiquidGlassSurface } from './LiquidGlassSurface';
import { BrandChevronMark } from './RelayNavbar';

interface ClosingSplitSectionProps {
  onNotify: (message: string, tone?: 'success' | 'info') => void;
  onNavigate: (href: string) => void;
}

interface FieldErrors {
  name?: string;
  email?: string;
  bottleneck?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields(values: {
  name: string;
  email: string;
  bottleneck: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.name.trim()) {
    errors.name = 'Enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Enter your work email.';
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Enter a valid email address (e.g. alex@company.com).';
  }
  if (!values.bottleneck.trim()) {
    errors.bottleneck = 'Describe the process, system, or bottleneck.';
  }
  return errors;
}

export function ClosingSplitSection({
  onNotify,
  onNavigate,
}: ClosingSplitSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bottleneck, setBottleneck] = useState('');
  const [touched, setTouched] = useState<{
    name: boolean;
    email: boolean;
    bottleneck: boolean;
  }>({ name: false, email: false, bottleneck: false });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<InquirySubmissionResult | null>(null);
  const [failedSummary, setFailedSummary] = useState<string | null>(null);
  const [downloadingCv, setDownloadingCv] = useState(false);

  const webhookActive = isWebhookConfigured();

  const handleBlur = (field: 'name' | 'email' | 'bottleneck') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateFields({ name, email, bottleneck });
    setFieldErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateFields({ name, email, bottleneck });
    setTouched({ name: true, email: true, bottleneck: true });
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setSubmitError('Please fix the highlighted fields below.');
      return;
    }

    setSubmitError(null);
    setFailedSummary(null);
    setSubmitting(true);

    try {
      const submission = await submitInquiry({ name, email, bottleneck });
      setResult(submission);
      onNotify(
        submission.mode === 'webhook'
          ? 'Inquiry sent.'
          : 'Mail draft prepared — nothing has been sent yet.',
        submission.mode === 'webhook' ? 'success' : 'info'
      );
    } catch (err) {
      const fallbackText = [
        `Name: ${name.trim()}`,
        `Reply Email: ${email.trim()}`,
        '',
        'Process / System:',
        bottleneck.trim(),
      ].join('\n');
      setFailedSummary(fallbackText);
      setSubmitError(
        err instanceof Error
          ? `${err.message}. Copy your brief or open it in your mail app below.`
          : 'Could not reach the submission endpoint. Copy your brief or open your mail app below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(PROFILE.email);
    onNotify(
      ok ? `Copied ${PROFILE.email}` : `Email: ${PROFILE.email}`,
      ok ? 'success' : 'info'
    );
  };

  const handleCopyBrief = async (text: string) => {
    const ok = await copyTextToClipboard(text);
    onNotify(
      ok ? 'Inquiry brief copied to clipboard.' : 'Could not copy automatically.',
      ok ? 'success' : 'info'
    );
  };

  const handleCvClick = async () => {
    setDownloadingCv(true);
    try {
      const outcome = await handleCvDownload();
      onNotify(
        outcome.message,
        outcome.status === 'downloaded' ? 'success' : 'info'
      );
    } finally {
      setDownloadingCv(false);
    }
  };

  return (
    <section
      id="contact"
      data-section-id="contact"
      className="relative z-20 px-5 pt-16 pb-14 sm:px-8 sm:pt-24 lg:px-12"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Dark Liquid Glass Identity & Verified Contact Card (44px+ touch targets) */}
          <LiquidGlassSurface
            variant="strong"
            refract
            interactive
            className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -bottom-6 font-mono text-[140px] leading-none font-bold tracking-[-0.1em] text-white/[0.03] select-none"
            >
              &gt;&gt;
            </span>

            <div>
              <div className="flex items-center gap-3">
                <BrandChevronMark size={32} />
                <div>
                  <p className="text-sm font-semibold text-[#F5F3EE]">
                    {PROFILE.name}
                  </p>
                  <p className="font-mono text-[10.5px] text-[#B4BAC6]">
                    {PROFILE.role}
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-[38ch] text-sm leading-[1.7] text-[#D4D1C8]">
                {PROFILE.positioning}
              </p>

              <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#B4BAC6] uppercase">
                  stay in touch
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/16 bg-[#07080A]/80 px-4 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#E85D2A]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#E85D2A]" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/16 bg-white/6 px-4 font-mono text-[10.5px] text-[#D4D1C8] uppercase transition-colors hover:border-white/45 hover:text-[#F5F3EE] cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/14 bg-white/5 px-4 text-xs text-[#D4D1C8] transition-colors hover:border-[#E85D2A] hover:text-[#F5F3EE]"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3 text-[#949AA6]" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/14 bg-white/5 px-4 text-xs text-[#D4D1C8] transition-colors hover:border-[#E85D2A] hover:text-[#F5F3EE]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3 text-[#949AA6]" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCvClick}
                    disabled={downloadingCv}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/14 bg-white/5 px-4 text-xs text-[#D4D1C8] transition-colors hover:border-[#E85D2A] hover:text-[#F5F3EE] disabled:opacity-50 cursor-pointer"
                  >
                    <FileDown className="h-3.5 w-3.5 text-[#E85D2A]" aria-hidden="true" />
                    <span>{downloadingCv ? 'Preparing…' : 'Download CV'}</span>
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-10 font-mono text-[10.5px] text-[#949AA6]">
              {PROFILE.locationNote}
            </p>
          </LiquidGlassSurface>

          {/* Right: Solid Signal Ember Conversion Card with High-Contrast Eyebrow Pill & Full Per-Field Validation */}
          <div className="dot-matrix-ember relative overflow-hidden rounded-3xl bg-[#E85D2A] p-7 text-[#07080A] shadow-[0_28px_70px_rgba(232,93,42,0.22)] sm:p-10 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full bg-[#07080A] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-[#F5F3EE] uppercase">
                {CLOSING_CONTENT.eyebrow}
              </span>
              <span className="rounded-full bg-[#07080A]/12 px-3 py-1 font-mono text-[10px] font-semibold text-[#07080A]">
                {webhookActive
                  ? 'Direct submission active'
                  : 'Prepares email draft + brief'}
              </span>
            </div>

            <h2 className="mt-4 text-3xl leading-[1.03] font-semibold tracking-[-0.03em] text-[#07080A] sm:text-4xl">
              {CLOSING_CONTENT.headlineLead}{' '}
              <span className="font-editorial-italic text-[1.08em]">
                {CLOSING_CONTENT.headlineItalic}
              </span>
            </h2>

            <p className="mt-2.5 text-sm font-medium text-[#07080A] sm:text-base">
              {CLOSING_CONTENT.note}
            </p>

            {result ? (
              <div className="mt-6 space-y-4 rounded-2xl bg-[#07080A] p-5 text-[#F5F3EE]">
                <div role="status" className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A33]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold">
                      {result.mode === 'webhook'
                        ? 'Inquiry Sent'
                        : 'Email Draft Prepared — Not Yet Sent'}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#B4BAC6]">
                      {result.message}
                    </p>
                  </div>
                </div>

                <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#0D0F13] p-3.5 font-mono text-xs leading-relaxed text-[#D4D1C8] whitespace-pre-wrap">
                  {result.formattedSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleCopyBrief(result.formattedSummary)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#E85D2A] px-5 text-xs font-semibold text-[#07080A] cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy brief</span>
                  </button>

                  {result.mode === 'mailto' && (
                    <button
                      type="button"
                      onClick={() => openMailtoDraft({ name, email, bottleneck })}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 px-4 text-xs text-[#F5F3EE] cursor-pointer"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open mail draft again</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setResult(null);
                      setSubmitError(null);
                    }}
                    className="min-h-[44px] px-3 text-xs text-[#B4BAC6] hover:text-[#F5F3EE] cursor-pointer"
                  >
                    Edit message
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-4 rounded-2xl bg-[#07080A] p-5 text-[#F5F3EE] sm:p-6"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] tracking-[0.12em] text-[#B4BAC6] uppercase"
                    >
                      Your Name <span className="text-[#FF6A33]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      disabled={submitting}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (touched.name) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            name: e.target.value.trim() ? undefined : 'Enter your name.',
                          }));
                        }
                      }}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                      placeholder="Alex Rivera"
                      className={`mt-1.5 w-full rounded-xl border bg-[#0D0F13] px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#949AA6]/50 disabled:opacity-50 ${
                        fieldErrors.name
                          ? 'border-[#FF6A33] focus:border-[#FF6A33]'
                          : 'border-white/14 focus:border-[#E85D2A]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 font-mono text-[10.5px] text-[#FF8C5A]"
                      >
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] tracking-[0.12em] text-[#B4BAC6] uppercase"
                    >
                      Work Email <span className="text-[#FF6A33]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      disabled={submitting}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (touched.email) {
                          const v = e.target.value.trim();
                          setFieldErrors((prev) => ({
                            ...prev,
                            email: !v
                              ? 'Enter your work email.'
                              : !EMAIL_RE.test(v)
                                ? 'Enter a valid email address (e.g. alex@company.com).'
                                : undefined,
                          }));
                        }
                      }}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                      placeholder="alex@company.com"
                      className={`mt-1.5 w-full rounded-xl border bg-[#0D0F13] px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#949AA6]/50 disabled:opacity-50 ${
                        fieldErrors.email
                          ? 'border-[#FF6A33] focus:border-[#FF6A33]'
                          : 'border-white/14 focus:border-[#E85D2A]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 font-mono text-[10.5px] text-[#FF8C5A]"
                      >
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-bottleneck"
                    className="block font-mono text-[10px] tracking-[0.12em] text-[#B4BAC6] uppercase"
                  >
                    Process, System or Bottleneck <span className="text-[#FF6A33]">*</span>
                  </label>
                  <textarea
                    id="contact-bottleneck"
                    rows={3}
                    required
                    disabled={submitting}
                    value={bottleneck}
                    onChange={(e) => {
                      setBottleneck(e.target.value);
                      if (touched.bottleneck) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          bottleneck: e.target.value.trim()
                            ? undefined
                            : 'Describe the process, system, or bottleneck.',
                        }));
                      }
                    }}
                    onBlur={() => handleBlur('bottleneck')}
                    aria-invalid={Boolean(fieldErrors.bottleneck)}
                    aria-describedby={
                      fieldErrors.bottleneck ? 'contact-bottleneck-error' : undefined
                    }
                    placeholder="What is currently manual, fragile, or disconnected?"
                    className={`mt-1.5 w-full resize-y rounded-xl border bg-[#0D0F13] px-3.5 py-2.5 text-sm leading-relaxed text-[#F5F3EE] placeholder:text-[#949AA6]/50 disabled:opacity-50 ${
                      fieldErrors.bottleneck
                        ? 'border-[#FF6A33] focus:border-[#FF6A33]'
                        : 'border-white/14 focus:border-[#E85D2A]'
                    }`}
                  />
                  {fieldErrors.bottleneck && (
                    <p
                      id="contact-bottleneck-error"
                      className="mt-1.5 font-mono text-[10.5px] text-[#FF8C5A]"
                    >
                      {fieldErrors.bottleneck}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#E85D2A]/45 bg-[#E85D2A]/12 p-3.5 text-xs leading-relaxed text-[#F5F3EE]"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A33]"
                        aria-hidden="true"
                      />
                      <p>{submitError}</p>
                    </div>

                    {failedSummary && (
                      <div className="mt-2.5 flex flex-wrap gap-2 pl-6">
                        <button
                          type="button"
                          onClick={() => handleCopyBrief(failedSummary)}
                          className="min-h-[36px] rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase cursor-pointer"
                        >
                          Copy Inquiry Brief
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openMailtoDraft({ name, email, bottleneck })
                          }
                          className="min-h-[36px] rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase cursor-pointer"
                        >
                          Open in Mail App
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E85D2A] px-6 text-xs font-semibold text-[#07080A] transition-colors hover:bg-[#FF6A33] disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {submitting
                        ? 'Sending…'
                        : webhookActive
                          ? 'Send Inquiry'
                          : 'Prepare Inquiry'}
                    </span>
                  </button>

                  <span className="font-mono text-[10px] text-[#949AA6]">
                    {CLOSING_CONTENT.subheadline}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Minimal Footer (44px Back to top touch target) */}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 font-mono text-[11px] text-[#949AA6]">
          <span>
            {PROFILE.name} · {PROFILE.role}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('#introduction')}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-[#D4D1C8] transition-colors hover:text-[#FF6A33] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </footer>
      </div>
    </section>
  );
}
