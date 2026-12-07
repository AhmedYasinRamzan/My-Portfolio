import { useState } from 'react';
import { Cpu, Scissors, ShieldCheck } from 'lucide-react';

interface DecisionCard {
  id: 'cut' | 'human' | 'automate';
  index: string;
  label: string;
  headline: string;
  body: string;
  example: string;
  accent: string;
}

const DECISION_CARDS: DecisionCard[] = [
  {
    id: 'cut',
    index: '01',
    label: 'Cut waste first',
    headline: 'Delete work that only exists because tools do not talk.',
    body: 'Before writing any code, we strip out duplicate entry, manual status chasing, and redundant spreadsheets. Automating a messy step just makes noise faster.',
    example: 'Removed manual CRM lead cleanup and daily status chasing before building a single webhook.',
    accent: '#F3F2EE',
  },
  {
    id: 'human',
    index: '02',
    label: 'Keep judgment human',
    headline: 'People stay in charge of every call that carries real risk.',
    body: 'Pricing, client trust, and edge cases never run on blind autopilot. High-stakes steps pause at explicit human approval gates or clarifying questions.',
    example: 'Mandatory analyst sign-off on property underwriting; AI asks 1–3 questions instead of guessing.',
    accent: '#FF4F2B',
  },
  {
    id: 'automate',
    index: '03',
    label: 'Automate what pays',
    headline: 'Engineer repeatable work with guardrails and real tests.',
    body: 'Once a step is clean, frequent, and worth maintaining, we automate it with deterministic rules, deduplication, error alerts, and full client ownership.',
    example: '142-sale underwriting benchmark (12.3% → 5.6% error) and 19/19 passing automated tests.',
    accent: '#22C55E',
  },
];

export function ScrollDiagnosticEngine() {
  const [highlightedId, setHighlightedId] = useState<'cut' | 'human' | 'automate'>('human');

  return (
    <section id="diagnose" className="relative border-t border-white/[0.08] px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1200px]">
        {/* Header + Interactive Branch Diagram */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#FF4F2B] uppercase">
              How I work
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F3F2EE] sm:text-4xl">
              How I decide what gets built.
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#B5BAC5]">
              Every bottleneck goes through the same three-part filter before a
              single tool or line of code gets touched. Click any branch or card
              to see how the boundary works.
            </p>
          </div>

          {/* Interactive 3-Branch SVG Workflow Diagram (non-pinned, always visible) */}
          <div className="rounded-3xl border border-white/[0.09] bg-[#0C0E13] p-5 sm:p-6 lg:col-span-7">
            <svg
              viewBox="0 0 540 240"
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label="Decision workflow routing an operational bottleneck into Cut waste, Keep human, and Automate branches"
            >
              {/* Input Node */}
              <rect
                x="6"
                y="90"
                width="130"
                height="60"
                rx="14"
                fill="#12151D"
                stroke="rgba(243,242,238,0.22)"
                strokeWidth="1.5"
              />
              <text
                x="71"
                y="116"
                textAnchor="middle"
                fill="#B5BAC5"
                fontSize="10"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Your bottleneck
              </text>
              <text
                x="71"
                y="134"
                textAnchor="middle"
                fill="#F3F2EE"
                fontSize="12"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Process Audit
              </text>

              {/* Connecting Branches */}
              {[
                { id: 'cut' as const, d: 'M 136 120 C 195 120, 210 38, 286 38', color: '#F3F2EE' },
                { id: 'human' as const, d: 'M 136 120 L 286 120', color: '#FF4F2B' },
                { id: 'automate' as const, d: 'M 136 120 C 195 120, 210 202, 286 202', color: '#22C55E' },
              ].map((branch) => {
                const isSelected = highlightedId === branch.id;
                return (
                  <path
                    key={branch.id}
                    d={branch.d}
                    fill="none"
                    stroke={isSelected ? branch.color : 'rgba(243,242,238,0.16)'}
                    strokeWidth={isSelected ? '2.4' : '1.5'}
                    strokeDasharray={isSelected ? undefined : '4 4'}
                    className="transition-all duration-200"
                  />
                );
              })}

              {/* Output Nodes */}
              {[
                { id: 'cut' as const, y: 12, title: '01 · Cut waste', sub: 'Remove duplicate steps', color: '#F3F2EE' },
                { id: 'human' as const, y: 94, title: '02 · Keep human', sub: 'Approval & trust gates', color: '#FF4F2B' },
                { id: 'automate' as const, y: 176, title: '03 · Automate', sub: 'Tested & client-owned', color: '#22C55E' },
              ].map((node) => {
                const isSelected = highlightedId === node.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => setHighlightedId(node.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x="286"
                      y={node.y}
                      width="246"
                      height="52"
                      rx="12"
                      fill={isSelected ? '#161A24' : '#0F1218'}
                      stroke={isSelected ? node.color : 'rgba(243,242,238,0.12)'}
                      strokeWidth={isSelected ? '2' : '1.2'}
                    />
                    <circle
                      cx="306"
                      cy={node.y + 26}
                      r="4.5"
                      fill={isSelected ? node.color : 'rgba(243,242,238,0.28)'}
                    />
                    <text
                      x="320"
                      y={node.y + 23}
                      fill="#F3F2EE"
                      fontSize="12.5"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {node.title}
                    </text>
                    <text
                      x="320"
                      y={node.y + 39}
                      fill="#B5BAC5"
                      fontSize="10.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {node.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* All 3 Steps Visible Side-by-Side (Zero Scroll-Hijacking) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {DECISION_CARDS.map((card) => {
            const isSelected = highlightedId === card.id;
            const Icon =
              card.id === 'cut'
                ? Scissors
                : card.id === 'human'
                  ? ShieldCheck
                  : Cpu;

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setHighlightedId(card.id)}
                onMouseEnter={() => setHighlightedId(card.id)}
                className={`flex flex-col justify-between rounded-3xl border p-6 text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-white/25 bg-[#11141C]'
                    : 'border-white/[0.08] bg-[#0C0E13] hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2.5 text-xs font-semibold">
                    <Icon
                      className="h-4 w-4 shrink-0"
                      style={{ color: card.accent }}
                      aria-hidden="true"
                    />
                    <span style={{ color: card.accent }}>
                      {card.index} · {card.label}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em] text-[#F3F2EE]">
                    {card.headline}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-[#B5BAC5]">
                    {card.body}
                  </p>
                </div>

                <p className="mt-6 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-[#B5BAC5]">
                  <span className="font-semibold text-[#F3F2EE]">Example: </span>
                  {card.example}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
