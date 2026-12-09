// Vercel Serverless Function stub for POST /api/contact
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  if (body.website) {
    // Honeypot filled — silently accept
    return res.status(200).json({ ok: true });
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const message = String(body.message || '').trim();

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return res.status(400).json({ ok: false, error: 'Invalid contact payload' });
  }

  // Forward to webhook if configured in Vercel env
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          role: String(body.role || '').trim(),
          company: String(body.company || '').trim(),
          message,
          submittedAt: new Date().toISOString(),
        }),
      });
    } catch {
      return res.status(502).json({ ok: false, error: 'Upstream webhook error' });
    }
  }

  return res.status(200).json({ ok: true, message: 'Received' });
}
