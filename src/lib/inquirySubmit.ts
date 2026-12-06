import { PROFILE } from '../data/portfolioData';

export interface InquiryPayload {
  name: string;
  email: string;
  bottleneck: string;
}

export interface InquirySubmissionResult {
  mode: 'webhook' | 'mailto';
  ok: boolean;
  formattedSummary: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEBHOOK_TIMEOUT_MS = 10_000;

/**
 * Isolated submission handler for the Contact inquiry form.
 *
 * To switch from `mailto:` to a live n8n webhook without refactoring UI:
 * Set `VITE_INQUIRY_WEBHOOK_URL` in your deployment environment.
 */
const N8N_WEBHOOK_URL: string =
  (import.meta.env.VITE_INQUIRY_WEBHOOK_URL as string | undefined)?.trim() || '';

export function isWebhookConfigured(): boolean {
  return N8N_WEBHOOK_URL.length > 0;
}

export function sanitizeInquiryPayload(payload: InquiryPayload): InquiryPayload {
  return {
    name: payload.name.trim(),
    email: payload.email.trim(),
    bottleneck: payload.bottleneck.trim(),
  };
}

export function validateInquiryPayload(payload: InquiryPayload): string | null {
  const clean = sanitizeInquiryPayload(payload);
  if (!clean.bottleneck) {
    return 'Please select at least one focus area or describe your workflow first.';
  }
  if (!clean.name || !clean.email) {
    return 'Please enter your name and work email so I can send your audit.';
  }
  if (!EMAIL_PATTERN.test(clean.email)) {
    return 'Please enter a valid work email address.';
  }
  return null;
}

export function formatInquirySummary(payload: InquiryPayload): string {
  const clean = sanitizeInquiryPayload(payload);
  return [
    `Name: ${clean.name}`,
    `Reply Email: ${clean.email}`,
    '',
    'Process / Bottleneck:',
    clean.bottleneck,
  ].join('\n');
}

export function buildMailtoHref(payload: InquiryPayload): string {
  const clean = sanitizeInquiryPayload(payload);
  const formattedSummary = formatInquirySummary(clean);
  const subject = encodeURIComponent(
    `Process & Automation Inquiry from ${clean.name}`
  );
  const body = encodeURIComponent(formattedSummary);
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
}

export function openMailtoDraft(payload: InquiryPayload): InquirySubmissionResult {
  const clean = sanitizeInquiryPayload(payload);
  const formattedSummary = formatInquirySummary(clean);
  const mailtoHref = buildMailtoHref(clean);

  // Trigger mailto via temporary anchor element (iframe-safe, avoids window.open)
  if (typeof document !== 'undefined') {
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return {
    mode: 'mailto',
    ok: true,
    formattedSummary,
    message: `Your mail app should open a pre-filled draft to ${PROFILE.email}. Nothing has been sent yet—send the email from your mail app, or copy the brief below to paste into webmail.`,
  };
}

export async function submitInquiry(
  payload: InquiryPayload
): Promise<InquirySubmissionResult> {
  const validationError = validateInquiryPayload(payload);
  if (validationError) {
    throw new Error(validationError);
  }

  const cleanPayload = sanitizeInquiryPayload(payload);
  const formattedSummary = formatInquirySummary(cleanPayload);

  if (N8N_WEBHOOK_URL) {
    const controller = new AbortController();
    const timeoutId = globalThis.setTimeout(
      () => controller.abort(),
      WEBHOOK_TIMEOUT_MS
    );

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          ...cleanPayload,
          source: 'portfolio-contact-form',
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Webhook responded with status ${response.status}`);
      }

      return {
        mode: 'webhook',
        ok: true,
        formattedSummary,
        message: 'Inquiry sent. I will review your bottleneck and reply shortly.',
      };
    } finally {
      globalThis.clearTimeout(timeoutId);
    }
  }

  return openMailtoDraft(cleanPayload);
}
