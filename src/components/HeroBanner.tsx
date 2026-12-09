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

  const cadRotate = useTransform(smooth, [0, 1], [0, 110]);
  const cadScale = useTransform(smooth, [0, 1], [1, 1.24]);
  const headlineY = useTransform(smooth, [0, 1], [0, -44]);
  const subOpacity = useTransform(smooth, [0, 0.78], [1, 0.25]);

  // Split headline at the first comma for upper-left / mid-right architectural balance
  const commaIdx = HERO_CONTENT.headline.indexOf(',');
  const headlineTop =
    commaIdx >= 0
      ? HERO_CONTENT.headline.slice(0, commaIdx + 1)
      : HERO_CONTENT.headline;
  const headlineBottom =
    commaIdx >= 0 ? HERO_CONTENT.headline.slice(commaIdx + 1).trim() : '';

  return (
    <section
      ref={heroRef}
      id="hero"
      className="atlas-dusk-horizon relative z-20 flex min-h-[calc(100vh-3.5rem)] flex-col justify-between overflow-hidden px-4 pt-14 pb-8 sm:px-8 sm:pt-20 sm:pb-10 md:min-h-[calc(100vh-6.5rem)]"
    >
      {/* Bolder Full-Bleed Scroll-Scrubbed Monochrome CAD Wireframe SVG */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 800 800"
        style={
          prefersReduced
            ? undefined
            : { rotate: cadRotate, scale: cadScale }
        }
        className="pointer-events-none absolute top-1/2 left-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 opacity-[0.26] will-change-transform sm:h-[820px] sm:w-[820px] lg:h-[940px] lg:w-[940px]"
      >
        <circle cx="400" cy="400" r="360" fill="none" stroke="#FFFDE0" strokeWidth="0.9" strokeDasharray="5 8" />
        <circle cx="400" cy="400" r="290" fill="none" stroke="#FFFDE0" strokeWidth="1.2" strokeOpacity="0.85" />
        <circle cx="400" cy="400" r="215" fill="none" stroke="#FFFDE0" strokeWidth="0.9" strokeOpacity="0.55" />
        <circle cx="400" cy="400" r="130" fill="none" stroke="#FFFDE0" strokeWidth="1.4" strokeOpacity="0.9" />
        <circle cx="400" cy="400" r="56" fill="none" stroke="#EEE8E8" strokeWidth="1.1" strokeDasharray="3 4" />
        {Array.from({ length: 36 }, (_, i) => i * 10).map((deg) => (
          <line
            key={deg}
            x1="400"
            y1="110"
            x2="400"
            y2={deg % 30 === 0 ? '185' : '142'}
            stroke="#FFFDE0"
            strokeWidth={deg % 30 === 0 ? '1.2' : '0.8'}
            strokeOpacity={deg % 30 === 0 ? '0.75' : '0.4'}
            transform={`rotate(${deg} 400 400)`}
          />
        ))}
        <line x1="16" y1="400" x2="784" y2="400" stroke="#FFFDE0" strokeWidth="0.7" strokeOpacity="0.32" />
        <line x1="400" y1="16" x2="400" y2="784" stroke="#FFFDE0" strokeWidth="0.7" strokeOpacity="0.32" />
      </motion.svg>

      <motion.div
        style={prefersReduced ? undefined : { y: headlineY }}
        className="relative mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center will-change-transform"
      >
        <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.16em] text-[#999999] uppercase">
          <span className="h-1.5 w-1.5 bg-[#FFFDE0]" aria-hidden="true" />
          <span>{HERO_CONTENT.tagline}</span>
        </div>

        {/* Asymmetric Split-Offset Display Headline: Upper-Left & Mid-Right */}
        <h1 className="mt-7 grid grid-cols-1 gap-y-3 text-[clamp(2.25rem,5.8vw,5.15rem)] font-medium leading-[0.92] tracking-[-0.04em] text-[#FFFDE0] uppercase lg:grid-cols-12 lg:gap-y-5">
          <span className="block lg:col-span-8">{headlineTop}</span>
          {headlineBottom && (
            <span className="block lg:col-start-5 lg:col-span-8 lg:text-right">
              {headlineBottom}
            </span>
          )}
        </h1>

        {/* Right-Offset Intro Copy & Monochrome CTAs */}
        <motion.div
          style={prefersReduced ? undefined : { opacity: subOpacity }}
          className="mt-12 grid grid-cols-1 border-t border-[#FFFDE0]/[0.14] pt-8 lg:grid-cols-12"
        >
          <div className="lg:col-start-6 lg:col-span-7">
            <p className="max-w-[56ch] text-base leading-[1.65] font-light text-[#EEE8E8]/90 sm:text-lg">
              {HERO_CONTENT.subheadline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('#problems')}
                className="inline-flex h-12 items-center bg-[#FFFDE0] px-6 text-[11px] font-medium tracking-[0.14em] text-[#121211] uppercase transition-colors duration-200 hover:bg-[#EEE8E8] cursor-pointer"
              >
                {HERO_CONTENT.primaryCta}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('#contact')}
                className="group inline-flex h-12 items-center border border-[#FFFDE0]/25 bg-[#181818]/90 text-[11px] font-medium tracking-[0.14em] text-[#FFFDE0] uppercase transition-colors duration-200 hover:border-[#FFFDE0] cursor-pointer"
              >
                <span className="px-5">{HERO_CONTENT.secondaryCta}</span>
                <span className="flex h-full w-11 items-center justify-center border-l border-[#FFFDE0]/25 transition-colors group-hover:bg-[#FFFDE0] group-hover:text-[#121211]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <div className="relative mx-auto mt-14 flex w-full max-w-[1360px] items-center justify-between border-t border-[#FFFDE0]/[0.1] pt-4 text-[11px] tracking-[0.14em] text-[#999999] uppercase">
        <span>Software Engineer · Business Analyst · Automation Systems</span>
        <button
          type="button"
          onClick={() => onNavigate('#problems')}
          className="inline-flex items-center gap-2 text-[#FFFDE0] transition-opacity hover:opacity-70 cursor-pointer"
        >
          <span className="hidden sm:inline">Scroll down to explore</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
