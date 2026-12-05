import { useCallback, useEffect, useRef, useState } from 'react';
import { BackgroundSection } from './components/BackgroundSection';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { ContactSection } from './components/ContactSection';
import { EditorialCursor } from './components/EditorialCursor';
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

  const handleAuditProcess = useCallback(
    (bottleneckText: string) => {
      setPrefilledBottleneck(bottleneckText);
      setPrefillNonce((n) => n + 1);
      handleNavigate('#contact');
      showToast('Bottleneck pre-filled in your Process Audit form.', 'success');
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
    <div className="relative min-h-screen overflow-x-clip bg-[#F1F3F6] text-[#0F1115]">
      {/* Static Ambient Radial Light Canvas behind Liquid Glass layers (strictly clipped) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full opacity-70"
          style={{
            background:
              'radial-gradient(circle, rgba(226, 232, 240, 0.9) 0%, rgba(226, 232, 240, 0) 70%)',
          }}
        />
        <div
          className="absolute top-[18%] -right-28 h-[560px] w-[560px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(230, 72, 46, 0.11) 0%, rgba(230, 72, 46, 0) 68%)',
          }}
        />
        <div
          className="absolute bottom-[-120px] left-[22%] h-[540px] w-[640px] rounded-full opacity-75"
          style={{
            background:
              'radial-gradient(circle, rgba(203, 213, 225, 0.65) 0%, rgba(203, 213, 225, 0) 72%)',
          }}
        />
      </div>

      {/* Once-per-session ~0.95s n8n-style Workflow Loader */}
      <WorkflowLoader />

      {/* Live Scroll-Synced 6-Node Desktop Workflow Spine + Mobile 2px Progress Wire */}
      <ScrollWorkflowSpine onNavigate={handleNavigate} />

      {/* Subtle Zero-Lag Desktop Editorial Cursor */}
      <EditorialCursor />

      {/* Content wrapper with left clearance on xl so Workflow Spine never overlaps copy/cards */}
      <div className="relative z-10 xl:pl-32 2xl:pl-0">
        <Header onNavigate={handleNavigate} />

        <main>
          <HeroSection
            onNavigate={handleNavigate}
            onCopyEmail={handleCopyEmail}
            emailCopied={emailCopied}
            onOpenCaseStudy={setSelectedCaseStudy}
            onAuditProcess={handleAuditProcess}
          />

          <HowIOperateSection />

          <SystemsSection
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onSelectCaseStudy={setSelectedCaseStudy}
          />

          <StackSection />

          <BackgroundSection />
        </main>

        <ContactSection
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onDownloadCv={handleDownloadCvClick}
          cvDownloading={cvDownloading}
          onNotify={(msg) => showToast(msg, 'success')}
          prefilledBottleneck={prefilledBottleneck}
          prefillNonce={prefillNonce}
        />
      </div>

      <CaseStudyDrawer
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onStartConversation={() => handleNavigate('#contact')}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
