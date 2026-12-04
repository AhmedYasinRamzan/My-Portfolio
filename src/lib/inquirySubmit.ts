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

/**
 * Isolated submission handler for the Contact inquiry form.
 *
 * To switch from `mailto:` to a live n8n webhook later without refactoring any UI:
 * Set `VITE_INQUIRY_WEBHOOK_URL` in your environment (or assign your webhook URL below).
 */
const N8N_WEBHOOK_URL: string =
  (import.meta.env.VITE_INQUIRY_WEBHOOK_URL as string | undefined)?.trim() || '';

export async function submitInquiry(
  payload: InquiryPayload
): Promise<InquirySubmissionResult> {
  const cleanPayload: InquiryPayload = {
    name: payload.name.trim(),
    email: payload.email.trim(),
    bottleneck: payload.bottleneck.trim(),
  };

  const formattedSummary = [
    `Name: ${cleanPayload.name}`,
    `Reply Email: ${cleanPayload.email}`,
    '',
    'Process / Bottleneck:',
    cleanPayload.bottleneck,
  ].join('\n');

  if (N8N_WEBHOOK_URL) {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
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
      message: 'Inquiry received. I will review your bottleneck and reply shortly.',
    };
  }

  const subject = encodeURIComponent(
    `Process & Automation Inquiry from ${cleanPayload.name}`
  );
  const body = encodeURIComponent(formattedSummary);
  const mailtoHref = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

  // Trigger mailto via temporary anchor element (iframe-safe, avoids window.open)
  const link = document.createElement('a');
  link.href = mailtoHref;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return {
    mode: 'mailto',
    ok: true,
    formattedSummary,
    message:
      'Email draft opened in your mail app. You can also copy the brief below if you prefer webmail.',
  };
}
