import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/siteContent';
import { AtlasRadialEmblem } from './AtlasChrome';

interface SiteNavbarProps {
  onNavigate: (href: string) => void;
}

const DESKTOP_NAV_HREFS = new Set([
  '#how-i-work',
  '#projects',
  '#experience',
  '#about',
]);

export function SiteNavbar({ onNavigate }: SiteNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const desktopLinks = NAV_LINKS.filter((link) =>
    DESKTOP_NAV_HREFS.has(link.href)
  );

  const handleClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#FFFDE0]/[0.1] bg-[#121211]/95 backdrop-blur-sm">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Tier 1: Identity Wordmark Left · Descriptor / Mobile Actions Right */}
        <div className="flex h-14 items-center justify-between gap-4 md:h-12 md:border-b md:border-[#FFFDE0]/[0.08]">
          <button
            type="button"
            onClick={() => handleClick('#hero')}
            className="group flex shrink-0 items-center gap-2.5 text-left cursor-pointer"
            aria-label="Return to top"
          >
            <AtlasRadialEmblem
              size={22}
              spinOnScroll
              className="shrink-0 text-[#FFFDE0]"
            />
            <span className="text-[11px] font-medium tracking-[0.18em] text-[#FFFDE0] uppercase whitespace-nowrap sm:text-[12px]">
              {SITE_META.name}
            </span>
          </button>

          {/* Desktop Descriptor */}
          <span className="hidden text-[10px] font-medium tracking-[0.16em] text-[#999999] uppercase md:inline">
            {SITE_META.tagline}
          </span>

          {/* Mobile Compact Actions */}
          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => handleClick('#contact')}
              className="bg-[#FFFDE0] px-2.5 py-1.5 text-[10px] font-medium tracking-[0.1em] text-[#121211] uppercase whitespace-nowrap transition-colors hover:bg-[#EEE8E8] cursor-pointer"
            >
              Contact
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center border border-[#FFFDE0]/20 bg-[#181818] text-[#FFFDE0] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Tier 2 (Desktop): 4 Sharp 1px-Outlined Nav Buttons · Spanning Hairline · Solid CTA */}
        <div className="hidden h-14 items-center gap-5 md:flex">
          <nav
            aria-label="Primary navigation"
            className="group/nav flex shrink-0 items-center gap-1.5"
          >
            {desktopLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleClick(link.href)}
                className="border border-[#FFFDE0]/[0.18] bg-[#181818]/90 px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] text-[#EEE8E8] uppercase transition-all duration-200 group-hover/nav:opacity-35 hover:!opacity-100 hover:border-[#FFFDE0]/70 hover:text-[#FFFDE0] cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Spanning Center Hairline */}
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-[#FFFDE0]/[0.14]"
          />

          {/* Solid Warm-White Rectangular CTA */}
          <button
            type="button"
            onClick={() => handleClick('#contact')}
            className="shrink-0 bg-[#FFFDE0] px-5 py-2 text-[11px] font-medium tracking-[0.14em] text-[#121211] uppercase whitespace-nowrap transition-colors duration-200 hover:bg-[#EEE8E8] cursor-pointer"
          >
            Start a conversation
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer (All 6 NAV_LINKS preserved) */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#FFFDE0]/[0.1] bg-[#121211] px-4 py-3 md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleClick(link.href)}
                className="flex h-11 items-center border border-[#FFFDE0]/[0.14] bg-[#181818] px-3 text-left text-[11px] font-medium tracking-[0.12em] text-[#EEE8E8] uppercase hover:border-[#FFFDE0]/50 hover:text-[#FFFDE0] cursor-pointer"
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
