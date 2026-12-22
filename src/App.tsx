import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, useScroll, useSpring } from 'motion/react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { SiteHeader } from './components/SiteHeader';
import { StackSection } from './components/StackSection';
import { Toast, type ToastMessage } from './components/Toast';
import { UseCasesSection } from './components/UseCasesSection';
import { WorkflowActivitySection } from './components/WorkflowActivitySection';
import {
  FLAGSHIP_PROJECTS,
  SITE_META,
  type FlagshipProject,
  type SectionId,
} from './data/portfolioContent';

const SECTION_ORDER: SectionId[] = [
  'introduction',
  'process',
  'stack',
  'work',
  'use-cases',
  'capabilities',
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
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  const [activeSection, setActiveSection] = useState<SectionId>('introduction');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [contactPrefill, setContactPrefill] = useState('');
  const navLockUntilRef = useRef<number>(0);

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

  // Active section tracker
  useEffect(() => {
    const updateActive = () => {
      if (openProject) return;
      if (performance.now() < navLockUntilRef.current) return;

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

  // Dynamic document title & description when viewing a technical spec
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

  const handleSelectProjectInModal = useCallback((project: FlagshipProject) => {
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
    const id = href.replace(/^#/, '') as SectionId | 'top';
    const targetSection: SectionId = id === 'top' ? 'introduction' : id;
    setActiveSection(targetSection);
    navLockUntilRef.current = performance.now() + 650;

    if (id === 'introduction' || id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleJumpToProject = useCallback((projectId: string) => {
    setSelectedProjectId(projectId);
    setActiveSection('work');
    navLockUntilRef.current = performance.now() + 650;

    const card = document.getElementById(`project-card-${projectId}`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const workEl = document.getElementById('work');
      workEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleDiscussSimilar = useCallback((project: FlagshipProject) => {
    setOpenProject(null);
    savedScrollYRef.current = null;
    triggerElementRef.current = null;
    setContactPrefill(
      `Interested in discussing a system similar to ${project.title} (${project.category}). Our current workflow bottleneck is:`
    );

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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#01010E] text-[#EDEDF8]">
        <SiteHeader
          activeSection={activeSection}
          scrollProgress={smoothProgress}
          onNavigate={handleNavigate}
          onNotify={showToast}
        />

        <main id="main-content">
          <HeroSection onNavigate={handleNavigate} />

          <WorkflowActivitySection />

          <ProcessSection />

          <StackSection onSelectProject={handleJumpToProject} />

          <SelectedWorkSection
            selectedProjectId={selectedProjectId}
            onOpenProject={handleOpenProject}
          />

          <UseCasesSection onOpenProject={handleOpenProject} />

          <CapabilitiesSection
            onSelectProject={handleJumpToProject}
            onNavigate={handleNavigate}
          />

          <ExperienceSection />

          <ContactSection
            prefillText={contactPrefill}
            onClearPrefill={() => setContactPrefill('')}
            onNavigate={handleNavigate}
            onNotify={showToast}
          />
        </main>

        <CaseStudyModal
          project={openProject}
          onClose={handleCloseProject}
          onSelectProject={handleSelectProjectInModal}
          onDiscussSimilar={handleDiscussSimilar}
        />

        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}



