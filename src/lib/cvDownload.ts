import { PROFILE } from '../data/portfolioContent';

export interface CvDownloadResult {
  status: 'downloaded' | 'pending';
  message: string;
}

function triggerDirectDownload(path: string, fileName: string): void {
  const link = document.createElement('a');
  link.href = path;
  link.download = fileName;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Triggers the CV PDF download.
 *
 * Uses a lightweight HEAD check only to guard against an explicit 200 OK HTML
 * SPA fallback when a file is missing on a static host. If HEAD is blocked,
 * unsupported, or errors out, falls back directly to the valid PDF anchor so a
 * failed HEAD request never blocks a working download link.
 */
export async function handleCvDownload(): Promise<CvDownloadResult> {
  try {
    const response = await fetch(PROFILE.cvPath, { method: 'HEAD' });
    const contentType = (response.headers.get('content-type') || '').toLowerCase();

    if (response.ok && contentType.includes('text/html')) {
      return {
        status: 'pending',
        message: `CV PDF (${PROFILE.cvFileName}) is not available at this URL—email ${PROFILE.email} directly for a copy.`,
      };
    }

    if (response.status === 404) {
      return {
        status: 'pending',
        message: `CV PDF (${PROFILE.cvFileName}) was not found—email ${PROFILE.email} directly for a copy.`,
      };
    }

    triggerDirectDownload(PROFILE.cvPath, PROFILE.cvFileName);
    return {
      status: 'downloaded',
      message: `Downloading ${PROFILE.cvFileName}`,
    };
  } catch {
    triggerDirectDownload(PROFILE.cvPath, PROFILE.cvFileName);
    return {
      status: 'downloaded',
      message: `Opening ${PROFILE.cvFileName}`,
    };
  }
}
