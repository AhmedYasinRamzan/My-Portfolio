import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

interface HeaderProps {
  onNavigate: (href: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E0] bg-[#F8F8F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left: Monospaced Brand + Subtle Availability Indicator */}
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#top');
            }}
            className="font-mono text-xs font-semibold tracking-[0.08em] text-[#111111] uppercase whitespace-nowrap shrink-0 hover:text-[#E6482E] transition-colors sm:text-[13px]"
          >
            {PROFILE.name}
          </a>
          <span className="hidden items-center border border-[#BBF7D0] bg-[#ECFDF5] px-2 py-0.5 font-mono text-[11px] font-medium text-[#15803D] whitespace-nowrap shrink-0 sm:inline-flex">
            {PROFILE.statusLabel}
          </span>
        </div>

        {/* Center/Right: Desktop Nav + Primary CTA */}
        <div className="hidden items-center gap-8 lg:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="text-sm font-medium text-[#555555] underline-offset-4 transition-colors hover:text-[#111111] hover:underline whitespace-nowrap shrink-0"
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
            className="inline-flex h-10 items-center justify-center bg-[#111111] px-4 text-xs font-semibold tracking-[0.02em] text-white transition-colors hover:bg-[#E6482E] whitespace-nowrap shrink-0"
          >
            Start a Conversation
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
            className="hidden h-9 items-center justify-center bg-[#111111] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#E6482E] whitespace-nowrap sm:inline-flex"
          >
            Start a Conversation
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E5E5E0] bg-white text-[#111111] transition-colors hover:border-[#111111]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="border-t border-[#E5E5E0] bg-white px-5 py-4 lg:hidden">
          <div className="mb-3 inline-flex items-center border border-[#BBF7D0] bg-[#ECFDF5] px-2 py-0.5 font-mono text-[11px] font-medium text-[#15803D] sm:hidden">
            {PROFILE.statusLabel}
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E5E5E0]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="py-3 text-sm font-medium text-[#111111] transition-colors hover:text-[#E6482E]"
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
            className="mt-4 flex h-11 w-full items-center justify-center bg-[#111111] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#E6482E]"
          >
            Start a Conversation
          </a>
        </div>
      )}
    </header>
  );
}
