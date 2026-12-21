import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sun, Wind, Droplets } from 'lucide-react';
import { COMPARISON_ROWS, ENERGY_METRICS, MEDIA, type PageId } from '../data/content';
import {
  ARCH_EASE,
  PageHeaderBackdrop,
  SectionTransition,
  TextSplitReveal,
  VerticalStackCard,
} from '../components/MotionPrimitives';

interface SystemsPageProps {
  onNavigate: (page: PageId) => void;
}

const FOCUS_OPTIONS = [
  { id: 'spf', label: 'SPF Roofing' },
  { id: 'silicone', label: 'GE Enduris™ Silicone' },
  { id: 'tearOff', label: 'Full Tear-Off' },
] as const;

type FocusKey = (typeof FOCUS_OPTIONS)[number]['id'];

export function SystemsPage({ onNavigate }: SystemsPageProps) {
  const [highlightCol, setHighlightCol] = useState<FocusKey>('spf');

  return (
    <div className="pt-16 md:pt-[72px] bg-[#F4F6F3]">
      {/* Hero with real original dfwurethane.com aerial coating photo */}
      <PageHeaderBackdrop
        image={MEDIA.realAerialRoof}
        imageAlt="Aerial view of bright white reflective commercial roof coating installed by DFW Urethane"
        eyebrow="Roof System Engineering"
        title="Compare seamless restoration against full tear-off replacement."
        description="Every commercial building presents distinct drainage, thermal, and budget requirements. Inspect each engineered layer below and see how SPF and GE Enduris™ silicone compare to traditional replacement."
      />

      {/* Verified Energy, Payback & Rating Metrics */}
      <section className="bg-white border-b border-neutral-200" aria-label="Energy and wind performance">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-neutral-200">
            {ENERGY_METRICS.map((item, idx) => (
              <div
                key={item.label}
                className="group py-7 sm:py-9 pr-4 lg:px-7 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 group-hover:text-[#3E6B24] transition-colors tabular-nums">
                    {item.value}
                  </div>
                  <span className="font-mono text-[11px] text-neutral-400 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-semibold text-neutral-900">{item.label}</div>
                <div className="mt-0.5 text-xs text-neutral-500">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Climate Performance Pillars (Vertical Stack Deck) */}
      <SectionTransition seamTone="light" className="py-16 lg:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
              <p className="text-sm font-medium text-[#3E6B24]">Texas Climate Engineering</p>
              <TextSplitReveal
                as="h2"
                text="Built for wind, ponding water, UV & hail."
                className="font-display text-3xl font-bold tracking-tight text-neutral-950"
              />
              <p className="text-sm leading-relaxed text-neutral-600">
                Each performance layer protects flat and metal commercial roofs against severe North Texas weather cycles.
              </p>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-5 pb-6">
              {[
                {
                  icon: Wind,
                  title: 'High Wind Resistance',
                  detail: 'Fully adhered closed-cell foam has no loose fasteners or exposed sheet edges for severe North Texas wind gusts to lift.',
                },
                {
                  icon: Droplets,
                  title: 'Ponding Water Defense',
                  detail: 'GE Enduris™ 100% silicone cures into an inorganic barrier that withstands standing water without softening or peeling.',
                },
                {
                  icon: Sun,
                  title: 'Thermal & UV Stability',
                  detail: 'Bright white reflective coatings curb summer roof surface heat absorption and help lower ongoing cooling loads.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Hail & Thermal Movement',
                  detail: 'Dense elastomeric-coated foam absorbs hail impact while flexing naturally as steel and concrete structures expand.',
                },
              ].map((item, idx) => (
                <VerticalStackCard
                  key={item.title}
                  index={idx}
                  baseTop={104}
                  offsetStep={18}
                  className="bg-[#F4F6F3] border border-neutral-200 hover:border-[#659240] rounded-sm p-6 sm:p-8 shadow-sm flex items-start gap-5 transition-colors"
                >
                  <div className="p-2.5 bg-white border border-neutral-200 rounded-sm shrink-0">
                    <item.icon className="w-5 h-5 text-[#3E6B24]" strokeWidth={1.75} />
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-bold tracking-tight text-neutral-950">
                        {item.title}
                      </h3>
                      <span className="font-mono text-xs text-[#3E6B24] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-neutral-600">{item.detail}</p>
                  </div>
                </VerticalStackCard>
              ))}
            </div>
          </div>
        </div>
      </SectionTransition>

      {/* Interactive Comparison Table */}
      <SectionTransition seamTone="light" className="py-20 lg:py-24 bg-[#F4F6F3]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#3E6B24]">Side-by-Side Comparison</p>
              <TextSplitReveal
                as="h2"
                shimmer="light"
                text="Restoration vs. tear-off at a glance."
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
              />
            </div>

            <div
              className="inline-flex items-center gap-1 p-1 bg-neutral-200/80 rounded-sm self-start"
              role="group"
              aria-label="Highlight comparison column"
            >
              {FOCUS_OPTIONS.map((opt) => {
                const active = highlightCol === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setHighlightCol(opt.id)}
                    className={`relative px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                      active ? 'text-neutral-950' : 'text-neutral-600 hover:text-neutral-950'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="systems-compare-tab"
                        transition={{ duration: 0.22, ease: ARCH_EASE }}
                        className="absolute inset-0 bg-white rounded-sm shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto border border-neutral-200 rounded-sm bg-white">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-neutral-200 text-sm font-display font-bold text-neutral-950">
                  <th className="py-4 px-5 w-1/5 bg-[#F4F6F3]">Factor</th>
                  <th className={`py-4 px-5 transition-colors ${highlightCol === 'spf' ? 'bg-[#F1F6ED] text-[#2E521A]' : 'bg-[#F4F6F3]'}`}>
                    Spray Polyurethane Foam
                  </th>
                  <th className={`py-4 px-5 transition-colors ${highlightCol === 'silicone' ? 'bg-[#F1F6ED] text-[#2E521A]' : 'bg-[#F4F6F3]'}`}>
                    GE Enduris™ Silicone
                  </th>
                  <th className={`py-4 px-5 transition-colors ${highlightCol === 'tearOff' ? 'bg-[#F1F6ED] text-[#2E521A]' : 'bg-[#F4F6F3]'}`}>
                    Full Tear-Off Replacement
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion}>
                    <td className="py-4 px-5 font-semibold text-neutral-900 bg-[#F4F6F3]/50">
                      {row.criterion}
                    </td>
                    <td className={`py-4 px-5 leading-relaxed ${highlightCol === 'spf' ? 'bg-[#F1F6ED]/50 text-neutral-950 font-medium' : 'text-neutral-600'}`}>
                      {row.spf}
                    </td>
                    <td className={`py-4 px-5 leading-relaxed ${highlightCol === 'silicone' ? 'bg-[#F1F6ED]/50 text-neutral-950 font-medium' : 'text-neutral-600'}`}>
                      {row.silicone}
                    </td>
                    <td className={`py-4 px-5 leading-relaxed ${highlightCol === 'tearOff' ? 'bg-[#F1F6ED]/50 text-neutral-950 font-medium' : 'text-neutral-600'}`}>
                      {row.tearOff}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-[#0A0A0A] text-white rounded-sm p-7 sm:p-10 arch-grid-dark border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-xs font-medium text-[#8CC152]">Diagnostic Evaluation</p>
              <p className="text-sm sm:text-base text-neutral-200">
                Not sure whether your facility qualifies for direct silicone restoration or needs a structural SPF overlay? We evaluate your deck honestly before proposing a scope.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#3E6B24] hover:bg-[#2E521A] text-white text-sm font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer shrink-0"
            >
              <span>Schedule Diagnostic Evaluation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </SectionTransition>
    </div>
  );
}
