import nodemailer from 'nodemailer';

export interface EmailAttachment {
  filename: string;
  content: Buffer;
  contentType?: string;
}

export interface UserAckOptions {
  to: string;
  name: string;
  subject: string;
  message: string;
}

export interface SubmissionEmailOptions {
  subject: string;
  heading: string;
  referenceNumber: string;
  fields: Array<{ label: string; value: string }>;
  attachments?: EmailAttachment[];
  userAck?: UserAckOptions;
}

const DEFAULT_RECIPIENTS = ['advaitmishra129@gmail.com', 'akmpublicservice@gmail.com'];

function getRecipients(): string[] {
  const raw = process.env.EMAIL_RECIPIENTS;
  if (!raw) return DEFAULT_RECIPIENTS;
  const list = raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return list.length > 0 ? list : DEFAULT_RECIPIENTS;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function sendSubmissionEmail(opts: SubmissionEmailOptions): Promise<{
  sent: boolean;
  reason?: string;
}> {
  const user = process.env.SMTP_USER || 'carezensolve@gmail.com';
  const pass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');

  if (!pass) {
    console.error('SMTP_PASS is missing or empty in environment variables.');
    return { sent: false, reason: 'SMTP_PASS not configured' };
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user,
      pass,
    },
  });

  const rowsHtml = opts.fields
    .map(
      (f) => `
        <tr>
          <td style="padding:8px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;color:#10243a;width:190px;vertical-align:top;">${escapeHtml(
            f.label
          )}</td>
          <td style="padding:8px 12px;border:1px solid #e2e8f0;color:#17212b;white-space:pre-wrap;">${escapeHtml(
            f.value || '—'
          )}</td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:680px;margin:0 auto;color:#17212b;">
      <div style="background:#10243a;color:#ffffff;padding:16px 20px;">
        <div style="font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#7dd3fc;">ADVAIT International Research &amp; Institute</div>
        <h2 style="margin:6px 0 0;font-size:18px;">${escapeHtml(opts.heading)}</h2>
      </div>
      <div style="padding:18px 20px;border:1px solid #e2e8f0;border-top:none;">
        <p style="margin:0 0 14px;font-size:13px;color:#475569;">
          Reference Number: <strong style="color:#10243a;">${escapeHtml(opts.referenceNumber)}</strong>
        </p>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          ${rowsHtml}
        </table>
      </div>
    </div>
  `;

  const text = [
    `ADVAIT International Research & Institute — ${opts.heading}`,
    `Reference Number: ${opts.referenceNumber}`,
    '',
    ...opts.fields.map((f) => `${f.label}: ${f.value || '—'}`),
  ].join('\n');

  try {
    await transporter.sendMail({
      from: `"ADVAIT Website" <${user}>`,
      to: getRecipients().join(', '),
      subject: opts.subject,
      text,
      html,
      attachments: opts.attachments?.map((a) => ({
        filename: a.filename,
        content: a.content,
        contentType: a.contentType,
      })),
    });

    if (opts.userAck && opts.userAck.to && opts.userAck.to.includes('@')) {
      const ackHtml = `
        <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#17212b;">
          <div style="background:#10243a;color:#ffffff;padding:16px 20px;">
            <div style="font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#7dd3fc;">ADVAIT International Research &amp; Institute</div>
            <h2 style="margin:6px 0 0;font-size:18px;">Thank You for Reaching Out</h2>
          </div>
          <div style="padding:20px;border:1px solid #e2e8f0;border-top:none;font-size:14px;line-height:1.6;">
            <p style="margin:0 0 12px;">Dear ${escapeHtml(opts.userAck.name)},</p>
            <p style="margin:0 0 14px;">${escapeHtml(opts.userAck.message)}</p>
            <div style="padding:12px 14px;background:#f4f6f8;border:1px solid #e2e8f0;border-radius:4px;margin:0 0 16px;">
              <span style="font-size:12px;color:#64748b;">Reference Number</span><br/>
              <strong style="font-size:15px;color:#10243a;">${escapeHtml(opts.referenceNumber)}</strong>
            </div>
            <p style="margin:0 0 6px;font-size:12px;color:#64748b;">
              Regards,<br/>
              <strong>ADVAIT International Research &amp; Institute</strong><br/>
              37, Ground Floor, Rajnagar Road, Laheriya Ganj, Madhubani, Bihar – 847211<br/>
              Phone: +91 6306715082 | Email: advaitinternationalofi@gmail.com
            </p>
          </div>
        </div>
      `;

      const ackText = [
        `Dear ${opts.userAck.name},`,
        '',
        opts.userAck.message,
        '',
        `Reference Number: ${opts.referenceNumber}`,
        '',
        'Regards,',
        'ADVAIT International Research & Institute',
        'Phone: +91 6306715082 | Email: advaitinternationalofi@gmail.com',
      ].join('\n');

      await transporter.sendMail({
        from: `"ADVAIT International Research & Institute" <${user}>`,
        to: opts.userAck.to,
        subject: opts.userAck.subject,
        text: ackText,
        html: ackHtml,
      });
    }

    return { sent: true };
  } catch (err) {
    console.error('Email send error:', err);
    return { sent: false, reason: 'SMTP delivery failed' };
  }
}
