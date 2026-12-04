import { PROFILE } from '../data/portfolioData';

export interface CvDownloadResult {
  status: 'downloaded' | 'pending';
  message: string;
}

/**
 * Checks whether `/Ahmed_Yasin_CV_Professional.pdf` is actually served as `application/pdf`
 * before triggering a download, preventing Vite's SPA fallback `index.html` from downloading
 * as a broken PDF before the file is uploaded.
 */
export async function handleCvDownload(): Promise<CvDownloadResult> {
  try {
    const response = await fetch(PROFILE.cvPath, { method: 'HEAD' });
    const contentType = (response.headers.get('content-type') || '').toLowerCase();

    if (response.ok && contentType.includes('application/pdf')) {
      const link = document.createElement('a');
      link.href = PROFILE.cvPath;
      link.download = PROFILE.cvFileName;
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      return {
        status: 'downloaded',
        message: `Downloading ${PROFILE.cvFileName}`,
      };
    }

    return {
      status: 'pending',
      message: `CV PDF (${PROFILE.cvFileName}) is not uploaded yet—email ${PROFILE.email} directly for a copy.`,
    };
  } catch {
    return {
      status: 'pending',
      message: `CV PDF (${PROFILE.cvFileName}) is not available yet—email ${PROFILE.email} directly for a copy.`,
    };
  }
}
