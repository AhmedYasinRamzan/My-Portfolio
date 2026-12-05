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

  // Score each case study deterministically based on founder bottleneck vocabulary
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

  // Default / AI, RAG, prompt, SOP, policy, hallucination, knowledge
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
    <div className="mt-7 max-w-[600px]">
      {/* Border Beam Liquid Glass Pill — strictly clipped to prevent any arc bleed */}
      <div
        className="relative isolate overflow-hidden rounded-full bg-black/[0.07] p-[1.5px] shadow-[0_8px_28px_rgba(15,23,42,0.07)]"
        style={{
          clipPath: 'inset(0 round 9999px)',
          WebkitMaskImage: '-webkit-radial-gradient(white, black)',
        }}
      >
        {/* Continuous Rotating Signal Vermilion -> Warm White Luminous Beam */}
        <div
          aria-hidden="true"
          className="border-beam-rotator pointer-events-none absolute top-1/2 left-1/2 h-[220%] w-[220%]"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, transparent 275deg, rgba(255,255,255,0.98) 308deg, #E6482E 336deg, rgba(255,255,255,0.98) 354deg, transparent 360deg)',
          }}
        />

        {/* Opaque/Frosted Inner Search Bar */}
        <div className="relative z-10 flex items-center gap-2.5 rounded-full bg-white/95 px-4 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.98)] sm:px-5">
          <Search
            className="h-4 w-4 shrink-0 text-[#E6482E]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            aria-label="Describe a manual operational bottleneck"
            placeholder="Describe a manual bottleneck (e.g. CRM duplicates, slow reporting, AI outputs)..."
            className="w-full min-w-0 bg-transparent text-xs font-medium text-[#0F1115] placeholder:text-[#3D434D]/70 focus:outline-none sm:text-[13px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedChipLabel(null);
              }}
              aria-label="Clear bottleneck search"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#3D434D] transition-colors hover:bg-black/5 hover:text-[#0F1115] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* 3 Quick-Click Glass Chips */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] font-medium tracking-[0.06em] text-[#3D434D] uppercase">
          Common bottlenecks:
        </span>
        {BOTTLENECK_CHIPS.map((chip) => {
          const active = selectedChipLabel === chip.label;
          return (
            <button
              key={chip.label}
              type="button"
              onClick={() => handleChipClick(chip.label, chip.query)}
              className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#0F1115] text-white shadow-sm'
                  : 'glass-surface-lite text-[#3D434D] hover:border-[#0F1115]/25 hover:text-[#0F1115]'
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      {/* Instant Match + 1-Click Audit Handoff Drawer */}
      {matchedStudy && (
        <div className="glass-panel mt-3.5 rounded-2xl p-4 transition-[transform,opacity] duration-200">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.07em] text-[#E6482E] uppercase">
                <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Matching Production System</span>
              </div>
              <p className="mt-1 text-sm font-bold text-[#0F1115]">
                {matchedStudy.title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#3D434D]">
                {matchedStudy.summary}
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-black/[0.06] pt-3">
            <button
              type="button"
              data-cursor="INSPECT"
              onClick={() => onOpenCaseStudy(matchedStudy)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/12 bg-white/90 px-3.5 font-mono text-[11px] font-semibold text-[#0F1115] transition-colors hover:border-[#0F1115] hover:bg-white whitespace-nowrap cursor-pointer"
            >
              <span>View Matching System</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-cursor="AUDIT"
              onClick={() => onAuditProcess(trimmed)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#E6482E] px-4 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#0F1115] whitespace-nowrap cursor-pointer"
            >
              <span>Audit This Process</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
