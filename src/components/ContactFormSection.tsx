import { useState } from 'react';
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { CONTACT_PLACEHOLDERS, SITE_META } from '../data/siteContent';
import { copyTextToClipboard } from '../lib/clipboard';
import { AtlasRadialEmblem } from './AtlasChrome';
import { AtlasBlurReveal } from './AtlasMotionPrimitives';

interface ContactFormSectionProps {
  onNotify: (message: string) => void;
  onNavigate: (href: string) => void;
}

const FOOTER_NAV_PRIMARY = [
  { label: 'Problems', href: '#problems' },
  { label: 'How I work', href: '#how-i-work' },
  { label: 'What I automate', href: '#automate' },
  { label: 'Projects', href: '#projects' },
] as const;

const FOOTER_NAV_SECONDARY = [
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'FAQ', href: '#faq' },
] as const;

export function ContactFormSection({
  onNotify,
  onNavigate,
}: ContactFormSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [processNote, setProcessNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanCompany = company.trim();
    const cleanProcess = processNote.trim();

    if (!cleanName || !cleanEmail || !cleanProcess) {
      setError(
        'Please fill in your name, email, and the process you want to improve.'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    const brief = [
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      cleanCompany ? `Company: ${cleanCompany}` : null,
      '',
      'Process to improve:',
      cleanProcess,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    setSubmittedBrief(brief);
    onNotify(
      'Inquiry brief prepared. Copy it or connect your email/webhook to send.'
    );
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    const ok = await copyTextToClipboard(submittedBrief);
    onNotify(
      ok ? 'Brief copied to clipboard.' : 'Could not copy automatically.'
    );
  };

  return (
    <section
      id="contact"
      className="atlas-closing-horizon relative z-20 px-4 pt-28 pb-14 sm:px-8 lg:pt-44"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Closing Horizon Header */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Closing Headline + Placeholder Links */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#999999] uppercase">
              Contact
            </p>
            <AtlasBlurReveal
              text="Start a conversation."
              className="mt-3 text-4xl font-medium leading-[0.94] tracking-[-0.04em] text-[#FFFDE0] uppercase sm:text-5xl"
            />
            <p className="mt-5 text-base leading-relaxed font-light text-[#EEE8E8]/85">
              Tell me which process is slowing work down, or reach out using the
              direct links below.
            </p>

            {/* Clearly Marked Placeholder Links */}
            <div className="mt-8 space-y-2.5">
              {[
                { icon: Mail, text: CONTACT_PLACEHOLDERS.emailLabel },
                { icon: Linkedin, text: CONTACT_PLACEHOLDERS.linkedinLabel },
                { icon: Github, text: CONTACT_PLACEHOLDERS.githubLabel },
                { icon: FileText, text: CONTACT_PLACEHOLDERS.resumeLabel },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 border border-dashed border-[#FFFDE0]/25 bg-[#121211]/85 px-4 py-3 text-xs tracking-[0.06em] text-[#EEE8E8]"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#FFFDE0]/75"
                      aria-hidden="true"
                    />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Clean 1px Hairline Contact Form */}
          <div className="border border-[#FFFDE0]/[0.14] bg-[#121211]/95 p-6 sm:p-8 lg:col-span-7">
            {submittedBrief ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3 border border-[#FFFDE0]/25 bg-[#181818] p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FFFDE0]" />
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] text-[#FFFDE0] uppercase">
                      Message Brief Prepared
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed font-light text-[#C0C0C0]">
                      Contact email and webhook endpoint are currently
                      placeholders. Copy the brief below or connect your
                      endpoint when ready.
                    </p>
                  </div>
                </div>

                <pre className="overflow-x-auto border border-[#FFFDE0]/[0.12] bg-[#181818] p-4 text-xs leading-relaxed text-[#EEE8E8]">
                  {submittedBrief}
                </pre>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => void handleCopyBrief()}
                    className="inline-flex h-11 items-center gap-2 bg-[#FFFDE0] px-5 text-[11px] font-medium tracking-[0.12em] text-[#121211] uppercase hover:bg-[#EEE8E8] transition-colors cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy brief</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedBrief(null)}
                    className="inline-flex h-11 items-center border border-[#FFFDE0]/25 px-5 text-[11px] font-medium tracking-[0.12em] text-[#EEE8E8] uppercase hover:border-[#FFFDE0] cursor-pointer"
                  >
                    Edit message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-medium tracking-[0.12em] text-[#C0C0C0] uppercase"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 h-11 w-full border border-[#FFFDE0]/20 bg-[#181818] px-3.5 text-sm font-light text-[#FFFDE0] placeholder:text-[#999999] focus:border-[#FFFDE0] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-medium tracking-[0.12em] text-[#C0C0C0] uppercase"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-2 h-11 w-full border border-[#FFFDE0]/20 bg-[#181818] px-3.5 text-sm font-light text-[#FFFDE0] placeholder:text-[#999999] focus:border-[#FFFDE0] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-[11px] font-medium tracking-[0.12em] text-[#C0C0C0] uppercase"
                  >
                    Company
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or team name (optional)"
                    className="mt-2 h-11 w-full border border-[#FFFDE0]/20 bg-[#181818] px-3.5 text-sm font-light text-[#FFFDE0] placeholder:text-[#999999] focus:border-[#FFFDE0] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-process"
                    className="block text-[11px] font-medium tracking-[0.12em] text-[#C0C0C0] uppercase"
                  >
                    What process would you like to improve? *
                  </label>
                  <textarea
                    id="contact-process"
                    rows={4}
                    required
                    value={processNote}
                    onChange={(e) => setProcessNote(e.target.value)}
                    placeholder="Describe the manual steps, tools involved, or where work gets stuck..."
                    className="mt-2 w-full border border-[#FFFDE0]/20 bg-[#181818] px-3.5 py-3 text-sm font-light text-[#FFFDE0] placeholder:text-[#999999] focus:border-[#FFFDE0] focus:outline-none"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 border border-[#FFFDE0]/40 bg-[#FFFDE0]/10 p-3 text-xs text-[#FFFDE0]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FFFDE0]" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="group inline-flex h-12 w-full items-center justify-between bg-[#FFFDE0] text-[11px] font-medium tracking-[0.14em] text-[#121211] uppercase transition-colors hover:bg-[#EEE8E8] cursor-pointer"
                >
                  <span className="px-6">Send Message</span>
                  <span className="flex h-full w-12 items-center justify-center border-l border-[#121211]/15">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Multi-Column Architectural Footer */}
        <footer className="mt-24 border-t border-[#FFFDE0]/[0.12] pt-14">
          <div className="grid grid-cols-1 gap-12 pb-14 lg:grid-cols-12 lg:items-start">
            {/* Left: Oversized Muted Wordmark + Radial Emblem */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3.5">
                <AtlasRadialEmblem
                  size={34}
                  spinOnScroll
                  className="text-[#FFFDE0]/75"
                />
                <span className="text-[11px] font-medium tracking-[0.16em] text-[#999999] uppercase">
                  {SITE_META.tagline}
                </span>
              </div>

              <p
                aria-label={SITE_META.name}
                className="mt-6 text-3xl font-medium leading-[0.94] tracking-[-0.04em] text-[#FFFDE0]/20 uppercase sm:text-4xl lg:text-5xl"
              >
                {SITE_META.name}
              </p>
            </div>

            {/* Right: 3 Uppercase Link Columns */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <p className="text-[10px] font-medium tracking-[0.18em] text-[#999999] uppercase">
                  Work
                </p>
                <ul className="mt-4 space-y-2.5">
                  {FOOTER_NAV_PRIMARY.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.href);
                        }}
                        className="text-xs font-light tracking-[0.1em] text-[#C0C0C0] uppercase transition-colors hover:text-[#FFFDE0]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-medium tracking-[0.18em] text-[#999999] uppercase">
                  Background
                </p>
                <ul className="mt-4 space-y-2.5">
                  {FOOTER_NAV_SECONDARY.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.href);
                        }}
                        className="text-xs font-light tracking-[0.1em] text-[#C0C0C0] uppercase transition-colors hover:text-[#FFFDE0]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-medium tracking-[0.18em] text-[#999999] uppercase">
                  Direct Links
                </p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    CONTACT_PLACEHOLDERS.emailLabel,
                    CONTACT_PLACEHOLDERS.linkedinLabel,
                    CONTACT_PLACEHOLDERS.githubLabel,
                    CONTACT_PLACEHOLDERS.resumeLabel,
                  ].map((label) => (
                    <li
                      key={label}
                      className="text-xs font-light tracking-[0.06em] text-[#999999]"
                    >
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 1px-Hairline Bottom Utility Row */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-[#FFFDE0]/[0.12] py-6 text-[11px] tracking-[0.12em] text-[#999999] uppercase sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-6">
              <span>{SITE_META.tagline}</span>
              <span className="atlas-tabular">
                &copy; {new Date().getFullYear()} {SITE_META.name}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('#top')}
              className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-[#C0C0C0] uppercase transition-colors hover:text-[#FFFDE0] cursor-pointer"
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
