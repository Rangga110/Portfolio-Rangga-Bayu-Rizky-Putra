import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { Resend } from 'resend';

dotenv.config();

interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  emailDelivered: boolean;
}

interface AdminHashFile {
  salt: string;
  hash: string;
  createdAt: string;
}

interface RateEntry {
  count: number;
  resetAt: number;
}

const PORT = Number.parseInt(process.env.PORT || '3000', 10) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const INQUIRIES_FILE = resolveInDataDir('inquiries.json');
const ADMIN_FILE = resolveInDataDir('admin.json');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');

// Session signing key from env, or cryptographically strong in-memory fallback
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const TOKEN_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const MAX_INQUIRIES = 500;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const contactRateMap = new Map<string, RateEntry>();
const loginRateMap = new Map<string, RateEntry>();

function resolveInDataDir(filename: string): string {
  const safeBase = path.basename(filename);
  const resolved = path.resolve(DATA_DIR, safeBase);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return resolved;
}

function getClientIp(req: Request): string {
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(
  store: Map<string, RateEntry>,
  key: string,
  limit: number,
  windowMs: number
): boolean {
  const now = Date.now();
  // Occasional cleanup of expired entries
  if (store.size > 500) {
    for (const [k, v] of store.entries()) {
      if (v.resetAt <= now) store.delete(k);
    }
  }
  const existing = store.get(key);
  if (!existing || existing.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= limit) {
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

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJsonAtomic(filePath: string, payload: unknown): Promise<void> {
  await ensureDataDir();
  const tmpPath = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(payload, null, 2), { encoding: 'utf8', mode: 0o600 });
  await fs.rename(tmpPath, filePath);
}

// Simple sequential write queue so concurrent POST/DELETE operations don't clobber JSON file
let writeQueue: Promise<unknown> = Promise.resolve();
function enqueueWrite<T>(task: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(task, task);
  writeQueue = next.catch(() => {});
  return next;
}

function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function hashPassword(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a).digest();
  const digestB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function createSessionToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  const payload = Buffer.from(
    JSON.stringify({ role: 'owner', exp: expiresAt, nonce: crypto.randomBytes(8).toString('hex') })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, providedSig] = parts;
  if (!payload || !providedSig) return false;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBufA = Buffer.from(providedSig, 'utf8');
  const sigBufB = Buffer.from(expectedSig, 'utf8');
  if (sigBufA.length !== sigBufB.length || !crypto.timingSafeEqual(sigBufA, sigBufB)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'owner' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

async function isAdminConfigured(): Promise<boolean> {
  if (getEnvAdminPasscode().length >= 6) return true;
  const stored = await readJsonFile<AdminHashFile | null>(ADMIN_FILE, null);
  return Boolean(stored && stored.salt && stored.hash);
}

async function verifyAdminPassword(candidate: string): Promise<boolean> {
  const envPass = getEnvAdminPasscode();
  if (envPass.length >= 6) {
    return timingSafeStringEqual(candidate, envPass);
  }
  const stored = await readJsonFile<AdminHashFile | null>(ADMIN_FILE, null);
  if (!stored || !stored.salt || !stored.hash) return false;
  const computed = hashPassword(candidate, stored.salt).hash;
  return timingSafeStringEqual(computed, stored.hash);
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Session expired or invalid.' });
    return;
  }
  next();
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

async function sendResendEmail(inquiry: InquiryRecord): Promise<boolean> {
  const apiKey = stripWrappingQuotes(process.env.RESEND_API_KEY || '');
  const receiver = stripWrappingQuotes(process.env.CONTACT_RECEIVER_EMAIL || '');
  if (!apiKey || !receiver || !EMAIL_REGEX.test(receiver)) return false;

  const rawFrom = stripWrappingQuotes(process.env.RESEND_FROM_EMAIL || '');
  const fromAddr = isValidFromAddress(rawFrom) ? rawFrom : 'onboarding@resend.dev';

  const payload = {
    to: receiver,
    replyTo: inquiry.email,
    subject: `[Portfolio] Pesan baru dari ${inquiry.name}`,
    text: `Nama: ${inquiry.name}\nEmail: ${inquiry.email}\nWaktu: ${inquiry.createdAt}\n\nPesan:\n${inquiry.message}`,
  };

  try {
    const resend = new Resend(apiKey);
    const first = await resend.emails.send({ ...payload, from: fromAddr });
    if (!first.error) return true;

    // Retry once with Resend's default sender if a custom unverified sender was rejected
    if (fromAddr !== 'onboarding@resend.dev') {
      const retry = await resend.emails.send({ ...payload, from: 'onboarding@resend.dev' });
      if (!retry.error) return true;
    }

    console.warn('Resend delivery skipped:', first.error.name);
    return false;
  } catch {
    return false;
  }
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  // Lightweight security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  // Public health check for free hosting platforms (Render / Railway / Cloud Run)
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'rangga-portfolio-api',
      timestamp: new Date().toISOString(),
    });
  });

  // Public portfolio summary metadata
  app.get('/api/portfolio', (_req, res) => {
    res.json({
      owner: 'Rangga Bayu Rizky Putra',
      institution: 'Universitas Merdeka Malang (UNMER Malang)',
      nim: '24083000132',
      location: 'Malang, East Java, Indonesia',
      availability: 'Open to Internships & Entry-Level Roles',
      emailConfigured: Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_RECEIVER_EMAIL),
    });
  });

  // Contact form submission (validated, rate-limited, persisted safely + optional email alert)
  app.post('/api/contact', async (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(contactRateMap, ip, 5, 15 * 60 * 1000)) {
      res.status(429).json({
        error: 'Too many messages sent recently. Please wait a few minutes before trying again.',
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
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

    const record: InquiryRecord = {
      id: crypto.randomUUID(),
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
      emailDelivered: false,
    };

    record.emailDelivered = await sendResendEmail(record);

    try {
      await enqueueWrite(async () => {
        const list = await readJsonFile<InquiryRecord[]>(INQUIRIES_FILE, []);
        list.unshift(record);
        const bounded = list.slice(0, MAX_INQUIRIES);
        await writeJsonAtomic(INQUIRIES_FILE, bounded);
      });

      res.status(201).json({
        ok: true,
        id: record.id,
        createdAt: record.createdAt,
        emailDelivered: record.emailDelivered,
      });
    } catch {
      res.status(500).json({ error: 'Could not save your message right now. Please try email directly.' });
    }
  });

  // Admin auth status (returns no secrets)
  app.get('/api/admin/status', async (_req, res) => {
    const envOverride = getEnvAdminPasscode().length >= 6;
    const configured = await isAdminConfigured();
    res.json({
      configured,
      needsSetup: !configured,
      managedByEnv: envOverride,
    });
  });

  // First-run password claim (only allowed when ADMIN_PASSCODE env is unset and no hash saved yet)
  app.post('/api/admin/setup', async (req, res) => {
    if (getEnvAdminPasscode().length >= 6) {
      res.status(409).json({ error: 'Admin password is managed by server environment.' });
      return;
    }

    const ip = getClientIp(req);
    if (!checkRateLimit(loginRateMap, `setup:${ip}`, 5, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many attempts. Please wait and try again.' });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const password = typeof body.password === 'string' ? body.password.trim() : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must be between 8 and 128 characters.' });
      return;
    }

    try {
      const created = await enqueueWrite(async () => {
        const existing = await readJsonFile<AdminHashFile | null>(ADMIN_FILE, null);
        if (existing && existing.hash) return false;
        const { salt, hash } = hashPassword(password);
        await writeJsonAtomic(ADMIN_FILE, {
          salt,
          hash,
          createdAt: new Date().toISOString(),
        } satisfies AdminHashFile);
        return true;
      });

      if (!created) {
        res.status(409).json({ error: 'Owner password is already configured.' });
        return;
      }

      const session = createSessionToken();
      res.status(201).json({ ok: true, token: session.token, expiresAt: session.expiresAt });
    } catch {
      res.status(500).json({ error: 'Unable to complete setup.' });
    }
  });

  // Owner sign-in
  app.post('/api/admin/login', async (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(loginRateMap, ip, 8, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many login attempts. Please wait 15 minutes.' });
      return;
    }

    const configured = await isAdminConfigured();
    if (!configured) {
      res.status(400).json({ error: 'Owner password has not been set up yet.' });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const password = typeof body.password === 'string' ? body.password.trim() : '';
    if (!password) {
      res.status(400).json({ error: 'Password is required.' });
      return;
    }

    const valid = await verifyAdminPassword(password);
    if (!valid) {
      res.status(401).json({ error: 'Incorrect password.' });
      return;
    }

    const session = createSessionToken();
    res.json({ ok: true, token: session.token, expiresAt: session.expiresAt });
  });

  // Protected: list inquiries
  app.get('/api/admin/inquiries', requireAdminAuth, async (_req, res) => {
    const list = await readJsonFile<InquiryRecord[]>(INQUIRIES_FILE, []);
    res.json({ inquiries: list });
  });

  // Protected: delete an inquiry by ID
  app.delete('/api/admin/inquiries/:id', requireAdminAuth, async (req, res) => {
    const id = sanitizeText(req.params.id);
    if (!id || !/^[0-9a-f-]{8,64}$/i.test(id)) {
      res.status(400).json({ error: 'Invalid inquiry ID.' });
      return;
    }

    try {
      const removed = await enqueueWrite(async () => {
        const list = await readJsonFile<InquiryRecord[]>(INQUIRIES_FILE, []);
        const next = list.filter((item) => item.id !== id);
        if (next.length === list.length) return false;
        await writeJsonAtomic(INQUIRIES_FILE, next);
        return true;
      });

      if (!removed) {
        res.status(404).json({ error: 'Inquiry not found.' });
        return;
      }
      res.json({ ok: true });
    } catch {
      res.status(500).json({ error: 'Could not delete inquiry.' });
    }
  });

  // Unknown API routes return JSON 404
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (!IS_PROD) {
    // Dev mode: mount Vite middlewares inside Express so API + SPA share port 3000.
    // Vite 8's default /@vite/client still opens a WebSocket to port 24678 even with hmr/ws disabled,
    // which triggers "WebSocket closed without opened" in iframe previews. Serve a clean WS-free
    // client shim when HMR is disabled while keeping full style injection working.
    const enableHmr = process.env.DISABLE_HMR === 'false';
    if (!enableHmr) {
      app.get('/@vite/client', (_req, res) => {
        res.type('application/javascript').send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  }
  style.textContent = content;
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function injectQuery(url, queryToInject) {
  if (!url.startsWith('.') && !url.startsWith('/')) return url;
  const sep = url.includes('?') ? '&' : '?';
  return url + sep + queryToInject;
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export class ErrorOverlay extends HTMLElement {}
`);
      });
    }
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: enableHmr ? undefined : false,
        ws: enableHmr ? undefined : false,
        watch: enableHmr ? {} : null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production mode: serve built static assets and SPA fallback
    app.use(express.static(DIST_DIR, { maxAge: '1d' }));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT} (${IS_PROD ? 'production' : 'development'})`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
