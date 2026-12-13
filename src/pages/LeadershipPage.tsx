import {ArrowRight, Users} from 'lucide-react';
import {ContactCTA} from '../components/ContactCTA';
import {LeadershipCard} from '../components/LeadershipCard';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {SectionCurve, WatercolorWash} from '../components/WatercolorWash';
import {FIRM_ASSETS, FIRM_INFO, FIRM_STORY, PARTNERS} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface LeadershipPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function LeadershipPage({onNavigate}: LeadershipPageProps) {
  return (
    <div>
      <section className="relative bg-[#EFE7DB] text-[#302C28] pt-14 pb-10 sm:pt-20 sm:pb-14 overflow-hidden">
        <WatercolorWash variant="champagne" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            kicker="Leadership & Team"
            title="Meet the People Behind Your Financial Confidence"
            description="Partner-led Chartered Accountancy practice combining banking financial control expertise, statutory assurance, and dedicated tax litigation."
          />
        </div>
      </section>

      <SectionCurve topColor="#EFE7DB" bottomColor="#F8F4ED" heightClass="h-8 sm:h-12" />

      <section className="relative bg-[#F8F4ED] py-12 sm:py-16 overflow-hidden">
        <WatercolorWash variant="ivory" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PARTNERS.map((partner, idx) => (
              <Reveal key={partner.id} delay={idx * 0.06} className="h-full">
                <LeadershipCard partner={partner} variant="white" />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="relative mt-12 bg-[#EFE7DB] text-[#302C28] border border-[#C6A66B]/45 rounded-2xl p-6 sm:p-10 overflow-hidden">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <div className="group relative rounded-xl overflow-hidden border border-[#C6A66B]/35 bg-white aspect-[16/10]">
                    <img
                      src={FIRM_ASSETS.teamCollaborationOffice}
                      alt="JKA Chartered Accountancy and advisory team collaborating in Chennai"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 text-xs font-bold tracking-[0.14em] uppercase text-[#9F5C40]">
                    <Users className="w-4 h-4" aria-hidden="true" />
                    <span>Multidisciplinary Execution Team</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#302C28]">
                    A+ Team: Young, Passionate &amp; Committed
                  </h2>
                  <p className="mt-3 text-base leading-[1.75] text-[#4A433B]">
                    {FIRM_STORY.teamDescription} Our practice operates with{' '}
                    <strong className="text-[#302C28]">{FIRM_INFO.teamSize}</strong> alongside
                    network Company Secretaries and in-house legal representation for end-to-end
                    corporate and litigation support.
                  </p>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact')}
                      className="group inline-flex items-center gap-2 rounded-full bg-[#9F5C40] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#8C4E34] transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
                    >
                      <span>Speak With Our Partners</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}
