import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'How I work', href: '#diagnose', sectionId: 'diagnose' },
  { label: 'Case studies', href: '#systems', sectionId: 'systems' },
  { label: 'About', href: '#protocol', sectionId: 'protocol' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

interface CanvasNavbarProps {
  onNavigate: (href: string) => void;
}

export function CanvasNavbar({ onNavigate }: CanvasNavbarProps) {
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 100) {
        setActiveId('contact');
        return;
      }

      const threshold = window.innerHeight * 0.35;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.sectionId);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = item.sectionId;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.09] bg-[#080A0F]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-8">
        {/* Left: Single-line Name */}
        <button
          type="button"
          onClick={() => handleLinkClick('#hero')}
          className="shrink-0 text-left text-sm font-semibold tracking-[-0.01em] text-[#F3F2EE] whitespace-nowrap hover:text-[#FF4F2B] transition-colors cursor-pointer sm:text-[15px]"
        >
          Ahmed Yasin
        </button>

        {/* Center: Plain-English Desktop Menu */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.sectionId;
            return (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleLinkClick(item.href)}
                aria-current={active ? 'location' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-white/[0.09] text-[#F3F2EE]'
                    : 'text-[#B5BAC5] hover:text-[#F3F2EE]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Consistent CTA + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleLinkClick('#contact')}
            className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-[#FF4F2B] px-3.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#F3F2EE] hover:text-[#06070A] cursor-pointer sm:h-10 sm:px-5 sm:text-sm"
          >
            <span className="sm:hidden">Free review</span>
            <span className="hidden sm:inline">Get a Free Process Review</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] text-[#F3F2EE] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/[0.08] bg-[#080A0F] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleLinkClick(item.href)}
                className="flex h-11 items-center rounded-xl px-3 text-left text-sm font-medium text-[#F3F2EE] hover:bg-white/[0.06] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}

      {/* Subtle Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#FF4F2B] to-[#22C55E]"
        style={{ scaleX: prefersReduced ? 1 : smoothScaleX }}
      />
    </header>
  );
}
