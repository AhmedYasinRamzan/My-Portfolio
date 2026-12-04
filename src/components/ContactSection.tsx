import { useState, type FormEvent } from 'react';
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

interface ContactSectionProps {
  onCopyEmail: () => Promise<void>;
  emailCopied: boolean;
  onDownloadCv: () => Promise<void>;
  cvDownloading: boolean;
  onNotify: (message: string) => void;
}

export function ContactSection({
  onCopyEmail,
  emailCopied,
  onDownloadCv,
  cvDownloading,
  onNotify,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bottleneck, setBottleneck] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<InquirySubmissionResult | null>(null);
  const [briefCopied, setBriefCopied] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!name.trim() || !email.trim() || !bottleneck.trim()) {
      setErrorMessage('Please fill in your name, email, and a short process note.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const submission = await submitInquiry({ name, email, bottleneck });
      setResult(submission);
      onNotify(
        submission.mode === 'webhook'
          ? 'Inquiry sent directly to Ahmed.'
          : 'Email draft opened—brief ready to send.'
      );
    } catch {
      setErrorMessage(
        'Could not send inquiry automatically. Please copy the email address directly.'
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
      onNotify('Inquiry brief copied to clipboard.');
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
    <footer id="contact" className="bg-[#F8F8F6] pt-20 pb-12 sm:pt-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Strategic Closing Headline + Action Row */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#E6482E] uppercase">
                05 · Start a Conversation
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#111111] sm:text-4xl">
                &ldquo;{PROFILE.closingHeadline}&rdquo;
              </h2>
              <p className="mt-5 max-w-[50ch] text-sm leading-[1.68] text-[#555555] sm:text-[15px]">
                Open to remote AI Automation Engineer and Business Systems Strategist
                roles with US and international teams. Reach out directly or outline
                the bottleneck you want diagnosed.
              </p>
            </div>

            {/* Direct Action Row */}
            <div className="mt-8 space-y-4">
              <p className="font-mono text-xs text-[#555555]">
                Direct email:{' '}
                <span className="font-medium text-[#111111]">{PROFILE.email}</span>
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => void onCopyEmail()}
                  className="inline-flex h-11 items-center gap-2 bg-[#111111] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#E6482E] whitespace-nowrap cursor-pointer"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => void onDownloadCv()}
                  disabled={cvDownloading}
                  className="inline-flex h-11 items-center gap-2 border border-[#E5E5E0] bg-white px-4 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] disabled:opacity-60 whitespace-nowrap cursor-pointer"
                >
                  <Download className="h-4 w-4 text-[#555555]" aria-hidden="true" />
                  <span>{cvDownloading ? 'Checking PDF...' : 'Download CV'}</span>
                </button>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 border border-[#E5E5E0] bg-white px-4 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:text-[#E6482E] whitespace-nowrap"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 border border-[#E5E5E0] bg-white px-4 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:text-[#E6482E] whitespace-nowrap"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="border border-[#E5E5E0] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#E5E5E0] pb-4">
                <h3 className="font-mono text-xs font-semibold tracking-[0.08em] text-[#111111] uppercase">
                  Quick Process Inquiry
                </h3>
                <span className="font-mono text-[11px] text-[#555555]">
                  Remote · US / Global
                </span>
              </div>

              {result ? (
                <div className="mt-6 space-y-4">
                  <div className="border border-[#BBF7D0] bg-[#ECFDF5] p-4">
                    <p className="font-mono text-xs font-semibold text-[#15803D] uppercase">
                      Inquiry Prepared
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#111111]">
                      {result.message}
                    </p>
                  </div>

                  <pre className="overflow-x-auto border border-[#E5E5E0] bg-[#F8F8F6] p-4 font-mono text-xs leading-relaxed text-[#555555] whitespace-pre-wrap">
                    {result.formattedSummary}
                  </pre>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => void handleCopyBrief()}
                      className="inline-flex h-10 items-center gap-2 border border-[#111111] bg-[#111111] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#E6482E] hover:border-[#E6482E] cursor-pointer"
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
                      className="inline-flex h-10 items-center border border-[#E5E5E0] bg-white px-4 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[#111111] uppercase"
                      >
                        Your Name
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Cooper"
                        className="mt-1.5 h-11 w-full border border-[#E5E5E0] bg-[#F8F8F6] px-3.5 text-sm text-[#111111] placeholder:text-[#555555]/60 transition-colors focus:border-[#111111] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[#111111] uppercase"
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
                        className="mt-1.5 h-11 w-full border border-[#E5E5E0] bg-[#F8F8F6] px-3.5 text-sm text-[#111111] placeholder:text-[#555555]/60 transition-colors focus:border-[#111111] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-bottleneck"
                      className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[#111111] uppercase"
                    >
                      Role or Operational Bottleneck
                    </label>
                    <textarea
                      id="inquiry-bottleneck"
                      name="bottleneck"
                      rows={4}
                      required
                      value={bottleneck}
                      onChange={(e) => setBottleneck(e.target.value)}
                      placeholder="Briefly describe the role or the workflow that is slowing your team down..."
                      className="mt-1.5 w-full resize-y border border-[#E5E5E0] bg-[#F8F8F6] px-3.5 py-3 text-sm leading-relaxed text-[#111111] placeholder:text-[#555555]/60 transition-colors focus:border-[#111111] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="border border-[#E6482E]/40 bg-[#FFF7F5] px-3.5 py-2.5 text-xs font-medium text-[#C6351E]"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-mono text-[11px] text-[#555555]">
                      Replies typically within 24 hours.
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-11 items-center gap-2 bg-[#E6482E] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#111111] disabled:opacity-60 whitespace-nowrap cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{submitting ? 'Preparing...' : 'Start Conversation'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Minimal Footer Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[#E5E5E0] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#555555]">{PROFILE.footerNote}</p>
          <p className="font-mono text-xs text-[#555555]">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
