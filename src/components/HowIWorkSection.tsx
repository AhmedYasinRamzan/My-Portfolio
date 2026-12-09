import { useRef, useState } from 'react';
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { HOW_I_WORK } from '../data/siteContent';
import { CadCornerTicks } from './AtlasChrome';
import {
  AtlasCadReveal,
  AtlasScrollBlurStatement,
} from './AtlasMotionPrimitives';

const STAGE_SHORT_TITLES = [
  'LISTEN & MAP',
  'FIND BOTTLENECK',
  'FIX PROCESS',
  'CHOOSE WORTH',
  'BUILD PILOT',
  'MEASURE & HANDOVER',
] as const;

export function HowIWorkSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [explodeFactor, setExplodeFactor] = useState(prefersReduced ? 1 : 0.28);
  const [stageTilt, setStageTilt] = useState(0);
  const manualOverrideRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (prefersReduced) return;
    const clamped = Math.max(0, Math.min(1, latest));
    // Reversible explosion & subtle axial rotation as user scrubs up or down
    setExplodeFactor(0.28 + clamped * 0.72);
    setStageTilt((clamped - 0.5) * 14);

    if (!manualOverrideRef.current) {
      const idx = Math.min(
        HOW_I_WORK.steps.length - 1,
        Math.max(0, Math.floor(clamped * HOW_I_WORK.steps.length))
      );
      setActiveIndex((prev) => (prev === idx ? prev : idx));
    }
  });

  const handleManualSelect = (idx: number) => {
    setActiveIndex(idx);
    if (
      !prefersReduced &&
      typeof window !== 'undefined' &&
      window.innerWidth >= 1024 &&
      stageRef.current
    ) {
      const rect = stageRef.current.getBoundingClientRect();
      const stageTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, stageRef.current.offsetHeight - window.innerHeight);
      const targetProgress = (idx + 0.15) / HOW_I_WORK.steps.length;
      window.scrollTo({
        top: stageTop + scrollable * targetProgress,
        behavior: 'smooth',
      });
      return;
    }
    manualOverrideRef.current = true;
    window.setTimeout(() => {
      manualOverrideRef.current = false;
    }, 1500);
  };

  const activeStep = HOW_I_WORK.steps[activeIndex] ?? HOW_I_WORK.steps[0];

  return (
    <section
      id="how-i-work"
      className="relative z-20 bg-[#181818]/92 px-4 py-24 sm:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Scroll-Reversible Statement (Atlas #home-intro cadence) */}
        <div className="mx-auto max-w-[960px] py-16 text-center lg:py-28">
          <p className="text-[11px] font-medium tracking-[0.18em] text-[#999999] uppercase">
            How I Work · Understand First, Then Automate
          </p>
          <AtlasScrollBlurStatement
            text={HOW_I_WORK.intro}
            className="mt-6 text-2xl font-medium leading-[1.08] tracking-[-0.03em] text-[#FFFDE0] uppercase sm:text-4xl lg:text-5xl"
          />
        </div>

        {/* Tall Desktop Pinned Scroll Stage (320vh desktop, normal stack on mobile/reduced-motion) */}
        <div
          ref={stageRef}
          className={prefersReduced ? 'relative' : 'relative lg:h-[320vh]'}
        >
          <div
            className={
              prefersReduced
                ? 'py-8'
                : 'py-8 lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-24'
            }
          >
            {/* Atlas-Style Persistent Process Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FFFDE0]/[0.14] pb-5">
              <div className="flex items-center gap-4">
                <span className="text-3xl font-medium tracking-[-0.04em] text-[#FFFDE0] atlas-tabular sm:text-4xl">
                  {activeStep.number}
                </span>
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Process steps">
                  {HOW_I_WORK.steps.map((step, idx) => (
                    <button
                      key={step.number}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Step ${step.number}: ${step.title}`}
                      onClick={() => handleManualSelect(idx)}
                      className={`h-2.5 w-2.5 transition-all cursor-pointer ${
                        idx === activeIndex
                          ? 'bg-[#FFFDE0] scale-110'
                          : idx < activeIndex
                            ? 'bg-[#FFFDE0]/60'
                            : 'bg-[#FFFDE0]/20 hover:bg-[#FFFDE0]/50'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-medium tracking-[0.14em] text-[#999999] uppercase">
                  How I Work
                </span>
              </div>

              <div className="flex items-center gap-6">
                <span className="hidden text-[11px] font-medium tracking-[0.14em] text-[#999999] uppercase md:inline">
                  Stage {activeStep.number} of 06
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {HOW_I_WORK.steps.map((step, idx) => (
                    <span
                      key={step.number}
                      className={`h-[3px] transition-all duration-300 ${
                        idx === activeIndex
                          ? 'w-8 bg-[#FFFDE0]'
                          : idx < activeIndex
                            ? 'w-4 bg-[#FFFDE0]/60'
                            : 'w-4 bg-[#FFFDE0]/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Scroll-Driven Exploded CAD Stage */}
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left: Giant Active Stage Title (quiet 1px hairline) + Interactive 6-Step Index */}
              <div className="lg:col-span-6">
                <div
                  data-viewfinder-target="process"
                  className="border border-[#FFFDE0]/[0.14] bg-[#121211]/85 p-6 sm:p-8"
                >
                  <p className="text-[11px] font-medium tracking-[0.16em] text-[#999999] uppercase atlas-tabular">
                    STAGE {activeStep.number} / 06
                  </p>
                  <h2 className="mt-3 text-3xl font-medium leading-[0.9] tracking-[-0.04em] text-[#FFFDE0] uppercase sm:text-5xl lg:text-[4.1rem]">
                    {STAGE_SHORT_TITLES[activeIndex]}
                  </h2>
                  <h3 className="mt-4 text-base font-medium text-[#EEE8E8] sm:text-lg">
                    {activeStep.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] font-light text-[#C0C0C0] sm:text-base">
                    {activeStep.description}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {HOW_I_WORK.steps.map((step, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => handleManualSelect(idx)}
                        className={`flex items-start gap-3 border px-4 py-3 text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'border-[#FFFDE0] bg-[#212121] text-[#FFFDE0]'
                            : 'border-[#FFFDE0]/[0.12] bg-[#121211]/70 text-[#C0C0C0] hover:border-[#FFFDE0]/40 hover:text-[#EEE8E8]'
                        }`}
                      >
                        <span
                          className={`text-[11px] font-medium atlas-tabular ${
                            isActive ? 'text-[#FFFDE0]' : 'text-[#999999]'
                          }`}
                        >
                          {step.number}
                        </span>
                        <span className="text-xs font-medium leading-snug">
                          {step.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Scroll-Exploding 6-Layer Isometric CAD Wireframe */}
              <div className="cad-frame flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <CadCornerTicks />
                <div className="flex items-center justify-between text-[10px] tracking-[0.14em] text-[#999999] uppercase">
                  <span>SCROLL-DRIVEN EXPLODED VIEW</span>
                  <span className="text-[#FFFDE0] atlas-tabular">
                    LAYER {activeStep.number} ACTIVE
                  </span>
                </div>

                <svg
                  viewBox="0 0 460 360"
                  className="my-4 h-auto w-full overflow-visible"
                  role="img"
                  aria-label="Scroll-driven exploded 6-layer wireframe process diagram"
                >
                  <g transform={`rotate(${prefersReduced ? 0 : stageTilt * 0.22} 230 180)`}>
                    <line
                      x1="230"
                      y1="20"
                      x2="230"
                      y2="340"
                      stroke="#FFFDE0"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                      strokeOpacity="0.45"
                    />

                    {HOW_I_WORK.steps.map((step, idx) => {
                      const offsetFromCenter = (idx - 2.5) * 48 * explodeFactor;
                      const y = 180 + offsetFromCenter;
                      const isActive = idx === activeIndex;
                      const isPassed = idx < activeIndex;
                      const strokeColor = isActive
                        ? '#FFFDE0'
                        : isPassed
                          ? 'rgba(255,253,224,0.6)'
                          : 'rgba(255,253,224,0.22)';

                      return (
                        <g
                          key={step.number}
                          onClick={() => handleManualSelect(idx)}
                          className="cursor-pointer"
                        >
                          <ellipse
                            cx="230"
                            cy={y}
                            rx={isActive ? 132 : 114}
                            ry={isActive ? 24 : 20}
                            fill={
                              isActive
                                ? 'rgba(255,253,224,0.1)'
                                : 'rgba(18,18,17,0.78)'
                            }
                            stroke={strokeColor}
                            strokeWidth={isActive ? '1.8' : '1'}
                          />
                          <ellipse
                            cx="230"
                            cy={y}
                            rx="42"
                            ry="8"
                            fill="none"
                            stroke={isActive ? '#FFFDE0' : strokeColor}
                            strokeWidth="0.9"
                            strokeOpacity={isActive ? '0.9' : '0.45'}
                          />
                          <line
                            x1={isActive ? 362 : 344}
                            y1={y}
                            x2="386"
                            y2={y}
                            stroke={strokeColor}
                            strokeWidth="1"
                          />
                          <text
                            x="392"
                            y={y + 4}
                            fill={isActive ? '#FFFDE0' : '#999999'}
                            fontSize="10"
                            fontWeight={isActive ? '500' : '400'}
                            letterSpacing="0.1em"
                          >
                            {step.number}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                </svg>

                <p className="text-[11px] tracking-[0.12em] text-[#999999] uppercase">
                  Scroll to separate layers or click any disc to inspect
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Questions I Ask Every Client + What You Get (clean 1px hairline boxes) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <AtlasCadReveal index={0}>
            <div className="h-full border border-[#FFFDE0]/[0.14] bg-[#121211]/75 p-6 sm:p-8">
              <p className="text-[11px] font-medium tracking-[0.16em] text-[#999999] uppercase">
                Diagnostic Checklist
              </p>
              <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-[#FFFDE0] uppercase">
                Questions I ask every client
              </h3>
              <ul className="mt-5 divide-y divide-[#FFFDE0]/[0.08]">
                {HOW_I_WORK.clientQuestions.map((question, idx) => (
                  <li
                    key={question}
                    className="flex items-baseline gap-3.5 py-3 text-sm font-light text-[#EEE8E8]"
                  >
                    <span className="text-[11px] text-[#999999] atlas-tabular">
                      0{idx + 1}
                    </span>
                    <span>{question}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AtlasCadReveal>

          <AtlasCadReveal index={1}>
            <div className="h-full border border-[#FFFDE0]/[0.14] bg-[#121211]/75 p-6 sm:p-8">
              <p className="text-[11px] font-medium tracking-[0.16em] text-[#999999] uppercase">
                Deliverables
              </p>
              <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-[#FFFDE0] uppercase">
                What you get
              </h3>
              <ul className="mt-5 divide-y divide-[#FFFDE0]/[0.08]">
                {HOW_I_WORK.deliverables.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3.5 py-3 text-sm font-light text-[#EEE8E8]"
                  >
                    <span className="text-[11px] text-[#FFFDE0] atlas-tabular">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AtlasCadReveal>
        </div>
      </div>
    </section>
  );
}
