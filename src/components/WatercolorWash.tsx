import {useId} from 'react';

interface WatercolorWashProps {
  variant?: 'hero' | 'ivory' | 'champagne' | 'white' | 'espresso';
  className?: string;
}

/**
 * Layered editorial textures, watercolor pigment washes, and sweeping multi-strand Bezier curves.
 * Designed so primary focal areas and portrait photography remain completely clear.
 */
export function WatercolorWash({variant = 'ivory', className = ''}: WatercolorWashProps) {
  const uid = useId().replace(/:/g, '');

  if (variant === 'espresso') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden select-none bg-espresso-texture ${className}`}
      >
        <div className="animate-wash-slow absolute -top-28 right-[-8%] h-[380px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(198,166,107,0.14)_0%,rgba(198,166,107,0)_70%)]" />
        <div className="absolute -bottom-24 left-[-6%] h-[320px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(184,117,88,0.12)_0%,rgba(184,117,88,0)_72%)]" />
        <svg
          viewBox="0 0 1440 360"
          fill="none"
          preserveAspectRatio="none"
          className="animate-ribbon-float absolute inset-0 h-full w-full opacity-55"
        >
          <path
            d="M-60 280C260 185 540 310 920 175C1150 95 1320 115 1500 45"
            stroke="#C6A66B"
            strokeWidth="1.15"
            strokeOpacity="0.48"
          />
          <path
            d="M-60 308C280 213 560 338 940 203C1170 123 1340 143 1500 73"
            stroke="#C6A66B"
            strokeWidth="0.65"
            strokeOpacity="0.28"
          />
          <path
            d="M-60 332C300 242 580 358 960 230C1190 152 1355 168 1500 102"
            stroke="#B87558"
            strokeWidth="0.55"
            strokeOpacity="0.24"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'hero') {
    // Kept strictly subtle and anchored to the left & bottom edges so the team portrait stays vivid and crisp
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      >
        <div className="animate-wash-slow absolute -top-28 -left-24 h-[440px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(239,231,219,0.75)_0%,rgba(239,231,219,0)_70%)]" />
        <svg
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="none"
          className="animate-ribbon-float absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id={`hero-curve-${uid}`} x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C6A66B" stopOpacity="0.48" />
              <stop offset="42%" stopColor="#B87558" stopOpacity="0.32" />
              <stop offset="75%" stopColor="#C6A66B" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#C6A66B" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <path
            d="M-80 610C220 515 470 655 810 560C1060 490 1260 545 1520 475"
            stroke={`url(#hero-curve-${uid})`}
            strokeWidth="1.25"
          />
          <path
            d="M-80 640C240 545 490 685 830 590C1080 520 1280 575 1520 505"
            stroke={`url(#hero-curve-${uid})`}
            strokeWidth="0.7"
            strokeOpacity="0.6"
          />
          <path
            d="M-60 95C160 155 340 45 560 92"
            stroke="#C6A66B"
            strokeWidth="0.9"
            strokeOpacity="0.32"
          />
        </svg>
      </div>
    );
  }

  const isChampagne = variant === 'champagne';
  const isWhite = variant === 'white';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none bg-editorial-texture ${className}`}
    >
      {/* Organic layered watercolor pigment pools */}
      <div
        className={`animate-wash-slow absolute -top-32 -left-24 h-[460px] w-[560px] rounded-full blur-2xl ${
          isChampagne
            ? 'bg-[radial-gradient(circle,rgba(248,244,237,0.85)_0%,rgba(248,244,237,0)_70%)]'
            : 'bg-[radial-gradient(circle,rgba(239,231,219,0.92)_0%,rgba(239,231,219,0)_70%)]'
        }`}
      />
      <div className="absolute top-[18%] right-[-8%] h-[420px] w-[480px] rounded-full blur-2xl bg-[radial-gradient(circle,rgba(184,117,88,0.08)_0%,rgba(184,117,88,0)_70%)]" />
      <div
        className={`absolute -bottom-36 left-[24%] h-[380px] w-[540px] rounded-full blur-2xl ${
          isWhite
            ? 'bg-[radial-gradient(circle,rgba(239,231,219,0.72)_0%,rgba(239,231,219,0)_72%)]'
            : 'bg-[radial-gradient(circle,rgba(198,166,107,0.10)_0%,rgba(198,166,107,0)_72%)]'
        }`}
      />

      {/* Multi-strand architectural Bezier contour ribbons */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id={`wc-fill-${uid}`} x1="0" y1="0" x2="1440" y2="720" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isChampagne ? '#F8F4ED' : '#EFE7DB'} stopOpacity="0.68" />
            <stop offset="55%" stopColor="#EFE7DB" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#B87558" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id={`wc-line-${uid}`} x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C6A66B" stopOpacity="0.08" />
            <stop offset="40%" stopColor="#C6A66B" stopOpacity="0.4" />
            <stop offset="75%" stopColor="#B87558" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#C6A66B" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <path
          d="M-120 150C210 265 490 45 840 165C1140 268 1320 110 1560 175L1560 -60L-120 -60Z"
          fill={`url(#wc-fill-${uid})`}
          opacity={isWhite ? '0.68' : '0.88'}
        />

        <g className="animate-ribbon-float">
          <path
            d="M-100 135C220 250 500 35 850 152C1150 252 1330 100 1540 160"
            stroke={`url(#wc-line-${uid})`}
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          <path
            d="M-100 580C260 470 590 650 950 510C1210 410 1380 455 1540 530"
            stroke={`url(#wc-line-${uid})`}
            strokeWidth="1.15"
          />
          <path
            d="M-100 612C260 502 590 682 950 542C1210 442 1380 487 1540 562"
            stroke={`url(#wc-line-${uid})`}
            strokeWidth="0.65"
            strokeOpacity="0.55"
          />
        </g>
      </svg>
    </div>
  );
}

interface SectionCurveProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
  heightClass?: string;
}

/**
 * Sculpted architectural curve divider traced with a delicate champagne-gold crest line.
 */
export function SectionCurve({
  topColor,
  bottomColor,
  flip = false,
  heightClass = 'h-10 sm:h-14',
}: SectionCurveProps) {
  const pathD = flip
    ? 'M0,44 C340,86 700,8 1060,46 C1245,66 1370,62 1440,52 L1440,88 L0,88 Z'
    : 'M0,52 C260,10 560,82 900,40 C1140,10 1320,30 1440,54 L1440,88 L0,88 Z';

  const crestD = flip
    ? 'M0,44 C340,86 700,8 1060,46 C1245,66 1370,62 1440,52'
    : 'M0,52 C260,10 560,82 900,40 C1140,10 1320,30 1440,54';

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none select-none ${heightClass}`}
      style={{backgroundColor: topColor}}
    >
      <svg viewBox="0 0 1440 88" preserveAspectRatio="none" className="block h-full w-full">
        <path d={pathD} fill={bottomColor} />
        <path
          d={crestD}
          fill="none"
          stroke="#C6A66B"
          strokeWidth="1.15"
          strokeOpacity="0.45"
        />
      </svg>
    </div>
  );
}
