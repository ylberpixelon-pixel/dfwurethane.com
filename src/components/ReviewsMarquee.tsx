import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS, type TestimonialItem } from '../data/content';

interface FiveStarsProps {
  variant?: 'light' | 'dark';
}

export function FiveStars({ variant = 'light' }: FiveStarsProps) {
  const starColor = variant === 'dark' ? 'text-[#8CC152] fill-[#8CC152]' : 'text-[#659240] fill-[#659240]';
  return (
    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${starColor}`} strokeWidth={1.5} aria-hidden="true" />
      ))}
    </div>
  );
}

interface ReviewsMarqueeProps {
  items?: TestimonialItem[];
  variant?: 'light' | 'dark';
}

export function ReviewsMarquee({ items = TESTIMONIALS, variant = 'light' }: ReviewsMarqueeProps) {
  const isDark = variant === 'dark';
  // Duplicate items once for seamless -50% infinite CSS loop
  const trackItems = [...items, ...items];

  return (
    <div
      className="reviews-marquee py-2"
      aria-label="Client reviews scrolling showcase"
      tabIndex={0}
    >
      <div className="reviews-marquee-track gap-6 pr-6">
        {trackItems.map((item, idx) => (
          <article
            key={`${item.id}-${idx}`}
            aria-hidden={idx >= items.length}
            className={`w-[310px] sm:w-[370px] lg:w-[410px] shrink-0 flex flex-col justify-between p-6 sm:p-7 rounded-sm border transition-colors ${
              isDark
                ? 'bg-[#121212] border-white/10 hover:border-[#8CC152]/60 text-white'
                : 'bg-[#F4F6F3] border-neutral-200 hover:border-[#659240]/60 text-neutral-950'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars variant={variant} />
                <span
                  className={`text-[11px] font-mono tabular-nums truncate ${
                    isDark ? 'text-[#8CC152]' : 'text-[#3E6B24]'
                  }`}
                >
                  5.0 · Verified
                </span>
              </div>

              <p
                className={`text-xs font-mono tabular-nums ${
                  isDark ? 'text-neutral-400' : 'text-neutral-600'
                }`}
              >
                {item.highlight}
              </p>

              <blockquote
                className={`text-sm sm:text-base leading-relaxed font-medium ${
                  isDark ? 'text-neutral-100' : 'text-neutral-900'
                }`}
              >
                &ldquo;{item.quote}&rdquo;
              </blockquote>
            </div>

            <div
              className={`mt-6 pt-4 border-t ${
                isDark ? 'border-white/10' : 'border-neutral-200'
              }`}
            >
              <div className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-neutral-950'}`}>
                {item.author}
              </div>
              <div className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                {item.role} · {item.organization}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
