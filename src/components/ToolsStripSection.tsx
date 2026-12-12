import { TOOLS_STRIP } from '../data/portfolioContent';

export function ToolsStripSection() {
  return (
    <section
      aria-label="Tools and systems"
      className="relative z-20 border-y border-white/8 bg-[#07080A]/45 px-5 py-10 backdrop-blur-sm sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="shrink-0 font-mono text-[10.5px] tracking-[0.14em] text-[#949AA6] uppercase">
            tools &amp; systems
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            {TOOLS_STRIP.map((tool) => (
              <div
                key={tool.name}
                className="liquid-glass-pill inline-flex items-center gap-2 px-3.5 py-2 text-xs text-[#D4D1C8]"
              >
                <span className="font-mono text-[10px] font-semibold text-[#E85D2A]">
                  {tool.code}
                </span>
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
