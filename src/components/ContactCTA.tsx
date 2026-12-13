import {ArrowRight, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {FIRM_ASSETS, FIRM_INFO} from '../data/firmData';
import type {RoutePath} from '../lib/router';
import {WatercolorWash} from './WatercolorWash';

interface ContactCTAProps {
  onNavigate: (path: RoutePath) => void;
}

export function ContactCTA({onNavigate}: ContactCTAProps) {
  const quickWhatsAppHref = `https://wa.me/${FIRM_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Jitender Khushi and Associates, I would like to schedule a consultation.',
  )}`;

  return (
    <section className="relative bg-[#F8F4ED] py-14 sm:py-18 overflow-hidden">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="relative rounded-2xl overflow-hidden bg-[#302C28] text-[#F8F4ED] border border-[#C6A66B]/35 shadow-[0_24px_60px_-24px_rgba(48,44,40,0.45)]">
          {/* Natural Daylight Chennai Corporate Architecture Backdrop — high clarity on left with smooth edge fade */}
          <img
            src={FIRM_ASSETS.chennaiCorporateDaylight}
            alt="Chennai corporate district architecture in warm morning daylight"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="absolute inset-y-0 left-0 w-full lg:w-[55%] h-full object-cover object-center opacity-75 lg:opacity-90"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#302C28]/45 via-[#302C28]/88 via-48% to-[#302C28]"
          />

          <WatercolorWash variant="espresso" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-6 sm:px-10 lg:px-12 py-10 sm:py-12">
            {/* Left: Heading */}
            <div className="lg:col-span-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[#E3C693]">
                Get in Touch
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-[2.15rem] font-semibold leading-tight text-[#F8F4ED]">
                Let&apos;s Build a Stronger Financial Future Together.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#EFE7DB]">
                Connect with our team to discuss your audit, taxation, compliance, or business
                advisory requirements.
              </p>
            </div>

            {/* Middle: Verified Direct Contact Details */}
            <div className="lg:col-span-4 lg:border-l lg:border-[#C6A66B]/25 lg:pl-8 space-y-2.5 text-sm text-[#EFE7DB]">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C6A66B] shrink-0 mt-1" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-2 gap-y-1 tabular-nums">
                  {FIRM_INFO.phones.map((phone, idx) => (
                    <span key={phone.raw} className="inline-flex items-center gap-2">
                      <a
                        href={`tel:+91${phone.raw}`}
                        className="hover:text-[#E3C693] transition-colors"
                      >
                        {phone.raw}
                      </a>
                      {idx < FIRM_INFO.phones.length - 1 && (
                        <span aria-hidden="true" className="text-[#C6A66B]/60">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C6A66B] shrink-0 mt-1" aria-hidden="true" />
                <a
                  href={`mailto:${FIRM_INFO.email}`}
                  className="hover:text-[#E3C693] transition-colors break-all"
                >
                  {FIRM_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C6A66B] shrink-0 mt-1" aria-hidden="true" />
                <span>{FIRM_INFO.address.full}</span>
              </div>
            </div>

            {/* Right: CTA Buttons */}
            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#B87558] px-7 py-3.5 text-sm font-bold tracking-wide text-white hover:bg-[#9F5C40] transition-colors duration-200 whitespace-nowrap shadow-[0_10px_28px_-10px_rgba(0,0,0,0.45)] min-h-[44px]"
              >
                <span>Get in Touch</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C6A66B]/45 bg-[#302C28]/80 px-5 py-2.5 text-xs font-bold tracking-wide text-[#E3C693] hover:bg-[#3E3833] hover:text-white transition-colors whitespace-nowrap min-h-[40px]"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp +91 6369 379 984</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
