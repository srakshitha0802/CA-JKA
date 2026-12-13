import type {PartnerProfile} from '../data/firmData';
import {Tilt3DCard} from './Tilt3DCard';

interface LeadershipCardProps {
  partner: PartnerProfile;
  variant?: 'champagne' | 'white';
}

export function LeadershipCard({partner, variant = 'white'}: LeadershipCardProps) {
  const isChampagne = variant === 'champagne';

  return (
    <Tilt3DCard className="h-full" maxTilt={3}>
      <article
        className={`group flex flex-col rounded-2xl overflow-hidden border transition-all duration-200 h-full ${
          isChampagne
            ? 'bg-[#EFE7DB]/65 border-[#302C28]/12 hover:border-[#B87558]/60 shadow-[0_14px_38px_-24px_rgba(48,44,40,0.16)]'
            : 'bg-white border-[#302C28]/12 hover:border-[#B87558]/60 shadow-[0_14px_38px_-24px_rgba(48,44,40,0.16)] hover:shadow-[0_22px_48px_-20px_rgba(48,44,40,0.2)]'
        }`}
      >
        {/* Top Studio Portrait Stage with Layered Contour Curves */}
        <div className="relative bg-gradient-to-b from-[#EFE7DB] via-[#F4EDE2] to-[#EFE7DB] px-6 pt-9 pb-7 flex flex-col items-center justify-center border-b border-[#302C28]/10 overflow-hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 600 180"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
          >
            <path
              d="M-30 140C120 70 260 150 410 82C495 42 560 45 630 72"
              stroke="#C6A66B"
              strokeWidth="1.05"
              strokeOpacity="0.5"
            />
            <path
              d="M-30 158C130 92 270 166 420 100C505 60 570 64 630 92"
              stroke="#B87558"
              strokeWidth="0.65"
              strokeOpacity="0.32"
            />
          </svg>

          <div className="relative h-40 w-40 sm:h-44 sm:w-44 rounded-full overflow-hidden bg-white ring-1 ring-[#C6A66B]/80 ring-offset-4 ring-offset-[#F4EDE2] p-1 shadow-[0_14px_32px_-12px_rgba(48,44,40,0.22)] transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-[0_18px_40px_-14px_rgba(159,92,64,0.28)]">
            <div className="h-full w-full rounded-full overflow-hidden bg-[#F8F4ED]">
              <img
                src={partner.photo}
                alt={partner.photoAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </div>

        {/* Crisp Ivory Nameplate Band */}
        <div className="bg-[#F8F4ED] text-[#302C28] px-6 py-4.5 text-center border-b border-[#302C28]/10">
          <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold tracking-tight">
            {partner.name}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-bold tracking-[0.08em] uppercase text-[#9F5C40]">
            <span>{partner.role}</span>
            <span aria-hidden="true" className="text-[#C6A66B]">
              ·
            </span>
            <span className="tabular-nums text-[#5A5248] font-normal">
              {partner.credentials} · Qualified {partner.qualifiedYear}
            </span>
          </div>
        </div>

        {/* Biography & Practice Focus */}
        <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white">
          <p className="text-[14.5px] leading-[1.75] text-[#4A433B]">{partner.biography}</p>

          <div className="mt-6 pt-5 border-t border-[#302C28]/10">
            <div className="text-xs font-bold tracking-[0.1em] uppercase text-[#9F5C40] mb-2.5">
              Core Practice Focus
            </div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#5A5248]">
              {partner.focusAreas.map((area, idx) => (
                <span key={area} className="inline-flex items-center gap-2.5">
                  <span>{area}</span>
                  {idx < partner.focusAreas.length - 1 && (
                    <span aria-hidden="true" className="text-[#C6A66B]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Tilt3DCard>
  );
}
