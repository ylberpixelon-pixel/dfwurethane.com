import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, MEDIA, SERVICES, type PageId } from '../data/content';

interface FooterProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0A0A0A] text-neutral-300 border-t border-white/10 arch-grid-dark overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#3E6B24] via-[#8CC152] to-transparent"
      />
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-14 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center cursor-pointer"
              aria-label="DFW Urethane home"
            >
              <img
                src={MEDIA.logoWhite}
                alt="DFW Urethane"
                className="h-10 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </button>
            <p className="text-sm leading-relaxed text-neutral-400 max-w-sm">
              {COMPANY.legalName} — Founded in {COMPANY.founded}. {COMPANY.taglineShort}. Commercial spray polyurethane foam roofing, GE Enduris™ silicone roof coatings, Neogard Permathane II systems, and industrial insulation across TX, OK, LA, and MS.
            </p>
            <p className="text-xs font-mono text-neutral-400 tabular-nums">
              BBB Accredited A+ since {COMPANY.bbbAccreditedSince} · Bonded up to {COMPANY.bondingCapacity}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#3E6B24] hover:bg-[#2E521A] text-white text-xs font-semibold rounded-sm transition-colors cursor-pointer"
            >
              <span>Request Free Estimate</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'services', label: 'Services' },
                  { id: 'systems', label: 'Roof Systems' },
                  { id: 'projects', label: 'Case Studies & Reviews' },
                  { id: 'about', label: 'About & Community' },
                  { id: 'contact', label: 'Free Estimate' },
                ] as { id: PageId; label: string }[]
              ).map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">Core Services</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', service.id)}
                    className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {service.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <div className="space-y-3 text-sm">
              <a
                href={COMPANY.phoneDallasHref}
                className="flex items-start gap-2.5 text-neutral-300 hover:text-white transition-colors font-mono tabular-nums"
              >
                <Phone className="w-4 h-4 mt-0.5 text-[#8CC152] shrink-0" />
                <span>
                  {COMPANY.phoneDallas}
                  <span className="block text-xs font-sans text-neutral-400">Dallas Metro</span>
                </span>
              </a>
              <a
                href={COMPANY.phoneFortWorthHref}
                className="flex items-start gap-2.5 text-neutral-300 hover:text-white transition-colors font-mono tabular-nums"
              >
                <Phone className="w-4 h-4 mt-0.5 text-[#8CC152] shrink-0" />
                <span>
                  {COMPANY.phoneFortWorth}
                  <span className="block text-xs font-sans text-neutral-400">Fort Worth Metro</span>
                </span>
              </a>
              <a
                href={COMPANY.emailHref}
                className="flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#8CC152] shrink-0" />
                <span>{COMPANY.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-neutral-400">
                <MapPin className="w-4 h-4 mt-0.5 text-neutral-400 shrink-0" />
                <div className="space-y-1">
                  <a
                    href={COMPANY.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block hover:text-white transition-colors"
                  >
                    {COMPANY.officeAddress}
                  </a>
                  <span className="block text-xs text-neutral-500">Mail: {COMPANY.mailingAddress}</span>
                  <span className="block text-xs font-mono tabular-nums">Fax: {COMPANY.fax}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            &copy; {year} {COMPANY.legalName} ({COMPANY.name}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={COMPANY.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>Facebook</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={COMPANY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={COMPANY.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>X</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={COMPANY.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>YouTube</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={COMPANY.spfaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>SPFA</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={COMPANY.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>dfwurethane.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
