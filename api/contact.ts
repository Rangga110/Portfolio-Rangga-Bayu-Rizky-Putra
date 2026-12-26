import crypto from 'node:crypto';
import { Resend } from 'resend';

interface ApiRequest {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface ApiResponse {
  status(code: number): ApiResponse;
  setHeader(name: string, value: string): void;
  json(payload: unknown): void;
}

interface RateEntry {
  count: number;
  resetAt: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const contactRateMap = new Map<string, RateEntry>();

function setSecurityHeaders(res: ApiResponse): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('X-Robots-Tag', 'noindex, noarchive');
}

function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  const raw = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  if (contactRateMap.size > 500) {
    for (const [entryKey, entry] of contactRateMap.entries()) {
      if (entry.resetAt <= now) contactRateMap.delete(entryKey);
    }
  }
  const existing = contactRateMap.get(key);
  if (!existing || existing.resetAt <= now) {
    contactRateMap.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_LIMIT) {
    return false;
  }
  existing.count += 1;
  return true;
}

function sanitizeText(value: unknown, allowNewlines = false): string {
  if (typeof value !== 'string') return '';
  const cleaned = allowNewlines
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : value.replace(/[\u0000-\u001F\u007F]/g, ' ');
  return cleaned.trim();
}

function stripWrappingQuotes(value: string): string {
  return value.trim().replace(/^['"]|['"]$/g, '').trim();
}

function isValidFromAddress(value: string): boolean {
  if (!value) return false;
  const angleMatch = value.match(/<([^<>]+)>/);
  const emailPart = angleMatch ? angleMatch[1].trim() : value;
  return EMAIL_REGEX.test(emailPart);
}

function parseBody(raw: unknown): Record<string, unknown> | null {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>;
  }
  if (typeof raw === 'string') {
    if (raw.length > 32_768) return null;
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
      return null;
    } catch {
      return null;
    }
  }
  return {};
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  setSecurityHeaders(res);

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  // Note: In-memory limit is best-effort per warm serverless instance.
  const ip = getClientIp(req);
  if (!checkRateLimit(ip)) {
    res.status(429).json({
      error: 'Too many messages sent recently. Please wait a few minutes before trying again.',
    });
    return;
  }

  const body = parseBody(req.body);
  if (!body) {
    res.status(400).json({ error: 'Invalid JSON request payload.' });
    return;
  }

  // Silent anti-bot honeypot & instant-submit check
  const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
  const elapsedMs = typeof body.elapsedMs === 'number' ? body.elapsedMs : null;
  if (honeypot.length > 0 || (elapsedMs !== null && elapsedMs < 1500)) {
    res.status(201).json({
      ok: true,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      emailDelivered: false,
    });
    return;
  }

  const name = sanitizeText(body.name);
  const email = sanitizeText(body.email).toLowerCase();
  const message = sanitizeText(body.message, true);

  if (name.length < 2 || name.length > 100) {
    res.status(400).json({ error: 'Please enter a valid name (2–100 characters).' });
    return;
  }
  if (email.length < 5 || email.length > 160 || !EMAIL_REGEX.test(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (message.length < 10 || message.length > 2000) {
    res.status(400).json({ error: 'Please include a message between 10 and 2,000 characters.' });
    return;
  }

  const apiKey = stripWrappingQuotes(process.env.RESEND_API_KEY || '');
  const receiver = stripWrappingQuotes(process.env.CONTACT_RECEIVER_EMAIL || '');
  if (!apiKey || !receiver || !EMAIL_REGEX.test(receiver)) {
    res.status(503).json({
      error:
        'Email delivery is not configured yet. Please send your message directly via the email link below.',
    });
    return;
  }

  const rawFrom = stripWrappingQuotes(process.env.RESEND_FROM_EMAIL || '');
  const fromAddr = isValidFromAddress(rawFrom) ? rawFrom : 'onboarding@resend.dev';

  const safeName = name.replace(/[\r\n]+/g, ' ').trim();
  const safeEmail = email.replace(/[\r\n]+/g, '').trim();
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  const payload = {
    to: receiver,
    replyTo: safeEmail,
    subject: `[Portfolio] Pesan baru dari ${safeName}`,
    text: `Nama: ${safeName}\nEmail: ${safeEmail}\nWaktu: ${createdAt}\n\nPesan:\n${message}`,
  };

  try {
    const resend = new Resend(apiKey);
    const first = await resend.emails.send({ ...payload, from: fromAddr });
    if (!first.error) {
      res.status(201).json({ ok: true, id, createdAt, emailDelivered: true });
      return;
    }

    if (fromAddr !== 'onboarding@resend.dev') {
      const retry = await resend.emails.send({ ...payload, from: 'onboarding@resend.dev' });
      if (!retry.error) {
        res.status(201).json({ ok: true, id, createdAt, emailDelivered: true });
        return;
      }
    }

    console.warn('Resend delivery failed:', first.error.name);
    res.status(503).json({
      error: 'Could not deliver your message right now. Please try the direct email link below.',
    });
  } catch {
    res.status(503).json({
      error: 'Could not deliver your message right now. Please try the direct email link below.',
    });
  }
}
