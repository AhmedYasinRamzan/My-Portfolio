import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/siteContent';
import { AtlasRadialEmblem } from './AtlasChrome';
import { AtlasFlipText } from './AtlasMotionPrimitives';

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
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-4 pt-3 sm:px-8 md:pt-4">
      <div className="mx-auto max-w-[1360px]">
        {/* Mobile: compact translucent pill bar */}
        <div className="pointer-events-auto flex h-12 items-center justify-between gap-3 border border-[#FFFDE0]/[0.12] bg-[#121211]/90 px-3 backdrop-blur-sm md:hidden">
          <button
            type="button"
            onClick={() => handleClick('#hero')}
            className="group flex shrink-0 items-center gap-2 text-left cursor-pointer"
            aria-label="Return to top"
          >
            <AtlasRadialEmblem
              size={20}
              spinOnScroll
              className="shrink-0 text-[#FFFDE0]"
            />
            <span className="text-[11px] font-medium tracking-[0.16em] text-[#FFFDE0] uppercase whitespace-nowrap">
              {SITE_META.name}
            </span>
          </button>

          <div className="flex shrink-0 items-center gap-2">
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

        {/* Desktop: Atlas-style floating transparent 2-tier overlay (~76px total, no heavy bar) */}
        <div className="hidden md:block">
          {/* Tier 1: Identity Wordmark Left · Solid Warm-White CTA Right */}
          <div className="flex h-8 items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => handleClick('#hero')}
              className="pointer-events-auto group flex shrink-0 items-center gap-2.5 text-left cursor-pointer"
              aria-label="Return to top"
            >
              <AtlasRadialEmblem
                size={22}
                spinOnScroll
                className="shrink-0 text-[#FFFDE0]"
              />
              <span className="text-[12px] font-medium tracking-[0.18em] text-[#FFFDE0] uppercase whitespace-nowrap">
                {SITE_META.name}
              </span>
            </button>

            <div className="pointer-events-auto flex items-center gap-4">
              <span className="hidden text-[10px] font-medium tracking-[0.16em] text-[#999999] uppercase lg:inline">
                {SITE_META.tagline}
              </span>
              <button
                type="button"
                onClick={() => handleClick('#contact')}
                className="group/flip inline-flex h-[26px] shrink-0 items-center bg-[#FFFDE0] px-3.5 text-[11px] font-medium tracking-[-0.02em] text-[#121211] uppercase whitespace-nowrap transition-colors duration-200 hover:bg-[#EEE8E8] cursor-pointer"
              >
                <AtlasFlipText text="Start a conversation" />
              </button>
            </div>
          </div>

          {/* Tier 2: 4 Sharp 26px 1px-Outlined Nav Buttons + Spanning Hairline */}
          <div className="mt-2.5 flex h-[28px] items-center gap-4">
            <nav
              aria-label="Primary navigation"
              className="pointer-events-auto group/nav flex shrink-0 items-center gap-1.5"
            >
              {desktopLinks.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleClick(link.href)}
                  className="group/flip inline-flex h-[26px] items-center border border-[#FFFDE0]/55 bg-[#121211]/65 px-2.5 text-[11px] font-medium tracking-[-0.02em] text-[#FFFDE0] uppercase backdrop-blur-[2px] transition-opacity duration-200 group-hover/nav:opacity-50 hover:!opacity-100 hover:border-[#FFFDE0] cursor-pointer"
                >
                  <AtlasFlipText text={link.label} />
                </button>
              ))}
            </nav>

            <span
              aria-hidden="true"
              className="h-px flex-1 bg-[#FFFDE0]/[0.14]"
            />
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer (All 6 NAV_LINKS preserved) */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto mt-1.5 border border-[#FFFDE0]/[0.14] bg-[#121211]/95 p-3 backdrop-blur-sm md:hidden"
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
