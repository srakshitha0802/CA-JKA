import {ArrowRight, FileDown, Users} from 'lucide-react';
import {ContactCTA} from '../components/ContactCTA';
import {LeadershipCard} from '../components/LeadershipCard';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {Tilt3DCard} from '../components/Tilt3DCard';
import {SectionCurve, WatercolorWash} from '../components/WatercolorWash';
import {WhyChooseJKA} from '../components/WhyChooseJKA';
import {FIRM_ASSETS, FIRM_INFO, FIRM_STORY, PARTNERS} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div>
      {/* Editorial Header Banner */}
      <section className="relative bg-[#EFE7DB] text-[#302C28] pt-14 pb-10 sm:pt-20 sm:pb-14 overflow-hidden">
        <WatercolorWash variant="champagne" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            kicker="About Us"
            title="A Foundation of Trust. A Commitment to Excellence."
            description="Founded in 2018 in Chennai by CA. Jitender Kumar and strengthened in 2025 with the addition of CA. Khushi Jain."
          />
        </div>
      </section>

      <SectionCurve topColor="#EFE7DB" bottomColor="#F8F4ED" heightClass="h-8 sm:h-12" />

      {/* History & Philosophy */}
      <section className="relative bg-[#F8F4ED] py-12 sm:py-16 overflow-hidden">
        <WatercolorWash variant="ivory" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="text-xs font-bold tracking-[0.16em] uppercase text-[#9F5C40]">
                Firm Heritage
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#302C28]">
                Practice Built on Precision and Continuity
              </h2>

              <figure className="mt-6 py-4 border-y border-[#302C28]/12">
                <blockquote className="font-display italic text-xl text-[#302C28]">
                  &ldquo;{FIRM_STORY.aristotleQuote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-1 text-xs font-bold tracking-[0.12em] uppercase text-[#9F5C40]">
                  — {FIRM_STORY.aristotleQuote.author}
                </figcaption>
              </figure>

              <p className="mt-6 text-base leading-[1.8] text-[#4A433B]">{FIRM_STORY.overview}</p>
              <p className="mt-4 text-base leading-[1.8] text-[#4A433B]">
                {FIRM_STORY.qualityStatement}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#9F5C40] px-6 py-3 text-sm font-bold text-white hover:bg-[#8C4E34] transition-colors min-h-[44px]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={FIRM_ASSETS.profilePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#302C28]/20 bg-white px-6 py-3 text-sm font-bold text-[#302C28] hover:border-[#B87558] transition-colors min-h-[44px]"
                >
                  <FileDown className="w-4 h-4 text-[#9F5C40]" aria-hidden="true" />
                  <span>Company Profile (PDF)</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <Tilt3DCard className="flex w-full" maxTilt={2.5}>
                <div className="group relative w-full min-h-[320px] rounded-2xl overflow-hidden border border-[#C6A66B]/45 bg-[#EFE7DB] shadow-[0_24px_48px_-24px_rgba(48,44,40,0.22)]">
                  <img
                    src={FIRM_ASSETS.advisoryPartnersSession}
                    alt="CA. Jitender Kumar and CA. Khushi Jain reviewing client financial statements"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 border border-white/45 rounded-xl"
                  />
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </section>

      <SectionCurve topColor="#F8F4ED" bottomColor="#FFFFFF" flip heightClass="h-8 sm:h-12" />

      {/* Mission & Vision */}
      <section className="relative bg-white py-14 sm:py-18 overflow-hidden">
        <WatercolorWash variant="white" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            kicker="Mission & Vision"
            title="Guiding Principles That Drive Us"
            description="Our uncompromising commitment to the highest standards of quality and professionalism remains the single most important factor in our firm's continued success."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal className="h-full">
              <Tilt3DCard className="h-full" maxTilt={3}>
                <div className="h-full bg-[#F8F4ED] border border-[#302C28]/12 rounded-2xl p-8">
                  <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#9F5C40] tabular-nums">
                    01 · Purpose
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-[#302C28]">
                    Our Mission
                  </h3>
                  <p className="mt-3 text-base leading-[1.75] text-[#4A433B]">
                    {FIRM_STORY.mission}
                  </p>
                </div>
              </Tilt3DCard>
            </Reveal>

            <Reveal delay={0.06} className="h-full">
              <Tilt3DCard className="h-full" maxTilt={3}>
                <div className="h-full bg-[#EFE7DB] border border-[#C6A66B]/40 rounded-2xl p-8 text-[#302C28]">
                  <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#9F5C40] tabular-nums">
                    02 · Direction
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-[#302C28]">
                    Our Vision
                  </h3>
                  <p className="mt-3 text-base leading-[1.75] text-[#4A433B]">
                    {FIRM_STORY.vision}
                  </p>
                </div>
              </Tilt3DCard>
            </Reveal>
          </div>
        </div>
      </section>

      <SectionCurve topColor="#FFFFFF" bottomColor="#F8F4ED" heightClass="h-8 sm:h-12" />

      {/* Team Section */}
      <section className="relative bg-[#F8F4ED] py-14 sm:py-18 overflow-hidden">
        <WatercolorWash variant="ivory" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#302C28]/12 rounded-2xl p-8 sm:p-10 shadow-[0_14px_38px_-24px_rgba(48,44,40,0.14)]">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-3">
                <Users className="w-5 h-5 text-[#9F5C40]" aria-hidden="true" />
                <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#9F5C40]">
                  Our Team
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#302C28]">
                A+ Team: Young, Passionate &amp; Committed
              </h2>
              <p className="mt-4 text-base leading-[1.75] text-[#4A433B]">
                {FIRM_STORY.teamDescription}
              </p>
              <div className="mt-6 pt-5 border-t border-[#302C28]/10">
                <blockquote className="font-display italic text-lg leading-relaxed text-[#302C28]">
                  &ldquo;{FIRM_STORY.fordQuote.text}&rdquo;
                </blockquote>
                <div className="mt-1.5 text-xs font-bold tracking-[0.12em] uppercase text-[#9F5C40]">
                  — {FIRM_STORY.fordQuote.author}
                </div>
                <div className="mt-3 text-sm text-[#5A5248]">
                  <strong className="text-[#302C28]">{FIRM_INFO.teamSize}</strong> working across
                  audit, tax compliance, company secretarial, and advisory engagements.
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="group relative rounded-xl overflow-hidden border border-[#C6A66B]/35 bg-[#EFE7DB] aspect-[16/10]">
                <img
                  src={FIRM_ASSETS.teamCollaborationOffice}
                  alt="Jitender Khushi and Associates multidisciplinary accounting and advisory team collaborating"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          <div className="mt-14">
            <SectionHeading
              kicker="Partners"
              title="Firm Leadership"
              description="Qualified Chartered Accountants guiding every client mandate."
            />
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {PARTNERS.map((partner) => (
                <LeadershipCard key={partner.id} partner={partner} variant="white" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionCurve topColor="#F8F4ED" bottomColor="#EFE7DB" flip heightClass="h-8 sm:h-12" />

      <WhyChooseJKA />

      <SectionCurve topColor="#EFE7DB" bottomColor="#F8F4ED" heightClass="h-8 sm:h-12" />

      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}
