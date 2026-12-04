import { useCallback, useEffect, useRef, useState } from 'react';
import { BackgroundSection } from './components/BackgroundSection';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { ContactSection } from './components/ContactSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowIOperateSection } from './components/HowIOperateSection';
import { StackSection } from './components/StackSection';
import { SystemsSection } from './components/SystemsSection';
import { Toast, type ToastMessage } from './components/Toast';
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
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetId = href.replace(/^#/, '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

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
    <div className="min-h-screen bg-[#F8F8F6] text-[#111111]">
      <Header onNavigate={handleNavigate} />

      <main>
        <HeroSection
          onNavigate={handleNavigate}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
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
      />

      <CaseStudyDrawer
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onStartConversation={() => handleNavigate('#contact')}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
