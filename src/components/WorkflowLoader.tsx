import { useEffect, useState } from 'react';

const LOADER_STORAGE_KEY = 'ayr_loader_seen';

const LOADER_NODES = [
  { id: '01', label: 'AUDIT' },
  { id: '02', label: 'SIMPLIFY' },
  { id: '03', label: 'AUTOMATE' },
] as const;

function shouldShowLoaderInitially(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return window.sessionStorage.getItem(LOADER_STORAGE_KEY) !== '1';
  } catch {
    return false;
  }
}

export function WorkflowLoader() {
  const [visible, setVisible] = useState<boolean>(() => shouldShowLoaderInitially());
  const [activeStep, setActiveStep] = useState<number>(0);
  const [exiting, setExiting] = useState<boolean>(false);

  useEffect(() => {
    if (!visible) return;

    try {
      window.sessionStorage.setItem(LOADER_STORAGE_KEY, '1');
    } catch {
      // Ignore storage access errors in restricted iframes
    }

    const t1 = window.setTimeout(() => setActiveStep(1), 40);
    const t2 = window.setTimeout(() => setActiveStep(2), 300);
    const t3 = window.setTimeout(() => setActiveStep(3), 560);
    const tExit = window.setTimeout(() => setExiting(true), 740);
    const tDone = window.setTimeout(() => setVisible(false), 960);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[70] flex items-center justify-center bg-[#F1F3F6] px-5 transition-[transform,opacity] duration-200 ease-out ${
        exiting
          ? '-translate-y-3 opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Subtle static ambient light behind loader */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 30% 35%, rgba(230, 72, 46, 0.08), transparent 45%), radial-gradient(circle at 75% 65%, rgba(148, 163, 184, 0.16), transparent 50%)',
        }}
      />

      <div className="relative flex flex-col items-center">
        <p className="mb-6 font-mono text-[11px] font-medium tracking-[0.14em] text-[#3D434D] uppercase">
          AHMED YASIN RAMZAN · SYSTEMS ENGINE
        </p>

        {/* 3 Liquid-Glass Nodes + Hairline SVG Wires */}
        <div className="flex items-center">
          {LOADER_NODES.map((node, index) => {
            const stepNum = index + 1;
            const isActive = activeStep >= stepNum;
            const isCurrent = activeStep === stepNum;
            const wireLit = activeStep > stepNum;

            return (
              <div key={node.id} className="flex items-center">
                <div
                  className={`flex items-center gap-2 rounded-2xl px-3.5 py-2.5 font-mono text-[11px] tracking-[0.06em] transition-[transform,opacity,border-color,background-color] duration-200 sm:px-5 sm:py-3 sm:text-xs ${
                    isActive
                      ? 'glass-panel-strong scale-100 text-[#0F1115]'
                      : 'border border-black/10 bg-white/45 text-[#3D434D]/60 scale-[0.98]'
                  }`}
                  style={
                    isCurrent
                      ? {
                          borderColor: 'rgba(230, 72, 46, 0.55)',
                          boxShadow:
                            'inset 0 1px 0 rgba(255,255,255,0.95), 0 0 0 1px rgba(230,72,46,0.22), 0 10px 28px rgba(230,72,46,0.12)',
                        }
                      : undefined
                  }
                >
                  <span
                    className={`font-semibold swiss-tabular ${
                      isActive ? 'text-[#E6482E]' : 'text-[#3D434D]/50'
                    }`}
                  >
                    {node.id}
                  </span>
                  <span className="font-semibold">{node.label}</span>
                </div>

                {index < LOADER_NODES.length - 1 && (
                  <div className="relative mx-1.5 h-4 w-7 overflow-hidden sm:mx-2 sm:w-12">
                    <svg
                      viewBox="0 0 48 16"
                      className="h-full w-full"
                      fill="none"
                    >
                      <line
                        x1="0"
                        y1="8"
                        x2="48"
                        y2="8"
                        stroke="rgba(15, 17, 21, 0.16)"
                        strokeWidth="1.2"
                      />
                      <line
                        x1="0"
                        y1="8"
                        x2="48"
                        y2="8"
                        stroke="#E6482E"
                        strokeWidth="1.6"
                        strokeDasharray="48"
                        strokeDashoffset={wireLit ? 0 : 48}
                        style={{
                          transition: 'stroke-dashoffset 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
