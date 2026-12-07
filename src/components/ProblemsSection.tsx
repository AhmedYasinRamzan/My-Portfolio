import { ArrowUpRight } from 'lucide-react';
import { PROBLEMS_I_SOLVE } from '../data/siteContent';
import {
  AtlasBlurReveal,
  AtlasCadReveal,
  AtlasLineDraw,
} from './AtlasMotionPrimitives';

interface ProblemsSectionProps {
  onOpenProject: (projectId: string) => void;
}

export function ProblemsSection({ onOpenProject }: ProblemsSectionProps) {
  return (
    <section
      id="problems"
      className="atlas-topo-bg relative z-20 border-b border-[#FFFDE0]/[0.12] bg-[#121211] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#F65893] uppercase">
              01 — Problems I Solve
            </p>
            <AtlasBlurReveal
              text="Where operations stall, and what gets built."
              className="mt-3 text-3xl font-medium leading-[0.98] tracking-[-0.035em] text-[#FFFDE0] uppercase sm:text-5xl"
            />
          </div>
          <p className="text-sm leading-relaxed font-light text-[#C0C0C0] sm:text-base lg:col-span-5">
            Problem, symptom, and the working system built to remove the manual
            bottleneck. Select any entry to jump directly to its case study.
          </p>
        </div>
        <AtlasLineDraw />

        {/* CAD Ledger Rows */}
        <div className="divide-y divide-[#FFFDE0]/[0.12] border-b border-[#FFFDE0]/[0.12]">
          {PROBLEMS_I_SOLVE.map((entry, idx) => (
            <AtlasCadReveal key={entry.id} index={idx}>
              <div className="group grid grid-cols-1 gap-6 py-8 transition-colors duration-200 hover:bg-[#181818]/80 sm:px-4 lg:grid-cols-12 lg:items-start lg:gap-8">
              {/* Index + Problem */}
              <div className="lg:col-span-3">
                <span className="text-[11px] font-medium tracking-[0.14em] text-[#F65893] uppercase atlas-tabular">
                  0{idx + 1} / Problem
                </span>
                <h3 className="mt-2 text-lg font-medium tracking-[-0.015em] text-[#FFFDE0]">
                  {entry.problem}
                </h3>
              </div>

              {/* Symptom */}
              <div className="lg:col-span-3">
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#999999] uppercase">
                  Symptom
                </p>
                <p className="mt-2 text-sm leading-[1.65] font-light text-[#C0C0C0]">
                  {entry.symptom}
                </p>
              </div>

              {/* What I built + Direct Case Study Button */}
              <div className="lg:col-span-6">
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#999999] uppercase">
                  What I built
                </p>
                <p className="mt-2 text-sm leading-[1.65] font-light text-[#EEE8E8]">
                  {entry.built}
                </p>

                <button
                  type="button"
                  onClick={() => onOpenProject(entry.projectId)}
                  className="group/btn mt-5 inline-flex h-9 items-center border border-[#FFFDE0]/20 bg-[#181818] text-[11px] font-medium tracking-[0.12em] text-[#FFFDE0] uppercase transition-colors hover:border-[#FFFDE0] cursor-pointer"
                >
                  <span className="px-3.5">Case Study: {entry.projectLabel}</span>
                  <span className="flex h-full w-9 items-center justify-center border-l border-[#FFFDE0]/20 transition-colors group-hover/btn:bg-[#FFFDE0] group-hover/btn:text-[#121211]">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              </div>
              </div>
            </AtlasCadReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
