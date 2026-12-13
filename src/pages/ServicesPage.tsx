import {
  ArrowRight,
  BookOpenCheck,
  Building2,
  Check,
  Compass,
  FileSpreadsheet,
  Gavel,
  Landmark,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {ContactCTA} from '../components/ContactCTA';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {SectionCurve, WatercolorWash} from '../components/WatercolorWash';
import {SERVICES} from '../data/firmData';
import type {RoutePath} from '../lib/router';

const ICON_MAP = {
  ShieldCheck,
  Scale,
  FileSpreadsheet,
  Gavel,
  Compass,
  Building2,
  BookOpenCheck,
  Landmark,
} as const;

interface ServicesPageProps {
  selectedServiceId?: string;
  onNavigate: (path: RoutePath) => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServicesPage({
  selectedServiceId,
  onNavigate,
  onBookService,
}: ServicesPageProps) {
  const [filter, setFilter] = useState<'all' | 'core' | 'advisory'>('all');

  useEffect(() => {
    if (!selectedServiceId) return;
    setFilter('all');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`service-${selectedServiceId}`);
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [selectedServiceId]);

  const visibleServices = SERVICES.filter((svc) =>
    filter === 'all' ? true : svc.category === filter,
  );

  return (
    <div>
      {/* Header */}
      <section className="relative bg-[#EFE7DB] text-[#302C28] pt-14 pb-10 sm:pt-20 sm:pb-14 overflow-hidden">
        <WatercolorWash variant="champagne" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            kicker="Practice Areas"
            title="Comprehensive Services Tailored for Your Business"
            description="From statutory audits and direct & indirect tax litigation to corporate compliance, ERP bookkeeping, and RWA governance."
          />

          {/* Interactive Filter Controls */}
          <div className="mt-8 inline-flex flex-wrap items-center gap-1.5 bg-[#F8F4ED] p-1.5 rounded-full border border-[#302C28]/12">
            {[
              {id: 'all', label: 'All Practice Areas (8)'},
              {id: 'core', label: 'Core Assurance, Tax & Risk (4)'},
              {id: 'advisory', label: 'Advisory, Corporate & Specialized (4)'},
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as 'all' | 'core' | 'advisory')}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-full transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                    active
                      ? 'bg-[#9F5C40] text-white shadow-xs'
                      : 'text-[#5A5248] hover:text-[#302C28] hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <SectionCurve topColor="#EFE7DB" bottomColor="#F8F4ED" heightClass="h-8 sm:h-12" />

      {/* Detailed Service Catalog */}
      <section className="relative bg-[#F8F4ED] py-12 sm:py-16 overflow-hidden">
        <WatercolorWash variant="ivory" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 space-y-8">
          {visibleServices.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            const isHighlighted = selectedServiceId === service.id;
            return (
              <Reveal key={service.id} delay={(idx % 3) * 0.04}>
                <article
                  id={`service-${service.id}`}
                  className={`group relative overflow-hidden bg-white rounded-2xl border p-6 sm:p-10 transition-all shadow-[0_14px_38px_-24px_rgba(48,44,40,0.14)] hover:shadow-[0_22px_48px_-22px_rgba(48,44,40,0.2)] ${
                    isHighlighted
                      ? 'border-[#9F5C40] ring-2 ring-[#B87558]/30'
                      : 'border-[#302C28]/12 hover:border-[#B87558]/55'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#C6A66B] to-[#9F5C40] transition-all duration-300 group-hover:w-full"
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                    <div className="lg:col-span-7">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F4ED] border border-[#C6A66B]/45 text-[#9F5C40] group-hover:bg-[#9F5C40] group-hover:text-white group-hover:border-[#9F5C40] transition-colors">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="text-xs font-bold tracking-[0.14em] uppercase text-[#9F5C40] tabular-nums">
                            {service.index} ·{' '}
                            {service.category === 'core'
                              ? 'Core Practice'
                              : 'Advisory & Specialized'}
                          </div>
                          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#302C28]">
                            {service.title}
                          </h2>
                        </div>
                      </div>

                      <p className="mt-4 text-base leading-[1.8] text-[#4A433B]">
                        {service.fullDescription}
                      </p>

                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={() => onBookService(service.title)}
                          className="group/btn inline-flex items-center gap-2 rounded-full bg-[#9F5C40] px-6 py-3 text-sm font-bold text-white hover:bg-[#8C4E34] transition-colors cursor-pointer min-h-[44px]"
                        >
                          <span>Enquire About {service.title}</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-5 lg:border-l lg:border-[#302C28]/10 lg:pl-8">
                      <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-[#9F5C40] mb-4">
                        Scope of Engagement
                      </h3>
                      <ul className="space-y-3">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[#4A433B]"
                          >
                            <Check
                              className="w-4 h-4 text-[#B87558] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}
