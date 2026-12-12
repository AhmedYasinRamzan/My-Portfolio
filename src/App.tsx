import { useCallback, useEffect, useRef, useState } from 'react';
import { useScroll, useSpring } from 'motion/react';
import { CapabilitiesBentoSection } from './components/CapabilitiesBentoSection';
import { ClosingSplitSection } from './components/ClosingSplitSection';
import { EmberLightStreamCanvas } from './components/EmberLightStreamCanvas';
import { ExperienceTimelineSection } from './components/ExperienceTimelineSection';
import { LiquidGlassFilters } from './components/LiquidGlassFilters';
import { PerspectivePlateSection } from './components/PerspectivePlateSection';
import { ProjectCaseStudyView } from './components/ProjectCaseStudyView';
import { RelayHeroSection } from './components/RelayHeroSection';
import { RelayNavbar } from './components/RelayNavbar';
import { SelectedWorkBentoSection } from './components/SelectedWorkBentoSection';
import { Toast, type ToastMessage } from './components/Toast';
import { ToolsStripSection } from './components/ToolsStripSection';
import { WorkflowPreloader } from './components/WorkflowPreloader';
import {
  FLAGSHIP_PROJECTS,
  SITE_META,
  type FlagshipProject,
  type SectionId,
} from './data/portfolioContent';

const SECTION_ORDER: SectionId[] = [
  'introduction',
  'perspective',
  'capabilities',
  'work',
  'experience',
  'contact',
];

function parseProjectSlugFromHash(hash: string): FlagshipProject | null {
  const match = /^#project\/([a-z0-9-]+)$/i.exec(hash.trim());
  if (!match) return null;
  const slug = match[1].toLowerCase();
  return FLAGSHIP_PROJECTS.find((p) => p.slug === slug) ?? null;
}

export default function App() {
  // Single shared scroll-progress source for ambient light stream & navbar progress
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  const [activeSection, setActiveSection] = useState<SectionId>('introduction');
  const [openProject, setOpenProject] = useState<FlagshipProject | null>(() => {
    if (typeof window === 'undefined') return null;
    return parseProjectSlugFromHash(window.location.hash);
  });

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const savedScrollYRef = useRef<number | null>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const showToast = useCallback(
    (text: string, tone: 'success' | 'info' = 'success') => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), text, tone });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3800);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Track active section cleanly with a single scroll/resize listener
  useEffect(() => {
    const updateActive = () => {
      if (openProject) return;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 96) {
        setActiveSection('contact');
        return;
      }

      const threshold = window.innerHeight * 0.35;
      let current: SectionId = 'introduction';
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [openProject]);

  // Keep document title & meta description synced with active case study
  useEffect(() => {
    document.title = openProject
      ? openProject.metaTitle
      : SITE_META.defaultTitle;

    const metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (metaDesc) {
      metaDesc.content = openProject
        ? openProject.metaDescription
        : SITE_META.defaultDescription;
    }
  }, [openProject]);

  const restoreMainPagePosition = useCallback(() => {
    const savedY = savedScrollYRef.current;
    const triggerEl = triggerElementRef.current;
    savedScrollYRef.current = null;
    triggerElementRef.current = null;

    window.requestAnimationFrame(() => {
      if (savedY !== null) {
        window.scrollTo({ top: savedY, behavior: 'auto' });
      }
      if (triggerEl && document.contains(triggerEl)) {
        triggerEl.focus({ preventScroll: true });
      }
    });
  }, []);

  // Browser Back / Forward support for #project/<slug>
  useEffect(() => {
    const handlePopState = () => {
      const nextProject = parseProjectSlugFromHash(window.location.hash);
      setOpenProject((prev) => {
        if (prev && !nextProject) {
          restoreMainPagePosition();
        }
        return nextProject;
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [restoreMainPagePosition]);

  const handleOpenProject = useCallback(
    (project: FlagshipProject, triggerEl: HTMLButtonElement | null) => {
      if (!openProject) {
        savedScrollYRef.current = window.scrollY;
        triggerElementRef.current = triggerEl;
      }
      setOpenProject(project);

      const targetHash = `#project/${project.slug}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState({ projectSlug: project.slug }, '', targetHash);
      }
    },
    [openProject]
  );

  const handleSelectProjectInView = useCallback((project: FlagshipProject) => {
    setOpenProject(project);
    const targetHash = `#project/${project.slug}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState({ projectSlug: project.slug }, '', targetHash);
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setOpenProject(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }
    restoreMainPagePosition();
  }, [restoreMainPagePosition]);

  const handleNavigate = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    if (id === 'introduction' || id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigateContactFromCaseStudy = useCallback(() => {
    setOpenProject(null);
    savedScrollYRef.current = null;
    triggerElementRef.current = null;
    if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}#contact`
      );
    }
    window.requestAnimationFrame(() => {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#07080A] text-[#F5F3EE]">
      {/* Global SVG Optical Refraction Filter for Liquid Glass */}
      <LiquidGlassFilters />

      {/* Animated 7-Node Workflow Preloader (from uploaded diagram, once per session) */}
      <WorkflowPreloader />

      {/* Continuous Scroll-Coupled Signal Ember + Slate Ambient Light Stream */}
      <EmberLightStreamCanvas scrollProgress={smoothProgress} />

      {/* Floating Liquid Glass Pill Navigation */}
      <RelayNavbar
        scrollProgress={smoothProgress}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main>
        <RelayHeroSection onNavigate={handleNavigate} />

        <ToolsStripSection />

        <PerspectivePlateSection />

        <CapabilitiesBentoSection />

        <SelectedWorkBentoSection onOpenProject={handleOpenProject} />

        <ExperienceTimelineSection />

        <ClosingSplitSection
          onNotify={showToast}
          onNavigate={handleNavigate}
        />
      </main>

      {/* Full-Screen Level 2 Case Study Experience */}
      <ProjectCaseStudyView
        project={openProject}
        onClose={handleCloseProject}
        onSelectProject={handleSelectProjectInView}
        onNavigateContact={handleNavigateContactFromCaseStudy}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
