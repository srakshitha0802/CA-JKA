import {ArrowRight} from 'lucide-react';
import {ContactCTA} from '../components/ContactCTA';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {Tilt3DCard} from '../components/Tilt3DCard';
import {SectionCurve, WatercolorWash} from '../components/WatercolorWash';
import {INDUSTRIES} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface IndustriesPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function IndustriesPage({onNavigate}: IndustriesPageProps) {
  return (
    <div>
      <section className="relative bg-[#EFE7DB] text-[#302C28] pt-14 pb-10 sm:pt-20 sm:pb-14 overflow-hidden">
        <WatercolorWash variant="champagne" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            kicker="Industry Coverage"
            title="Serving Diverse Industries Across India"
            description="Our cross-sector expertise enables us to deliver tailored solutions that address the unique regulatory and financial challenges of each industry."
          />
        </div>
      </section>

      <SectionCurve topColor="#EFE7DB" bottomColor="#F8F4ED" heightClass="h-8 sm:h-12" />

      <section className="relative bg-[#F8F4ED] py-12 sm:py-16 overflow-hidden">
        <WatercolorWash variant="ivory" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((sector, idx) => (
              <Reveal key={sector.id} delay={idx * 0.03} className="h-full">
                <Tilt3DCard className="h-full" maxTilt={3.5}>
                  <article className="group relative overflow-hidden h-full flex flex-col justify-between bg-white border border-[#302C28]/12 rounded-2xl p-6 sm:p-7 hover:border-[#B87558]/65 transition-all duration-200 shadow-[0_14px_34px_-24px_rgba(48,44,40,0.14)] hover:shadow-[0_22px_48px_-22px_rgba(48,44,40,0.2)]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#C6A66B] to-[#9F5C40] transition-all duration-300 group-hover:w-full"
                    />
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-display italic text-lg font-semibold text-[#C6A66B] group-hover:text-[#9F5C40] transition-colors tabular-nums">
                          {sector.index}
                        </span>
                        <span aria-hidden="true" className="h-px w-10 bg-[#C6A66B]/55" />
                      </div>
                      <h2 className="font-display text-2xl font-semibold text-[#302C28]">
                        {sector.name}
                      </h2>
                      <p className="mt-3 text-[14.5px] leading-[1.7] text-[#4A433B]">
                        {sector.advisoryFocus}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#302C28]/10">
                      <button
                        type="button"
                        onClick={() => onNavigate('/contact')}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#302C28] group-hover:text-[#9F5C40] transition-colors cursor-pointer"
                      >
                        <span>Discuss Sector Requirements</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                </Tilt3DCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}
