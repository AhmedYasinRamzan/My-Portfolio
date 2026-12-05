import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

interface HeaderProps {
  onNavigate: (href: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);

  useEffect(() => {
    const checkHeaderPolarity = () => {
      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-theme="dark"]'
      );
      const probeY = 44;
      let isDark = false;
      darkSections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          isDark = true;
        }
      });
      setOverDark(isDark);
    };

    checkHeaderPolarity();
    window.addEventListener('scroll', checkHeaderPolarity, { passive: true });
    window.addEventListener('resize', checkHeaderPolarity, { passive: true });

    return () => {
      window.removeEventListener('scroll', checkHeaderPolarity);
      window.removeEventListener('resize', checkHeaderPolarity);
    };
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 rounded-full px-4 transition-[background-color,border-color,color,box-shadow] duration-200 sm:h-16 sm:px-6 ${
          overDark ? 'chrome-glass-dark text-[#F5F4F0]' : 'chrome-glass-light text-[#0E1014]'
        }`}
      >
        {/* Left: Monospaced Brand + Availability Indicator */}
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className={`font-mono text-xs font-semibold tracking-[0.09em] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#E6482E] sm:text-[13px] ${
              overDark ? 'text-[#F5F4F0]' : 'text-[#0E1014]'
            }`}
          >
            {PROFILE.name}
          </a>
          <span
            className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors sm:inline-flex ${
              overDark
                ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300'
                : 'border-emerald-700/20 bg-emerald-50/90 text-emerald-800'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                overDark ? 'bg-emerald-400' : 'bg-emerald-600'
              }`}
            />
            <span>{PROFILE.statusLabel}</span>
          </span>
        </div>

        {/* Center/Right: Desktop Nav + Primary CTA */}
        <div className="hidden items-center gap-7 lg:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`group relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  overDark
                    ? 'text-[#A1A7B3] hover:text-[#F5F4F0]'
                    : 'text-[#424752] hover:text-[#0E1014]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 bg-[#E6482E] transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className={`inline-flex h-10 items-center justify-center rounded-full px-5 text-xs font-semibold tracking-[0.02em] transition-colors whitespace-nowrap shrink-0 ${
              overDark
                ? 'bg-[#E6482E] text-white hover:bg-[#F5F4F0] hover:text-[#0E1014]'
                : 'bg-[#0E1014] text-[#F5F4F0] hover:bg-[#E6482E] hover:text-white'
            }`}
          >
            Book a Process Audit
          </a>
        </div>

        {/* Mobile/Tablet Right Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className={`hidden h-9 items-center justify-center rounded-full px-4 text-xs font-semibold transition-colors whitespace-nowrap sm:inline-flex ${
              overDark
                ? 'bg-[#E6482E] text-white hover:bg-[#F5F4F0] hover:text-[#0E1014]'
                : 'bg-[#0E1014] text-[#F5F4F0] hover:bg-[#E6482E] hover:text-white'
            }`}
          >
            Book a Process Audit
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              overDark
                ? 'border-white/15 bg-white/5 text-[#F5F4F0] hover:border-white/40'
                : 'border-[#0E1014]/15 bg-white/80 text-[#0E1014] hover:border-[#0E1014]'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {mobileOpen && (
        <div
          className={`mx-auto mt-2 max-w-[1200px] rounded-2xl px-5 py-4 lg:hidden ${
            overDark ? 'chrome-glass-dark text-[#F5F4F0]' : 'chrome-glass-light text-[#0E1014]'
          }`}
        >
          <div
            className={`mb-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium sm:hidden ${
              overDark
                ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300'
                : 'border-emerald-700/20 bg-emerald-50/90 text-emerald-800'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                overDark ? 'bg-emerald-400' : 'bg-emerald-600'
              }`}
            />
            <span>{PROFILE.statusLabel}</span>
          </div>
          <nav
            aria-label="Mobile navigation"
            className={`flex flex-col divide-y ${
              overDark ? 'divide-white/[0.08]' : 'divide-[#0E1014]/[0.08]'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`flex min-h-[44px] items-center text-sm font-medium transition-colors hover:text-[#E6482E] ${
                  overDark ? 'text-[#F5F4F0]' : 'text-[#0E1014]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className="mt-4 flex h-11 w-full items-center justify-center rounded-full bg-[#E6482E] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0E1014]"
          >
            Book a Process Audit
          </a>
        </div>
      )}
    </header>
  );
}
