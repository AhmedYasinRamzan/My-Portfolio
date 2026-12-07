import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/siteContent';
import { AtlasRadialEmblem } from './AtlasChrome';

interface SiteNavbarProps {
  onNavigate: (href: string) => void;
}

export function SiteNavbar({ onNavigate }: SiteNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#FFFDE0]/[0.12] bg-[#121211]">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-8">
        {/* Left: Atlas Radial Emblem + Geometric Wordmark */}
        <button
          type="button"
          onClick={() => handleClick('#hero')}
          className="group flex shrink-0 items-center gap-2.5 text-left cursor-pointer"
          aria-label="Return to top"
        >
          <AtlasRadialEmblem
            size={26}
            spinOnScroll
            className="text-[#FFFDE0] shrink-0"
          />
          <span className="text-[12px] font-medium tracking-[0.16em] text-[#FFFDE0] uppercase whitespace-nowrap">
            {SITE_META.name}
          </span>
        </button>

        {/* Center: Bordered Uppercase Flipper Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1.5 xl:flex"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleClick(link.href)}
              className="atlas-flip border border-[#FFFDE0]/[0.16] bg-[#181818]/90 px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] text-[#EEE8E8] uppercase transition-colors hover:border-[#FFFDE0]/50 hover:text-[#FFFDE0] cursor-pointer"
            >
              <span className="atlas-flip-inner">
                <span>{link.label}</span>
                <span aria-hidden="true" className="atlas-flip-clone text-[#FFFDE0]">
                  {link.label}
                </span>
              </span>
            </button>
          ))}
        </nav>

        {/* Right: Solid Warm-White Rectangular CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleClick('#contact')}
            className="atlas-flip bg-[#FFFDE0] px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-[#121211] uppercase whitespace-nowrap transition-colors hover:bg-[#F65893] hover:text-white cursor-pointer sm:px-5 sm:py-2.5"
          >
            <span className="atlas-flip-inner">
              <span>Start a conversation</span>
              <span aria-hidden="true" className="atlas-flip-clone">
                Start a conversation
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#FFFDE0]/20 bg-[#181818] text-[#FFFDE0] xl:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#FFFDE0]/[0.12] bg-[#121211] px-4 py-3 xl:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleClick(link.href)}
                className="flex h-11 items-center border border-[#FFFDE0]/[0.14] bg-[#181818] px-3 text-left text-[11px] font-medium tracking-[0.12em] text-[#EEE8E8] uppercase hover:border-[#FFFDE0]/50 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
