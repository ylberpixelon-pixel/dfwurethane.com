import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { COMPANY, SITE_VIDEOS, type VideoShowcaseItem } from '../data/content';
import { MediaFrame } from './MediaFrame';
import { ARCH_EASE, TextSplitReveal } from './MotionPrimitives';

interface VideoShowcaseProps {
  variant?: 'light' | 'dark';
}

export function VideoShowcase({ variant = 'dark' }: VideoShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const activeVideo: VideoShowcaseItem = SITE_VIDEOS[activeIndex] ?? SITE_VIDEOS[0];

  const isDark = variant === 'dark';

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    setPlayingId(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <p className={`text-sm font-medium ${isDark ? 'text-[#8CC152]' : 'text-[#3E6B24]'}`}>
            Field Videos · @dfwurethane
          </p>
          <TextSplitReveal
            as="h2"
            shimmer={isDark ? 'dark' : 'light'}
            text="See real commercial roofs restored step by step."
            className={`font-display font-bold tracking-[-0.025em] leading-[1.1] ${
              isDark ? 'text-white' : 'text-neutral-950'
            }`}
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
          />
        </div>

        <a
          href={COMPANY.youtubeChannel}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-sm transition-colors whitespace-nowrap self-start md:self-auto ${
            isDark
              ? 'bg-white/10 hover:bg-white/20 text-white'
              : 'bg-[#0A0A0A] hover:bg-[#1F1F1F] text-white'
          }`}
        >
          <span>Watch on YouTube</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Featured Video Theater */}
        <div
          className={`lg:col-span-7 flex flex-col rounded-sm overflow-hidden border ${
            isDark
              ? 'border-white/10 bg-white/[0.03]'
              : 'border-neutral-200 bg-white'
          }`}
        >
          <div className="relative aspect-[16/9] w-full bg-[#0A0A0A] overflow-hidden">
            {activeVideo.youtubeId && playingId === activeVideo.id ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeVideo.id}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.25, ease: ARCH_EASE }}
                  className="relative w-full h-full group"
                >
                  <MediaFrame
                    src={activeVideo.thumbnail}
                    alt={activeVideo.thumbnailAlt}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/35 to-transparent"
                    aria-hidden="true"
                  />

                  {activeVideo.youtubeId ? (
                    <button
                      type="button"
                      onClick={() => setPlayingId(activeVideo.id)}
                      aria-label={`Play video: ${activeVideo.title}`}
                      className="absolute inset-0 flex items-center justify-center cursor-pointer"
                    >
                      <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#3E6B24] hover:bg-[#2E521A] text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
                        <Play className="w-6 h-6 ml-0.5 fill-current" />
                      </span>
                    </button>
                  ) : (
                    <a
                      href={activeVideo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${activeVideo.title} on YouTube`}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#3E6B24] hover:bg-[#2E521A] text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
                        <Play className="w-6 h-6 ml-0.5 fill-current" />
                      </span>
                    </a>
                  )}

                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 text-xs text-neutral-200 pointer-events-none">
                    <span className="font-medium text-[#A3D16A]">{activeVideo.category}</span>
                    <span className="font-mono text-white/85">youtube.com/@dfwurethane</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-4">
            <div className="space-y-2">
              <h3
                className={`font-display text-xl sm:text-2xl font-bold tracking-tight leading-snug ${
                  isDark ? 'text-white' : 'text-neutral-950'
                }`}
              >
                {activeVideo.title}
              </h3>
              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  isDark ? 'text-neutral-300' : 'text-neutral-600'
                }`}
              >
                {activeVideo.description}
              </p>
            </div>

            <div
              className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-sm ${
                isDark ? 'border-white/10' : 'border-neutral-200'
              }`}
            >
              <span className={`font-mono text-xs tabular-nums ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                Video 0{activeIndex + 1} of 0{SITE_VIDEOS.length}
              </span>
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
                  isDark
                    ? 'text-[#8CC152] hover:text-[#A3D16A]'
                    : 'text-[#3E6B24] hover:text-[#2E521A]'
                }`}
              >
                <span>Open on YouTube</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Selectable Playlist */}
        <div
          className={`lg:col-span-5 flex flex-col divide-y border rounded-sm overflow-y-auto max-h-[540px] ${
            isDark
              ? 'divide-white/10 border-white/10 bg-white/[0.02]'
              : 'divide-neutral-200 border-neutral-200 bg-white'
          }`}
          role="tablist"
          aria-label="DFW Urethane video playlist"
        >
          {SITE_VIDEOS.map((video, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={video.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelect(idx)}
                className={`flex-1 w-full p-5 text-left flex items-start gap-4 transition-colors duration-150 cursor-pointer ${
                  isDark
                    ? selected
                      ? 'bg-white/[0.08] text-white'
                      : 'hover:bg-white/[0.04] text-neutral-300'
                    : selected
                      ? 'bg-[#F1F6ED]/70 text-neutral-950'
                      : 'hover:bg-[#F4F6F3] text-neutral-700'
                }`}
              >
                <div className="relative w-24 aspect-[16/10] shrink-0 rounded-[2px] overflow-hidden bg-[#141414]">
                  <MediaFrame
                    src={video.thumbnail}
                    alt={video.thumbnailAlt}
                    className="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-[#0A0A0A]/35 flex items-center justify-center">
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition-colors ${
                        selected ? 'bg-[#3E6B24] text-white' : 'bg-white/85 text-neutral-950'
                      }`}
                    >
                      <Play className="w-3 h-3 ml-0.5 fill-current" />
                    </span>
                  </div>
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span
                      className={`font-mono tabular-nums ${
                        selected
                          ? isDark
                            ? 'text-[#8CC152]'
                            : 'text-[#3E6B24]'
                          : isDark
                            ? 'text-neutral-500'
                            : 'text-neutral-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span aria-hidden="true" className={isDark ? 'text-neutral-600' : 'text-neutral-300'}>
                      ·
                    </span>
                    <span className={isDark ? 'text-neutral-400' : 'text-neutral-500'}>
                      {video.category}
                    </span>
                  </div>
                  <div
                    className={`font-display text-sm sm:text-base font-semibold leading-snug ${
                      selected
                        ? isDark
                          ? 'text-white'
                          : 'text-neutral-950'
                        : isDark
                          ? 'text-neutral-200'
                          : 'text-neutral-800'
                    }`}
                  >
                    {video.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
