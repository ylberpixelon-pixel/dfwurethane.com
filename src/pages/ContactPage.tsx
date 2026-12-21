import React from 'react';
import { Mail, MapPin, Phone, Printer } from 'lucide-react';
import { COMPANY, MEDIA } from '../data/content';
import { InspectionForm } from '../components/InspectionForm';
import {
  PageHeaderBackdrop,
  RevealBlock,
  SectionTransition,
  TextSplitReveal,
} from '../components/MotionPrimitives';

export function ContactPage() {
  return (
    <div className="pt-16 md:pt-[72px] bg-[#F4F6F3]">
      {/* Hero with real original dfwurethane.com Shared Housing Center truck photo */}
      <PageHeaderBackdrop
        image={MEDIA.realSharedHousing}
        imageAlt="DFW Urethane truck parked outside Shared Housing Center in Deep Ellum, Dallas"
        eyebrow="Schedule an Inspection"
        title="Talk directly with commercial roofing specialists."
        description="Call our Dallas or Fort Worth numbers, email John Ewell directly, or share your building details below to request an on-site roof evaluation and written estimate."
      />

      {/* Main Content */}
      <SectionTransition seamTone="light" className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Contact Directory */}
            <RevealBlock className="lg:col-span-5 space-y-8">
              <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden shadow-xs">
                <div className="bg-[#0A0A0A] text-white px-6 py-5 border-b-2 border-[#659240] arch-grid-dark">
                  <p className="text-xs font-medium text-[#8CC152]">Direct Dispatch &amp; Estimates</p>
                  <p className="font-display text-lg font-bold tracking-tight mt-0.5">
                    DFW Urethane · Since {COMPANY.founded}
                  </p>
                  <p className="text-xs font-mono text-neutral-400 tabular-nums mt-1">
                    BBB A+ Accredited · {COMPANY.bondingCapacity} Bonded Capacity
                  </p>
                </div>

                <div className="divide-y divide-neutral-200">
                  <a
                    href={COMPANY.phoneDallasHref}
                    className="group p-6 flex items-start gap-4 hover:bg-[#F4F6F3] transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#3E6B24] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-medium text-neutral-500">Dallas Metro</div>
                      <div className="font-mono text-xl font-medium text-neutral-950 group-hover:text-[#3E6B24] transition-colors tabular-nums mt-0.5">
                        {COMPANY.phoneDallas}
                      </div>
                    </div>
                  </a>

                  <a
                    href={COMPANY.phoneFortWorthHref}
                    className="group p-6 flex items-start gap-4 hover:bg-[#F4F6F3] transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#3E6B24] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-medium text-neutral-500">Fort Worth Metro</div>
                      <div className="font-mono text-xl font-medium text-neutral-950 group-hover:text-[#3E6B24] transition-colors tabular-nums mt-0.5">
                        {COMPANY.phoneFortWorth}
                      </div>
                    </div>
                  </a>

                  <a
                    href={COMPANY.emailHref}
                    className="group p-6 flex items-start gap-4 hover:bg-[#F4F6F3] transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[#3E6B24] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-medium text-neutral-500">Direct Email</div>
                      <div className="text-base font-semibold text-neutral-950 group-hover:text-[#3E6B24] transition-colors break-all mt-0.5">
                        {COMPANY.email}
                      </div>
                    </div>
                  </a>

                  <div className="p-6 flex items-start gap-4">
                    <Printer className="w-5 h-5 text-neutral-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-medium text-neutral-500">Fax</div>
                      <div className="font-mono text-base text-neutral-800 tabular-nums mt-0.5">
                        {COMPANY.fax}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-neutral-400 mt-0.5 shrink-0" />
                    <div className="space-y-2.5">
                      <div>
                        <div className="text-xs font-medium text-neutral-500">Arlington Office</div>
                        <div className="text-sm font-medium text-neutral-950 mt-0.5">
                          {COMPANY.officeAddress}
                        </div>
                        <a
                          href={COMPANY.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-xs font-medium text-[#3E6B24] hover:underline mt-0.5"
                        >
                          Open in Google Maps
                        </a>
                      </div>
                      <div className="pt-2 border-t border-neutral-100">
                        <div className="text-xs font-medium text-neutral-500">Corporate Mailing Address</div>
                        <div className="text-sm font-medium text-neutral-950 mt-0.5">
                          {COMPANY.legalName}
                        </div>
                        <div className="text-xs text-neutral-600">{COMPANY.mailingAddress}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-neutral-200 rounded-sm p-6 space-y-3">
                <TextSplitReveal
                  as="h2"
                  shimmer="light"
                  text="What to expect during your evaluation"
                  className="font-display text-lg font-bold text-neutral-950"
                />
                <ul className="space-y-2.5 text-sm text-neutral-600 leading-relaxed">
                  <li>· Honest assessment of whether repair, silicone restoration, or SPF roofing fits best.</li>
                  <li>· Evaluation of deck condition, penetrations, drainage, and ponding water areas.</li>
                  <li>· Clear written proposal incorporating independent outside inspection standards.</li>
                  <li>· Service across DFW, Austin, San Antonio, Texas, Oklahoma, Louisiana, and Mississippi.</li>
                </ul>
              </div>
            </RevealBlock>

            {/* Validated Request Form */}
            <RevealBlock delay={0.08} className="lg:col-span-7 space-y-5">
              <div className="space-y-1">
                <TextSplitReveal
                  as="h2"
                  shimmer="light"
                  text="Commercial Roof Inspection Request"
                  className="font-display text-2xl font-bold tracking-tight text-neutral-950"
                />
                <p className="text-sm text-neutral-600">
                  Share your facility location and current roof type to help us prepare. Every request is routed to {COMPANY.email}.
                </p>
              </div>
              <InspectionForm variant="light" />
            </RevealBlock>
          </div>
        </div>
      </SectionTransition>
    </div>
  );
}
