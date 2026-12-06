import { useCallback, useEffect, useRef, useState } from 'react';
import { BackgroundSection } from './components/BackgroundSection';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { ContactSection } from './components/ContactSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowIOperateSection } from './components/HowIOperateSection';
import { ScrollWorkflowSpine } from './components/ScrollWorkflowSpine';
import { StackSection } from './components/StackSection';
import { SystemsSection } from './components/SystemsSection';
import { Toast, type ToastMessage } from './components/Toast';
import { WorkflowLoader } from './components/WorkflowLoader';
import {
  PROFILE,
  type CaseStudy,
  type SystemCategory,
} from './data/portfolioData';
import { copyTextToClipboard } from './lib/clipboard';
import { handleCvDownload } from './lib/cvDownload';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<SystemCategory>('All');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(
    null
  );
  const [emailCopied, setEmailCopied] = useState(false);
  const [cvDownloading, setCvDownloading] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [prefilledBottleneck, setPrefilledBottleneck] = useState('');
  const [prefilledCaseStudyId, setPrefilledCaseStudyId] = useState<string | null>(
    null
  );
  const [prefillNonce, setPrefillNonce] = useState(0);

  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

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
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleNavigate = useCallback((href: string) => {
    if (href === '#top' || href === '#hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetId = href.replace(/^#/, '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAuditSimilarSystem = useCallback(
    (study: CaseStudy) => {
      setPrefilledBottleneck(
        `Interested in auditing a workflow similar to ${study.title}.`
      );
      setPrefilledCaseStudyId(study.id);
      setPrefillNonce((n) => n + 1);
      handleNavigate('#contact');
      showToast('Case study context pre-filled in Step 1 of your audit.', 'success');
    },
    [handleNavigate, showToast]
  );

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyTextToClipboard(PROFILE.email);
    if (ok) {
      setEmailCopied(true);
      showToast(`Email copied: ${PROFILE.email}`, 'success');
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setEmailCopied(false);
      }, 2200);
    } else {
      showToast(`Copy failed — email: ${PROFILE.email}`, 'info');
    }
  }, [showToast]);

  const handleDownloadCvClick = useCallback(async () => {
    setCvDownloading(true);
    try {
      const result = await handleCvDownload();
      showToast(
        result.message,
        result.status === 'downloaded' ? 'success' : 'info'
      );
    } finally {
      setCvDownloading(false);
    }
  }, [showToast]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F5F4F0] text-[#0E1014]">
      {/* 1.2s Once-Per-Session Workflow-Completion Loader */}
      <WorkflowLoader />

      {/* Polarity-Adaptive Live Scroll-Synced 6-Node Desktop Workflow Spine */}
      <ScrollWorkflowSpine onNavigate={handleNavigate} />

      {/* Content wrapper with left clearance on xl so Workflow Spine never overlaps copy/cards */}
      <div className="relative z-10 xl:pl-32 2xl:pl-0">
        <Header onNavigate={handleNavigate} />

        <main>
          {/* Chapter 01 — Warm Architectural Paper Hero + Simplified Visual Triage */}
          <HeroSection
            onNavigate={handleNavigate}
            onCopyEmail={handleCopyEmail}
            emailCopied={emailCopied}
          />

          {/* Note: BottleneckSearchBar.tsx is preserved modularly for future re-installation */}

          {/* Chapter 02 — Business-First Analysis Interactive Toggle */}
          <HowIOperateSection />

          {/* Chapter 03 — Monumental Dark Ink Systems Showcase */}
          <SystemsSection
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onSelectCaseStudy={setSelectedCaseStudy}
            onAuditSimilar={handleAuditSimilarSystem}
          />

          {/* Chapter 04 — Interactive Animated Beam Hub Toolkit */}
          <StackSection />

          {/* Chapter 05 — Streamlined 4-Role Editorial Experience Timeline */}
          <BackgroundSection />
        </main>

        {/* Chapter 06 — Warm Paper + Dark Ink Guided 2-Step Free Process Audit */}
        <ContactSection
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onDownloadCv={handleDownloadCvClick}
          cvDownloading={cvDownloading}
          onNotify={(msg) => showToast(msg, 'success')}
          prefilledBottleneck={prefilledBottleneck}
          prefilledCaseStudyId={prefilledCaseStudyId}
          prefillNonce={prefillNonce}
        />
      </div>

      {/* Full-Bleed Dual-Polarity Case Study Monograph Modal */}
      <CaseStudyDrawer
        caseStudy={selectedCaseStudy}
        onSelectCaseStudy={setSelectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onAuditSimilar={handleAuditSimilarSystem}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
