import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { AtlasChrome, AtlasRadialEmblem } from './components/AtlasChrome';
import { AtlasTopographicCanvas } from './components/AtlasTopographicCanvas';
import { AutomateSection } from './components/AutomateSection';
import { ContactFormSection } from './components/ContactFormSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqSection } from './components/FaqSection';
import { HeroBanner } from './components/HeroBanner';
import { HowIWorkSection } from './components/HowIWorkSection';
import { ProblemsSection } from './components/ProblemsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SiteNavbar } from './components/SiteNavbar';
import { Toast, type ToastMessage } from './components/Toast';
import { PROJECTS, SITE_META } from './data/siteContent';

export default function App() {
  const prefersReduced = useReducedMotion();
  const [preloaderVisible, setPreloaderVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (prefersReduced) {
      setPreloaderVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setPreloaderVisible(false);
    }, 680);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  const showToast = useCallback(
    (text: string, tone: 'success' | 'info' = 'success') => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), text, tone });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3600);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Keep document title & meta description synced with the active project view
  useEffect(() => {
    const activeProject = PROJECTS.find((p) => p.id === expandedProjectId);
    document.title = activeProject
      ? activeProject.metaTitle
      : SITE_META.defaultTitle;

    const metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (metaDesc) {
      metaDesc.content = activeProject
        ? activeProject.metaDescription
        : SITE_META.defaultDescription;
    }
  }, [expandedProjectId]);

  const handleNavigate = useCallback((href: string) => {
    if (href === '#hero' || href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const id = href.replace(/^#/, '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenProject = useCallback((projectId: string) => {
    setExpandedProjectId(projectId);
    window.requestAnimationFrame(() => {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleToggleProject = useCallback((projectId: string) => {
    setExpandedProjectId(projectId);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#121211] text-[#EEE8E8]">
      {/* Brief (<= 850ms) Atlas Split-Curtain Monochrome Preloader (skipped for reduced motion) */}
      <AnimatePresence>
        {preloaderVisible && !prefersReduced && (
          <motion.div
            key="atlas-preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          >
            {/* Left & Right Staggered Curtain Strips */}
            <div className="absolute inset-0 grid grid-cols-2">
              <div className="flex flex-col">
                {[0, 1, 2, 3].map((strip) => (
                  <motion.div
                    key={`l-${strip}`}
                    initial={{ x: '0%' }}
                    exit={{ x: '-101%' }}
                    transition={{
                      duration: 0.2,
                      delay: strip * 0.025,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex-1 bg-[#121211]"
                  />
                ))}
              </div>
              <div className="flex flex-col">
                {[0, 1, 2, 3].map((strip) => (
                  <motion.div
                    key={`r-${strip}`}
                    initial={{ x: '0%' }}
                    exit={{ x: '101%' }}
                    transition={{
                      duration: 0.2,
                      delay: strip * 0.025,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex-1 bg-[#121211]"
                  />
                ))}
              </div>
            </div>

            {/* Centered Rotating Emblem + Progress Hairline */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0.4, rotate: 0 }}
              animate={{ scale: 1, opacity: 1, rotate: 45 }}
              exit={{ scale: 1.08, opacity: 0 }}
              transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col items-center gap-5"
            >
              <AtlasRadialEmblem size={46} className="text-[#FFFDE0]" />
              <div className="h-px w-28 overflow-hidden bg-[#FFFDE0]/15">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full origin-left bg-[#FFFDE0]"
                />
              </div>
              <span className="text-[10px] font-medium tracking-[0.22em] text-[#999999] uppercase">
                {SITE_META.name}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Atlas Topographic Contour & Dynamic Viewfinder Canvas */}
      <AtlasTopographicCanvas />

      {/* Persistent Atlas Hairline Grid & Right-Edge Warm-White Scroll Bar */}
      <AtlasChrome />

      <SiteNavbar onNavigate={handleNavigate} />

      <main>
        {/* 1. Home Hero */}
        <HeroBanner onNavigate={handleNavigate} />

        {/* 2. Problems I Solve */}
        <ProblemsSection onOpenProject={handleOpenProject} />

        {/* 3. How I Work: Understand First, Then Automate */}
        <HowIWorkSection />

        {/* 4. What I Can Automate */}
        <AutomateSection />

        {/* 5. Projects / Case Studies */}
        <ProjectsSection
          expandedProjectId={expandedProjectId}
          onToggleProject={handleToggleProject}
        />

        {/* 6. Experience (Reverse Chronological) */}
        <ExperienceSection />

        {/* 7. About & 8. Skills */}
        <AboutSkillsSection />

        {/* 9. FAQ */}
        <FaqSection />

        {/* 10. Contact */}
        <ContactFormSection
          onNotify={(msg) => showToast(msg, 'success')}
          onNavigate={handleNavigate}
        />
      </main>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
