import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionFrameProps {
  id: string;
  eyebrow?: string;
  headline?: ReactNode;
  subtitle?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

export function SectionFrame({
  id,
  eyebrow,
  headline,
  subtitle,
  className = '',
  innerClassName = '',
  children,
}: SectionFrameProps) {
  return (
    <section
      id={id}
      className={`relative border-t border-[rgba(237,237,248,0.08)] bg-[#01010E] ${className}`}
    >
      <div
        className={`relative mx-auto w-full max-w-[1600px] border-x border-[rgba(237,237,248,0.08)] px-5 py-24 sm:px-8 sm:py-28 lg:px-14 xl:px-20 lg:py-32 ${innerClassName}`}
      >
        {/* Architectural + crosshair corner markers */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[9px] -left-[5px] select-none font-mono text-[13px] leading-none text-[#EDEDF8]/65"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[9px] -right-[5px] select-none font-mono text-[13px] leading-none text-[#EDEDF8]/65"
        >
          +
        </span>

        {(eyebrow || headline || subtitle) && (
          <Reveal>
            <div className="mb-12 flex flex-col gap-5 sm:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <div className="max-w-[820px]">
                {eyebrow && (
                  <div className="inline-flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.06em] text-[#8B94A7] uppercase">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5CFFCB]"
                    />
                    <span>{eyebrow}</span>
                  </div>
                )}
                {headline && (
                  <h2 className="mt-3.5 text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[#EDEDF8]">
                    {headline}
                  </h2>
                )}
              </div>

              {subtitle && (
                <p className="max-w-[42ch] text-[15px] leading-[1.7] text-[rgba(237,237,248,0.72)] lg:pb-1 lg:text-right">
                  {subtitle}
                </p>
              )}
            </div>
          </Reveal>
        )}

        {children}
      </div>
    </section>
  );
}
