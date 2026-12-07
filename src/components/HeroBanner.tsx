import { useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { HERO_CONTENT } from '../data/siteContent';

interface HeroBannerProps {
  onNavigate: (href: string) => void;
}

export function HeroBanner({ onNavigate }: HeroBannerProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const cadRotate = useTransform(smooth, [0, 1], [0, 95]);
  const cadScale = useTransform(smooth, [0, 1], [1, 1.2]);
  const headlineY = useTransform(smooth, [0, 1], [0, -42]);
  const subOpacity = useTransform(smooth, [0, 0.75], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="atlas-dusk-horizon relative z-20 flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-[#FFFDE0]/[0.12] px-4 pt-14 pb-8 sm:px-8 sm:pt-20 sm:pb-10"
    >
      {/* Scroll-Scrubbed Rotating & Zooming CAD Wireframe Core */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        style={
          prefersReduced
            ? undefined
            : { rotate: cadRotate, scale: cadScale }
        }
        className="pointer-events-none absolute top-1/2 right-[-120px] h-[520px] w-[520px] -translate-y-1/2 opacity-[0.22] will-change-transform sm:right-[-60px] sm:h-[640px] sm:w-[640px]"
      >
        <circle cx="300" cy="300" r="260" fill="none" stroke="#FFFDE0" strokeWidth="0.8" strokeDasharray="4 6" />
        <circle cx="300" cy="300" r="205" fill="none" stroke="#FFFDE0" strokeWidth="1" />
        <circle cx="300" cy="300" r="145" fill="none" stroke="#FFFDE0" strokeWidth="0.8" strokeOpacity="0.6" />
        <circle cx="300" cy="300" r="78" fill="none" stroke="#F65893" strokeWidth="1.5" />
        <circle cx="300" cy="300" r="32" fill="none" stroke="#F65893" strokeWidth="1" strokeDasharray="3 3" />
        {Array.from({ length: 24 }, (_, i) => i * 15).map((deg) => (
          <line
            key={deg}
            x1="300"
            y1="95"
            x2="300"
            y2="145"
            stroke="#FFFDE0"
            strokeWidth="1"
            strokeOpacity="0.6"
            transform={`rotate(${deg} 300 300)`}
          />
        ))}
        <line x1="20" y1="300" x2="580" y2="300" stroke="#FFFDE0" strokeWidth="0.6" strokeOpacity="0.35" />
        <line x1="300" y1="20" x2="300" y2="580" stroke="#FFFDE0" strokeWidth="0.6" strokeOpacity="0.35" />
      </motion.svg>

      <motion.div
        style={prefersReduced ? undefined : { y: headlineY }}
        className="relative mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center will-change-transform"
      >
        <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.16em] text-[#FFFDE0]/80 uppercase">
          <span className="h-1.5 w-1.5 bg-[#F65893]" aria-hidden="true" />
          <span>{HERO_CONTENT.tagline}</span>
        </div>

        <h1 className="mt-6 max-w-[18ch] text-[clamp(2.4rem,6.2vw,5.4rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[#FFFDE0] uppercase">
          {HERO_CONTENT.headline}
        </h1>

        <motion.div
          style={prefersReduced ? undefined : { opacity: subOpacity }}
          className="mt-10 grid grid-cols-1 gap-8 border-t border-[#FFFDE0]/[0.14] pt-8 lg:grid-cols-12 lg:items-end"
        >
          <p className="max-w-[58ch] text-base leading-[1.6] font-light text-[#EEE8E8]/90 sm:text-lg lg:col-span-7">
            {HERO_CONTENT.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('#problems')}
              className="atlas-flip inline-flex h-12 items-center bg-[#FFFDE0] px-6 text-[11px] font-medium tracking-[0.14em] text-[#121211] uppercase transition-colors hover:bg-[#F65893] hover:text-white cursor-pointer"
            >
              <span className="atlas-flip-inner">
                <span>{HERO_CONTENT.primaryCta}</span>
                <span aria-hidden="true" className="atlas-flip-clone">
                  {HERO_CONTENT.primaryCta}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('#contact')}
              className="group inline-flex h-12 items-center border border-[#FFFDE0]/25 bg-[#181818]/90 text-[11px] font-medium tracking-[0.14em] text-[#FFFDE0] uppercase transition-colors hover:border-[#FFFDE0] cursor-pointer"
            >
              <span className="px-5">{HERO_CONTENT.secondaryCta}</span>
              <span className="flex h-full w-11 items-center justify-center border-l border-[#FFFDE0]/25 transition-colors group-hover:bg-[#FFFDE0] group-hover:text-[#121211]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        </motion.div>
      </motion.div>

      <div className="relative mx-auto mt-14 flex w-full max-w-[1360px] items-center justify-between border-t border-[#FFFDE0]/[0.1] pt-4 text-[11px] tracking-[0.14em] text-[#C0C0C0] uppercase">
        <span>Software Engineer · Business Analyst · Automation Systems</span>
        <button
          type="button"
          onClick={() => onNavigate('#problems')}
          className="inline-flex items-center gap-2 text-[#FFFDE0] hover:text-[#F65893] transition-colors cursor-pointer"
        >
          <span className="hidden sm:inline">Scroll down to explore</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
