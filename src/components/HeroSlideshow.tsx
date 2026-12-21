import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { COMPANY, MEDIA, type PageId } from '../data/content';
import { BlurFadeUp, MagneticButton, TextSplitReveal } from './MotionPrimitives';

const HEADER_VIDEO_SRC = '/assets/aistudio/header_video_9b0bbe5d.mp4';

interface HeroSlideshowProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function HeroSlideshow({ onNavigate }: HeroSlideshowProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollY } = useScroll();
  const bgScale = useTransform(scrollY, [0, 720], [1, 1.08]);
  const bgOpacity = useTransform(scrollY, [0, 660], [1, 0.35]);
  const heroTextY = useTransform(scrollY, [0, 520], [0, -44]);
  const heroTextOpacity = useTransform(scrollY, [0, 440], [1, 0.2]);
  const heroTextScale = useTransform(scrollY, [0, 520], [1, 0.965]);
  const heroRuleScale = useTransform(scrollY, [0, 420], [1, 1.9]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReduced) return;
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay may be deferred by browser policy; attributes ensure silent playback once allowed.
      });
    }
  }, [prefersReduced]);

  return (
    <section
      className="relative min-h-[92vh] lg:min-h-[88vh] flex flex-col justify-end bg-[#0A0A0A] text-white overflow-hidden"
      aria-label="DFW Urethane featured commercial roofing video"
    >
      {/* Full-bleed muted looping hero video with scroll parallax */}
      <motion.div
        style={prefersReduced ? undefined : { scale: bgScale, opacity: bgOpacity }}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        {prefersReduced ? (
          <img
            src={MEDIA.realAerialRoof}
            alt="DFW Urethane commercial roofing installation"
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
          />
        ) : (
          <video
            ref={videoRef}
            src={HEADER_VIDEO_SRC}
            poster={MEDIA.realAerialRoof}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            controls={false}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
          />
        )}
      </motion.div>

      {/* Architectural black gradient scrims preserving video clarity & WCAG AA contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/95 via-[#0A0A0A]/50 to-[#0A0A0A]/50 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-[#0A0A0A]/30 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 pt-32 pb-14 md:pb-20">
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { y: heroTextY, opacity: heroTextOpacity, scale: heroTextScale }
          }
          className="max-w-3xl space-y-6 origin-left will-change-transform"
        >
          <BlurFadeUp immediate delay={0.05}>
            <p className="text-sm font-medium text-neutral-200 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>Dallas–Fort Worth Commercial Roofing</span>
              <span aria-hidden="true" className="text-[#8CC152]">·</span>
              <span className="font-mono tabular-nums">Est. {COMPANY.founded}</span>
              <span aria-hidden="true" className="text-[#8CC152]">·</span>
              <span>TX, OK, LA &amp; MS</span>
            </p>
          </BlurFadeUp>

          <TextSplitReveal
            as="h1"
            immediate
            text="Seamless commercial roofs built to outlast Texas weather."
            className="font-display font-bold tracking-[-0.03em] leading-[1.05] text-white"
            style={{ fontSize: 'clamp(2.35rem, 4.8vw, 4.25rem)', textWrap: 'balance' }}
            delay={0.08}
            stagger={0.04}
          />

          <motion.div
            aria-hidden="true"
            style={prefersReduced ? undefined : { scaleX: heroRuleScale }}
            className="h-[2px] w-28 bg-gradient-to-r from-[#8CC152] to-transparent origin-left will-change-transform"
          />

          <BlurFadeUp immediate delay={0.28}>
            <p className="text-base sm:text-lg leading-relaxed text-neutral-200 max-w-2xl">
              {COMPANY.legalName} engineers spray polyurethane foam (SPF) roofing, GE Enduris™ silicone roof coatings, and industrial insulation that stop leaks and restore commercial buildings without disruptive tear-offs.
            </p>
          </BlurFadeUp>

          <BlurFadeUp
            immediate
            delay={0.38}
            className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
          >
            <MagneticButton
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#3E6B24] hover:bg-[#2E521A] text-white text-sm sm:text-base font-medium rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shadow-sm"
            >
              <span>Request Roof Inspection</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <a
              href={COMPANY.phoneDallasHref}
              className="inline-flex items-center gap-2.5 text-sm sm:text-base font-mono tabular-nums text-white/95 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#8CC152] shrink-0" />
              <span>{COMPANY.phoneDallas}</span>
            </a>
          </BlurFadeUp>
        </motion.div>
      </div>
    </section>
  );
}
