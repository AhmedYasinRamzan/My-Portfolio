import { useMemo, useState } from 'react';
import { ArrowRight, Search, Sparkles, X } from 'lucide-react';
import {
  BOTTLENECK_CHIPS,
  CASE_STUDIES,
  type CaseStudy,
} from '../data/portfolioData';

interface BottleneckSearchBarProps {
  onOpenCaseStudy: (study: CaseStudy) => void;
  onAuditProcess: (bottleneckText: string) => void;
}

function matchCaseStudyForQuery(rawQuery: string): CaseStudy {
  const q = rawQuery.toLowerCase();

  if (
    /crm|ghl|gohighlevel|frappe|ticket|duplicate|lead|report|follow|remind|schedul|showing|ops|admin/.test(
      q
    )
  ) {
    return (
      CASE_STUDIES.find((c) => c.id === 'crm-ops-suite') ?? CASE_STUDIES[0]
    );
  }

  if (
    /comp|valuat|underwrit|property|real estate|tax|zillow|redfin|realtor|pricing|error|appr|parcel/.test(
      q
    )
  ) {
    return (
      CASE_STUDIES.find((c) => c.id === 'comps-scout') ?? CASE_STUDIES[0]
    );
  }

  if (
    /scrap|apify|listing|commercial|deal|sourcing|spreadsheet|sheet|research|enrich|regex|data/.test(
      q
    )
  ) {
    return (
      CASE_STUDIES.find((c) => c.id === 'scraper101') ?? CASE_STUDIES[0]
    );
  }

  return (
    CASE_STUDIES.find((c) => c.id === 'ai-prompt-builder') ?? CASE_STUDIES[0]
  );
}

export function BottleneckSearchBar({
  onOpenCaseStudy,
  onAuditProcess,
}: BottleneckSearchBarProps) {
  const [query, setQuery] = useState('');
  const [selectedChipLabel, setSelectedChipLabel] = useState<string | null>(null);

  const trimmed = query.trim();

  const matchedStudy = useMemo(() => {
    if (!trimmed) return null;
    if (selectedChipLabel) {
      const chip = BOTTLENECK_CHIPS.find((c) => c.label === selectedChipLabel);
      if (chip) {
        const direct = CASE_STUDIES.find((s) => s.id === chip.matchedCaseStudyId);
        if (direct) return direct;
      }
    }
    return matchCaseStudyForQuery(trimmed);
  }, [trimmed, selectedChipLabel]);

  const handleChipClick = (label: string, chipQuery: string) => {
    setQuery(chipQuery);
    setSelectedChipLabel(label);
  };

  const handleInputChange = (value: string) => {
    setQuery(value);
    setSelectedChipLabel(null);
  };

  return (
    <section
      id="diagnose-band"
      data-theme="dark"
      aria-label="Bottleneck diagnosis router"
      className="ink-grid-bg border-b border-white/[0.08] py-12 text-[#F5F4F0] sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Concise Editorial Prompt */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#E6482E] uppercase">
              Live Bottleneck Router
            </p>
            <h2 className="mt-2.5 text-2xl font-bold leading-[1.16] tracking-[-0.02em] text-[#F5F4F0] sm:text-[28px]">
              Where is manual work slowing your team down?
            </h2>
            <p className="mt-2.5 max-w-[44ch] text-sm leading-relaxed text-[#A1A7B3]">
              Type a workflow friction point or pick a common bottleneck to jump straight
              to a matching production architecture or pre-fill your free Process Audit.
            </p>
          </div>

          {/* Right: Luminous Dark-Ink SVG Perimeter Beam Pill + Chips + Match */}
          <div className="lg:col-span-7">
            {/* Crisp SVG Perimeter Beam Pill (zero Chrome subpixel bleed) */}
            <div className="relative h-13 rounded-full bg-[#14171E] shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                <defs>
                  <linearGradient
                    id="dark-bottleneck-beam-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#F5F4F0" stopOpacity="0.15" />
                    <stop offset="48%" stopColor="#E6482E" stopOpacity="1" />
                    <stop offset="100%" stopColor="#FDBA74" stopOpacity="0.95" />
                  </linearGradient>
                </defs>

                {/* Base hairline border */}
                <rect
                  x="1"
                  y="1"
                  rx="25"
                  ry="25"
                  stroke="rgba(255, 255, 255, 0.14)"
                  strokeWidth="1"
                  style={{ width: 'calc(100% - 2px)', height: 'calc(100% - 2px)' }}
                />

                {/* Gliding Signal Vermilion perimeter beam */}
                <rect
                  x="1"
                  y="1"
                  rx="25"
                  ry="25"
                  pathLength={100}
                  stroke="url(#dark-bottleneck-beam-grad)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeDasharray="18 82"
                  className="border-beam-svg-dash"
                  style={{ width: 'calc(100% - 2px)', height: 'calc(100% - 2px)' }}
                />
              </svg>

              {/* Inner Input */}
              <div className="relative z-10 flex h-full items-center gap-3 rounded-full px-5">
                <Search
                  className="h-4 w-4 shrink-0 text-[#E6482E]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => handleInputChange(e.target.value)}
                  aria-label="Describe a manual operational bottleneck"
                  placeholder="Describe a manual bottleneck (e.g. CRM duplicates, slow comps, inconsistent AI)..."
                  className="w-full min-w-0 bg-transparent text-xs font-medium text-[#F5F4F0] placeholder:text-[#A1A7B3]/75 focus:outline-none sm:text-sm"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setSelectedChipLabel(null);
                    }}
                    aria-label="Clear bottleneck search"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#A1A7B3] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* 3 Quick-Click Bottleneck Chips */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] font-medium tracking-[0.07em] text-[#A1A7B3] uppercase">
                Common bottlenecks:
              </span>
              {BOTTLENECK_CHIPS.map((chip) => {
                const active = selectedChipLabel === chip.label;
                return (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => handleChipClick(chip.label, chip.query)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-[#E6482E] bg-[#E6482E] text-white'
                        : 'border-white/12 bg-[#14171E] text-[#A1A7B3] hover:border-white/30 hover:text-[#F5F4F0]'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            {/* Instant Matched Production System Panel */}
            {matchedStudy && (
              <div className="mt-4 rounded-2xl border border-white/12 bg-[#14171E] p-4 sm:p-5">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                    <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>Matching Production System</span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[#F5F4F0] sm:text-base">
                    {matchedStudy.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A7B3] sm:text-[13px]">
                    {matchedStudy.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(matchedStudy)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 font-mono text-[11px] font-semibold text-[#F5F4F0] transition-colors hover:border-white/40 hover:bg-white/12 whitespace-nowrap cursor-pointer"
                  >
                    <span>View Matching System</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onAuditProcess(trimmed)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#E6482E] px-4 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#F5F4F0] hover:text-[#0E1014] whitespace-nowrap cursor-pointer"
                  >
                    <span>Audit This Process</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
