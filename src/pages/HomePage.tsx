import {ArrowRight} from 'lucide-react';
import {useState} from 'react';
import {ContactCTA} from '../components/ContactCTA';
import {Hero} from '../components/Hero';
import {LeadershipCard} from '../components/LeadershipCard';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {ServiceCard} from '../components/ServiceCard';
import {Tilt3DCard} from '../components/Tilt3DCard';
import {SectionCurve, WatercolorWash} from '../components/WatercolorWash';
import {WhyChooseJKA} from '../components/WhyChooseJKA';
import {
  FIRM_ASSETS,
  FIRM_STORY,
  INDUSTRIES,
  PARTNERS,
  SERVICES,
} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface HomePageProps {
  onNavigate: (path: RoutePath, serviceId?: string) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  const [serviceTab, setServiceTab] = useState<'core' | 'advisory' | 'all'>('core');

  const displayedServices = SERVICES.filter((s) =>
    serviceTab === 'all' ? true : s.category === serviceTab,
  );

  return (
    <div>
      <Hero onNavigate={onNavigate} />

      {/* Services Section: White Editorial Canvas with Champagne-Gold Hairline & Watercolor Wash */}
      <section className="relative bg-white py-16 sm:py-20 lg:py-22 overflow-hidden">
        <WatercolorWash variant="white" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="flex items-center gap-3.5 mb-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#C6A66B]" />
              <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#9F5C40]">
                Our Services
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-[#C6A66B]" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-[#302C28] max-w-3xl">
              Comprehensive Services Tailored for Your Business
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#5A5248] max-w-2xl">
              Professional financial, taxation, compliance and advisory services designed to support
              your business at every stage.
            </p>

            {/* Interactive Practice Area Switcher */}
            <div
              role="tablist"
              aria-label="Filter Practice Areas"
              className="mt-7 inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full bg-[#EFE7DB]/80 border border-[#302C28]/10"
            >
              {[
                {id: 'core', label: 'Core Practice (01–04)'},
                {id: 'advisory', label: 'Advisory & Corporate (05–08)'},
                {id: 'all', label: 'All 8 Practices'},
              ].map((tab) => {
                const active = serviceTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setServiceTab(tab.id as 'core' | 'advisory' | 'all')}
                    className={`px-4 py-2 text-xs sm:text-[13px] font-bold rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 min-h-[38px] ${
                      active
                        ? 'bg-[#9F5C40] text-white shadow-xs'
                        : 'text-[#5A5248] hover:text-[#302C28]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedServices.map((service, idx) => (
              <Reveal key={service.id} delay={(idx % 4) * 0.05} className="h-full">
                <ServiceCard
                  service={service}
                  onSelect={(id) => onNavigate('/services', id)}
                />
              </Reveal>
            ))}
          </div>

          <div className="mt-11 flex justify-center">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#302C28]/20 bg-[#F8F4ED] px-7 py-3.5 text-sm font-bold text-[#302C28] hover:border-[#B87558] hover:bg-white transition-all whitespace-nowrap min-h-[44px]"
            >
              <span>View All Services</span>
              <ArrowRight
                className="w-4 h-4 text-[#9F5C40] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      <SectionCurve topColor="#FFFFFF" bottomColor="#EFE7DB" flip heightClass="h-8 sm:h-12" />

      {/* About the Firm Section: Secondary Champagne Canvas (#EFE7DB) */}
      <section className="relative bg-[#EFE7DB] py-16 sm:py-20 lg:py-22 overflow-hidden">
        <WatercolorWash variant="champagne" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: Editorial Narrative */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#C6A66B]" />
                <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#9F5C40]">
                  About Us
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-[#302C28]">
                A Foundation of Trust.
                <br />A Commitment to Excellence.
              </h2>
              <div aria-hidden="true" className="mt-5 h-[1.5px] w-16 bg-[#C6A66B]" />

              <figure className="mt-6 py-4 border-y border-[#302C28]/12">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="font-display text-4xl leading-none text-[#B87558] select-none -mt-1"
                  >
                    &ldquo;
                  </span>
                  <div>
                    <blockquote className="font-display italic text-xl text-[#302C28] leading-snug">
                      {FIRM_STORY.aristotleQuote.text}&rdquo;
                    </blockquote>
                    <figcaption className="mt-1.5 text-[11.5px] font-bold tracking-[0.14em] uppercase text-[#9F5C40]">
                      — {FIRM_STORY.aristotleQuote.author}
                    </figcaption>
                  </div>
                </div>
              </figure>

              <p className="mt-5 text-[15.5px] leading-[1.8] text-[#4A433B]">
                {FIRM_STORY.overview}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold tracking-[0.04em] text-[#302C28]">
                {[
                  'Audit & Assurance',
                  'Risk Management',
                  'Taxation',
                  'Litigation',
                  'Corporate Compliance',
                  'ERP Implementation',
                  'Consultancy',
                ].map((area, idx, arr) => (
                  <span key={area} className="inline-flex items-center gap-3">
                    <span>{area}</span>
                    {idx < arr.length - 1 && (
                      <span aria-hidden="true" className="text-[#B87558]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#9F5C40] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#8C4E34] transition-colors shadow-[0_12px_28px_-12px_rgba(159,92,64,0.55)] whitespace-nowrap min-h-[44px]"
                >
                  <span>Know More About Us</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Right Column: Interactive 3D Natural Partner Advisory Photography + Mission & Vision */}
            <div className="lg:col-span-6 lg:border-l lg:border-[#302C28]/12 lg:pl-12 flex flex-col justify-between gap-6">
              <Reveal delay={0.05} className="flex-1 flex">
                <Tilt3DCard className="flex-1 flex w-full" maxTilt={2.5}>
                  <div className="group relative w-full min-h-[290px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-[#C6A66B]/45 bg-[#EFE7DB] shadow-[0_24px_48px_-24px_rgba(48,44,40,0.22)]">
                    <img
                      src={FIRM_ASSETS.advisoryPartnersSession}
                      alt="CA. Jitender Kumar and CA. Khushi Jain reviewing financial statements in the Chennai advisory office"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 border border-white/45 rounded-xl"
                    />
                  </div>
                </Tilt3DCard>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#F8F4ED] border border-[#302C28]/10 rounded-2xl p-6 shadow-xs">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#302C28]">
                    Our Mission
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.68] text-[#5A5248]">
                    {FIRM_STORY.mission}
                  </p>
                </div>
                <div className="sm:border-l sm:border-[#302C28]/10 sm:pl-6">
                  <h3 className="font-display text-xl font-semibold text-[#302C28]">Our Vision</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.68] text-[#5A5248]">
                    {FIRM_STORY.vision}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionCurve topColor="#EFE7DB" bottomColor="#F8F4ED" heightClass="h-8 sm:h-12" />

      {/* Leadership Section on Warm Ivory (#F8F4ED) with Individual Partner Portraits */}
      <section className="relative bg-[#F8F4ED] py-16 sm:py-20 lg:py-22 overflow-hidden">
        <WatercolorWash variant="ivory" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              kicker="Leadership"
              title="Meet the People Behind Your Financial Confidence"
              description="Partner-led Chartered Accountancy guidance combining banking financial control, statutory assurance, and tax litigation."
            />
            <a
              href="/leadership"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/leadership');
              }}
              className="group inline-flex items-center gap-2 text-sm font-bold text-[#9F5C40] hover:text-[#302C28] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Leadership &amp; Team</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {PARTNERS.map((partner, idx) => (
              <Reveal key={partner.id} delay={idx * 0.08} className="h-full">
                <LeadershipCard partner={partner} variant="white" />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-[#302C28]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[#5A5248]">
            <p>
              Supported by a dedicated team of{' '}
              <strong className="text-[#302C28]">8–10 accomplished professionals</strong> committed to
              precision and responsive client service.
            </p>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="text-xs font-bold tracking-[0.14em] uppercase text-[#9F5C40] hover:text-[#302C28] transition-colors whitespace-nowrap shrink-0"
            >
              About Our Team →
            </a>
          </div>
        </div>
      </section>

      <SectionCurve topColor="#F8F4ED" bottomColor="#EFE7DB" flip heightClass="h-8 sm:h-12" />

      {/* Why Choose JKA Horizontal Strip */}
      <WhyChooseJKA />

      <SectionCurve topColor="#EFE7DB" bottomColor="#FFFFFF" heightClass="h-8 sm:h-12" />

      {/* Industry Coverage Grid on Crisp White */}
      <section className="relative bg-white py-16 sm:py-20 overflow-hidden">
        <WatercolorWash variant="white" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              kicker="Industry Coverage"
              title="Serving Diverse Industries Across India"
              description="Cross-sector regulatory, audit, and tax experience tailored to each industry's operating realities."
            />
            <a
              href="/industries"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/industries');
              }}
              className="group inline-flex items-center gap-2 text-sm font-bold text-[#302C28] hover:text-[#9F5C40] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Explore All 11 Sectors</span>
              <ArrowRight
                className="w-4 h-4 text-[#9F5C40] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#302C28]/12 border border-[#302C28]/12 rounded-2xl overflow-hidden shadow-[0_14px_34px_-24px_rgba(48,44,40,0.16)]">
            {INDUSTRIES.map((industry) => (
              <button
                key={industry.id}
                type="button"
                onClick={() => onNavigate('/industries')}
                className="bg-[#F8F4ED]/65 hover:bg-white p-5 sm:p-6 text-left transition-colors cursor-pointer group flex items-center justify-between gap-3"
              >
                <div>
                  <span className="text-[11px] font-bold tracking-[0.14em] text-[#C6A66B] group-hover:text-[#9F5C40] transition-colors tabular-nums">
                    {industry.index}
                  </span>
                  <div className="mt-1 font-display text-xl font-semibold text-[#302C28] group-hover:text-[#9F5C40] transition-colors">
                    {industry.name}
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#8C8175] group-hover:text-[#9F5C40] group-hover:translate-x-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="bg-[#302C28] hover:bg-[#3E3833] p-5 sm:p-6 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 text-[#F8F4ED] group"
            >
              <div>
                <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#E3C693]">
                  Sector Enquiry
                </span>
                <div className="mt-1 font-display text-xl font-semibold">
                  Discuss Your Industry
                </div>
              </div>
              <ArrowRight
                className="w-4 h-4 text-[#E3C693] transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>

      <SectionCurve topColor="#FFFFFF" bottomColor="#F8F4ED" flip heightClass="h-8 sm:h-12" />

      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}
