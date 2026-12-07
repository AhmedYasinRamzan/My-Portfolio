import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { AtlasChrome } from './components/AtlasChrome';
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
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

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
      const el = document.getElementById(`project-${projectId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleToggleProject = useCallback((projectId: string) => {
    setExpandedProjectId((prev) => (prev === projectId ? null : projectId));
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#121211] text-[#EEE8E8]">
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
        <ContactFormSection onNotify={(msg) => showToast(msg, 'success')} />
      </main>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
