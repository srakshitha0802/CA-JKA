import {ExternalLink, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {ConsultationForm} from '../components/ConsultationForm';
import {SectionHeading} from '../components/SectionHeading';
import {SectionCurve, WatercolorWash} from '../components/WatercolorWash';
import {FIRM_ASSETS, FIRM_INFO} from '../data/firmData';

interface ContactPageProps {
  defaultService?: string;
}

export function ContactPage({defaultService}: ContactPageProps) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    FIRM_INFO.address.mapsQuery,
  )}`;

  const quickWhatsAppUrl = `https://wa.me/${FIRM_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Jitender Khushi and Associates, I would like to connect regarding a consultation.',
  )}`;

  return (
    <div>
      <section className="relative bg-[#EFE7DB] text-[#302C28] pt-14 pb-10 sm:pt-20 sm:pb-14 overflow-hidden">
        <WatercolorWash variant="champagne" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            kicker="Get in Touch"
            title="Reach Our Chennai Practice"
            description="Connect with Jitender Khushi and Associates for statutory audit, taxation, GST/Income Tax litigation, corporate compliance, or business advisory."
          />
        </div>
      </section>

      <SectionCurve topColor="#EFE7DB" bottomColor="#F8F4ED" heightClass="h-8 sm:h-12" />

      <section className="relative bg-[#F8F4ED] pt-10 pb-16 sm:pt-14 sm:pb-20 overflow-hidden">
        <WatercolorWash variant="ivory" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Verified Contact Details & Office Location */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-[#302C28] text-[#F8F4ED] border border-[#C6A66B]/30 rounded-2xl p-6 sm:p-8 space-y-6 overflow-hidden shadow-[0_24px_60px_-24px_rgba(48,44,40,0.4)]">
                <WatercolorWash variant="espresso" />
                <div className="relative z-10 flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full overflow-hidden bg-white ring-1 ring-[#C6A66B]/75 ring-offset-2 ring-offset-[#302C28] shrink-0">
                    <img
                      src={FIRM_ASSETS.firmEmblem}
                      alt="Jitender Khushi and Associates Emblem"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center scale-[1.06]"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-[0.14em] uppercase text-[#E3C693]">
                      {FIRM_INFO.descriptor}
                    </div>
                    <h2 className="mt-0.5 font-display text-2xl sm:text-[1.7rem] font-semibold text-[#F8F4ED] leading-tight">
                      {FIRM_INFO.fullName}
                    </h2>
                  </div>
                </div>

                <div className="relative z-10 pt-5 border-t border-[#F8F4ED]/12 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#C6A66B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-bold tracking-[0.12em] uppercase text-[#E3C693]">
                      Office Address
                    </div>
                    <address className="not-italic mt-1.5 text-sm leading-relaxed text-[#EFE7DB]">
                      {FIRM_INFO.address.line1}
                      <br />
                      {FIRM_INFO.address.line2}
                    </address>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#E3C693] hover:text-white transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="relative z-10 pt-5 border-t border-[#F8F4ED]/12 flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#C6A66B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-bold tracking-[0.12em] uppercase text-[#E3C693]">
                      Telephone &amp; WhatsApp Desk
                    </div>
                    <div className="mt-2 flex flex-col gap-2 text-sm text-[#EFE7DB] tabular-nums">
                      {FIRM_INFO.phones.map((phone) => (
                        <div key={phone.raw} className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={`tel:+91${phone.raw}`}
                            className="hover:text-[#E3C693] transition-colors"
                          >
                            +91 {phone.display}
                          </a>
                          {phone.raw === '6369379984' && (
                            <a
                              href={quickWhatsAppUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#E3C693] border border-[#C6A66B]/45 rounded-full px-2.5 py-0.5 hover:bg-[#C6A66B] hover:text-[#302C28] transition-colors"
                            >
                              <MessageCircle className="w-3 h-3" aria-hidden="true" />
                              <span>WhatsApp</span>
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-5 border-t border-[#F8F4ED]/12 flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#C6A66B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold tracking-[0.12em] uppercase text-[#E3C693]">
                      Email &amp; Direct Messaging
                    </div>
                    <a
                      href={`mailto:${FIRM_INFO.email}`}
                      className="mt-1.5 block text-sm text-[#EFE7DB] hover:text-[#E3C693] transition-colors break-all"
                    >
                      {FIRM_INFO.email}
                    </a>
                    <a
                      href={quickWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#E3C693] hover:text-white transition-colors tabular-nums"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Chat directly on WhatsApp (+91 6369 379 984)</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Natural Daylight Chennai Architectural Preview */}
              <div className="group relative rounded-2xl overflow-hidden border border-[#302C28]/12 bg-[#EFE7DB] shadow-[0_14px_38px_-24px_rgba(48,44,40,0.2)]">
                <img
                  src={FIRM_ASSETS.chennaiCorporateDaylight}
                  alt="Chennai corporate district architectural exterior in morning daylight"
                  referrerPolicy="no-referrer"
                  className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="bg-white p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-white border border-[#302C28]/10 rounded-lg p-1 w-14 h-12 flex items-center justify-center shrink-0">
                      <img
                        src={FIRM_ASSETS.caIndiaEmblem}
                        alt="CA India Emblem"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#302C28]">
                        Choolai, Chennai – 600112
                      </div>
                      <div className="text-xs text-[#5A5248]">{FIRM_INFO.motto}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Validated Consultation Form */}
            <div className="lg:col-span-7">
              <ConsultationForm defaultService={defaultService} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
