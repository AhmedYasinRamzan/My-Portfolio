import { useCallback, useEffect, useRef, useState } from 'react';
import { CanvasHero } from './components/CanvasHero';
import { CanvasNavbar } from './components/CanvasNavbar';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { CircuitConnector } from './components/CircuitConnector';
import { EditorialSystemsSection } from './components/EditorialSystemsSection';
import { EngageTerminalSection } from './components/EngageTerminalSection';
import { ProtocolSection } from './components/ProtocolSection';
import { ScrollDiagnosticEngine } from './components/ScrollDiagnosticEngine';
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
        `Interested in reviewing a workflow similar to ${study.title}.`
      );
      setPrefilledCaseStudyId(study.id);
      setPrefillNonce((n) => n + 1);
      handleNavigate('#contact');
      showToast('Case study context pre-filled in your review request.', 'success');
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
    <div className="canvas-dot-grid relative min-h-screen overflow-x-clip text-[#F3F2EE]">
      <CanvasNavbar onNavigate={handleNavigate} />

      <main>
        {/* NODE 00 — Full-Viewport Editorial Hero */}
        <CanvasHero
          onNavigate={handleNavigate}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
        />

        <CircuitConnector
          fromNode="00"
          toNode="01"
          signalLabel="AUDIT BEFORE BUILDING"
        />

        {/* NODE 01 — Apple-Style Scroll-Pinned 3-Way Diagnostic Engine */}
        <ScrollDiagnosticEngine />

        <CircuitConnector
          fromNode="01"
          toNode="02"
          signalLabel="VERIFIED PRODUCTION PROOF"
        />

        {/* NODE 02 — Duo-Studio Style Editorial Systems Showcase */}
        <EditorialSystemsSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onSelectCaseStudy={setSelectedCaseStudy}
        />

        <CircuitConnector
          fromNode="02"
          toNode="03"
          signalLabel="PROTOCOL & CLIENT OWNERSHIP"
        />

        {/* NODE 03 — Working Protocol & Track Record */}
        <ProtocolSection />

        <CircuitConnector
          fromNode="03"
          toNode="04"
          signalLabel="WORKFLOW COMPLETE"
          isFinal
        />

        {/* NODE 04 — Terminal Engage & 2-Step Review Builder */}
        <EngageTerminalSection
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onDownloadCv={handleDownloadCvClick}
          cvDownloading={cvDownloading}
          onNotify={(msg) => showToast(msg, 'success')}
          prefilledBottleneck={prefilledBottleneck}
          prefilledCaseStudyId={prefilledCaseStudyId}
          prefillNonce={prefillNonce}
        />
      </main>

      {/* Dark Monograph Case Study Modal */}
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
