import { useEffect, useState } from 'react';
import { motion, type MotionValue } from 'motion/react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE, type SectionId } from '../data/portfolioContent';
import { handleCvDownload } from '../lib/cvDownload';

interface SiteHeaderProps {
  activeSection: SectionId;
  scrollProgress: MotionValue<number>;
  onNavigate: (href: string) => void;
  onNotify: (text: string, tone?: 'success' | 'info') => void;
}

export function SiteHeader({
  activeSection,
  scrollProgress,
  onNavigate,
  onNotify,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  const onCvClick = async () => {
    setMobileOpen(false);
    const result = await handleCvDownload();
    onNotify(result.message, result.status === 'downloaded' ? 'success' : 'info');
  };

  return (
    <>
      {/* Accessible skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-md focus:bg-[#5CFFCB] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#01010E]"
      >
        Skip to main content
      </a>

      <header className="fixed top-3.5 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-[1240px] -translate-x-1/2 sm:top-4">
        <div className="relative overflow-hidden rounded-[8px] border border-[rgba(237,237,248,0.12)] bg-[#070713]/85 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md">
          {/* Corner bracket accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-2 w-2 border-t border-l border-[#EDEDF8]/30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-2 w-2 border-t border-r border-[#EDEDF8]/30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-2 w-2 border-b border-l border-[#EDEDF8]/30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-2 w-2 border-r border-b border-[#EDEDF8]/30"
          />

          <div className="flex h-14 items-center justify-between gap-4 px-3.5 sm:px-5">
            {/* Brand Emblem + Wordmark */}
            <button
              type="button"
              onClick={() => handleLinkClick('#introduction')}
              aria-label="Ahmed Yasin Ramzan — Back to top"
              className="aigent-transition inline-flex shrink-0 items-center gap-2.5 text-left cursor-pointer group"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[rgba(92,255,203,0.28)] bg-[#051412] shadow-[0_0_16px_rgba(92,255,203,0.16)] group-hover:border-[rgba(92,255,203,0.55)]">
                {/* Original 3-node workflow emblem */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="2" y="7" width="4" height="4" rx="1" fill="#5CFFCB" />
                  <rect x="7" y="2.5" width="4" height="4" rx="1" fill="#38D6A4" opacity="0.85" />
                  <rect x="7" y="11.5" width="4" height="4" rx="1" fill="#9EB7F8" opacity="0.85" />
                  <rect x="12.5" y="7" width="3.5" height="4" rx="1" fill="#5CFFCB" />
                  <path
                    d="M6 9H7.5M9 6.5V7.5M9 10.5V11.5M11 9H12.5"
                    stroke="#5CFFCB"
                    strokeWidth="1.1"
                    strokeOpacity="0.65"
                  />
                </svg>
              </span>
              <span className="font-[var(--font-display)] text-[14.5px] font-semibold tracking-[-0.02em] text-[#EDEDF8]">
                {PROFILE.shortName}
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 lg:flex"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`aigent-transition relative inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[6px] px-3 text-[13px] font-medium cursor-pointer ${
                      isActive
                        ? 'text-[#EDEDF8] bg-[rgba(92,255,203,0.08)]'
                        : 'text-[rgba(237,237,248,0.68)] hover:text-[#EDEDF8] hover:bg-[rgba(237,237,248,0.05)]'
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-[#5CFFCB]"
                      />
                    )}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Desktop Utility & CTA */}
            <div className="hidden items-center gap-2 lg:flex">
              <button
                type="button"
                onClick={onCvClick}
                className="aigent-transition inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[6px] border border-[rgba(237,237,248,0.12)] bg-[rgba(237,237,248,0.03)] px-2.5 font-mono text-[11.5px] text-[rgba(237,237,248,0.78)] hover:border-[rgba(237,237,248,0.28)] hover:text-[#EDEDF8] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>CV</span>
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick('#contact')}
                className="aigent-transition inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-[6px] border border-[rgba(92,255,203,0.36)] bg-[rgba(92,255,203,0.10)] px-3.5 text-[12.5px] font-medium text-[#EDEDF8] shadow-[0_0_18px_rgba(92,255,203,0.08)] hover:border-[rgba(92,255,203,0.68)] hover:bg-[rgba(92,255,203,0.18)] cursor-pointer"
              >
                Get in touch
              </button>
            </div>

            {/* Mobile & Tablet Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="aigent-transition inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[rgba(237,237,248,0.14)] bg-[rgba(237,237,248,0.04)] text-[#EDEDF8] hover:border-[rgba(92,255,203,0.4)] lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Menu className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Subtle spring scroll-progress hairline */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: scrollProgress, transformOrigin: '0% 50%' }}
            className="h-[1.5px] w-full bg-gradient-to-r from-[#38D6A4]/70 via-[#5CFFCB] to-[#9EB7F8]/80"
          />
        </div>

        {/* Mobile & Tablet Dropdown Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="mt-2 rounded-[8px] border border-[rgba(237,237,248,0.14)] bg-[#070713]/95 p-3 shadow-[0_18px_48px_rgba(0,0,0,0.65)] backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={`mobile-${item.id}`}
                    type="button"
                    onClick={() => handleLinkClick(item.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`aigent-transition flex h-11 w-full items-center justify-between rounded-[6px] px-3.5 text-left text-sm font-medium cursor-pointer ${
                      isActive
                        ? 'bg-[rgba(92,255,203,0.10)] text-[#5CFFCB] border border-[rgba(92,255,203,0.22)]'
                        : 'text-[rgba(237,237,248,0.82)] hover:bg-[rgba(237,237,248,0.06)] hover:text-[#EDEDF8]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#5CFFCB]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[rgba(237,237,248,0.08)] pt-3">
              <button
                type="button"
                onClick={onCvClick}
                className="aigent-transition inline-flex h-10 items-center justify-center gap-1.5 rounded-[6px] border border-[rgba(237,237,248,0.14)] bg-[rgba(237,237,248,0.04)] font-mono text-xs font-medium text-[#EDEDF8] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download CV</span>
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('#contact')}
                className="aigent-transition inline-flex h-10 items-center justify-center rounded-[6px] border border-[rgba(92,255,203,0.45)] bg-[rgba(92,255,203,0.12)] text-xs font-semibold text-[#EDEDF8] cursor-pointer"
              >
                Get in touch
              </button>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
