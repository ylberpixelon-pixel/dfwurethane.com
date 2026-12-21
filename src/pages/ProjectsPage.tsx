import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LANDMARK_PROJECTS,
  MEDIA,
  ORIGINAL_PHOTO_ARCHIVE,
  TESTIMONIALS,
  type ArchivePhotoItem,
  type PageId,
  type TestimonialItem,
} from '../data/content';
import { MediaFrame } from '../components/MediaFrame';
import {
  ARCH_EASE,
  ClipReveal,
  PageHeaderBackdrop,
  RevealBlock,
  SectionTransition,
  StaggerGrid,
  StaggerItem,
  StaggerScalePop,
  StaggerScalePopItem,
  TextSplitReveal,
} from '../components/MotionPrimitives';
import { VideoShowcase } from '../components/VideoShowcase';
import { FiveStars, ReviewsMarquee } from '../components/ReviewsMarquee';

interface ProjectsPageProps {
  onNavigate: (page: PageId) => void;
}

const FILTERS: { id: 'all' | TestimonialItem['category']; label: string }[] = [
  { id: 'all', label: 'All References' },
  { id: 'industrial', label: 'Industrial & Facilities' },
  { id: 'long-term', label: 'Multi-Decade Roofs' },
  { id: 'manufacturer', label: 'Manufacturer Partners' },
  { id: 'architecture', label: 'Architecture' },
];

const ARCHIVE_CATEGORIES = [
  'All',
  ...Array.from(new Set(ORIGINAL_PHOTO_ARCHIVE.map((p) => p.category))),
];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState<'all' | TestimonialItem['category']>('all');
  const [archiveCategory, setArchiveCategory] = useState<string>('All');
  const [lightboxPhoto, setLightboxPhoto] = useState<ArchivePhotoItem | null>(null);

  const filtered =
    filter === 'all' ? TESTIMONIALS : TESTIMONIALS.filter((t) => t.category === filter);

  const filteredArchive =
    archiveCategory === 'All'
      ? ORIGINAL_PHOTO_ARCHIVE
      : ORIGINAL_PHOTO_ARCHIVE.filter((p) => p.category === archiveCategory);

  return (
    <div className="pt-16 md:pt-[72px] bg-[#F4F6F3]">
      {/* Hero with real original dfwurethane.com Scottish Rite skyline photo */}
      <PageHeaderBackdrop
        image={MEDIA.realScottishRiteWide}
        imageAlt="Downtown Dallas skyline behind DFW Urethane crew spraying reflective coating over SPF at Scottish Rite"
        eyebrow="Proven Track Record"
        title="Commercial roofs measured in decades, not seasons."
        description="Every project, photograph, video spotlight, and client reference below comes from DFW Urethane’s documented history — including Anheuser-Busch, Texas Instruments, Scottish Rite Library & Museum, Billy Bob’s Texas, and L-3 Communications."
      />

      {/* Featured Case Evidence: L-3 Communications */}
      <SectionTransition seamTone="light" className="py-16 lg:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <ClipReveal className="lg:col-span-7">
              <MediaFrame
                src={MEDIA.realCrewRoof}
                alt="DFW Urethane crew installing commercial spray polyurethane foam roofing"
                className="aspect-[16/10] lg:h-full w-full rounded-sm"
              />
            </ClipReveal>

            <RevealBlock className="lg:col-span-5 flex flex-col justify-between space-y-8 border border-white/10 rounded-sm p-7 sm:p-9 bg-[#0A0A0A] text-white arch-grid-dark">
              <div className="space-y-4">
                <p className="text-xs font-mono text-[#8CC152] tabular-nums">
                  Verified Scale · L-3 Communications
                </p>
                <TextSplitReveal
                  as="h2"
                  shimmer="dark"
                  text="1,100,000 sq. ft."
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums"
                />
                <p className="text-base leading-relaxed text-neutral-300">
                  As retired Facilities Engineer Bob Woodworth reported, DFW Urethane delivered 1.1 million square feet of trouble-free roofing across vast commercial spans — with remarkably few service calls or issues.
                </p>
              </div>
              <div className="pt-5 border-t border-white/10 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="block text-xs text-neutral-400">System Focus</span>
                  <span className="font-semibold text-white">Seamless SPF Roofing</span>
                </div>
                <div>
                  <span className="block text-xs text-neutral-400">Client Contact</span>
                  <span className="font-semibold text-white">Bob Woodworth</span>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Landmark Case Studies from dfwurethane.com */}
          <div className="space-y-10 pt-4 border-t border-neutral-200">
            <RevealBlock className="max-w-2xl space-y-2">
              <p className="text-sm font-medium text-[#3E6B24]">Landmark Commercial Projects</p>
              <TextSplitReveal
                as="h2"
                shimmer="light"
                text="Featured installations from the archive."
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
              />
            </RevealBlock>

            <StaggerScalePop className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {LANDMARK_PROJECTS.map((project) => (
                <StaggerScalePopItem
                  key={project.id}
                  className="flex flex-col border border-neutral-200 hover:border-[#659240] rounded-sm overflow-hidden bg-[#F4F6F3] transition-colors duration-300 shadow-sm hover:shadow-lg"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <MediaFrame
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500">
                        <span className="font-mono text-[#3E6B24] tabular-nums">{project.metric}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-neutral-950">
                        {project.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-neutral-600">{project.summary}</p>
                    </div>
                    <div className="pt-3 border-t border-neutral-200 text-xs text-neutral-500">
                      <span className="font-medium text-neutral-800">{project.system}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{project.sector}</span>
                    </div>
                  </div>
                </StaggerScalePopItem>
              ))}
            </StaggerScalePop>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-neutral-200">
            <RevealBlock className="p-7 sm:p-9 border border-neutral-200 hover:border-[#659240] rounded-sm bg-[#F4F6F3] space-y-4 transition-colors">
              <p className="text-xs font-mono text-[#3E6B24] tabular-nums">
                1986 → 33+ Years · Dougherty Brothers Construction, Inc.
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-neutral-950">
                Single Roof Performing After Three Decades
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-neutral-600">
                A commercial roof sprayed by DFW Urethane in 1986 remained just as impressive 33 years later. That real-world longevity convinced Dougherty Brothers to apply spray polyurethane foam to their own metal buildings and residences as well.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.08} className="p-7 sm:p-9 border border-neutral-200 hover:border-[#659240] rounded-sm bg-[#F4F6F3] space-y-4 transition-colors">
              <p className="text-xs font-mono text-[#3E6B24] tabular-nums">
                ~35-Year Partnership · Utility Trailer of Dallas, Inc.
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-neutral-950">
                20° Cooler Shop &amp; 98% Less Office Noise
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-neutral-600">
                Nearly 35 years insulating reefer trailers. In late 2018, DFW Urethane insulated their new facility addition with 3.5&rdquo; closed-cell urethane foam and a bright white thermal barrier — leaving the new shop 20 degrees cooler and cutting 98% of shop noise from the offices.
              </p>
            </RevealBlock>
          </div>
        </div>
      </SectionTransition>

      {/* Project Videos & YouTube Channel */}
      <SectionTransition seamTone="dark" className="py-16 lg:py-24 bg-[#0A0A0A] text-white arch-grid-dark border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <VideoShowcase variant="dark" />
        </div>
      </SectionTransition>

      {/* Complete Original Website Photo Archive */}
      <SectionTransition seamTone="light" id="photo-archive" className="py-16 lg:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <RevealBlock className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#3E6B24]">Original Website Gallery</p>
              <TextSplitReveal
                as="h2"
                shimmer="light"
                text="Field photography from dfwurethane.com."
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
              />
              <p className="text-base text-neutral-600">
                Every recovered photograph across the original website — commercial SPF crews, Scottish Rite Downtown Dallas, Billy Bob’s Texas, Shared Housing Center, Santa’s Helpers, and archived blog visuals. Select any photo to inspect it larger.
              </p>
            </RevealBlock>

            <div
              className="flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="Filter original website photo archive"
            >
              {ARCHIVE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={archiveCategory === cat}
                  onClick={() => setArchiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                    archiveCategory === cat
                      ? 'bg-[#3E6B24] text-white'
                      : 'bg-[#F4F6F3] text-neutral-600 border border-neutral-200 hover:text-neutral-950'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <StaggerGrid
            key={archiveCategory}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4"
            stagger={0.03}
          >
            {filteredArchive.map((photo) => (
              <StaggerItem key={photo.id}>
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="group w-full h-full text-left flex flex-col border border-neutral-200 rounded-sm overflow-hidden bg-[#F4F6F3] hover:border-[#3E6B24] transition-colors cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-2.5 space-y-0.5 flex-1">
                    <div className="text-[11px] font-medium text-[#3E6B24] truncate">
                      {photo.category}
                    </div>
                    <div className="text-xs font-semibold text-neutral-900 leading-snug line-clamp-2">
                      {photo.title}
                    </div>
                  </div>
                </button>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </SectionTransition>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[110] bg-[#0A0A0A]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxPhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: ARCH_EASE }}
              className="relative max-w-4xl w-full bg-[#111111] border border-white/15 rounded-sm overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-10 p-2 bg-[#0A0A0A]/80 hover:bg-[#3E6B24] text-white rounded-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="bg-black flex items-center justify-center max-h-[72vh] overflow-hidden">
                <img
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto object-contain"
                />
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white border-t border-white/10">
                <div>
                  <div className="text-xs font-medium text-[#8CC152]">{lightboxPhoto.category}</div>
                  <div className="font-display text-lg font-bold">{lightboxPhoto.title}</div>
                  <p className="text-xs text-neutral-300 mt-0.5">{lightboxPhoto.alt}</p>
                </div>
                <span className="font-mono text-[11px] text-neutral-400 shrink-0 tabular-nums">
                  {lightboxPhoto.dimensions} px
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Client Testimonials Directory */}
      <section className="py-16 lg:py-24 bg-[#F4F6F3]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-sm font-medium text-[#3E6B24]">Verified References</p>
              <TextSplitReveal
                as="h2"
                shimmer="light"
                text="What clients & partners say."
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
              />
            </div>

            <div
              className="flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="Filter client testimonials"
            >
              {FILTERS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === opt.id}
                  onClick={() => setFilter(opt.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                    filter === opt.id
                      ? 'bg-[#0A0A0A] text-white'
                      : 'bg-white text-neutral-600 border border-neutral-200 hover:text-neutral-950'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="-mx-5 sm:-mx-8 lg:mx-0">
            <ReviewsMarquee items={TESTIMONIALS} variant="light" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <RevealBlock
                key={item.id}
                className="bg-white border border-neutral-200 rounded-sm p-7 flex flex-col justify-between space-y-6 hover:border-[#659240]/60 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <FiveStars variant="light" />
                    <span className="text-[11px] font-mono text-[#3E6B24] tabular-nums">5.0</span>
                  </div>
                  <p className="text-xs font-mono text-[#3E6B24] tabular-nums">
                    {item.highlight}
                  </p>
                  <blockquote className="text-base leading-relaxed text-neutral-900 font-medium">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <div className="pt-4 border-t border-neutral-100">
                  <div className="text-sm font-semibold text-neutral-950">{item.author}</div>
                  <div className="text-xs text-neutral-500 mt-0.5">
                    {item.role} · {item.organization}
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>

          <div className="bg-[#0A0A0A] text-white rounded-sm p-7 sm:p-10 arch-grid-dark border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-xs font-medium text-[#8CC152]">References &amp; Walkthroughs</p>
              <p className="text-sm sm:text-base text-neutral-200">
                Want to speak with local commercial references or schedule a rooftop walkthrough?
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#3E6B24] hover:bg-[#2E521A] text-white text-sm font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Request Inspection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

