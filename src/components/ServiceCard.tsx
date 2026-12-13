import {
  ArrowRight,
  BookOpenCheck,
  Building2,
  Compass,
  FileSpreadsheet,
  Gavel,
  Landmark,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import type {ServiceItem} from '../data/firmData';
import {Tilt3DCard} from './Tilt3DCard';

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

interface ServiceCardProps {
  service: ServiceItem;
  onSelect: (serviceId: string) => void;
}

export function ServiceCard({service, onSelect}: ServiceCardProps) {
  const Icon = ICON_MAP[service.iconName];

  return (
    <Tilt3DCard className="h-full" maxTilt={4}>
      <article className="group relative flex flex-col justify-between overflow-hidden bg-[#F8F4ED]/80 border border-[#302C28]/12 rounded-2xl p-6 sm:p-7 shadow-[0_10px_30px_-22px_rgba(48,44,40,0.18)] transition-all duration-200 hover:border-[#B87558]/65 hover:bg-white hover:shadow-[0_24px_48px_-22px_rgba(48,44,40,0.22)] h-full">
        {/* Precision top champagne-to-terracotta crest line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#C6A66B] to-[#9F5C40] transition-all duration-300 group-hover:w-full"
        />

        <div>
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-[#C6A66B]/45 text-[#9F5C40] shadow-xs group-hover:bg-[#9F5C40] group-hover:text-white group-hover:border-[#9F5C40] transition-colors duration-200">
              <Icon className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
            </div>

            <span className="font-display italic text-xl font-semibold text-[#C6A66B] group-hover:text-[#9F5C40] transition-colors tabular-nums">
              {service.index}
            </span>
          </div>

          <h3 className="font-display text-2xl font-semibold text-[#302C28] tracking-tight">
            {service.title}
          </h3>

          <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5A5248]">
            {service.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#302C28]/10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelect(service.id)}
            className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#302C28] group-hover:text-[#9F5C40] transition-colors cursor-pointer min-h-[40px]"
          >
            <span>Explore Scope</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </article>
    </Tilt3DCard>
  );
}
