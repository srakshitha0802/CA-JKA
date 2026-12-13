import 'dotenv/config';
import express, {type NextFunction, type Request, type Response} from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.jsonl');
const DEFAULT_FIRM_WHATSAPP = '916369379984';

interface ConsultationPayload {
  name: string;
  email: string;
  phone: string;
  organization?: string;
  service: string;
  preferredMode: string;
  message: string;
}

const VALID_SERVICES = new Set([
  'Audit & Assurance',
  'Taxation',
  'Risk Management',
  'Litigation',
  'Consultancy & Advisory',
  'Corporate Services',
  'Book Keeping',
  'RWA Services',
  'General Enquiry',
]);

const VALID_MODES = new Set([
  'Phone / Video Consultation',
  'WhatsApp Consultation',
  'In-Person Meeting (Choolai, Chennai)',
  'Email Correspondence',
]);

// Lightweight in-memory sliding-window rate limiter for /api/consultation
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 12;
const requestTimestampsByIp = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const existing = (requestTimestampsByIp.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (existing.length >= RATE_MAX_REQUESTS) {
    requestTimestampsByIp.set(ip, existing);
    return true;
  }

  existing.push(now);
  requestTimestampsByIp.set(ip, existing);

  // Periodically prune stale IPs to keep memory bounded
  if (requestTimestampsByIp.size > 500) {
    for (const [key, list] of requestTimestampsByIp.entries()) {
      if (list.every((ts) => ts <= windowStart)) {
        requestTimestampsByIp.delete(key);
      }
    }
  }
  return false;
}

function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function sanitizeMessage(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLength);
}

function getFirmWhatsAppDigits(): string {
  const raw = process.env.FIRM_WHATSAPP_NUMBER?.trim() || DEFAULT_FIRM_WHATSAPP;
  const digits = raw.replace(/[^\d]/g, '');
  if (
    digits === '9360668672' ||
    digits === '919360668672' ||
    digits === '9884290063' ||
    digits === '919884290063'
  ) {
    return DEFAULT_FIRM_WHATSAPP;
  }
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits.length >= 11 && digits.length <= 15 ? digits : DEFAULT_FIRM_WHATSAPP;
}

function buildWhatsAppRedirectUrl(referenceId: string, payload: ConsultationPayload): string {
  const firmNumber = getFirmWhatsAppDigits();
  const text = [
    `*New Consultation Enquiry — ${referenceId}*`,
    `Name: ${payload.name}`,
    `Organization: ${payload.organization || 'Individual / N/A'}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    `Service: ${payload.service}`,
    `Preferred Mode: ${payload.preferredMode}`,
    '',
    'Requirement Summary:',
    payload.message,
  ].join('\n');

  return `https://wa.me/${firmNumber}?text=${encodeURIComponent(text)}`;
}

function validateConsultation(body: unknown): {
  valid: boolean;
  isBot?: boolean;
  errors: Record<string, string>;
  data?: ConsultationPayload;
} {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {valid: false, errors: {form: 'Invalid request payload.'}};
  }

  const raw = body as Record<string, unknown>;

  // Honeypot check: bots filling hidden "website" field are silently handled
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return {valid: false, isBot: true, errors: {}};
  }

  const name = sanitizeSingleLine(raw.name, 120);
  const email = sanitizeSingleLine(raw.email, 254);
  const phone = sanitizeSingleLine(raw.phone, 24);
  const organization = sanitizeSingleLine(raw.organization, 120);
  const service = sanitizeSingleLine(raw.service, 80) || 'General Enquiry';
  const rawMode = sanitizeSingleLine(raw.preferredMode, 80);
  const preferredMode = VALID_MODES.has(rawMode) ? rawMode : 'Phone / Video Consultation';
  const message = sanitizeMessage(raw.message, 2000);

  const errors: Record<string, string> = {};

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }
  const phoneDigits = phone.replace(/[^\d]/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please provide a valid 10-digit phone number.';
  }
  if (!VALID_SERVICES.has(service)) {
    errors.service = 'Please select a valid service category.';
  }
  if (message.length < 10) {
    errors.message = 'Please briefly describe your requirement (at least 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return {valid: false, errors};
  }

  return {
    valid: true,
    errors: {},
    data: {
      name,
      email,
      phone,
      organization,
      service,
      preferredMode,
      message,
    },
  };
}

async function persistEnquiry(record: Record<string, unknown>): Promise<boolean> {
  try {
    if (!ENQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
      return false;
    }
    await fs.promises.mkdir(DATA_DIR, {recursive: true});
    await fs.promises.appendFile(ENQUIRIES_FILE, `${JSON.stringify(record)}\n`, {
      encoding: 'utf8',
      mode: 0o600,
    });
    return true;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers (iframe-compatible for preview & production)
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    if (isProduction) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  app.use(express.json({limit: '32kb'}));

  // Catch malformed JSON payloads cleanly
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'status' in err && (err as {status: number}).status === 400) {
      res.status(400).json({
        ok: false,
        message: 'Invalid JSON request format.',
      });
      return;
    }
    next(err);
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      whatsappNumber: getFirmWhatsAppDigits(),
    });
  });

  app.post('/api/consultation', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        message:
          'Too many consultation requests from this connection. Please wait a few minutes or message us directly on WhatsApp.',
      });
      return;
    }

    const validation = validateConsultation(req.body);
    if (validation.isBot) {
      // Quietly acknowledge spam honeypot traps without writing or forwarding
      res.status(201).json({
        ok: true,
        referenceId: `JKA-${Date.now().toString(36).toUpperCase()}`,
        whatsappUrl: `https://wa.me/${getFirmWhatsAppDigits()}`,
        message: 'Thank you. Your consultation request has been prepared for WhatsApp.',
      });
      return;
    }

    if (!validation.valid || !validation.data) {
      res.status(400).json({
        ok: false,
        errors: validation.errors,
        message: 'Please review the highlighted fields and try again.',
      });
      return;
    }

    const referenceId = `JKA-${Date.now().toString(36).toUpperCase()}`;
    const record = {
      referenceId,
      submittedAt: new Date().toISOString(),
      ...validation.data,
    };

    const persisted = await persistEnquiry(record);
    const whatsappUrl = buildWhatsAppRedirectUrl(referenceId, validation.data);

    res.status(persisted ? 201 : 200).json({
      ok: true,
      referenceId,
      persisted,
      whatsappUrl,
      message:
        'Your consultation summary is ready. Send the prefilled message directly in WhatsApp (+91 6369 379 984) to connect with our partners.',
    });
  });

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({
      ok: false,
      message: 'API endpoint not found.',
    });
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: hmrDisabled ? false : true,
        ws: {server: httpServer},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, {maxAge: '1h'}));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  // Global error handler — never expose stack traces
  app.use((_err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    res.status(500).json({
      ok: false,
      message: 'An unexpected server error occurred. Please try again or reach us on WhatsApp.',
    });
  });

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`JKA server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
