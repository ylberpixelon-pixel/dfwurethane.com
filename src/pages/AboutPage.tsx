import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Award, ChevronDown, ClipboardCheck, HardHat, Shield } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  COMMUNITY_ORGANIZATIONS,
  COMPANY,
  CORE_TEAM,
  EXTERNAL_LINKS,
  LEADERSHIP,
  MEDIA,
  SAFETY_STANDARDS,
  SELECTING_CONTRACTOR_QUESTIONS,
  type PageId,
} from '../data/content';
import { MediaFrame } from '../components/MediaFrame';
import {
  ARCH_EASE,
  ClipReveal,
  PageHeaderBackdrop,
  RevealBlock,
  SectionTransition,
  TextSplitReveal,
} from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [openQ, setOpenQ] = useState<number | null>(0);

  return (
    <div className="pt-16 md:pt-[72px] bg-[#F4F6F3]">
      {/* Hero with real original dfwurethane.com Scottish Rite crew photo */}
      <PageHeaderBackdrop
        image={MEDIA.realScottishRiteAlt}
        imageAlt="DFW Urethane technicians rolling and spraying reflective coating across the Scottish Rite rooftop"
        eyebrow={`About DFW Urethane · Est. ${COMPANY.founded}`}
        title="Four decades of accountability on Texas commercial rooftops."
        description={`Founded in 1986 by John Ewell and Benjamin Hurd, ${COMPANY.legalName} remains focused on one discipline: installing seamless spray polyurethane foam roofing, silicone coatings, and industrial insulation that stand the test of time.`}
      />

      {/* Story + Real Scottish Rite Downtown Dallas Photo */}
      <section className="py-16 lg:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <ClipReveal className="lg:col-span-6">
              <MediaFrame
                src={MEDIA.realScottishRite}
                alt="DFW Urethane technician applying elastomeric coating on the historic Scottish Rite rooftop in Downtown Dallas"
                className="aspect-[4/3] lg:h-full w-full rounded-sm"
              />
            </ClipReveal>

            <RevealBlock className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-medium text-[#3E6B24]">Founded in 1986</p>
              <TextSplitReveal
                as="h2"
                shimmer="light"
                text="Built by certified specialists, not sales brokers."
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
              />
              <p className="text-base leading-relaxed text-neutral-600">
                Two of our technicians have been with DFW Urethane for more than 30 years, and the others have spent their careers in the roofing industry with us. Every employee undergoes criminal background checks through a U.S. Department of Defense contractor and is a legal U.S. citizen.
              </p>
              <p className="text-base leading-relaxed text-neutral-600">
                We have been accredited by the Dallas and Fort Worth Better Business Bureaus since {COMPANY.bbbAccreditedSince} ({COMPANY.bbbRating} rating), hold up to {COMPANY.bondingCapacity} in bonding capacity, maintain licenses in Louisiana and Mississippi, and participate in training with Honeywell, BASF, Carlisle, Everest, Neogard, GE, and SPFA.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-neutral-200">
                {[
                  { icon: Award, label: 'BBB A+', sub: 'Since Nov 1989' },
                  { icon: Shield, label: '$6M Bonded', sub: 'Commercial Ready' },
                  { icon: HardHat, label: 'ISN / OSHA', sub: 'Safety Compliant' },
                  { icon: ClipboardCheck, label: 'SPFA PCP', sub: 'Certified Leaders' },
                ].map((badge) => (
                  <div key={badge.label} className="space-y-1">
                    <badge.icon className="w-5 h-5 text-[#3E6B24]" strokeWidth={1.75} />
                    <div className="font-display text-sm font-bold text-neutral-950 pt-1">
                      {badge.label}
                    </div>
                    <div className="text-xs text-neutral-500">{badge.sub}</div>
                  </div>
                ))}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Leadership & Core Team */}
      <SectionTransition seamTone="light" className="py-16 lg:py-24 bg-[#F4F6F3] border-b border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <RevealBlock className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#3E6B24]">Leadership &amp; Team</p>
            <TextSplitReveal
              as="h2"
              shimmer="light"
              text="Experienced hands guiding every project."
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
            />
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LEADERSHIP.map((person) => {
              const initials = person.name
                .split(' ')
                .map((n) => n[0])
                .join('');
              return (
                <RevealBlock
                  key={person.name}
                  className="bg-white border border-neutral-200 hover:border-[#659240] rounded-sm p-8 space-y-5 transition-colors shadow-xs"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-sm bg-[#0A0A0A] text-[#8CC152] font-display font-bold text-base flex items-center justify-center shrink-0">
                        {initials}
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-neutral-950">
                          {person.name}
                        </h3>
                        <p className="text-xs text-neutral-500 mt-0.5">{person.role}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-[#3E6B24] tabular-nums shrink-0 pt-1">
                      {person.since}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-neutral-900 pt-3 border-t border-neutral-100">
                    {person.credentials}
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-neutral-600">{person.bio}</p>
                </RevealBlock>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            {CORE_TEAM.map((member) => {
              const initials = member.name
                .split(' ')
                .map((n) => n[0])
                .join('');
              return (
                <RevealBlock
                  key={member.name}
                  className="flex items-start gap-4 border-t border-neutral-300 pt-6"
                >
                  <div className="w-10 h-10 rounded-sm bg-[#3E6B24]/10 text-[#3E6B24] font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {initials}
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-neutral-950">{member.name}</h3>
                      <span className="text-xs text-neutral-500">{member.role}</span>
                    </div>
                    <p className="text-sm text-neutral-600">{member.note}</p>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </SectionTransition>

      {/* Safety & Quality Standards */}
      <SectionTransition seamTone="light" className="py-16 lg:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <RevealBlock className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#3E6B24]">Safety &amp; Quality Control</p>
            <TextSplitReveal
              as="h2"
              shimmer="light"
              text="Job-site discipline engineered into every estimate."
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
            />
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SAFETY_STANDARDS.map((item, idx) => (
              <RevealBlock
                key={item.title}
                delay={idx * 0.05}
                className="pt-5 border-t border-neutral-200 hover:border-[#3E6B24] space-y-3 transition-colors"
              >
                <span className="font-mono text-sm font-medium text-[#3E6B24] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-bold text-neutral-950">{item.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-600">{item.detail}</p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </SectionTransition>

      {/* Community Involvement (from /about/community-involvement/) */}
      <section id="community" className="py-16 lg:py-24 bg-[#F4F6F3] border-b border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <RevealBlock className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#3E6B24]">Community Involvement</p>
            <TextSplitReveal
              as="h2"
              shimmer="light"
              text="Committed to improving lives across North Texas."
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
            />
            <p className="text-base text-neutral-600">
              Over the years, DFW Urethane has supported civic, charitable, and youth organizations that uplift our neighbors across Dallas, Fort Worth, Forney, Arlington, and Seagoville.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <ClipReveal className="lg:col-span-6">
              <MediaFrame
                src={MEDIA.realSharedHousing}
                alt="DFW Urethane truck parked outside Shared Housing Center, Inc. in Deep Ellum, Dallas"
                className="aspect-[4/3] w-full rounded-sm"
                caption="Shared Housing Center, Inc. (Deep Ellum, Dallas) — Carlisle SPF & Everest Systems acrylic restoration."
              />
            </ClipReveal>
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <ClipReveal delay={0.06} className="col-span-2">
                <MediaFrame
                  src={MEDIA.realSantasHelpers}
                  alt="DFW Urethane community holiday toy and bicycle drive for Santa's Helpers"
                  className="aspect-[16/9] w-full rounded-sm"
                  caption="Santa’s Helpers holiday bicycle and toy drive supporting North Texas families."
                />
              </ClipReveal>
              <ClipReveal delay={0.12}>
                <MediaFrame
                  src={MEDIA.realSantasHelpers2}
                  alt="Bicycles and toys gathered for Santa's Helpers drive"
                  className="aspect-[4/3] w-full rounded-sm"
                />
              </ClipReveal>
              <ClipReveal delay={0.16}>
                <MediaFrame
                  src={MEDIA.realSantasHelpers4}
                  alt="Volunteers supporting Santa's Helpers North Texas drive"
                  className="aspect-[4/3] w-full rounded-sm"
                />
              </ClipReveal>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 pt-6 border-t border-neutral-200">
            {COMMUNITY_ORGANIZATIONS.map((org) => (
              <div key={org.name} className="space-y-1">
                <h3 className="font-display text-base font-bold text-neutral-950">{org.name}</h3>
                <p className="text-sm text-neutral-600">{org.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 Key Questions Guide (from /resources/selecting-contractor/) */}
      <section id="selecting-contractor" className="py-16 lg:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <RevealBlock className="lg:col-span-4 space-y-3">
              <p className="text-sm font-medium text-[#3E6B24]">Buyer’s Guide</p>
              <TextSplitReveal
                as="h2"
                shimmer="light"
                text="7 key questions to ask any roofing contractor."
                className="font-display text-3xl font-bold tracking-tight text-neutral-950"
              />
              <p className="text-sm leading-relaxed text-neutral-600">
                From DFW Urethane’s original resource guide — how to separate proven “performing contractors” from low-bid vendors.
              </p>
            </RevealBlock>

            <div className="lg:col-span-8 divide-y divide-neutral-200 border-y border-neutral-200">
              {SELECTING_CONTRACTOR_QUESTIONS.map((item, idx) => {
                const isOpen = openQ === idx;
                return (
                  <div key={item.number}>
                    <button
                      type="button"
                      onClick={() => setOpenQ(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="flex items-baseline gap-3 font-display text-base sm:text-lg font-semibold text-neutral-950 group-hover:text-[#3E6B24] transition-colors">
                        <span className="font-mono text-sm text-[#3E6B24] tabular-nums shrink-0">
                          {item.number}
                        </span>
                        <span>{item.question}</span>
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
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: ARCH_EASE }}
                          className="pb-6 pl-8 pr-8 text-sm sm:text-base leading-relaxed text-neutral-600"
                        >
                          {item.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Regional Service Area */}
      <SectionTransition seamTone="dark" className="py-16 lg:py-24 bg-[#0A0A0A] text-white arch-grid-dark">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-medium text-[#8CC152]">Service Footprint</p>
              <TextSplitReveal
                as="h2"
                shimmer="dark"
                text="Serving commercial facilities across four states."
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight"
              />
              <p className="text-base leading-relaxed text-neutral-300">
                Corporate mailing based in Forney, TX with office presence in Arlington, TX — mobilizing across Dallas–Fort Worth, Austin, San Antonio, Houston, Oklahoma, Louisiana, and Mississippi.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 mt-2 px-6 py-3 bg-[#3E6B24] hover:bg-[#2E521A] text-white text-sm font-medium rounded-sm transition-colors cursor-pointer"
              >
                <span>Get a Free Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {COMPANY.serviceAreas.map((area, idx) => (
                <div
                  key={area.state}
                  className="p-6 border border-white/10 hover:border-[#8CC152]/60 rounded-sm bg-white/[0.03] space-y-2 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-white">{area.state}</h3>
                    <span className="font-mono text-xs text-[#8CC152] tabular-nums">0{idx + 1}</span>
                  </div>
                  <p className="text-sm text-neutral-400">{area.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionTransition>

      {/* Official Links & Social Channels */}
      <section className="py-16 lg:py-20 bg-white border-t border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-medium text-[#3E6B24]">Verified Links &amp; Channels</p>
            <TextSplitReveal
              as="h2"
              shimmer="light"
              text="Official web presence, social profiles & industry partners."
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {EXTERNAL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 border border-neutral-200 rounded-sm bg-[#F4F6F3] hover:bg-white hover:border-neutral-300 transition-colors flex items-start justify-between gap-4"
              >
                <div>
                  <div className="text-sm font-semibold text-neutral-950 group-hover:text-[#3E6B24] transition-colors">
                    {link.label}
                  </div>
                  <div className="text-xs text-neutral-500 mt-1">{link.description}</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#3E6B24] shrink-0 mt-0.5 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

