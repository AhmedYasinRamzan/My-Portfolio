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
import { motion, useReducedMotion } from 'motion/react';
import { CLOSING_CONTENT, PROFILE } from '../data/portfolioContent';
import { copyTextToClipboard } from '../lib/clipboard';
import {
  isWebhookConfigured,
  openMailtoDraft,
  submitInquiry,
  type InquirySubmissionResult,
} from '../lib/inquirySubmit';
import { LiquidGlassSurface } from './LiquidGlassSurface';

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
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!values.bottleneck.trim()) {
    errors.bottleneck = 'Tell me briefly what you would like to work on.';
  }
  return errors;
}

export function ClosingSplitSection({
  onNotify,
  onNavigate,
}: ClosingSplitSectionProps) {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bottleneck, setBottleneck] = useState('');
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    bottleneck: false,
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<InquirySubmissionResult | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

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
      return;
    }

    setSubmitError(null);
    setSubmitting(true);

    try {
      const submission = await submitInquiry({ name, email, bottleneck });
      setResult(submission);
      onNotify(
        submission.mode === 'webhook'
          ? 'Message sent ✓'
          : 'Email draft opened in your mail app.',
        'success'
      );
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not send right now. You can email me directly instead.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(PROFILE.email);
    if (ok) {
      setCopiedEmail(true);
      onNotify(`Copied ${PROFILE.email}`, 'success');
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      onNotify(`Email: ${PROFILE.email}`, 'info');
    }
  };

  const handleCopyBrief = async (text: string) => {
    const ok = await copyTextToClipboard(text);
    onNotify(
      ok ? 'Message copied to clipboard.' : 'Could not copy automatically.',
      ok ? 'success' : 'info'
    );
  };

  return (
    <section
      id="contact"
      data-section-id="contact"
      className="relative z-20 px-5 pt-12 pb-16 sm:px-8 sm:pt-20 lg:px-12"
    >
      <div className="mx-auto max-w-[1240px]">
        <motion.div
          initial={
            prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }
          }
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <LiquidGlassSurface
            variant="strong"
            refract
            className="rounded-[32px] p-7 sm:p-10 lg:p-12"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Clear Headline & Direct Links */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10.5px] tracking-[0.12em] text-[#D6D3CB] uppercase">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#F95A1F]"
                      aria-hidden="true"
                    />
                    {CLOSING_CONTENT.eyebrow}
                  </span>

                  <h2 className="mt-5 text-3xl leading-[1.04] font-semibold tracking-[-0.035em] text-[#F5F3EE] sm:text-4xl lg:text-[2.75rem]">
                    {CLOSING_CONTENT.headlineLead}{' '}
                    <span className="font-editorial-italic text-[1.08em] text-[#F95A1F]">
                      {CLOSING_CONTENT.headlineItalic}
                    </span>
                  </h2>

                  <p className="mt-4 max-w-[38ch] text-sm leading-[1.7] text-[#B4BAC6] sm:text-base">
                    {CLOSING_CONTENT.note}
                  </p>

                  {/* Direct Email + Copy */}
                  <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#949AA6] uppercase">
                      Email directly
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="tactile-btn inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-4 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#F95A1F]"
                      >
                        <Mail
                          className="h-3.5 w-3.5 text-[#F95A1F]"
                          aria-hidden="true"
                        />
                        <span>{PROFILE.email}</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-live="polite"
                        className={`tactile-btn inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-4 font-mono text-[10.5px] uppercase transition-colors cursor-pointer ${
                          copiedEmail
                            ? 'border-[#F95A1F] bg-[#F95A1F]/16 text-[#FFF1E6]'
                            : 'border-white/12 bg-white/[0.03] text-[#D6D3CB] hover:border-white/30 hover:text-[#F5F3EE]'
                        }`}
                      >
                        {copiedEmail ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 text-[#FF8A3D]"
                              aria-hidden="true"
                            />
                            <span>Copied ✓</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Profiles & CV */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 text-xs text-[#D6D3CB] transition-colors hover:border-[#F95A1F] hover:text-[#F5F3EE]"
                    >
                      <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>LinkedIn</span>
                      <ArrowUpRight
                        className="h-3 w-3 text-[#949AA6]"
                        aria-hidden="true"
                      />
                    </a>

                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 text-xs text-[#D6D3CB] transition-colors hover:border-[#F95A1F] hover:text-[#F5F3EE]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                      <ArrowUpRight
                        className="h-3 w-3 text-[#949AA6]"
                        aria-hidden="true"
                      />
                    </a>

                    <a
                      href={PROFILE.cvPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 text-xs text-[#D6D3CB] transition-colors hover:border-[#F95A1F] hover:text-[#F5F3EE]"
                    >
                      <FileDown
                        className="h-3.5 w-3.5 text-[#F95A1F]"
                        aria-hidden="true"
                      />
                      <span>CV (PDF)</span>
                    </a>
                  </div>
                </div>

                <p className="mt-8 font-mono text-[10.5px] text-[#949AA6]">
                  {PROFILE.locationNote}
                </p>
              </div>

              {/* Right Column: Simple, Straightforward Message Form */}
              <div className="border-t border-white/10 pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
                {result ? (
                  <div
                    role="status"
                    className="flex h-full flex-col justify-center space-y-5 py-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F95A1F]/50 bg-[#F95A1F]/15 text-[#FF8A3D]">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-[#F5F3EE]">
                          {result.mode === 'webhook'
                            ? 'Message sent'
                            : 'Ready in your email app'}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#B4BAC6]">
                          {result.mode === 'webhook'
                            ? 'Thanks for reaching out. I will review your message and reply shortly.'
                            : 'Your mail client should open with this message pre-filled. You can also copy it below.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {result.mode === 'mailto' && (
                        <button
                          type="button"
                          onClick={() =>
                            openMailtoDraft({ name, email, bottleneck })
                          }
                          className="ember-pill-cta tactile-btn inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 text-xs font-semibold cursor-pointer"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open email app</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleCopyBrief(result.formattedSummary)}
                        className="tactile-btn inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-4 text-xs text-[#F5F3EE] hover:border-white/30 cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy message</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setResult(null);
                          setSubmitError(null);
                        }}
                        className="min-h-[42px] px-3 text-xs text-[#949AA6] hover:text-[#F5F3EE] cursor-pointer"
                      >
                        Send another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#D6D3CB]"
                        >
                          Name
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
                                name: e.target.value.trim()
                                  ? undefined
                                  : 'Please enter your name.',
                              }));
                            }
                          }}
                          onBlur={() => handleBlur('name')}
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={
                            fieldErrors.name ? 'contact-name-error' : undefined
                          }
                          placeholder="Your name"
                          className={`mt-2 w-full rounded-xl border bg-[#08090B]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#949AA6]/50 transition-colors disabled:opacity-50 ${
                            fieldErrors.name
                              ? 'border-[#F95A1F]'
                              : 'border-white/12 focus:border-[#F95A1F]'
                          }`}
                        />
                        {fieldErrors.name && (
                          <p
                            id="contact-name-error"
                            className="mt-1.5 text-xs text-[#FF8A3D]"
                          >
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[#D6D3CB]"
                        >
                          Email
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
                                  ? 'Please enter your email address.'
                                  : !EMAIL_RE.test(v)
                                    ? 'Enter a valid email address.'
                                    : undefined,
                              }));
                            }
                          }}
                          onBlur={() => handleBlur('email')}
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={
                            fieldErrors.email ? 'contact-email-error' : undefined
                          }
                          placeholder="you@company.com"
                          className={`mt-2 w-full rounded-xl border bg-[#08090B]/70 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#949AA6]/50 transition-colors disabled:opacity-50 ${
                            fieldErrors.email
                              ? 'border-[#F95A1F]'
                              : 'border-white/12 focus:border-[#F95A1F]'
                          }`}
                        />
                        {fieldErrors.email && (
                          <p
                            id="contact-email-error"
                            className="mt-1.5 text-xs text-[#FF8A3D]"
                          >
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-bottleneck"
                        className="block text-xs font-medium text-[#D6D3CB]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-bottleneck"
                        rows={4}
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
                                : 'Tell me briefly what you would like to work on.',
                            }));
                          }
                        }}
                        onBlur={() => handleBlur('bottleneck')}
                        aria-invalid={Boolean(fieldErrors.bottleneck)}
                        aria-describedby={
                          fieldErrors.bottleneck
                            ? 'contact-bottleneck-error'
                            : undefined
                        }
                        placeholder="Describe the workflow, role, or system you want to discuss..."
                        className={`mt-2 w-full resize-y rounded-xl border bg-[#08090B]/70 px-4 py-3 text-sm leading-relaxed text-[#F5F3EE] placeholder:text-[#949AA6]/50 transition-colors disabled:opacity-50 ${
                          fieldErrors.bottleneck
                            ? 'border-[#F95A1F]'
                            : 'border-white/12 focus:border-[#F95A1F]'
                        }`}
                      />
                      {fieldErrors.bottleneck && (
                        <p
                          id="contact-bottleneck-error"
                          className="mt-1.5 text-xs text-[#FF8A3D]"
                        >
                          {fieldErrors.bottleneck}
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-xl border border-[#F95A1F]/40 bg-[#F95A1F]/10 p-3.5 text-xs leading-relaxed text-[#F5F3EE]"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A3D]"
                          aria-hidden="true"
                        />
                        <p>{submitError}</p>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="ember-pill-cta tactile-btn inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 text-xs font-semibold disabled:opacity-50 cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {submitting
                            ? 'Sending…'
                            : webhookActive
                              ? 'Send message'
                              : 'Send via email'}
                        </span>
                      </button>

                      <span className="text-xs text-[#949AA6]">
                        {CLOSING_CONTENT.subheadline}
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </LiquidGlassSurface>
        </motion.div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 font-mono text-[11px] text-[#949AA6]">
          <span>
            {PROFILE.name} · {PROFILE.role}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('#introduction')}
            className="tactile-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-[#D6D3CB] hover:text-[#FF8A3D] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </footer>
      </div>
    </section>
  );
}
