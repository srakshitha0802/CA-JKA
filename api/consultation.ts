const DEFAULT_FIRM_WHATSAPP = '916369379984';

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

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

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

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    const rawText = await request.text();
    if (rawText.length > 32 * 1024) {
      return Response.json(
        {ok: false, message: 'Request payload is too large.'},
        {status: 413, headers: SECURITY_HEADERS},
      );
    }
    body = JSON.parse(rawText);
  } catch {
    return Response.json(
      {ok: false, message: 'Invalid JSON request format.'},
      {status: 400, headers: SECURITY_HEADERS},
    );
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return Response.json(
      {ok: false, errors: {form: 'Invalid request payload.'}, message: 'Invalid request payload.'},
      {status: 400, headers: SECURITY_HEADERS},
    );
  }

  const raw = body as Record<string, unknown>;
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return Response.json(
      {
        ok: true,
        referenceId: `JKA-${Date.now().toString(36).toUpperCase()}`,
        whatsappUrl: `https://wa.me/${getFirmWhatsAppDigits()}`,
        message: 'Thank you. Your consultation request has been prepared for WhatsApp.',
      },
      {status: 201, headers: SECURITY_HEADERS},
    );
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
    return Response.json(
      {
        ok: false,
        errors,
        message: 'Please review the highlighted fields and try again.',
      },
      {status: 400, headers: SECURITY_HEADERS},
    );
  }

  const referenceId = `JKA-${Date.now().toString(36).toUpperCase()}`;
  const firmNumber = getFirmWhatsAppDigits();
  const text = [
    `*New Consultation Enquiry — ${referenceId}*`,
    `Name: ${name}`,
    `Organization: ${organization || 'Individual / N/A'}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Service: ${service}`,
    `Preferred Mode: ${preferredMode}`,
    '',
    'Requirement Summary:',
    message,
  ].join('\n');

  return Response.json(
    {
      ok: true,
      referenceId,
      persisted: false,
      whatsappUrl: `https://wa.me/${firmNumber}?text=${encodeURIComponent(text)}`,
      message:
        'Your consultation summary is ready. Send the prefilled message directly in WhatsApp (+91 6369 379 984) to connect with our partners.',
    },
    {status: 201, headers: SECURITY_HEADERS},
  );
}
