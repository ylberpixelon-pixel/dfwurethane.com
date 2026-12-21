import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { COMPANY, MEDIA, type PageId } from '../data/content';
import { ARCH_EASE } from './MotionPrimitives';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'systems', label: 'Systems' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHeroOverlay = currentPage === 'home' && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNav = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isHeroOverlay
            ? 'bg-[#0A0A0A]/35 backdrop-blur-sm border-b border-white/15 text-white'
            : 'bg-white/95 backdrop-blur-md border-b border-neutral-200 text-neutral-950'
        }`}
      >
        <div className="max-w-[1280px] mx-auto h-16 md:h-[72px] px-5 sm:px-8 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center shrink-0 cursor-pointer focus-visible:outline-offset-4"
            aria-label="DFW Urethane home"
          >
            <img
              src={isHeroOverlay ? MEDIA.logoWhite : MEDIA.logoDark}
              alt="DFW Urethane — Leaders in Insulated Roofing"
              className="h-9 md:h-10 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </button>

          <nav
            className="hidden md:flex items-center gap-7"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isHeroOverlay
                      ? active
                        ? 'text-white'
                        : 'text-neutral-200 hover:text-white'
                      : active
                        ? 'text-neutral-950'
                        : 'text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ duration: 0.25, ease: ARCH_EASE }}
                      className={`absolute left-0 right-0 -bottom-[2px] h-[2px] ${
                        isHeroOverlay ? 'bg-[#8CC152]' : 'bg-[#3E6B24]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer bg-[#3E6B24] text-white hover:bg-[#2E521A]"
            >
              Free Estimate
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm transition-colors cursor-pointer ${
                isHeroOverlay
                  ? 'text-white hover:bg-white/10'
                  : 'text-neutral-950 hover:bg-neutral-100'
              }`}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: ARCH_EASE }}
            className="fixed inset-0 z-40 pt-16 bg-[#0A0A0A] text-white flex flex-col justify-between md:hidden overflow-y-auto"
          >
            <nav className="px-6 py-8 flex flex-col divide-y divide-white/10" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`py-4 text-left font-display text-2xl font-semibold tracking-tight transition-colors ${
                    currentPage === item.id ? 'text-[#8CC152]' : 'text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="px-6 py-8 border-t border-white/10 space-y-4">
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="w-full py-3.5 px-5 bg-[#3E6B24] hover:bg-[#2E521A] text-white text-base font-medium rounded-sm transition-colors"
              >
                Get a Free Estimate
              </button>
              <div className="grid grid-cols-1 gap-2.5 pt-2 text-sm text-neutral-300 font-mono tabular-nums">
                <a
                  href={COMPANY.phoneDallasHref}
                  className="inline-flex items-center gap-2.5 py-2 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#8CC152] shrink-0" />
                  <span>Dallas: {COMPANY.phoneDallas}</span>
                </a>
                <a
                  href={COMPANY.phoneFortWorthHref}
                  className="inline-flex items-center gap-2.5 py-2 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#8CC152] shrink-0" />
                  <span>Fort Worth: {COMPANY.phoneFortWorth}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
