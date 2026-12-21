import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Mail, Phone, X } from 'lucide-react';
import { COMPANY, MEDIA } from '../data/content';
import { InspectionForm } from './InspectionForm';
import { ARCH_EASE } from './MotionPrimitives';

export function FloatingRequestWidget() {
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      {/* Fixed Bottom-Right Circular Request Widget */}
      <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[75] flex items-center gap-3 group">
        <span
          aria-hidden="true"
          className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-sm bg-[#0A0A0A] text-white text-xs font-semibold tracking-tight border border-white/15 shadow-lg opacity-0 translate-x-2 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 whitespace-nowrap"
        >
          Request Inspection
        </span>

        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Request a commercial roof inspection"
          aria-haspopup="dialog"
          aria-expanded={open}
          whileHover={prefersReduced ? undefined : { scale: 1.07 }}
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#3E6B24] hover:bg-[#2E521A] text-white border-2 border-white/90 shadow-[0_10px_30px_-6px_rgba(10,10,10,0.55)] flex items-center justify-center cursor-pointer transition-colors duration-200 focus-visible:outline-[#8CC152] focus-visible:outline-offset-4"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full ring-2 ring-[#8CC152]/0 group-hover:ring-[#8CC152]/60 transition-all duration-200 pointer-events-none"
          />
          <img
            src={MEDIA.logoSymbolWhite}
            alt=""
            className="w-8 h-8 sm:w-9 sm:h-9 object-contain pointer-events-none select-none transition-transform duration-300 group-hover:rotate-[14deg]"
            referrerPolicy="no-referrer"
          />
        </motion.button>
      </div>

      {/* Request Inspection Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[120] bg-[#0A0A0A]/80 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-request-title"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.28, ease: ARCH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full sm:max-w-2xl max-h-[94vh] sm:max-h-[90vh] overflow-y-auto bg-[#F4F6F3] text-[#0A0A0A] rounded-t-md sm:rounded-sm border border-neutral-200 shadow-2xl"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 bg-[#0A0A0A] text-white px-5 sm:px-7 py-5 border-b-2 border-[#659240] flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#3E6B24] border border-white/20 flex items-center justify-center shrink-0">
                    <img
                      src={MEDIA.logoSymbolWhite}
                      alt=""
                      className="w-6 h-6 object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#8CC152]">
                      DFW Urethane · Direct Request
                    </p>
                    <h2
                      id="quick-request-title"
                      className="font-display text-lg sm:text-xl font-bold tracking-tight text-white"
                    >
                      Request a Commercial Roof Inspection
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close request modal"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Direct Contact Strip */}
              <div className="px-5 sm:px-7 py-3 bg-white border-b border-neutral-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-700">
                <a
                  href={COMPANY.phoneDallasHref}
                  className="inline-flex items-center gap-1.5 font-mono tabular-nums hover:text-[#3E6B24] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#3E6B24]" />
                  <span>{COMPANY.phoneDallas}</span>
                </a>
                <a
                  href={COMPANY.phoneFortWorthHref}
                  className="inline-flex items-center gap-1.5 font-mono tabular-nums hover:text-[#3E6B24] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#3E6B24]" />
                  <span>{COMPANY.phoneFortWorth}</span>
                </a>
                <a
                  href={COMPANY.emailHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#3E6B24] transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#3E6B24] shrink-0" />
                  <span>{COMPANY.email}</span>
                </a>
              </div>

              {/* Form */}
              <div className="p-5 sm:p-7">
                <InspectionForm variant="light" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
