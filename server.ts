import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Fixed destination company email — never accepted from client requests.
const COMPANY_EMAIL = (process.env.COMPANY_EMAIL || 'johnewell@dfwurethane.com').trim();
const COMPANY_NAME = 'DFW Urethane';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 1000) {
    for (const [key, entry] of rateBuckets.entries()) {
      if (entry.resetAt <= now) {
        rateBuckets.delete(key);
      }
    }
  }

  const current = rateBuckets.get(clientKey);
  if (!current || current.resetAt <= now) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  current.count += 1;
  return true;
}

function cleanSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\u0000-\u001F\u007F]+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 180;
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT) || 587;
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure = secureEnv === 'true' || port === 465;
  const from = (process.env.SMTP_FROM || user || '').trim();

  if (!host || !user || !pass || !from || !isValidEmail(COMPANY_EMAIL)) {
    return null;
  }

  return { host, port, secure, user, pass, from };
}

interface InspectionPayload {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  roofType: string;
  approxSqFt: string;
  serviceNeeded: string;
  notes: string;
  website: string;
}

function parseAndValidate(body: unknown): {
  data?: InspectionPayload;
  errors?: Record<string, string>;
} {
  if (!body || typeof body !== 'object') {
    return { errors: { form: 'Invalid request payload.' } };
  }

  const raw = body as Record<string, unknown>;
  const data: InspectionPayload = {
    fullName: cleanSingleLine(raw.fullName, 120),
    company: cleanSingleLine(raw.company, 160),
    email: cleanSingleLine(raw.email, 180),
    phone: cleanSingleLine(raw.phone, 40),
    location: cleanSingleLine(raw.location, 160),
    roofType: cleanSingleLine(raw.roofType, 100) || 'Not specified',
    approxSqFt: cleanSingleLine(raw.approxSqFt, 100) || 'Not specified',
    serviceNeeded: cleanSingleLine(raw.serviceNeeded, 120) || 'General Roof Evaluation',
    notes: cleanMultiLine(raw.notes, 2000),
    website: cleanSingleLine(raw.website, 200),
  };

  const errors: Record<string, string> = {};
  if (!data.fullName) {
    errors.fullName = 'Please enter your name.';
  }
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid work email address.';
  }
  const phoneDigits = data.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!data.location) {
    errors.location = 'Please provide the facility city and state.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return { data };
}

function buildEmailContent(data: InspectionPayload) {
  const subjectLabel = data.company || data.fullName;
  const subject = `Roof Inspection Request — ${subjectLabel} (${data.location})`;

  const text = [
    `New Roof Inspection Request — ${COMPANY_NAME}`,
    '================================================',
    `Name:              ${data.fullName}`,
    `Company / Facility:${data.company ? ` ${data.company}` : ' N/A'}`,
    `Work Email:        ${data.email}`,
    `Phone Number:      ${data.phone}`,
    `Facility Location: ${data.location}`,
    `Existing Roof:     ${data.roofType}`,
    `Approx. Area:      ${data.approxSqFt}`,
    `Primary Interest:  ${data.serviceNeeded}`,
    '',
    'Notes / Timeline:',
    data.notes || 'None provided.',
  ].join('\n');

  const rows: Array<[string, string]> = [
    ['Full Name', data.fullName],
    ['Company / Facility', data.company || 'N/A'],
    ['Work Email', data.email],
    ['Phone Number', data.phone],
    ['Facility Location', data.location],
    ['Existing Roof Type', data.roofType],
    ['Approx. Roof Area', data.approxSqFt],
    ['Primary Interest', data.serviceNeeded],
  ];

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-size:13px;color:#525252;width:36%;font-weight:600;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-size:14px;color:#0a0a0a;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;background:#f4f6f3;padding:24px;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d4d4d4;border-radius:4px;overflow:hidden;">
        <div style="background:#0a0a0a;padding:20px 24px;border-bottom:3px solid #659240;">
          <p style="margin:0;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#8cc152;font-weight:700;">${escapeHtml(COMPANY_NAME)} Website</p>
          <h1 style="margin:6px 0 0;font-size:20px;color:#ffffff;font-weight:700;">New Roof Inspection Request</h1>
        </div>
        <div style="padding:20px 24px;">
          <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;">
            ${rowsHtml}
          </table>
          <div style="margin-top:18px;padding:14px 16px;background:#f4f6f3;border-left:3px solid #3e6b24;">
            <p style="margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:#3e6b24;font-weight:700;">Notes / Project Timeline</p>
            <p style="margin:0;font-size:14px;line-height:1.55;color:#171717;white-space:pre-line;">${escapeHtml(data.notes || 'None provided.')}</p>
          </div>
          <p style="margin:18px 0 0;font-size:12px;color:#737373;">
            Replying directly to this email responds to ${escapeHtml(data.fullName)} (${escapeHtml(data.email)}).
          </p>
        </div>
      </div>
    </div>
  `;

  return { subject, text, html };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/inspection-request', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        configured: true,
        error: 'Too many requests submitted from this connection. Please wait a few minutes or call us directly.',
      });
      return;
    }

    const { data, errors } = parseAndValidate(req.body);
    if (errors || !data) {
      res.status(400).json({
        ok: false,
        errors: errors || { form: 'Please check the required fields and try again.' },
      });
      return;
    }

    // Silent honeypot drop for automated form spam
    if (data.website) {
      res.status(200).json({ ok: true, sent: true });
      return;
    }

    const smtp = getSmtpConfig();
    if (!smtp) {
      console.warn('[inspection-request] Email transport not configured (missing SMTP_HOST/SMTP_USER/SMTP_PASS).');
      res.status(503).json({
        ok: false,
        configured: false,
        error: `Automated email delivery is not configured on this server yet. Please send your request directly to ${COMPANY_EMAIL} or call our office.`,
      });
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: smtp.secure,
        auth: {
          user: smtp.user,
          pass: smtp.pass,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
      });

      const { subject, text, html } = buildEmailContent(data);

      await transporter.sendMail({
        from: { name: `${COMPANY_NAME} Website`, address: smtp.from },
        to: COMPANY_EMAIL,
        replyTo: { name: data.fullName, address: data.email },
        subject,
        text,
        html,
      });

      res.status(200).json({ ok: true, sent: true });
    } catch (err) {
      const errCode =
        err && typeof err === 'object' && 'code' in err ? String((err as { code?: unknown }).code) : 'SEND_FAILED';
      console.error(`[inspection-request] Failed to send email (${errCode}).`);
      res.status(502).json({
        ok: false,
        configured: true,
        error: `We could not deliver your request automatically right now. Please send it directly to ${COMPANY_EMAIL} or call us directly.`,
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtml = path.join(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get(/^(?!\/api\/).*/, (_req: Request, res: Response) => {
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`${COMPANY_NAME} server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
