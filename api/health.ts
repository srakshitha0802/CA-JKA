const DEFAULT_FIRM_WHATSAPP = '916369379984';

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

export function GET(): Response {
  return Response.json(
    {
      ok: true,
      whatsappNumber: getFirmWhatsAppDigits(),
    },
    {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
    },
  );
}
