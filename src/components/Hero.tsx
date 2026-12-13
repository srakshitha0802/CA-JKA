import {ArrowRight, Phone} from 'lucide-react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {useRef, useState} from 'react';
import {FIRM_ASSETS, FIRM_INFO} from '../data/firmData';
import type {RoutePath} from '../lib/router';
import {SectionCurve, WatercolorWash} from './WatercolorWash';

interface HeroProps {
  onNavigate: (path: RoutePath) => void;
}

const HERO_CREDENTIALS = [
  {label: 'Established', value: String(FIRM_INFO.establishedYear)},
  {label: 'Practice Areas', value: '08'},
  {label: 'Industry Sectors', value: '11'},
  {label: 'Practice Base', value: FIRM_INFO.city},
] as const;

export function Hero({onNavigate}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const heroStageRef = useRef<HTMLDivElement>(null);

  const {scrollYProgress} = useScroll({
    target: heroStageRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 48]);
  const parallaxScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, prefersReducedMotion ? 1 : 1.05],
  );
  const curveShiftY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -24]);

  return (
    <section className="relative bg-[#F8F4ED] text-[#302C28] overflow-hidden">
      {/* Mobile / Tablet Unobstructed Top Portrait Stage so faces remain 100% vivid */}
      {!heroImgFailed && (
        <div className="lg:hidden relative h-[270px] sm:h-[340px] w-full overflow-hidden bg-[#EFE7DB]">
          <img
            src={FIRM_ASSETS.heroTeamPortrait}
            alt="CA. Jitender Kumar and CA. Khushi Jain of Jitender Khushi and Associates"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="h-full w-full object-cover object-[76%_12%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F8F4ED] to-transparent"
          />
        </div>
      )}

      {/* Desktop Full-Bleed Background Stage + Mobile/Tablet Copy Stage */}
      <div
        ref={heroStageRef}
        className="relative lg:min-h-[650px] xl:min-h-[690px] flex items-center"
      >
        {/* Desktop Full-Bleed Background Portrait with 3D Scroll Parallax & Minimal Localized Fade */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : {opacity: 0.85, scale: 1.02}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.85, ease: [0.16, 1, 0.3, 1]}}
          style={{y: parallaxY, scale: parallaxScale}}
          className="hidden lg:block absolute inset-0 will-change-transform"
        >
          {!heroImgFailed && (
            <img
              src={FIRM_ASSETS.heroTeamPortrait}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-[80%_14%] xl:object-[76%_14%]"
            />
          )}
          {/* Localized Left-Edge Contrast Veil ONLY — terminates well before the partners so their portrait is 100% crisp */}
          <div className="absolute inset-y-0 left-0 w-[52%] xl:w-[48%] bg-gradient-to-r from-[#F8F4ED]/90 via-[#F8F4ED]/62 via-58% to-transparent" />
        </motion.div>

        {/* Subtle Left-Anchored Curves & Texture */}
        <motion.div
          aria-hidden="true"
          style={{y: curveShiftY}}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <WatercolorWash variant="hero" className="opacity-85" />
        </motion.div>

        {/* Foreground Editorial Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-8 pb-14 sm:pt-10 sm:pb-18 lg:py-24">
          <div className="max-w-xl lg:max-w-[560px] xl:max-w-[600px]">
            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase text-[#9F5C40] mb-5"
            >
              <span aria-hidden="true" className="h-px w-8 bg-[#C6A66B]" />
              <span>{FIRM_INFO.descriptor}</span>
              <span aria-hidden="true" className="text-[#C6A66B]">
                ·
              </span>
              <span className="text-[#4A433B] font-normal normal-case tracking-wide">
                {FIRM_INFO.motto}
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="font-display text-[2.5rem] sm:text-5xl lg:text-[3.85rem] xl:text-[4.1rem] font-semibold leading-[1.06] tracking-tight text-[#302C28]"
            >
              Clarity in Numbers.{' '}
              <span className="italic font-medium text-[#9F5C40]">Confidence</span> in Every
              Decision.
            </motion.h1>

            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : {opacity: 0, scaleX: 0}}
              animate={{opacity: 1, scaleX: 1}}
              transition={{duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 h-[1.5px] w-16 bg-[#C6A66B] origin-left"
            />

            <motion.p
              initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 text-base sm:text-[1.08rem] leading-[1.75] text-[#3E3831] max-w-lg"
            >
              {FIRM_INFO.tagline}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.26, ease: [0.16, 1, 0.3, 1]}}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/services');
                }}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#9F5C40] px-7 py-3.5 text-sm font-bold tracking-wide text-white hover:bg-[#8C4E34] transition-all duration-200 whitespace-nowrap shadow-[0_12px_28px_-12px_rgba(159,92,64,0.6)] hover:-translate-y-0.5 min-h-[44px]"
              >
                <span>Explore Our Services</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#302C28]/25 bg-white/90 backdrop-blur-xs px-7 py-3.5 text-sm font-bold text-[#302C28] hover:border-[#B87558] hover:bg-white transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-[#9F5C40]" aria-hidden="true" />
                <span>Speak to an Advisor</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full-Width Champagne Credentials Strip */}
      <div className="relative z-10 border-t border-[#302C28]/10 bg-[#EFE7DB]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-4 sm:py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-[#302C28]/12">
            {HERO_CREDENTIALS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-center gap-1 sm:gap-3 lg:px-6 text-center sm:text-left"
              >
                <span className="font-display text-xl sm:text-2xl font-semibold text-[#9F5C40] tabular-nums">
                  {item.value}
                </span>
                <span className="text-xs sm:text-[13px] font-normal tracking-wide text-[#5A5248]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SectionCurve topColor="#EFE7DB" bottomColor="#FFFFFF" heightClass="h-8 sm:h-12" />
    </section>
  );
}
