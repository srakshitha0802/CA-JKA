import {FileDown, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {FIRM_ASSETS, FIRM_INFO} from '../data/firmData';
import type {RoutePath} from '../lib/router';
import {SectionCurve, WatercolorWash} from './WatercolorWash';

interface FooterProps {
  onNavigate: (path: RoutePath, serviceId?: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const quickWhatsAppHref = `https://wa.me/${FIRM_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Jitender Khushi and Associates, I would like to connect regarding a consultation.',
  )}`;

  return (
    <footer className="relative bg-[#302C28] text-[#E5DDD0] overflow-hidden">
      <SectionCurve topColor="#F8F4ED" bottomColor="#302C28" flip heightClass="h-8 sm:h-12" />

      <div className="relative">
        <WatercolorWash variant="espresso" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-12 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-10 border-b border-[#F8F4ED]/12">
            {/* Left: Official JKA Circular Emblem, Brand Lockup & CA India Emblem */}
            <div className="lg:col-span-5 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-full overflow-hidden bg-white ring-1 ring-[#C6A66B]/75 ring-offset-2 ring-offset-[#302C28] shadow-md shrink-0">
                  <img
                    src={FIRM_ASSETS.firmEmblem}
                    alt="Jitender Khushi and Associates Chartered Accountants Emblem"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center scale-[1.06]"
                  />
                </div>

                <div>
                  <div className="font-display text-xl font-medium text-[#F8F4ED] leading-tight">
                    {FIRM_INFO.fullName}
                  </div>
                  <div className="mt-1 text-[10px] font-bold tracking-[0.26em] uppercase text-[#C6A66B]">
                    {FIRM_INFO.descriptor}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-md p-1.5 w-14 h-12 flex items-center justify-center shrink-0">
                <img
                  src={FIRM_ASSETS.caIndiaEmblem}
                  alt="CA India Chartered Accountants Emblem"
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            {/* Center: Horizontal Firm Navigation */}
            <nav
              aria-label="Footer Navigation"
              className="lg:col-span-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
            >
              {[
                {label: 'About', path: '/about' as RoutePath},
                {label: 'Services', path: '/services' as RoutePath},
                {label: 'Industries', path: '/industries' as RoutePath},
                {label: 'Leadership', path: '/leadership' as RoutePath},
                {label: 'Contact', path: '/contact' as RoutePath},
              ].map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.path);
                  }}
                  className="text-[#F8F4ED]/85 hover:text-[#E3C693] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right: Direct Contact Block including WhatsApp */}
            <div className="lg:col-span-3 space-y-2 text-xs sm:text-[13px] text-[#E5DDD0]">
              <div className="flex items-start gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#C6A66B] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 tabular-nums">
                  {FIRM_INFO.phones.map((phone, idx) => (
                    <span key={phone.raw} className="inline-flex items-center gap-1.5">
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

              <div className="flex items-start gap-2.5">
                <MessageCircle
                  className="w-3.5 h-3.5 text-[#C6A66B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href={quickWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E3C693] transition-colors tabular-nums"
                >
                  WhatsApp: +91 6369 379 984
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#C6A66B] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${FIRM_INFO.email}`}
                  className="hover:text-[#E3C693] transition-colors break-all"
                >
                  {FIRM_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#C6A66B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{FIRM_INFO.address.full}</span>
              </div>
            </div>
          </div>

          {/* Bottom Copyright & Motto Row */}
          <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#C4B9AA]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span>
                &copy; {currentYear} {FIRM_INFO.fullName}. All Rights Reserved.
              </span>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/privacy-policy');
                }}
                className="hover:text-[#F8F4ED] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/terms');
                }}
                className="hover:text-[#F8F4ED] transition-colors"
              >
                Terms &amp; Conditions
              </a>
              <a
                href={FIRM_ASSETS.profilePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#E3C693] hover:text-[#F8F4ED] transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Firm Profile (PDF)</span>
              </a>
            </div>

            <div className="font-display italic text-sm text-[#EFE7DB] tracking-wide">
              {FIRM_INFO.motto}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
