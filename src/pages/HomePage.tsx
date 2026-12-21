import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Phone } from 'lucide-react';
import {
  COMPANY,
  FAQS,
  KEY_CREDENTIALS,
  MEDIA,
  PROCESS_STEPS,
  SERVICES,
  TESTIMONIALS,
  type PageId,
} from '../data/content';
import { MediaFrame } from '../components/MediaFrame';
import {
  AnimatedMetric,
  ARCH_EASE,
  ClipReveal,
  ParallaxFrame,
  RevealBlock,
  SectionTransition,
  SpotlightRule,
  TextSplitReveal,
  VerticalStackCard,
} from '../components/MotionPrimitives';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { InspectionForm } from '../components/InspectionForm';
import { VideoShowcase } from '../components/VideoShowcase';
import { ReviewsMarquee } from '../components/ReviewsMarquee';

interface HomePageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. HERO — Interactive company gallery slideshow */}
      <HeroSlideshow onNavigate={onNavigate} />
      <SpotlightRule className="bg-gradient-to-r from-[#3E6B24] via-[#659240]/40 to-transparent" />

      {/* CREDENTIALS STRIP */}
      <section className="bg-white border-b border-neutral-200" aria-label="Verified credentials">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-neutral-200">
            {KEY_CREDENTIALS.map((item, idx) => (
              <div
                key={item.label}
                className="group py-8 sm:py-10 pr-4 lg:px-8 first:lg:pl-0 last:lg:pr-0 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 group-hover:text-[#3E6B24] transition-colors">
                    <AnimatedMetric value={item.value} />
                  </div>
                  <span className="font-mono text-[11px] text-neutral-400 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-2 text-sm font-semibold text-neutral-900">{item.label}</div>
                <div className="mt-0.5 text-xs text-neutral-500">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL THESIS */}
      <SectionTransition seamTone="light" className="py-20 lg:py-28 bg-[#F4F6F3]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <RevealBlock className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-sm font-medium text-[#3E6B24]">
                  Built on proven roof science since 1986
                </p>
                <TextSplitReveal
                  as="h2"
                  shimmer="light"
                  text="Stop paying to haul a serviceable commercial roof to the landfill."
                  className="font-display font-bold tracking-[-0.025em] leading-[1.1] text-neutral-950"
                  style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
                />
                <p className="text-base leading-relaxed text-neutral-600 max-w-xl">
                  Conventional tear-off replacements expose inventory to rain, disrupt tenants, and leave hundreds of mechanical seams behind. DFW Urethane applies monolithic spray polyurethane foam and 100% silicone elastomeric coatings directly over sound metal, BUR, modified bitumen, TPO, PVC, and EPDM decks.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-6 py-5 border-y border-neutral-200">
                <div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-[#3E6B24] tabular-nums">
                    R-6.88
                  </div>
                  <div className="text-xs text-neutral-600 mt-0.5">Roofing R-value</div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-neutral-950 tabular-nums">
                    120°F
                  </div>
                  <div className="text-xs text-neutral-600 mt-0.5">vs. 200°F on 90° day</div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-neutral-950 tabular-nums">
                    10–20 yr
                  </div>
                  <div className="text-xs text-neutral-600 mt-0.5">Written warranties</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-display text-base font-semibold text-neutral-950">
                    Self-Flashing Continuity
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    Liquid-applied protection forms a continuous watertight skin around pipes, skylights, and HVAC curbs.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-neutral-950">
                    Renewable Asset Life
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    Instead of another full replacement later, simply clean and recoat to extend protection for decades.
                  </p>
                </div>
              </div>
            </RevealBlock>

            <ClipReveal className="lg:col-span-6">
              <ParallaxFrame className="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[340px] rounded-sm">
                <MediaFrame
                  src={MEDIA.realAerialRoof}
                  alt="Aerial photograph of DFW Urethane crew finishing a bright white reflective commercial roof coating"
                  className="w-full h-full"
                />
              </ParallaxFrame>
            </ClipReveal>
          </div>
        </div>
      </SectionTransition>

      {/* 3. CORE SERVICES (ASYMMETRIC EDITORIAL GRID + VERTICAL STACK) */}
      <SectionTransition seamTone="light" className="py-20 lg:py-28 bg-white border-t border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-14">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#3E6B24]">Commercial Services</p>
              <TextSplitReveal
                as="h2"
                shimmer="light"
                text="Four specialized systems engineered for commercial envelopes."
                className="font-display font-bold tracking-[-0.025em] leading-[1.1] text-neutral-950"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-950 hover:text-[#3E6B24] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>View full service specifications</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Marquee Service 01 */}
            <RevealBlock className="lg:col-span-7 group flex flex-col border border-neutral-200 hover:border-[#659240] rounded-sm overflow-hidden bg-[#F4F6F3] transition-colors shadow-xs hover:shadow-md">
              <button
                type="button"
                onClick={() => onNavigate('services', SERVICES[0].id)}
                className="text-left flex flex-col h-full cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <MediaFrame
                    src={SERVICES[0].image}
                    alt={SERVICES[0].imageAlt}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7 sm:p-9 flex flex-col justify-between flex-1 space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <span className="font-mono tabular-nums text-[#3E6B24]">{SERVICES[0].number}</span>
                      <span aria-hidden="true">·</span>
                      <span>Primary Roofing System</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 group-hover:text-[#3E6B24] transition-colors">
                      {SERVICES[0].title}
                    </h3>
                    <p className="text-base leading-relaxed text-neutral-600 max-w-xl">
                      {SERVICES[0].summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-neutral-200 flex items-center justify-between text-sm font-medium text-neutral-950">
                    <span>{SERVICES[0].warranty}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            </RevealBlock>

            {/* Vertically Stacked Small Service Cards 02, 03, 04 */}
            <div className="lg:col-span-5 flex flex-col gap-6 lg:pb-8">
              {SERVICES.slice(1).map((service, idx) => (
                <VerticalStackCard
                  key={service.id}
                  index={idx}
                  baseTop={96}
                  offsetStep={18}
                  className="group border border-neutral-200 rounded-sm bg-white shadow-sm hover:border-[#659240] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('services', service.id)}
                    className="w-full h-full p-6 sm:p-7 text-left flex flex-col justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs text-neutral-500">
                        <span className="font-mono tabular-nums text-[#3E6B24]">{service.number}</span>
                        <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#3E6B24] transition-colors" />
                      </div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-neutral-950 group-hover:text-[#3E6B24] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-neutral-600">
                        {service.summary}
                      </p>
                    </div>
                    <p className="text-xs font-medium text-neutral-500 pt-3 border-t border-neutral-100">
                      {service.keyBenefit}
                    </p>
                  </button>
                </VerticalStackCard>
              ))}
            </div>
          </div>
        </div>
      </SectionTransition>

      {/* 5. PROCESS & INDEPENDENT INSPECTION (STICKY LEFT + VERTICAL STACK CARDS) */}
      <SectionTransition seamTone="light" className="py-20 lg:py-28 bg-[#F4F6F3] border-t border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <RevealBlock className="lg:col-span-5 space-y-4">
              <p className="text-sm font-medium text-[#3E6B24]">Quality Methodology</p>
              <TextSplitReveal
                as="h2"
                shimmer="light"
                text="Verified by independent outside roofing inspectors."
                className="font-display font-bold tracking-[-0.025em] leading-[1.1] text-neutral-950"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
              />
              <p className="text-base leading-relaxed text-neutral-600">
                DFW Urethane adheres strictly to ISN and OSHA safety standards and routinely builds third-party inspection into commercial project estimates — so building owners never have to take quality on faith alone.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-neutral-950 hover:text-[#3E6B24] transition-colors cursor-pointer"
              >
                <span>Explore safety &amp; leadership</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </RevealBlock>

            <ClipReveal className="lg:col-span-7">
              <MediaFrame
                src={MEDIA.realScottishRite}
                alt="DFW Urethane technician applying protective coating on the historic Scottish Rite roof overlooking Downtown Dallas"
                className="aspect-[16/10] w-full rounded-sm"
              />
            </ClipReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-10 border-t border-neutral-200">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-3">
              <p className="text-sm font-medium text-[#3E6B24]">
                Four-Step Process
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
                From honest roof inspection to third-party sign-off.
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-neutral-600">
                Scroll to step through how DFW Urethane executes commercial restorations cleanly without shutting down your facility.
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5 pb-6">
              {PROCESS_STEPS.map((step, idx) => (
                <VerticalStackCard
                  key={step.number}
                  index={idx}
                  baseTop={108}
                  offsetStep={16}
                  className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-7 shadow-sm space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm font-medium tabular-nums text-[#3E6B24]">
                      Step {step.number}
                    </span>
                    <span className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-lg sm:text-xl font-bold tracking-tight text-neutral-950">
                    {step.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-neutral-600">
                    {step.description}
                  </p>
                </VerticalStackCard>
              ))}
            </div>
          </div>
        </div>
      </SectionTransition>

      {/* 5B. FEATURED YOUTUBE VIDEOS ON LANDING PAGE */}
      <SectionTransition seamTone="dark" id="videos" className="py-20 lg:py-28 bg-[#0A0A0A] text-white arch-grid-dark border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <VideoShowcase variant="dark" />
        </div>
      </SectionTransition>

      {/* 6. VERIFIED TESTIMONIALS & PROOF */}
      <SectionTransition seamTone="light" className="py-20 lg:py-28 bg-white border-t border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-14">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#3E6B24]">Long-Term Track Record</p>
              <TextSplitReveal
                as="h2"
                shimmer="light"
                text="Decades of trouble-free performance, in our clients’ words."
                className="font-display font-bold tracking-[-0.025em] leading-[1.1] text-neutral-950"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-950 hover:text-[#3E6B24] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>Read full client archive</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </RevealBlock>

          <div className="border-t border-neutral-200 pt-10 -mx-5 sm:-mx-8 lg:mx-0">
            <ReviewsMarquee items={TESTIMONIALS} variant="light" />
          </div>

          <div className="pt-10 border-t border-neutral-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-neutral-500">Landmark Commercial Clients</p>
              <p className="text-sm sm:text-base font-medium text-neutral-800">
                Anheuser-Busch · Texas Instruments · Scottish Rite Library &amp; Museum · Billy Bob’s Texas · L-3 Communications
              </p>
            </div>
            <a
              href={COMPANY.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3E6B24] hover:text-[#2E521A] transition-colors whitespace-nowrap self-start lg:self-auto"
            >
              <span>Watch project videos on YouTube</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </SectionTransition>

      {/* 7. FAQ ACCORDION */}
      <SectionTransition seamTone="light" className="py-20 lg:py-24 bg-[#F4F6F3] border-t border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <RevealBlock className="lg:col-span-4 space-y-3">
              <p className="text-sm font-medium text-[#3E6B24]">Common Questions</p>
              <TextSplitReveal
                as="h2"
                shimmer="light"
                text="What building owners ask first."
                className="font-display text-3xl font-bold tracking-tight text-neutral-950"
              />
              <p className="text-sm leading-relaxed text-neutral-600">
                Straight answers about tear-offs, weather resistance, warranties, and scheduling commercial roof inspections.
              </p>
            </RevealBlock>

            <div className="lg:col-span-8 divide-y divide-neutral-200 border-y border-neutral-200">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="flex items-baseline gap-3.5 font-display text-base sm:text-lg font-semibold text-neutral-950 group-hover:text-[#3E6B24] transition-colors">
                        <span className="font-mono text-xs text-[#3E6B24] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{faq.question}</span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-neutral-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#3E6B24]' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: ARCH_EASE }}
                          className="pb-6 pl-8 pr-8 text-sm sm:text-base leading-relaxed text-neutral-600"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </SectionTransition>

      {/* 8. CONVERSION BAND */}
      <SectionTransition seamTone="dark" className="py-20 lg:py-28 bg-[#0A0A0A] text-white border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <RevealBlock className="lg:col-span-5 space-y-6">
              <p className="text-sm font-medium text-[#8CC152]">Schedule an Assessment</p>
              <TextSplitReveal
                as="h2"
                shimmer="dark"
                text="Request an honest commercial roof inspection."
                className="font-display font-bold tracking-[-0.025em] leading-[1.1] text-white"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
              />
              <p className="text-base leading-relaxed text-neutral-300">
                Whether you are managing active leaks, ponding water, or planning ahead before a costly tear-off, speak directly with our experienced North Texas team.
              </p>

              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 text-sm font-mono tabular-nums">
                  <a
                    href={COMPANY.phoneDallasHref}
                    className="inline-flex items-center gap-3 text-white hover:text-[#8CC152] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#8CC152] shrink-0" />
                    <span>{COMPANY.phoneDallas}</span>
                    <span className="text-xs font-sans text-neutral-400">Dallas Metro</span>
                  </a>
                  <a
                    href={COMPANY.phoneFortWorthHref}
                    className="inline-flex items-center gap-3 text-white hover:text-[#8CC152] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#8CC152] shrink-0" />
                    <span>{COMPANY.phoneFortWorth}</span>
                    <span className="text-xs font-sans text-neutral-400">Fort Worth Metro</span>
                  </a>
                </div>
                <p className="text-xs text-neutral-400">
                  Direct email: <a href={COMPANY.emailHref} className="text-neutral-200 underline underline-offset-4 hover:text-white">{COMPANY.email}</a>
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-7">
              <InspectionForm variant="dark" />
            </RevealBlock>
          </div>
        </div>
      </SectionTransition>
    </div>
  );
}
