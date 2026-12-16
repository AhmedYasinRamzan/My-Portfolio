import { useCallback, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, CircleDot } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  FLAGSHIP_PROJECTS,
  type FlagshipProject,
} from '../data/portfolioContent';
import { LiquidGlassSurface } from './LiquidGlassSurface';

interface SelectedWorkBentoSectionProps {
  onOpenProject: (
    project: FlagshipProject,
    triggerEl: HTMLButtonElement | null
  ) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const RING_RADIUS = 232;

/**
 * Signed shortest circular delta in [-1, 0, 1, 2] for 4-item drum
 */
function getDrumDelta(index: number, activeIndex: number, total: number): number {
  let delta = index - activeIndex;
  if (delta > total / 2) delta -= total;
  if (delta < -total / 2) delta += total;
  return delta;
}

export function SelectedWorkBentoSection({
  onOpenProject,
}: SelectedWorkBentoSectionProps) {
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const lastWheelTimeRef = useRef(0);

  const total = FLAGSHIP_PROJECTS.length;
  const activeProject = FLAGSHIP_PROJECTS[activeIndex] ?? FLAGSHIP_PROJECTS[0];

  const selectIndex = useCallback((idx: number) => {
    const normalized = ((idx % total) + total) % total;
    setActiveIndex(normalized);
    setIsOpen(true);
  }, [total]);

  const handleStep = useCallback(
    (dir: 1 | -1) => {
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      const next = activeIndex + dir;
      if (next < 0) {
        setIsOpen(false);
        return;
      }
      if (next >= total) {
        setActiveIndex(0);
        return;
      }
      setActiveIndex(next);
    },
    [activeIndex, isOpen, total]
  );

  const handleStageWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      if (!isOpen) return;
      if (Math.abs(e.deltaY) < 18) return;

      const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      // Let page scroll naturally past the last item going down
      if (dir === 1 && activeIndex === total - 1) return;

      const now = performance.now();
      if (now - lastWheelTimeRef.current < 360) {
        e.preventDefault();
        return;
      }

      e.preventDefault();
      lastWheelTimeRef.current = now;

      if (dir === -1 && activeIndex === 0) {
        setIsOpen(false);
      } else {
        setActiveIndex((prev) => Math.max(0, Math.min(total - 1, prev + dir)));
      }
    },
    [activeIndex, isOpen, total]
  );

  const handleStageKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        handleStep(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStep(-1);
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    },
    [handleStep, isOpen]
  );

  return (
    <section
      id="work"
      data-section-id="work"
      className="relative z-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Section Header */}
        <motion.div
          initial={
            prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }
          }
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: EASE }}
          className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10.5px] tracking-[0.12em] text-[#D6D3CB] uppercase">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#F95A1F]"
                aria-hidden="true"
              />
              03 / Flagship Systems
            </span>
            <h2 className="mt-4 text-3xl leading-[1.04] font-semibold tracking-[-0.035em] text-[#F5F3EE] sm:text-4xl lg:text-5xl">
              Four systems built for{' '}
              <span className="font-editorial-italic text-[1.08em] text-[#F95A1F]">
                real operations.
              </span>
            </h2>
          </div>

          <p className="text-base leading-[1.68] text-[#B4BAC6] lg:col-span-5">
            Select any system on the wheel to unwrap the 3D carousel, step through
            each build, and open its full architecture.
          </p>
        </motion.div>

        {/* DESKTOP (md+): Exact 21st.dev CrafterUI Two-State Works Wheel (Ring <-> 3D Drum Carousel) */}
        {!prefersReduced && (
          <div
            tabIndex={0}
            onWheel={handleStageWheel}
            onKeyDown={handleStageKeyDown}
            aria-label="Flagship Systems interactive works wheel. Use arrow keys or click a system to inspect."
            className="liquid-glass relative hidden h-[680px] w-full overflow-hidden rounded-[32px] outline-none focus-visible:ring-2 focus-visible:ring-[#F95A1F]/70 md:block"
          >
            {/* Top-Right Pinned Index List (<ol>) — Matches CrafterUI Works Wheel */}
            <div className="absolute top-7 right-7 z-40 flex flex-col items-end gap-3">
              <ol className="flex flex-col items-end gap-1.5">
                {FLAGSHIP_PROJECTS.map((project, idx) => {
                  const isCurrent = isOpen && activeIndex === idx;
                  return (
                    <li key={`index-${project.id}`}>
                      <button
                        type="button"
                        onClick={() => selectIndex(idx)}
                        className={`group flex items-center gap-2.5 rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.06em] transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-white/[0.08] text-[#FFF1E6]'
                            : 'text-[#949AA6] hover:text-[#F5F3EE]'
                        }`}
                      >
                        <span className="tabular-nums-strict opacity-75">
                          {project.index}
                        </span>
                        <span className="font-sans text-xs font-medium tracking-normal">
                          {project.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full transition-all ${
                            isCurrent
                              ? 'scale-110 bg-[#F95A1F] shadow-[0_0_8px_#F95A1F]'
                              : 'bg-white/20 group-hover:bg-white/45'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ol>

              {isOpen && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous system"
                    className="liquid-glass-pill tactile-btn flex h-8 w-8 items-center justify-center rounded-full text-[#D6D3CB] hover:text-[#FFF1E6] cursor-pointer"
                  >
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next system"
                    className="liquid-glass-pill tactile-btn flex h-8 w-8 items-center justify-center rounded-full text-[#D6D3CB] hover:text-[#FFF1E6] cursor-pointer"
                  >
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="liquid-glass-pill tactile-btn inline-flex h-8 items-center gap-1.5 rounded-full px-3 font-mono text-[10px] tracking-[0.1em] text-[#D6D3CB] uppercase hover:text-[#FFF1E6] cursor-pointer"
                  >
                    <CircleDot className="h-3 w-3 text-[#F95A1F]" aria-hidden="true" />
                    <span>Ring</span>
                  </button>
                </div>
              )}
            </div>

            {/* Closed Ring Center Label */}
            <div
              aria-hidden={isOpen}
              style={{
                opacity: isOpen ? 0 : 1,
                transform: isOpen
                  ? 'translate(-50%, -50%) scale(0.9)'
                  : 'translate(-50%, -50%) scale(1)',
                transition:
                  'opacity 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="pointer-events-none absolute top-1/2 left-1/2 z-20 flex flex-col items-center text-center"
            >
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#FF8A3D] uppercase">
                04 Systems
              </span>
              <p className="mt-1.5 text-xl font-semibold tracking-[-0.025em] text-[#F5F3EE]">
                Flagship Systems
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.1em] text-[#949AA6] uppercase">
                Click any card to open
              </p>
            </div>

            {/* Open 3D Drum Left-Side Active Title + Summary (CrafterUI left-[6%] composition) */}
            <div
              aria-hidden={!isOpen}
              style={{
                opacity: isOpen ? 1 : 0,
                transform: isOpen
                  ? 'translateY(-50%) translateX(0px)'
                  : 'translateY(-50%) translateX(-24px)',
                transition:
                  'opacity 360ms cubic-bezier(0.22, 1, 0.36, 1), transform 440ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className={`absolute top-1/2 left-7 z-30 max-w-[240px] lg:left-10 lg:max-w-[270px] ${
                isOpen ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F95A1F]/40 bg-[#F95A1F]/12 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#FF8A3D] tabular-nums-strict">
                {activeProject.index} / {activeProject.proofBadge}
              </span>

              <h3 className="mt-3 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#F5F3EE]">
                {activeProject.title}
              </h3>

              <p className="mt-2.5 text-sm leading-[1.6] text-[#B4BAC6]">
                {activeProject.whatsAutomatedShort}
              </p>

              <button
                type="button"
                tabIndex={isOpen ? 0 : -1}
                onClick={(e) => onOpenProject(activeProject, e.currentTarget)}
                className="ember-pill-cta tactile-btn group mt-5 inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-5 text-xs font-semibold cursor-pointer"
              >
                <span>Inspect architecture</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* 3D Perspective Wheel / Drum Stage */}
            <div
              className="relative h-full w-full"
              style={{
                perspective: '900px',
                perspectiveOrigin: isOpen ? '60% 50%' : '50% 50%',
                transition: 'perspective-origin 520ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <div
                className="relative h-full w-full"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {FLAGSHIP_PROJECTS.map((project, idx) => {
                  const ringAngle = idx * (360 / total);
                  const delta = getDrumDelta(idx, activeIndex, total);
                  const isActive = isOpen && delta === 0;
                  const isAdjacent = isOpen && Math.abs(delta) === 1;
                  const isHovered = hoveredCardId === project.id;

                  let transform: string;
                  let opacity = 1;
                  let zIndex = 20 + idx;

                  if (!isOpen) {
                    // Closed flat 2D circular ring (CrafterUI closed state)
                    transform = `translate(-50%, -50%) rotateZ(${ringAngle}deg) translateY(-${RING_RADIUS}px) rotateZ(${-ringAngle}deg) scale(${
                      isHovered ? 0.56 : 0.50
                    })`;
                    opacity = isHovered ? 1 : 0.92;
                    zIndex = isHovered ? 50 : 20 + idx;
                  } else if (delta === 0) {
                    // Open 3D drum active card flush front (clear of left title column)
                    transform =
                      'translate(-50%, -50%) translateX(132px) rotateX(0deg) translateZ(0px) scale(1)';
                    opacity = 1;
                    zIndex = 100;
                  } else if (delta === 1 || delta === -1) {
                    // Adjacent cards curved onto the vertical drum
                    const tilt = delta * -38;
                    const yOffset = delta * 192;
                    transform = `translate(-50%, -50%) translateX(84px) translateY(${yOffset}px) translateZ(-110px) rotateX(${tilt}deg) scale(0.84)`;
                    opacity = 0.38;
                    zIndex = 98;
                  } else {
                    // Opposite card tucked behind the drum
                    transform =
                      'translate(-50%, -50%) translateX(48px) translateY(0px) translateZ(-220px) rotateX(75deg) scale(0.68)';
                    opacity = 0.08;
                    zIndex = 94;
                  }

                  return (
                    <div
                      key={project.id}
                      onMouseEnter={() => setHoveredCardId(project.id)}
                      onMouseLeave={() => setHoveredCardId(null)}
                      onClick={(e) => {
                        if (!isOpen) {
                          selectIndex(idx);
                        } else if (!isActive) {
                          selectIndex(idx);
                        } else {
                          onOpenProject(
                            project,
                            e.currentTarget.querySelector('button')
                          );
                        }
                      }}
                      style={{
                        transform,
                        opacity,
                        zIndex,
                        transformStyle: 'preserve-3d',
                        transition:
                          'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                      className={`absolute top-1/2 left-1/2 w-[380px] will-change-transform lg:w-[430px] ${
                        isOpen && !isActive && !isAdjacent
                          ? 'pointer-events-none'
                          : 'cursor-pointer'
                      }`}
                    >
                      <LiquidGlassSurface
                        variant={isActive ? 'strong' : 'card'}
                        refract={isActive}
                        interactive={isActive || !isOpen}
                        className={`rounded-[26px] p-6 transition-colors duration-300 ${
                          isActive
                            ? 'border-[#F95A1F]/65 shadow-[0_30px_70px_-14px_rgba(0,0,0,0.82),0_0_40px_rgba(249,90,31,0.18)]'
                            : !isOpen && isHovered
                              ? 'border-[#F95A1F]/55'
                              : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.12em] uppercase tabular-nums-strict">
                          <span
                            className={
                              isActive ? 'text-[#FF8A3D]' : 'text-[#949AA6]'
                            }
                          >
                            System {project.index}
                          </span>
                          <span className="text-[#949AA6]">{project.category}</span>
                        </div>

                        <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-[#F5F3EE]">
                          {project.title}
                        </h3>

                        {!isOpen ? (
                          <p className="mt-2 truncate text-sm text-[#D6D3CB]">
                            {project.whatsAutomatedShort}
                          </p>
                        ) : (
                          <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
                            <div>
                              <p className="font-mono text-[9.5px] tracking-[0.14em] text-[#949AA6] uppercase">
                                What&apos;s Automated
                              </p>
                              <p className="mt-1 text-xs leading-[1.6] text-[#E8E5DE]">
                                {project.whatsAutomated}
                              </p>
                            </div>

                            <div>
                              <p className="font-mono text-[9.5px] tracking-[0.14em] text-[#949AA6] uppercase">
                                The Reason
                              </p>
                              <p className="mt-1 text-xs leading-[1.6] text-[#D6D3CB]">
                                {project.theReason}
                              </p>
                            </div>

                            <div>
                              <p className="font-mono text-[9.5px] tracking-[0.14em] text-[#949AA6] uppercase">
                                Implementation
                              </p>
                              <p className="mt-1 text-xs leading-[1.6] text-[#B4BAC6]">
                                {project.implementation}
                              </p>
                            </div>

                            {isActive && (
                              <div className="flex items-center justify-between pt-2">
                                <span className="font-mono text-[10px] text-[#FF8A3D]">
                                  {project.proofBadge}
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onOpenProject(project, e.currentTarget);
                                  }}
                                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-[#FFF1E6] transition-colors hover:border-[#F95A1F] hover:bg-[#F95A1F]/15 cursor-pointer"
                                >
                                  <span>Open case study</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </LiquidGlassSurface>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* MOBILE (< md) & REDUCED-MOTION CLEAN CARDS */}
        <div
          className={`grid grid-cols-1 gap-4 ${
            prefersReduced ? 'md:grid-cols-2' : 'md:hidden'
          }`}
        >
          {FLAGSHIP_PROJECTS.map((project) => (
            <LiquidGlassSurface
              key={`mobile-${project.id}`}
              variant="card"
              interactive
              className="rounded-[22px] p-5"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] text-[#949AA6] uppercase tabular-nums-strict">
                <span className="text-[#FF8A3D]">System {project.index}</span>
                <span>{project.proofBadge}</span>
              </div>

              <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.02em] text-[#F5F3EE]">
                {project.title}
              </h3>

              <div className="mt-3.5 space-y-3 border-t border-white/10 pt-3.5">
                <div>
                  <p className="font-mono text-[9.5px] tracking-[0.14em] text-[#949AA6] uppercase">
                    What&apos;s Automated
                  </p>
                  <p className="mt-1 text-xs leading-[1.6] text-[#E8E5DE]">
                    {project.whatsAutomated}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[9.5px] tracking-[0.14em] text-[#949AA6] uppercase">
                    The Reason
                  </p>
                  <p className="mt-1 text-xs leading-[1.6] text-[#D6D3CB]">
                    {project.theReason}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[9.5px] tracking-[0.14em] text-[#949AA6] uppercase">
                    Implementation
                  </p>
                  <p className="mt-1 text-xs leading-[1.6] text-[#B4BAC6]">
                    {project.implementation}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => onOpenProject(project, e.currentTarget)}
                  className="ember-pill-cta tactile-btn inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold cursor-pointer"
                >
                  <span>Inspect architecture</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </LiquidGlassSurface>
          ))}
        </div>
      </div>
    </section>
  );
}
