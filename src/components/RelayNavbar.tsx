import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, type MotionValue, useReducedMotion } from 'motion/react';
import { NAV_ITEMS, PROFILE, type SectionId } from '../data/portfolioContent';

interface RelayNavbarProps {
  scrollProgress: MotionValue<number>;
  activeSection: SectionId;
  onNavigate: (href: string) => void;
}

export function BrandChevronMark({
  size = 28,
  inverted = false,
}: {
  size?: number;
  inverted?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold tracking-[-0.08em] ${
        inverted
          ? 'bg-[#07080A] text-[#E85D2A]'
          : 'bg-[#E85D2A] text-[#07080A] shadow-[0_0_20px_rgba(232,93,42,0.35)]'
      }`}
    >
      &gt;&gt;
    </span>
  );
}

export function RelayNavbar({
  scrollProgress,
  activeSection,
  onNavigate,
}: RelayNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleJump = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      {/* Full-viewport top 2px scroll-progress hairline (zero pill-corner clipping) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-white/6"
      >
        <motion.div
          style={prefersReduced ? { scaleX: 1 } : { scaleX: scrollProgress }}
          className="h-full w-full origin-left bg-[#E85D2A]"
        />
      </div>

      <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 px-4 pt-3.5 sm:px-6 sm:pt-4">
        <div className="mx-auto max-w-[1240px]">
          <div className="liquid-glass-pill pointer-events-auto relative overflow-hidden rounded-full">
            <div className="flex min-h-[56px] items-center justify-between gap-2 px-3 sm:px-4">
              {/* Brand Mark (44px touch height) */}
              <button
                type="button"
                onClick={() => handleJump('#introduction')}
                aria-label="Return to top"
                className="flex min-h-[44px] shrink-0 items-center gap-2.5 pr-1 text-left cursor-pointer"
              >
                <BrandChevronMark size={28} />
                <span className="text-sm font-semibold tracking-[-0.02em] text-[#F5F3EE] whitespace-nowrap">
                  {PROFILE.shortName}
                </span>
              </button>

              {/* Center Links (Desktop) */}
              <nav
                aria-label="Primary navigation"
                className="hidden items-center gap-1 md:flex"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleJump(item.href)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white/14 text-[#F5F3EE]'
                          : 'text-[#949AA6] hover:bg-white/6 hover:text-[#F5F3EE]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              {/* Right Status Pill + Ember CTA + 44px Mobile Toggle */}
              <div className="flex shrink-0 items-center gap-2">
                <span className="hidden items-center gap-2 rounded-full border border-white/10 bg-[#07080A]/60 px-3 py-1.5 font-mono text-[10px] tracking-[0.04em] text-[#D4D1C8] lg:inline-flex">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#E85D2A]"
                    aria-hidden="true"
                  />
                  <span>systems &amp; automation</span>
                </span>

                <button
                  type="button"
                  onClick={() => handleJump('#contact')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#E85D2A] px-4 text-xs font-semibold text-[#07080A] transition-colors hover:bg-[#FF6A33] md:min-h-[38px] cursor-pointer"
                >
                  <span className="whitespace-nowrap">Get in touch</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-nav-sheet"
                  aria-label={
                    mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/16 bg-white/8 text-[#F5F3EE] md:hidden cursor-pointer"
                >
                  {mobileOpen ? (
                    <X className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Menu className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Opaque Mobile Navigation Sheet */}
          {mobileOpen && (
            <nav
              id="mobile-nav-sheet"
              aria-label="Mobile navigation"
              className="pointer-events-auto mt-2 rounded-2xl border border-white/14 bg-[#0D0F13] p-3 shadow-2xl md:hidden"
            >
              <div className="grid grid-cols-2 gap-2.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleJump(item.href)}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl border px-3.5 text-left text-xs font-medium cursor-pointer ${
                        isActive
                          ? 'border-[#E85D2A] bg-[#E85D2A]/16 text-[#F5F3EE]'
                          : 'border-white/10 bg-[#14171E] text-[#D4D1C8]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] text-[#949AA6]">
                        {item.index}
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
