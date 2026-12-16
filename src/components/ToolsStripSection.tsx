import { TOOLS_MARQUEE } from '../data/portfolioContent';

export function ToolsStripSection() {
  return (
    <section
      aria-label="AI and automation stack"
      className="relative z-20 border-y border-white/[0.06] bg-[#08090B]/45 px-5 py-7 backdrop-blur-sm sm:px-8 lg:px-12"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <p className="shrink-0 font-mono text-[10px] font-medium tracking-[0.16em] text-[#949AA6]/75 uppercase">
          Stack
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {TOOLS_MARQUEE.map((tool) => (
            <span
              key={tool.name}
              className="inline-flex items-center rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 font-mono text-[11px] text-[#949AA6] transition-colors hover:border-white/15 hover:text-[#D6D3CB]"
            >
              {tool.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
