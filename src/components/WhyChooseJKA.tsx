import {Gem, Handshake, TrendingUp, Users} from 'lucide-react';
import {QUALITY_PROMISE, WHY_CHOOSE_VALUES} from '../data/firmData';
import {Reveal} from './Reveal';
import {Tilt3DCard} from './Tilt3DCard';
import {WatercolorWash} from './WatercolorWash';

const VALUE_ICONS = [Handshake, Gem, TrendingUp, Users] as const;

export function WhyChooseJKA() {
  return (
    <section className="relative bg-[#EFE7DB] py-16 sm:py-20 overflow-hidden">
      <WatercolorWash variant="champagne" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Horizontal Editorial Trust Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center pb-12 border-b border-[#302C28]/12">
          <div className="lg:col-span-3 lg:pr-8">
            <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#9F5C40] mb-2">
              <span aria-hidden="true" className="h-px w-6 bg-[#C6A66B]" />
              <span>The JKA Standard</span>
            </div>
            <h2 className="font-display text-3xl sm:text-[2.15rem] font-semibold text-[#302C28] leading-tight">
              Why Choose JKA?
            </h2>
            <p className="mt-2 text-sm text-[#5A5248]">Your Growth, Our Priority</p>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#302C28]/12">
            {WHY_CHOOSE_VALUES.map((item, idx) => {
              const Icon = VALUE_ICONS[idx];
              return (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <div className="group flex flex-col items-center text-center lg:px-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F4ED] border border-[#C6A66B]/45 text-[#9F5C40] shadow-xs group-hover:bg-[#9F5C40] group-hover:text-white group-hover:border-[#9F5C40] group-hover:-translate-y-0.5 transition-all duration-200 mb-3.5">
                      <Icon className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg sm:text-[1.2rem] font-semibold text-[#302C28] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5A5248] hidden sm:block">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Commitment to Quality 3-Pillar Row with subtle 3D tilt */}
        <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {QUALITY_PROMISE.map((pillar, idx) => (
            <Reveal key={pillar.title} delay={idx * 0.05} className="h-full">
              <Tilt3DCard className="h-full" maxTilt={3.5}>
                <div className="group relative overflow-hidden bg-[#F8F4ED]/95 border border-[#302C28]/10 rounded-2xl px-6 py-6 flex flex-col justify-center shadow-[0_8px_24px_-18px_rgba(48,44,40,0.14)] hover:border-[#B87558]/55 hover:bg-white transition-all h-full">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#C6A66B] to-[#9F5C40] transition-all duration-300 group-hover:w-full"
                  />
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-xl font-semibold text-[#302C28]">
                      {pillar.title}
                    </h4>
                    <span className="font-display italic text-base font-semibold text-[#C6A66B] group-hover:text-[#9F5C40] transition-colors tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A5248]">
                    {pillar.description}
                  </p>
                </div>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
