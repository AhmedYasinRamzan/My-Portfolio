import { ArrowUpRight } from 'lucide-react';
import { CAPABILITY_CARDS, type CapabilityCard } from '../data/portfolioContent';
import { Reveal } from './Reveal';
import { SectionFrame } from './SectionFrame';

interface CapabilitiesSectionProps {
  onSelectProject: (projectId: string) => void;
  onNavigate: (href: string) => void;
}

function CapabilityGraphic({ id }: { id: CapabilityCard['id'] }) {
  if (id === 'diagnostics') {
    return (
      <svg viewBox="0 0 360 120" className="h-[120px] w-full" aria-hidden="true">
        <rect x="24" y="28" width="84" height="28" rx="5" fill="#0C0C1A" stroke="rgba(237,237,248,0.14)" />
        <text x="66" y="46" textAnchor="middle" fill="#8B94A7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">As-is step</text>

        <path d="M108 42 L138 42" stroke="rgba(237,237,248,0.22)" strokeDasharray="3 3" />
        <rect x="138" y="28" width="84" height="28" rx="5" fill="#0A1416" stroke="rgba(92,255,203,0.45)" />
        <text x="180" y="46" textAnchor="middle" fill="#5CFFCB" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Audit &amp; cut</text>

        <path d="M222 42 L252 42" stroke="#5CFFCB" strokeWidth="1.2" />
        <rect x="252" y="28" width="84" height="28" rx="5" fill="#0C0C1A" stroke="rgba(158,183,248,0.42)" />
        <text x="294" y="46" textAnchor="middle" fill="#9EB7F8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Lean flow</text>

        <rect x="64" y="76" width="232" height="24" rx="4" fill="#070713" stroke="rgba(237,237,248,0.08)" />
        <rect x="74" y="85" width="76" height="6" rx="3" fill="rgba(92,255,203,0.55)" />
        <rect x="158" y="85" width="52" height="6" rx="3" fill="rgba(158,183,248,0.4)" />
        <rect x="218" y="85" width="68" height="6" rx="3" fill="rgba(237,237,248,0.14)" />
      </svg>
    );
  }

  if (id === 'rag-ai') {
    return (
      <svg viewBox="0 0 360 120" className="h-[120px] w-full" aria-hidden="true">
        <rect x="28" y="24" width="110" height="72" rx="6" fill="#0C0C1A" stroke="rgba(237,237,248,0.12)" />
        <text x="42" y="44" fill="#9EB7F8" fontSize="9" fontFamily="JetBrains Mono, monospace">VECTOR_KB</text>
        <rect x="42" y="54" width="76" height="5" rx="2.5" fill="rgba(237,237,248,0.2)" />
        <rect x="42" y="65" width="64" height="5" rx="2.5" fill="rgba(237,237,248,0.12)" />
        <rect x="42" y="76" width="82" height="5" rx="2.5" fill="rgba(92,255,203,0.35)" />

        <path d="M138 60 L176 60" stroke="#5CFFCB" strokeWidth="1.4" />
        <circle cx="192" cy="60" r="14" fill="#0A1416" stroke="#5CFFCB" strokeWidth="1.6" />
        <text x="192" y="63" textAnchor="middle" fill="#5CFFCB" fontSize="8" fontFamily="JetBrains Mono, monospace">?</text>

        <path d="M206 60 L236 42" stroke="#5CFFCB" strokeWidth="1.2" />
        <path d="M206 60 L236 78" stroke="rgba(196,189,255,0.65)" strokeWidth="1.2" />

        <rect x="236" y="28" width="96" height="28" rx="5" fill="#0A1416" stroke="rgba(92,255,203,0.38)" />
        <text x="284" y="46" textAnchor="middle" fill="#5CFFCB" fontSize="9" fontFamily="JetBrains Mono, monospace">JSON / XML</text>

        <rect x="236" y="64" width="96" height="28" rx="5" fill="#0C0C1A" stroke="rgba(196,189,255,0.35)" />
        <text x="284" y="82" textAnchor="middle" fill="#C4BDFF" fontSize="9" fontFamily="JetBrains Mono, monospace">needs_info</text>
      </svg>
    );
  }

  if (id === 'crm-webhooks') {
    return (
      <svg viewBox="0 0 360 120" className="h-[120px] w-full" aria-hidden="true">
        <rect x="24" y="22" width="76" height="26" rx="5" fill="#0C0C1A" stroke="rgba(237,237,248,0.14)" />
        <text x="62" y="38" textAnchor="middle" fill="#EDEDF8" fontSize="8.8" fontFamily="JetBrains Mono, monospace">Webhook A</text>
        <rect x="24" y="72" width="76" height="26" rx="5" fill="#0C0C1A" stroke="rgba(237,237,248,0.14)" />
        <text x="62" y="88" textAnchor="middle" fill="#8B94A7" fontSize="8.8" fontFamily="JetBrains Mono, monospace">Repeat B</text>

        <path d="M100 35 L138 60 M100 85 L138 60" stroke="rgba(237,237,248,0.18)" strokeWidth="1.2" />

        <rect x="138" y="42" width="84" height="36" rx="6" fill="#0A1416" stroke="#5CFFCB" strokeWidth="1.4" />
        <text x="180" y="64" textAnchor="middle" fill="#5CFFCB" fontSize="9.5" fontFamily="JetBrains Mono, monospace">DEDUP</text>

        <path d="M222 60 L256 35 M222 60 L256 85" stroke="#5CFFCB" strokeWidth="1.2" />

        <rect x="256" y="22" width="80" height="26" rx="5" fill="#0C0C1A" stroke="rgba(158,183,248,0.38)" />
        <text x="296" y="38" textAnchor="middle" fill="#9EB7F8" fontSize="8.8" fontFamily="JetBrains Mono, monospace">Meetings</text>
        <rect x="256" y="72" width="80" height="26" rx="5" fill="#0C0C1A" stroke="rgba(92,255,203,0.32)" />
        <text x="296" y="88" textAnchor="middle" fill="#5CFFCB" fontSize="8.8" fontFamily="JetBrains Mono, monospace">Showings</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 120" className="h-[120px] w-full" aria-hidden="true">
      <rect x="28" y="20" width="304" height="80" rx="6" fill="#0C0C1A" stroke="rgba(237,237,248,0.12)" />
      <circle cx="44" cy="34" r="3" fill="rgba(237,237,248,0.22)" />
      <circle cx="56" cy="34" r="3" fill="rgba(237,237,248,0.22)" />
      <circle cx="68" cy="34" r="3" fill="#5CFFCB" />
      <line x1="28" y1="45" x2="332" y2="45" stroke="rgba(237,237,248,0.08)" />

      <text x="44" y="65" fill="#8B94A7" fontSize="8.5" fontFamily="JetBrains Mono, monospace">job_status</text>
      <rect x="116" y="57" width="144" height="8" rx="4" fill="rgba(237,237,248,0.08)" />
      <rect x="116" y="57" width="112" height="8" rx="4" fill="#38D6A4" />
      <text x="274" y="65" fill="#5CFFCB" fontSize="8.5" fontFamily="JetBrains Mono, monospace">async</text>

      <text x="44" y="86" fill="#8B94A7" fontSize="8.5" fontFamily="JetBrains Mono, monospace">usps_dedup</text>
      <rect x="116" y="78" width="144" height="8" rx="4" fill="rgba(237,237,248,0.08)" />
      <rect x="116" y="78" width="144" height="8" rx="4" fill="rgba(158,183,248,0.75)" />
      <text x="274" y="86" fill="#9EB7F8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">clean</text>
    </svg>
  );
}

export function CapabilitiesSection({
  onSelectProject,
  onNavigate,
}: CapabilitiesSectionProps) {
  return (
    <SectionFrame
      id="capabilities"
      eyebrow="05 Capabilities"
      headline="Practical engineering across the full workflow."
      subtitle="Focused on measurable reliability—every capability links directly to completed work or operational audits."
    >
      <Reveal>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CAPABILITY_CARDS.map((card) => (
            <article
              key={card.id}
              className="flex h-full flex-col overflow-hidden rounded-[10px] border border-[rgba(237,237,248,0.1)] bg-[#070713] aigent-transition hover:border-[rgba(92,255,203,0.32)]"
            >
              {/* Top dark micro-schematic visual */}
              <div className="border-b border-[rgba(237,237,248,0.08)] bg-[#050614] px-4 py-3">
                <div className="flex items-center justify-between pb-1 font-mono text-[10.5px] text-[#8B94A7]">
                  <span className="text-[#5CFFCB] tabular-nums-strict">
                    {card.index}
                  </span>
                  <span className="uppercase tracking-[0.06em]">Module</span>
                </div>
                <CapabilityGraphic id={card.id} />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#EDEDF8]">
                  {card.title}
                </h3>

                <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.6] text-[rgba(237,237,248,0.68)]">
                  {card.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[rgba(237,237,248,0.07)] pt-4">
                  {card.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded border border-[rgba(237,237,248,0.09)] bg-[#0C0C1A] px-2 py-0.5 font-mono text-[10.5px] text-[rgba(237,237,248,0.72)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => {
                      if (card.referenceProjectId) {
                        onSelectProject(card.referenceProjectId);
                      } else if (card.referenceSectionHref) {
                        onNavigate(card.referenceSectionHref);
                      }
                    }}
                    className="aigent-transition inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium text-[#5CFFCB] hover:text-[#EDEDF8] cursor-pointer"
                  >
                    <span>{card.referenceLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </SectionFrame>
  );
}
