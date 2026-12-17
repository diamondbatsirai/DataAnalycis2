import 'server-only';
import { SITE_URL } from './env';

type Mail = { to: string; subject: string; html: string; replyTo?: string };

/**
 * Sends an email through Resend (https://resend.com) when RESEND_API_KEY is configured.
 * Returns false (and never throws) when email is not configured or sending fails,
 * because the underlying record has already been saved to the database.
 */
export async function sendEmail(mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.NOTIFY_FROM_EMAIL;
  if (!key || !from || !mail.to) return false;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [mail.to],
        subject: mail.subject,
        html: mail.html,
        ...(mail.replyTo ? { reply_to: mail.replyTo } : {}),
      }),
    });
    if (!res.ok) console.error('Email send failed', res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error('Email send error', e);
    return false;
  }
}

export function notifyAdmin(subject: string, rows: Record<string, string | null | undefined>, adminPath: string, replyTo?: string) {
  const to = process.env.ADMIN_NOTIFICATION_EMAIL;
  if (!to) return Promise.resolve(false);
  const table = Object.entries(rows)
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#64748b;vertical-align:top">${escapeHtml(k)}</td><td style="padding:6px 0;color:#101D36">${escapeHtml(String(v)).replace(/\n/g, '<br>')}</td></tr>`,
    )
    .join('');
  return sendEmail({
    to,
    subject,
    replyTo,
    html: `<div style="font-family:Arial,sans-serif;max-width:560px">
      <h2 style="color:#101D36;margin:0 0 12px">${escapeHtml(subject)}</h2>
      <table style="border-collapse:collapse;font-size:14px">${table}</table>
      <p style="margin-top:20px"><a href="${SITE_URL}${adminPath}" style="background:#2563EB;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">Open in admin dashboard</a></p>
    </div>`,
  });
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
