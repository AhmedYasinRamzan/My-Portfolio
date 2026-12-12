import { TOOLS_MARQUEE } from '../data/portfolioContent';

export function ToolsStripSection() {
  const repeated = [...TOOLS_MARQUEE, ...TOOLS_MARQUEE];

  return (
    <section
      aria-label="Tools and AI automation stack"
      className="relative z-20 border-y border-white/10 bg-[#08090B]/70 py-7 backdrop-blur-md"
    >
      <div className="mx-auto mb-3.5 max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#949AA6] uppercase">
          AI &amp; Automation Stack
        </p>
      </div>

      {/* Full-width Liquid-Glass Marquee Ribbon with Gradient Edge Masks & Hover-to-Pause */}
      <div className="marquee-container marquee-mask overflow-hidden py-1">
        <div className="marquee-track gap-3 pr-3">
          {repeated.map((tool, idx) => (
            <div
              key={`${tool.name}-${idx}`}
              aria-hidden={idx >= TOOLS_MARQUEE.length}
              className="liquid-glass-pill inline-flex shrink-0 items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-[#F5F3EE]"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#F95A1F]/40 bg-[#F95A1F]/12 font-mono text-[9px] font-semibold text-[#FF8A3D]">
                {tool.code}
              </span>
              <span className="font-mono text-[11.5px] tracking-[-0.01em] text-[#F5F3EE]">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
