import {ArrowLeft} from 'lucide-react';
import {WatercolorWash} from '../components/WatercolorWash';
import {FIRM_INFO} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onNavigate: (path: RoutePath) => void;
}

export function LegalPage({mode, onNavigate}: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <section className="relative bg-[#F8F4ED] py-16 sm:py-20 overflow-hidden">
      <WatercolorWash variant="ivory" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9F5C40] hover:text-[#302C28] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Return to Home</span>
        </button>

        <div className="bg-white border border-[#302C28]/12 rounded-2xl p-8 sm:p-12 space-y-6 shadow-[0_14px_38px_-24px_rgba(48,44,40,0.14)]">
          <div className="border-b border-[#302C28]/10 pb-6">
            <div className="text-xs font-bold tracking-[0.14em] uppercase text-[#9F5C40]">
              {FIRM_INFO.fullName}
            </div>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#302C28]">
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </h1>
          </div>

          {isPrivacy ? (
            <div className="space-y-5 text-[15px] leading-[1.8] text-[#4A433B]">
              <p>
                {FIRM_INFO.fullName}, {FIRM_INFO.descriptor} (&ldquo;JKA&rdquo;, &ldquo;we&rdquo;,
                &ldquo;our&rdquo;), respects the confidentiality of every visitor and client.
                Information submitted through our consultation enquiry form—including your name,
                organization, email address, telephone number, and enquiry details—is used solely
                to respond to your professional request and schedule consultations.
              </p>
              <p>
                We do not sell, rent, or distribute personal or corporate information to third
                parties for marketing purposes. Client records and financial documentation are
                handled in accordance with applicable Indian statutory requirements and the ethical
                confidentiality standards prescribed by the Institute of Chartered Accountants of
                India (ICAI).
              </p>
              <p>
                For questions regarding data submitted to our firm, please contact{' '}
                <a
                  href={`mailto:${FIRM_INFO.email}`}
                  className="font-bold text-[#9F5C40] underline"
                >
                  {FIRM_INFO.email}
                </a>{' '}
                or write to our office at {FIRM_INFO.address.full}.
              </p>
            </div>
          ) : (
            <div className="space-y-5 text-[15px] leading-[1.8] text-[#4A433B]">
              <p>
                The information presented on this website by {FIRM_INFO.fullName},{' '}
                {FIRM_INFO.descriptor}, is provided strictly for informational purposes regarding our
                practice areas and professional background. Viewing this website or submitting a
                consultation enquiry does not establish a Chartered Accountant–client engagement
                until a formal engagement letter is executed.
              </p>
              <p>
                Statutory audit, taxation, litigation representation, corporate compliance, and
                advisory mandates are governed by formal scope-of-work terms, applicable Indian
                statutes, and professional standards issued by ICAI.
              </p>
              <p>
                For formal engagement enquiries, please reach our Chennai office at{' '}
                {FIRM_INFO.address.full} or email{' '}
                <a
                  href={`mailto:${FIRM_INFO.email}`}
                  className="font-bold text-[#9F5C40] underline"
                >
                  {FIRM_INFO.email}
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
