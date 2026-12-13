import {ArrowRight, Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {FIRM_ASSETS, FIRM_INFO} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

const NAV_ITEMS: {label: string; path: RoutePath}[] = [
  {label: 'About', path: '/about'},
  {label: 'Services', path: '/services'},
  {label: 'Industries', path: '/industries'},
  {label: 'Leadership', path: '/leadership'},
  {label: 'Contact', path: '/contact'},
];

const MOBILE_NAV_ITEMS: {label: string; path: RoutePath}[] = [
  {label: 'Home', path: '/'},
  ...NAV_ITEMS,
];

export function Navbar({currentPath, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (path: RoutePath) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#F8F4ED]/95 backdrop-blur-md border-[#302C28]/12 shadow-[0_10px_30px_-18px_rgba(48,44,40,0.18)]'
          : 'bg-[#F8F4ED]/90 backdrop-blur-xs border-[#302C28]/10'
      }`}
    >
      <div className="mx-auto flex h-16 lg:h-[80px] max-w-[1380px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Official JKA Circular Emblem + Crisp Editorial Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label="Jitender Khushi and Associates Home"
        >
          <span className="relative h-11 w-11 sm:h-[52px] sm:w-[52px] rounded-full overflow-hidden bg-white ring-1 ring-[#C6A66B]/65 shadow-[0_6px_18px_-8px_rgba(48,44,40,0.3)] shrink-0 transition-transform duration-200 group-hover:scale-[1.04]">
            <img
              src={FIRM_ASSETS.firmEmblem}
              alt="Jitender Khushi and Associates Chartered Accountants Emblem"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center scale-[1.06]"
            />
          </span>

          <span aria-hidden="true" className="hidden sm:block h-7 w-px bg-[#302C28]/15" />

          <span className="flex flex-col">
            <span className="font-display text-[1.05rem] sm:text-[1.22rem] xl:text-[1.3rem] font-semibold tracking-tight text-[#302C28] group-hover:text-[#9F5C40] transition-colors leading-none whitespace-nowrap">
              <span className="sm:hidden">{FIRM_INFO.shortName}</span>
              <span className="hidden sm:inline">{FIRM_INFO.fullName}</span>
            </span>
            <span className="mt-1 text-[9px] sm:text-[9.5px] font-bold tracking-[0.22em] uppercase text-[#9F5C40] leading-none whitespace-nowrap">
              {FIRM_INFO.descriptor}
            </span>
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-[14.5px] font-normal tracking-wide"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#9F5C40] font-bold'
                    : 'text-[#302C28]/80 hover:text-[#302C28]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#B87558] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Terracotta CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#9F5C40] px-5 py-2.5 text-[13px] font-bold tracking-wide text-white hover:bg-[#8C4E34] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-[0_8px_22px_-10px_rgba(159,92,64,0.65)] group"
          >
            <span>Schedule a Consultation</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#302C28]/20 text-[#302C28] hover:bg-[#EFE7DB] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F8F4ED] border-t border-[#302C28]/10 px-4 py-5 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {MOBILE_NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-3 py-3 text-base rounded-md transition-colors min-h-[44px] ${
                    isActive
                      ? 'bg-[#EFE7DB] text-[#9F5C40] font-bold'
                      : 'text-[#302C28] hover:bg-[#EFE7DB]/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-[2px] w-5 bg-[#B87558]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <div className="pt-4 mt-3 border-t border-[#302C28]/10">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/contact');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#9F5C40] px-5 py-3 text-sm font-bold text-white min-h-[44px]"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
