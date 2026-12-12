import { TOOLS_STRIP } from '../data/portfolioContent';

export function ToolsStripSection() {
  return (
    <section
      aria-label="Tools and systems"
      className="relative z-20 border-y border-white/10 bg-[#07080A]/60 px-5 py-8 backdrop-blur-sm sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="shrink-0 font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#D4D1C8] uppercase">
            tools &amp; systems
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {TOOLS_STRIP.map((tool) => (
              <div
                key={tool.name}
                className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-[#F5F3EE]"
              >
                <span className="font-mono text-[10px] font-semibold text-[#FF6A33]">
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
