import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { MEDIA, SERVICES, SUBSTRATE_MATRIX, type PageId } from '../data/content';
import { MediaFrame } from '../components/MediaFrame';
import {
  ARCH_EASE,
  ClipReveal,
  PageHeaderBackdrop,
  RevealBlock,
  SectionTransition,
  TextSplitReveal,
} from '../components/MotionPrimitives';

interface ServicesPageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  focusSection?: string;
}

export function ServicesPage({ onNavigate, focusSection }: ServicesPageProps) {
  const [selectedId, setSelectedId] = useState<string>(focusSection || 'all');

  useEffect(() => {
    if (focusSection) {
      setSelectedId(focusSection);
      const el = document.getElementById(focusSection);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [focusSection]);

  const visibleServices =
    selectedId === 'all' ? SERVICES : SERVICES.filter((s) => s.id === selectedId);

  return (
    <div className="pt-16 md:pt-[72px] bg-[#F4F6F3]">
      {/* Page Hero with real original dfwurethane.com photography */}
      <PageHeaderBackdrop
        image={MEDIA.realDataWarehouse}
        imageAlt="DFW Urethane commercial crew spraying a modified bitumen roof deck"
        imagePosition="object-center"
        eyebrow="Commercial Roofing & Insulation"
        title="Engineered roofing services tailored to your existing deck."
        description="From full spray polyurethane foam systems, GE Enduris™ silicone restorations, and Neogard Permathane II hail-resistant coatings to leak repairs and industrial insulation, every solution focuses on longevity without unnecessary tear-offs."
      >
        <div
          className="pt-3 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter commercial services"
        >
          {[{ id: 'all', label: 'All Services' }, ...SERVICES.map((s) => ({ id: s.id, label: s.shortTitle }))].map(
            (tab) => {
              const active = selectedId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(tab.id)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'text-white' : 'bg-white/15 text-neutral-100 hover:bg-white/25 backdrop-blur-xs'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="service-filter-tab"
                      transition={{ duration: 0.25, ease: ARCH_EASE }}
                      className="absolute inset-0 bg-[#3E6B24] rounded-sm -z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            }
          )}
        </div>
      </PageHeaderBackdrop>

      {/* Service Detail Sections */}
      <SectionTransition seamTone="light" className="py-16 lg:py-24 bg-[#F4F6F3]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-20 lg:space-y-24">
          {visibleServices.map((service, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch pb-16 border-b border-neutral-200 last:border-b-0 last:pb-0"
              >
                <ClipReveal className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                  <MediaFrame
                    src={service.image}
                    alt={service.imageAlt}
                    className="aspect-[4/3] lg:h-full w-full rounded-sm"
                  />
                </ClipReveal>

                <RevealBlock
                  className={`lg:col-span-6 flex flex-col justify-between space-y-8 ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 text-sm text-neutral-500">
                      <span className="font-mono tabular-nums text-[#3E6B24]">{service.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>Commercial Division</span>
                    </div>

                    <TextSplitReveal
                      as="h2"
                      shimmer="light"
                      text={service.title}
                      className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
                    />

                    <p className="text-base leading-relaxed text-neutral-600">
                      {service.description}
                    </p>

                    <ul className="space-y-3 pt-2">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-neutral-700">
                          <Check className="w-4 h-4 mt-1 text-[#3E6B24] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-5 pt-6 border-t border-neutral-200">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="block text-xs text-neutral-500 mb-1">Compatible Substrates</span>
                        <span className="text-neutral-900 font-medium">
                          {service.substrates.join(' · ')}
                        </span>
                      </div>
                      <div>
                        <span className="block text-xs text-neutral-500 mb-1">Warranty Coverage</span>
                        <span className="text-neutral-900 font-medium">{service.warranty}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#3E6B24] hover:bg-[#2E521A] text-white text-sm font-medium rounded-sm transition-colors cursor-pointer"
                    >
                      <span>Request {service.shortTitle} Assessment</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </RevealBlock>
              </article>
            );
          })}
        </div>
      </SectionTransition>

      {/* Substrate Compatibility Matrix */}
      <SectionTransition seamTone="light" className="py-16 lg:py-24 bg-white border-t border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          <RevealBlock className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#3E6B24]">Substrate Compatibility</p>
            <TextSplitReveal
              as="h2"
              shimmer="light"
              text="Existing roof decks we restore and protect."
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
            />
            <p className="text-base text-neutral-600">
              Before recommending any system, we inspect deck soundness and moisture levels to match the right solution to your building.
            </p>
          </RevealBlock>

          <div className="overflow-x-auto border border-neutral-200 rounded-sm">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#F4F6F3] border-b border-neutral-200 text-xs font-semibold text-neutral-700">
                  <th className="py-4 px-5">Existing Roof Substrate</th>
                  <th className="py-4 px-4 text-center">SPF Roofing</th>
                  <th className="py-4 px-4 text-center">GE Enduris™ Silicone</th>
                  <th className="py-4 px-4 text-center">Repair &amp; Tune-Up</th>
                  <th className="py-4 px-5">Engineering Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-sm">
                {SUBSTRATE_MATRIX.map((row) => (
                  <tr key={row.substrate} className="bg-white hover:bg-[#F4F6F3]/70 transition-colors">
                    <td className="py-4 px-5 font-semibold text-neutral-950">{row.substrate}</td>
                    <td className="py-4 px-4 text-center">
                      {row.spf ? (
                        <span className="inline-flex items-center justify-center text-[#3E6B24]" aria-label="Compatible">
                          <Check className="w-4 h-4" />
                        </span>
                      ) : (
                        <Minus className="w-4 h-4 text-neutral-300 mx-auto" />
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {row.silicone ? (
                        <span className="inline-flex items-center justify-center text-[#3E6B24]" aria-label="Compatible">
                          <Check className="w-4 h-4" />
                        </span>
                      ) : (
                        <Minus className="w-4 h-4 text-neutral-300 mx-auto" />
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {row.repair ? (
                        <span className="inline-flex items-center justify-center text-[#3E6B24]" aria-label="Compatible">
                          <Check className="w-4 h-4" />
                        </span>
                      ) : (
                        <Minus className="w-4 h-4 text-neutral-300 mx-auto" />
                      )}
                    </td>
                    <td className="py-4 px-5 text-neutral-600">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-[#0A0A0A] text-white rounded-sm p-7 sm:p-10 arch-grid-dark border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-xs font-medium text-[#8CC152]">Deck Evaluation</p>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                Not sure which roofing system fits your building?
              </h3>
              <p className="text-sm text-neutral-300">
                We inspect moisture levels, fasteners, and drainage honestly before recommending a repair, silicone recoat, or SPF system.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#3E6B24] hover:bg-[#2E521A] text-white text-sm font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer shrink-0"
            >
              <span>Request Substrate Evaluation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </SectionTransition>
    </div>
  );
}
