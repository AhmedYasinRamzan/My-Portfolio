import { useState } from 'react';
import {
  ArrowDown,
  BrainCircuit,
  CheckCircle2,
  Database,
  Layers,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { STACK_GROUPS } from '../data/portfolioData';
import {
  EditorialReveal,
  HairlineRule,
  MaskedHeadline,
} from './ScrollReveal';
import { SpotlightCard } from './SpotlightCard';

const DISCIPLINE_ICONS = [Workflow, BrainCircuit, Database] as const;

// Normalized SVG Y-coordinates for the 3 symmetric rows in viewBox="0 0 1000 450"
const ROW_Y = [75, 225, 375] as const;

export function StackSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeGroup = STACK_GROUPS[activeIndex] ?? STACK_GROUPS[0];

  return (
    <section
      id="stack"
      data-theme="light"
      className="border-b border-[#0E1014]/[0.10] bg-[#F5F4F0] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#E6482E] uppercase">
              03 · The Toolkit Behind the Strategy
            </p>
            <MaskedHeadline className="mt-3">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#0E1014] sm:text-4xl lg:text-[42px]">
                How Tools Connect to Business Outcomes
              </h2>
            </MaskedHeadline>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-[1.7] text-[#424752] sm:text-[15px]">
              Hover or select any capability on the left to trace how business analysis
              and guardrails turn technical platforms into clear operational results.
            </p>
          </div>
        </div>

        <HairlineRule className="mt-9" />

        {/* Desktop Interactive Animated Beam Hub (lg+) */}
        <EditorialReveal index={0} className="mt-10 hidden lg:block">
          <div className="relative rounded-2xl border border-[#0E1014]/[0.12] bg-white p-8 shadow-[0_18px_50px_rgba(14,16,20,0.05)]">
            {/* Top Column Headers */}
            <div className="mb-6 grid grid-cols-[34%_1fr_34%] items-center">
              <span className="font-mono text-[10px] font-semibold tracking-[0.09em] text-[#424752] uppercase">
                01 · Capability &amp; Platforms
              </span>
              <span className="text-center font-mono text-[10px] font-semibold tracking-[0.09em] text-[#E6482E] uppercase">
                02 · Decision Core
              </span>
              <span className="text-right font-mono text-[10px] font-semibold tracking-[0.09em] text-[#424752] uppercase">
                03 · Business Outcome
              </span>
            </div>

            <div className="relative min-h-[450px]">
              {/* Normalized Animated SVG Beam Overlay */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 450"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full"
                fill="none"
              >
                <defs>
                  <linearGradient
                    id="toolkit-beam-grad-in"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#E6482E" stopOpacity="0.2" />
                    <stop offset="55%" stopColor="#E6482E" stopOpacity="1" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.95" />
                  </linearGradient>
                  <linearGradient
                    id="toolkit-beam-grad-out"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#E6482E" stopOpacity="1" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0.95" />
                  </linearGradient>
                </defs>

                {ROW_Y.map((y, idx) => {
                  const isActive = idx === activeIndex;
                  const leftPath = `M 340 ${y} C 380 ${y}, 380 225, 415 225`;
                  const rightPath = `M 585 225 C 620 225, 620 ${y}, 660 ${y}`;

                  return (
                    <g key={`beam-row-${idx}`}>
                      {/* Base Architectural Wire */}
                      <path
                        d={leftPath}
                        stroke={
                          isActive
                            ? 'rgba(230, 72, 46, 0.35)'
                            : 'rgba(14, 16, 20, 0.10)'
                        }
                        strokeWidth={isActive ? '2.2' : '1.4'}
                        className="transition-all duration-300"
                      />
                      <path
                        d={rightPath}
                        stroke={
                          isActive
                            ? 'rgba(230, 72, 46, 0.35)'
                            : 'rgba(14, 16, 20, 0.10)'
                        }
                        strokeWidth={isActive ? '2.2' : '1.4'}
                        className="transition-all duration-300"
                      />

                      {/* Active Luminous Traveling Light Beams */}
                      {isActive && (
                        <>
                          <path
                            d={leftPath}
                            pathLength={100}
                            stroke="url(#toolkit-beam-grad-in)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeDasharray="28 72"
                            className="beam-travel-animate"
                          />
                          <path
                            d={rightPath}
                            pathLength={100}
                            stroke="url(#toolkit-beam-grad-out)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeDasharray="28 72"
                            className="beam-travel-animate-delayed"
                          />
                        </>
                      )}

                      {/* Endpoint Anchor Dots */}
                      <circle
                        cx="340"
                        cy={y}
                        r={isActive ? '4.5' : '3'}
                        fill={isActive ? '#E6482E' : '#CBD5E1'}
                      />
                      <circle
                        cx="660"
                        cy={y}
                        r={isActive ? '4.5' : '3'}
                        fill={isActive ? '#10B981' : '#CBD5E1'}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* 3-Column Interactive Hub Grid */}
              <div className="relative z-10 grid min-h-[450px] grid-cols-[34%_1fr_34%] items-center">
                {/* Left Column: 3 Interactive Tool Disciplines */}
                <div className="grid h-[450px] grid-rows-3 gap-5">
                  {STACK_GROUPS.map((group, idx) => {
                    const Icon = DISCIPLINE_ICONS[idx] ?? Layers;
                    const isActive = idx === activeIndex;

                    return (
                      <button
                        key={group.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onFocus={() => setActiveIndex(idx)}
                        onClick={() => setActiveIndex(idx)}
                        aria-pressed={isActive}
                        className={`flex h-full flex-col justify-between rounded-xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'border-[#E6482E] bg-[#FFF8F6] shadow-[0_10px_28px_rgba(230,72,46,0.10)]'
                            : 'border-[#0E1014]/[0.10] bg-[#F5F4F0]/55 hover:border-[#0E1014]/30 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                                isActive
                                  ? 'border-[#E6482E] bg-[#E6482E] text-white'
                                  : 'border-[#0E1014]/12 bg-white text-[#0E1014]'
                              }`}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <h3 className="text-sm font-bold text-[#0E1014]">
                              {group.category}
                            </h3>
                          </div>
                          <span
                            className={`font-mono text-[10px] font-semibold swiss-tabular ${
                              isActive ? 'text-[#E6482E]' : 'text-[#424752]'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                        </div>

                        <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#424752]">
                          {group.items.join(' · ')}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Center Hub: Business Analysis & Guardrails Engine */}
                <div className="flex items-center justify-center px-6">
                  <div className="relative flex w-full max-w-[205px] flex-col items-center rounded-2xl border border-[#E6482E]/60 bg-[#0C0E12] px-4 py-6 text-center text-[#F5F4F0] shadow-[0_0_0_5px_rgba(230,72,46,0.10),0_18px_40px_rgba(12,14,18,0.28)]">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E6482E]/50 bg-[#E6482E]/15 text-[#E6482E]">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-3 font-mono text-[9.5px] font-semibold tracking-[0.09em] text-[#E6482E] uppercase">
                      Strategy Core
                    </p>
                    <h3 className="mt-1 text-sm font-bold leading-snug text-[#F5F4F0]">
                      Business Analysis &amp; Guardrails
                    </h3>
                    <p className="mt-2 border-t border-white/[0.10] pt-2.5 font-mono text-[10px] leading-relaxed text-[#A1A7B3]">
                      Active: <span className="text-[#F5F4F0]">{activeGroup.category}</span>
                    </p>
                  </div>
                </div>

                {/* Right Column: 3 Plain-English Business Outcomes Powered */}
                <div className="grid h-[450px] grid-rows-3 gap-5">
                  {STACK_GROUPS.map((group, idx) => {
                    const isActive = idx === activeIndex;

                    return (
                      <button
                        key={`outcome-${group.id}`}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onFocus={() => setActiveIndex(idx)}
                        onClick={() => setActiveIndex(idx)}
                        className={`flex h-full flex-col justify-between rounded-xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'border-emerald-700/40 bg-emerald-50/75 shadow-[0_10px_28px_rgba(16,185,129,0.08)]'
                            : 'border-[#0E1014]/[0.10] bg-[#F5F4F0]/55 hover:border-[#0E1014]/30 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 transition-colors ${
                                isActive ? 'text-emerald-700' : 'text-[#424752]/55'
                              }`}
                              aria-hidden="true"
                            />
                            <h3 className="text-sm font-bold text-[#0E1014]">
                              {group.outcomeTitle}
                            </h3>
                          </div>
                        </div>

                        <p className="mt-1.5 text-xs leading-relaxed text-[#424752]">
                          {group.outcomeDescription}
                        </p>

                        <p
                          className={`mt-2 font-mono text-[10px] font-semibold uppercase ${
                            isActive ? 'text-emerald-800' : 'text-[#424752]/75'
                          }`}
                        >
                          Proven via: {group.outcomeMetric}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </EditorialReveal>

        {/* Mobile & Tablet Interactive Animated Beam Flow (< lg) */}
        <EditorialReveal index={0} className="mt-8 lg:hidden">
          <SpotlightCard
            tone="light"
            className="rounded-2xl border border-[#0E1014]/[0.12] bg-white p-5 sm:p-6"
          >
            {/* Interactive Discipline Selector */}
            <div
              role="tablist"
              aria-label="Select capability discipline"
              className="grid grid-cols-1 gap-2 sm:grid-cols-3"
            >
              {STACK_GROUPS.map((group, idx) => {
                const Icon = DISCIPLINE_ICONS[idx] ?? Layers;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`mobile-tab-${group.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#E6482E] bg-[#FFF5F3] text-[#0E1014]'
                        : 'border-[#0E1014]/[0.10] bg-[#F5F4F0]/65 text-[#424752]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-[#E6482E]' : 'text-[#424752]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{group.category}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Platforms Block */}
            <div className="mt-5 rounded-xl border border-[#0E1014]/[0.10] bg-[#F5F4F0]/65 p-4">
              <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#424752] uppercase">
                Platforms &amp; Methods Used
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#424752]">
                {activeGroup.summary}
              </p>
              <p className="mt-3 font-mono text-xs font-medium leading-relaxed text-[#0E1014]">
                {activeGroup.items.join(' · ')}
              </p>
            </div>

            {/* Vertical Connector into Center Hub */}
            <div className="flex flex-col items-center py-2" aria-hidden="true">
              <div className="h-5 w-[2px] bg-gradient-to-b from-[#E6482E] to-amber-500" />
              <ArrowDown className="h-3.5 w-3.5 text-[#E6482E]" />
            </div>

            {/* Center Business Analysis & Guardrails Core */}
            <div className="flex items-center gap-3 rounded-xl border border-[#E6482E]/50 bg-[#0C0E12] px-4 py-3.5 text-[#F5F4F0]">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6482E]/20 text-[#E6482E]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[9.5px] font-semibold tracking-[0.08em] text-[#E6482E] uppercase">
                  Filtered Through
                </p>
                <p className="text-sm font-bold">Business Analysis &amp; Guardrails</p>
              </div>
            </div>

            {/* Vertical Connector into Outcome */}
            <div className="flex flex-col items-center py-2" aria-hidden="true">
              <div className="h-5 w-[2px] bg-gradient-to-b from-amber-500 to-emerald-600" />
              <ArrowDown className="h-3.5 w-3.5 text-emerald-700" />
            </div>

            {/* Business Outcome Card */}
            <div className="rounded-xl border border-emerald-700/30 bg-emerald-50/85 p-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <h3 className="text-sm font-bold text-[#0E1014]">
                  {activeGroup.outcomeTitle}
                </h3>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#424752]">
                {activeGroup.outcomeDescription}
              </p>
              <p className="mt-2 font-mono text-[10px] font-semibold text-emerald-800 uppercase">
                Proven via: {activeGroup.outcomeMetric}
              </p>
            </div>
          </SpotlightCard>
        </EditorialReveal>
      </div>
    </section>
  );
}
