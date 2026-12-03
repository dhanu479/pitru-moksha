import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type EnquiryStatus =
  | 'Pending Call'
  | 'Coordinator Assigned'
  | 'In Progress'
  | 'Completed';

interface EnquiryRecord {
  id: string;
  customerName: string;
  phone: string;
  requiredService: string;
  tradition: string;
  location: string;
  preferredDateTime?: string;
  notes?: string;
  status: EnquiryStatus;
  createdAt: string;
}

const ALLOWED_STATUSES: readonly EnquiryStatus[] = [
  'Pending Call',
  'Coordinator Assigned',
  'In Progress',
  'Completed',
];

const COOKIE_NAME = 'antima_staff_session';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const SESSION_SECRET =
  process.env.STAFF_SESSION_SECRET && process.env.STAFF_SESSION_SECRET.length >= 16
    ? process.env.STAFF_SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

function cleanEnvValue(value: string | undefined): string {
  if (!value) return '';
  const trimmed = value.trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function getAdminEmail(): string {
  return (cleanEnvValue(process.env.STAFF_ADMIN_EMAIL) || 'dhananjaya.m.r479@gmail.com').toLowerCase();
}

function getEnvPassword(): string {
  return cleanEnvValue(process.env.STAFF_ADMIN_PASSWORD);
}

// One-time first-run claimed scrypt hash (used only when STAFF_ADMIN_PASSWORD env var is unset)
let claimedPasswordHash: { salt: string; hash: string } | null = null;

// Active server-side sessions (sessionId -> { email, expiresAt })
const activeSessions = new Map<string, { email: string; expiresAt: number }>();

// Basic per-IP rate limiting for login attempts
const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_LOGIN_ATTEMPTS = 10;
const RATE_WINDOW_MS = 15 * 60 * 1000;

// Server-side enquiries store (never exposed to unauthenticated callers)
const enquiriesStore: EnquiryRecord[] = [
  {
    id: '#AY-2048',
    customerName: 'Raghavendra Rao',
    phone: '+91 98451 22310',
    requiredService: 'Freezer Box & South Indian Pandith Ji',
    tradition: 'South Indian',
    location: 'Jayanagar 4th Block',
    status: 'Pending Call',
    createdAt: 'Today, 10:15 AM',
  },
  {
    id: '#AY-2047',
    customerName: 'Meenakshi Sharma',
    phone: '+91 97390 44128',
    requiredService: 'Decorated Ambulance & Ghee Wood Cremation',
    tradition: 'North Indian',
    location: 'Whitefield',
    status: 'Coordinator Assigned',
    createdAt: 'Today, 09:40 AM',
  },
  {
    id: '#AY-2046',
    customerName: 'Suresh Kulkarni',
    phone: '+91 99001 87542',
    requiredService: 'Pallakki (ಪಲ್ಲಕ್ಕಿ) & Electric Cremation',
    tradition: 'South Indian',
    location: 'Malleswaram',
    status: 'In Progress',
    createdAt: 'Today, 08:20 AM',
  },
  {
    id: '#AY-2045',
    customerName: 'Ananya Deshpande',
    phone: '+91 98802 31094',
    requiredService: 'Complete Last-Rites Package',
    tradition: 'South Indian',
    location: 'Basavanagudi',
    status: 'In Progress',
    createdAt: 'Today, 06:50 AM',
  },
  {
    id: '#AY-2044',
    customerName: 'Vikramaditya Joshi',
    phone: '+91 96114 50922',
    requiredService: 'North Indian Pandith Ji & Pooja Items',
    tradition: 'North Indian',
    location: 'Indiranagar',
    status: 'Pending Call',
    createdAt: 'Today, 05:30 AM',
  },
  {
    id: '#AY-2043',
    customerName: 'Lakshmi Narayanan',
    phone: '+91 99860 11245',
    requiredService: 'Ambulance & Electric Cremation',
    tradition: 'South Indian',
    location: 'Banashankari 2nd Stage',
    status: 'Completed',
    createdAt: 'Yesterday, 09:15 PM',
  },
];

function hashPasswordScrypt(password: string): { salt: string; hash: string } {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}

function verifyScrypt(password: string, stored: { salt: string; hash: string }): boolean {
  const derived = crypto.scryptSync(password, stored.salt, 64);
  const expected = Buffer.from(stored.hash, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function constantTimeCompareStrings(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const digestB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function isAdminConfigured(): boolean {
  return Boolean(getEnvPassword() || claimedPasswordHash);
}

function verifyAdminCredentials(email: string, password: string): boolean {
  const normalizedEmail = email.trim().toLowerCase();
  if (!constantTimeCompareStrings(normalizedEmail, getAdminEmail())) {
    return false;
  }
  const envPass = getEnvPassword();
  if (envPass) {
    return constantTimeCompareStrings(password, envPass);
  }
  if (claimedPasswordHash) {
    return verifyScrypt(password, claimedPasswordHash);
  }
  return false;
}

function signSessionId(sessionId: string): string {
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(sessionId)
    .digest('base64url');
  return `${sessionId}.${sig}`;
}

function verifySignedToken(token: string): string | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [sessionId, sig] = parts;
  if (!sessionId || !sig) return null;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(sessionId)
    .digest('base64url');
  if (!constantTimeCompareStrings(sig, expectedSig)) return null;
  return sessionId;
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        cookies[key] = decodeURIComponent(val);
      } catch {
        cookies[key] = val;
      }
    }
  }
  return cookies;
}

function createStaffSession(email: string): string {
  const sessionId = crypto.randomBytes(24).toString('base64url');
  activeSessions.set(sessionId, {
    email,
    expiresAt: Date.now() + SESSION_TTL_MS,
  });
  return signSessionId(sessionId);
}

function setSessionCookie(res: Response, signedToken: string): void {
  const maxAgeSeconds = Math.floor(SESSION_TTL_MS / 1000);
  res.setHeader(
    'Set-Cookie',
    `${COOKIE_NAME}=${encodeURIComponent(
      signedToken
    )}; Path=/; Max-Age=${maxAgeSeconds}; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}

function clearSessionCookie(res: Response): void {
  res.setHeader(
    'Set-Cookie',
    `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None; Partitioned`
  );
}

function getAuthenticatedSession(
  req: Request
): { sessionId: string; email: string; viaCookie: boolean } | null {
  const authHeader = req.headers.authorization;
  let token: string | null = null;
  let viaCookie = false;

  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    token = authHeader.slice(7).trim();
  } else {
    const cookies = parseCookies(req.headers.cookie);
    if (cookies[COOKIE_NAME]) {
      token = cookies[COOKIE_NAME];
      viaCookie = true;
    }
  }

  if (!token) return null;
  const sessionId = verifySignedToken(token);
  if (!sessionId) return null;

  const session = activeSessions.get(sessionId);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    activeSessions.delete(sessionId);
    return null;
  }
  return { sessionId, email: session.email, viaCookie };
}

function verifySameOriginOrHeader(req: Request): boolean {
  const xRequestedWith = req.headers['x-requested-with'];
  if (typeof xRequestedWith === 'string' && xRequestedWith.toLowerCase() === 'xmlhttprequest') {
    return true;
  }
  const origin = req.headers.origin;
  if (!origin) return false;
  const expectedHost = (
    (req.headers['x-forwarded-host'] as string | undefined) ||
    req.headers.host ||
    ''
  )
    .split(',')[0]
    .trim()
    .toLowerCase();
  try {
    const originHost = new URL(origin).host.toLowerCase();
    return Boolean(expectedHost) && originHost === expectedHost;
  } catch {
    return false;
  }
}

function requireStaffAuth(req: Request, res: Response, next: NextFunction): void {
  const session = getAuthenticatedSession(req);
  if (!session) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  const isMutation = !['GET', 'HEAD', 'OPTIONS'].includes(req.method.toUpperCase());
  if (session.viaCookie && isMutation && !verifySameOriginOrHeader(req)) {
    res.status(403).json({ error: 'Invalid request origin' });
    return;
  }
  next();
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    return true;
  }
  return entry.count < MAX_LOGIN_ATTEMPTS;
}

function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearFailedAttempts(ip: string): void {
  loginAttempts.delete(ip);
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  // Public API: submit a family service enquiry (no login required)
  app.post('/api/enquiries', (req: Request, res: Response) => {
    const customerName = sanitizeText(req.body?.customerName, 120);
    const phone = sanitizeText(req.body?.phone, 40);
    const requiredService = sanitizeText(req.body?.requiredService, 160) || 'Complete Last-Rites Package';
    const tradition = sanitizeText(req.body?.tradition, 80) || 'South Indian';
    const location = sanitizeText(req.body?.location, 160) || 'Bengaluru';
    const preferredDateTime = sanitizeText(req.body?.preferredDateTime, 80) || undefined;
    const notes = sanitizeText(req.body?.notes, 1000) || undefined;

    if (!customerName || !phone) {
      res.status(400).json({ error: 'Customer name and phone number are required.' });
      return;
    }

    const maxNum = enquiriesStore.reduce((acc, item) => {
      const match = item.id.match(/\d+/);
      const num = match ? parseInt(match[0], 10) : 2048;
      return Math.max(acc, num);
    }, 2048);

    const created: EnquiryRecord = {
      id: `#AY-${maxNum + 1}`,
      customerName,
      phone,
      requiredService,
      tradition,
      location,
      preferredDateTime,
      notes,
      status: 'Pending Call',
      createdAt: 'Just now',
    };

    enquiriesStore.unshift(created);
    res.status(201).json({ id: created.id });
  });

  // Staff Auth API: status check (does not leak secrets)
  app.get('/api/admin/status', (req: Request, res: Response) => {
    const session = getAuthenticatedSession(req);
    res.json({
      configured: isAdminConfigured(),
      authenticated: Boolean(session),
      email: session ? session.email : null,
      adminEmailHint: getAdminEmail(),
    });
  });

  // Staff Auth API: one-time first-run password setup (locked once env var or claimed hash exists)
  app.post('/api/admin/setup', (req: Request, res: Response) => {
    if (isAdminConfigured()) {
      res.status(409).json({ error: 'Staff credentials are already configured.' });
      return;
    }

    const adminEmail = getAdminEmail();
    const email = sanitizeText(req.body?.email, 120).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!constantTimeCompareStrings(email, adminEmail)) {
      res.status(400).json({ error: `Authorized staff email must be ${adminEmail}.` });
      return;
    }

    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must be between 8 and 128 characters.' });
      return;
    }

    claimedPasswordHash = hashPasswordScrypt(password);
    const token = createStaffSession(adminEmail);
    setSessionCookie(res, token);

    res.status(201).json({
      authenticated: true,
      email: adminEmail,
      token,
    });
  });

  // Staff Auth API: login
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({
        error: 'Too many sign-in attempts. Please wait 15 minutes and try again.',
      });
      return;
    }

    if (!isAdminConfigured()) {
      res.status(400).json({ error: 'Staff password has not been configured yet.' });
      return;
    }

    const email = sanitizeText(req.body?.email, 120);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!email || !password || !verifyAdminCredentials(email, password)) {
      recordFailedAttempt(ip);
      res.status(401).json({ error: 'Invalid staff email or password.' });
      return;
    }

    clearFailedAttempts(ip);
    const adminEmail = getAdminEmail();
    const token = createStaffSession(adminEmail);
    setSessionCookie(res, token);

    res.json({
      authenticated: true,
      email: adminEmail,
      token,
    });
  });

  // Staff Auth API: logout
  app.post('/api/admin/logout', (req: Request, res: Response) => {
    const session = getAuthenticatedSession(req);
    if (session?.viaCookie && !verifySameOriginOrHeader(req)) {
      res.status(403).json({ error: 'Invalid request origin' });
      return;
    }
    if (session) {
      activeSessions.delete(session.sessionId);
    }
    clearSessionCookie(res);
    res.json({ ok: true });
  });

  // Protected Staff API: list family enquiries
  app.get('/api/admin/enquiries', requireStaffAuth, (_req: Request, res: Response) => {
    res.json({ enquiries: enquiriesStore });
  });

  // Protected Staff API: update enquiry status
  app.patch('/api/admin/enquiries/:id', requireStaffAuth, (req: Request, res: Response) => {
    const enquiryId = req.params.id || '';
    const nextStatus = req.body?.status;

    if (!ALLOWED_STATUSES.includes(nextStatus)) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }

    const target = enquiriesStore.find((item) => item.id === enquiryId);
    if (!target) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }

    target.status = nextStatus;
    res.json({ enquiry: target });
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response, next: NextFunction) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ANTIMA YATRE server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
