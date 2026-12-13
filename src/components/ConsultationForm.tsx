import {AlertCircle, CheckCircle2, Loader2, MessageCircle} from 'lucide-react';
import {useEffect, useState, type FormEvent} from 'react';
import {FIRM_INFO, SERVICES} from '../data/firmData';

interface ConsultationFormProps {
  defaultService?: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  organization: string;
  service: string;
  preferredMode: string;
  message: string;
  website: string;
}

interface SubmissionResult {
  referenceId: string;
  whatsappUrl: string;
  message: string;
  previewText: string;
}

function buildWhatsAppMessageText(payload: FormState, refId?: string): string {
  return [
    refId ? `*Consultation Enquiry — ${refId}*` : '*Consultation Enquiry — JKA Website*',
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
}

function buildFallbackWhatsAppUrl(payload: FormState, refId?: string): string {
  return `https://wa.me/${FIRM_INFO.whatsappNumber}?text=${encodeURIComponent(
    buildWhatsAppMessageText(payload, refId),
  )}`;
}

function isSafeWhatsAppUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'wa.me' &&
      parsed.pathname === `/${FIRM_INFO.whatsappNumber}`
    );
  } catch {
    return false;
  }
}

function triggerDirectWhatsAppLink(url: string): void {
  if (!isSafeWhatsAppUrl(url) || typeof document === 'undefined') return;
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function ConsultationForm({defaultService = 'Audit & Assurance'}: ConsultationFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    organization: '',
    service: defaultService,
    preferredMode: 'WhatsApp Consultation',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    setForm((prev) => ({...prev, service: defaultService}));
  }, [defaultService]);

  const validateClient = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/[^\d]/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message =
        'Please provide a brief summary of your requirement (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validateClient()) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors && typeof data.errors === 'object') {
          setErrors(data.errors);
        }
        setServerError(
          data.message ||
            'Unable to record your enquiry right now. You can send it directly on WhatsApp below.',
        );
        return;
      }

      const refId = String(data.referenceId || '');
      const safeUrl =
        typeof data.whatsappUrl === 'string' && isSafeWhatsAppUrl(data.whatsappUrl)
          ? data.whatsappUrl
          : buildFallbackWhatsAppUrl(form, refId);

      setResult({
        referenceId: refId,
        whatsappUrl: safeUrl,
        message: String(
          data.message ||
            'Your enquiry is prepared for direct WhatsApp dispatch to +91 6369 379 984.',
        ),
        previewText: buildWhatsAppMessageText(form, refId),
      });
      setErrors({});

      // Trigger direct WhatsApp chat tab/app immediately upon valid submission
      triggerDirectWhatsAppLink(safeUrl);
    } catch {
      const fallbackUrl = buildFallbackWhatsAppUrl(form);
      setServerError(
        'Could not reach the server. Click below to send your enquiry directly on WhatsApp (+91 6369 379 984).',
      );
      triggerDirectWhatsAppLink(fallbackUrl);
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="bg-white border border-[#C6A66B]/45 rounded-2xl p-6 sm:p-8 space-y-5 shadow-[0_14px_38px_-22px_rgba(48,44,40,0.16)]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#2B6E4F] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="text-xs font-bold tracking-[0.14em] uppercase text-[#9F5C40] tabular-nums">
              Reference {result.referenceId}
            </div>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#302C28]">
              Ready to Send on WhatsApp
            </h3>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[#5A5248]">{result.message}</p>

        <div className="bg-[#F8F4ED] border border-[#C6A66B]/40 rounded-xl p-5 space-y-4">
          <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#302C28] bg-white/80 border border-[#302C28]/10 rounded-lg p-3.5">
            {result.previewText}
          </pre>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={result.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1E6F4E] px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#17583D] transition-colors min-h-[44px] shadow-xs"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send Message on WhatsApp (+91 6369 379 984)</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setForm({
                  name: '',
                  email: '',
                  phone: '',
                  organization: '',
                  service: defaultService,
                  preferredMode: 'WhatsApp Consultation',
                  message: '',
                  website: '',
                });
              }}
              className="inline-flex items-center rounded-full border border-[#302C28]/20 px-5 py-2.5 text-xs font-bold text-[#302C28] hover:bg-white transition-colors cursor-pointer min-h-[44px]"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#302C28]/12 rounded-2xl p-6 sm:p-9 space-y-5 shadow-[0_14px_38px_-22px_rgba(48,44,40,0.16)]"
    >
      {/* Hidden anti-spam honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="jka-website">Website</label>
        <input
          id="jka-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm((prev) => ({...prev, website: e.target.value}))}
        />
      </div>

      <div>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#302C28]">
          Schedule a Consultation
        </h3>
        <p className="mt-1.5 text-sm text-[#5A5248]">
          Fill in your details below to send a prefilled WhatsApp message directly to our Chennai
          office (+91 6369 379 984).
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-3.5 text-sm text-red-900"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
          <div className="space-y-2">
            <p>{serverError}</p>
            <a
              href={buildFallbackWhatsAppUrl(form)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold underline text-red-900"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Send directly on WhatsApp (+91 6369 379 984)</span>
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="jka-name"
            className="block text-xs font-bold uppercase tracking-wider text-[#302C28] mb-1.5"
          >
            Full Name <span className="text-[#9F5C40]">*</span>
          </label>
          <input
            id="jka-name"
            name="name"
            type="text"
            required
            maxLength={120}
            value={form.name}
            onChange={(e) => setForm((prev) => ({...prev, name: e.target.value}))}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            className="w-full rounded-lg border border-[#302C28]/18 bg-[#F8F4ED]/55 px-3.5 py-2.5 text-sm text-[#302C28] placeholder:text-[#7A7167] focus:border-[#B87558] focus:bg-white focus:outline-none min-h-[44px]"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label
            htmlFor="jka-org"
            className="block text-xs font-bold uppercase tracking-wider text-[#302C28] mb-1.5"
          >
            Organization / Entity
          </label>
          <input
            id="jka-org"
            name="organization"
            type="text"
            maxLength={120}
            value={form.organization}
            onChange={(e) => setForm((prev) => ({...prev, organization: e.target.value}))}
            placeholder="Company, RWA, or Individual"
            className="w-full rounded-lg border border-[#302C28]/18 bg-[#F8F4ED]/55 px-3.5 py-2.5 text-sm text-[#302C28] placeholder:text-[#7A7167] focus:border-[#B87558] focus:bg-white focus:outline-none min-h-[44px]"
          />
        </div>

        <div>
          <label
            htmlFor="jka-email"
            className="block text-xs font-bold uppercase tracking-wider text-[#302C28] mb-1.5"
          >
            Email Address <span className="text-[#9F5C40]">*</span>
          </label>
          <input
            id="jka-email"
            name="email"
            type="email"
            required
            maxLength={254}
            value={form.email}
            onChange={(e) => setForm((prev) => ({...prev, email: e.target.value}))}
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full rounded-lg border border-[#302C28]/18 bg-[#F8F4ED]/55 px-3.5 py-2.5 text-sm text-[#302C28] placeholder:text-[#7A7167] focus:border-[#B87558] focus:bg-white focus:outline-none min-h-[44px]"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label
            htmlFor="jka-phone"
            className="block text-xs font-bold uppercase tracking-wider text-[#302C28] mb-1.5"
          >
            Phone / WhatsApp Number <span className="text-[#9F5C40]">*</span>
          </label>
          <input
            id="jka-phone"
            name="phone"
            type="tel"
            required
            maxLength={24}
            value={form.phone}
            onChange={(e) => setForm((prev) => ({...prev, phone: e.target.value}))}
            placeholder="+91 98XXXXXXXX"
            aria-invalid={Boolean(errors.phone)}
            className="w-full rounded-lg border border-[#302C28]/18 bg-[#F8F4ED]/55 px-3.5 py-2.5 text-sm text-[#302C28] placeholder:text-[#7A7167] focus:border-[#B87558] focus:bg-white focus:outline-none tabular-nums min-h-[44px]"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label
            htmlFor="jka-service"
            className="block text-xs font-bold uppercase tracking-wider text-[#302C28] mb-1.5"
          >
            Service Required
          </label>
          <select
            id="jka-service"
            name="service"
            value={form.service}
            onChange={(e) => setForm((prev) => ({...prev, service: e.target.value}))}
            className="w-full rounded-lg border border-[#302C28]/18 bg-[#F8F4ED]/55 px-3.5 py-2.5 text-sm text-[#302C28] focus:border-[#B87558] focus:bg-white focus:outline-none min-h-[44px]"
          >
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="jka-mode"
            className="block text-xs font-bold uppercase tracking-wider text-[#302C28] mb-1.5"
          >
            Preferred Mode
          </label>
          <select
            id="jka-mode"
            name="preferredMode"
            value={form.preferredMode}
            onChange={(e) => setForm((prev) => ({...prev, preferredMode: e.target.value}))}
            className="w-full rounded-lg border border-[#302C28]/18 bg-[#F8F4ED]/55 px-3.5 py-2.5 text-sm text-[#302C28] focus:border-[#B87558] focus:bg-white focus:outline-none min-h-[44px]"
          >
            <option value="WhatsApp Consultation">WhatsApp Consultation</option>
            <option value="Phone / Video Consultation">Phone / Video Consultation</option>
            <option value="In-Person Meeting (Choolai, Chennai)">
              In-Person Meeting (Choolai, Chennai)
            </option>
            <option value="Email Correspondence">Email Correspondence</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="jka-message"
          className="block text-xs font-bold uppercase tracking-wider text-[#302C28] mb-1.5"
        >
          Brief Summary of Requirement <span className="text-[#9F5C40]">*</span>
        </label>
        <textarea
          id="jka-message"
          name="message"
          rows={4}
          required
          maxLength={2000}
          value={form.message}
          onChange={(e) => setForm((prev) => ({...prev, message: e.target.value}))}
          placeholder="Please describe the nature of audit, taxation, compliance, or advisory assistance you require..."
          aria-invalid={Boolean(errors.message)}
          className="w-full rounded-lg border border-[#302C28]/18 bg-[#F8F4ED]/55 px-3.5 py-2.5 text-sm text-[#302C28] placeholder:text-[#7A7167] focus:border-[#B87558] focus:bg-white focus:outline-none"
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#6B6258]">
          All client communications are treated with strict professional confidentiality.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1E6F4E] px-7 py-3.5 text-sm font-bold tracking-wide text-white hover:bg-[#17583D] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap min-h-[44px] shadow-[0_10px_26px_-12px_rgba(30,111,78,0.55)]"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Preparing WhatsApp...</span>
            </>
          ) : (
            <>
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send via WhatsApp (+91 6369 379 984)</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
