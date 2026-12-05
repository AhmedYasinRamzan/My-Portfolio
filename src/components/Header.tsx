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
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 rounded-full border border-white/90 bg-white/[0.88] px-4 ring-1 ring-black/[0.06] backdrop-blur-xl backdrop-saturate-[1.8] shadow-[inset_0_1px_0_rgba(255,255,255,0.96),0_8px_30px_rgba(15,23,42,0.08)] sm:h-16 sm:px-6">
        {/* Left: Monospaced Brand + Emerald Liquid Glass Status Pill */}
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className="font-mono text-xs font-semibold tracking-[0.08em] text-[#0F1115] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#E6482E] sm:text-[13px]"
          >
            {PROFILE.name}
          </a>
          <span className="hidden items-center rounded-full border border-emerald-500/25 bg-emerald-50/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] whitespace-nowrap shrink-0 sm:inline-flex">
            {PROFILE.statusLabel}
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
                className="text-sm font-medium text-[#3D434D] underline-offset-4 transition-colors hover:text-[#0F1115] hover:underline whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            data-cursor="AUDIT"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className="inline-flex h-10 items-center justify-center rounded-full bg-[#0F1115] px-5 text-xs font-semibold tracking-[0.02em] text-white transition-colors hover:bg-[#E6482E] whitespace-nowrap shrink-0"
          >
            Book a Process Audit
          </a>
        </div>

        {/* Mobile/Tablet Right Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#contact"
            data-cursor="AUDIT"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className="hidden h-9 items-center justify-center rounded-full bg-[#0F1115] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#E6482E] whitespace-nowrap sm:inline-flex"
          >
            Book a Process Audit
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/80 text-[#0F1115] transition-colors hover:border-[#0F1115] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {mobileOpen && (
        <div className="glass-panel-strong mx-auto mt-2 max-w-[1200px] rounded-2xl px-5 py-4 lg:hidden">
          <div className="mb-3 inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-50/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-800 sm:hidden">
            {PROFILE.statusLabel}
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-black/[0.06]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="py-3 text-sm font-medium text-[#0F1115] transition-colors hover:text-[#E6482E]"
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
            className="mt-4 flex h-11 w-full items-center justify-center rounded-full bg-[#0F1115] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#E6482E]"
          >
            Book a Process Audit
          </a>
        </div>
      )}
    </header>
  );
}
