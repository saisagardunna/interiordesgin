'use client'

import { useState, useMemo, useCallback } from 'react'
import Link from 'next/link'
import {
  ZoomIn,
  ArrowRight,
  FolderKanban,
  Grid3X3,
  Sparkles,
  ArrowUpRight,
  Maximize2,
} from 'lucide-react'
import { PageHero, RevealImage } from '@/components/Motion'
import ImageBreak from '@/components/ImageBreak'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { RevealSection } from '@/components/ScrollAnimation'
import ImageLightboxModal, { LightboxItem } from '@/components/ImageLightboxModal'
import {
  projectsData,
  allPortfolioPhotos,
  PortfolioPhoto,
  ProjectData,
} from '@/lib/projectsData'

export interface PortfolioCategoryConfig {
  id: string
  category: string
  eyebrow: string
  title: string
  subtitle: string
}

export const portfolioCategories: PortfolioCategoryConfig[] = [
  {
    id: 'luxury-residences',
    category: 'Residential',
    eyebrow: 'Residence',
    title: 'Luxury residence interior design',
    subtitle:
      'Designing bespoke luxury residences with timeless elegance, personalized styling, and modern functionality for sophisticated living.',
  },
  {
    id: 'commercial',
    category: 'Commercial',
    eyebrow: 'Commercial & workplace',
    title: 'Commercial interior design',
    subtitle:
      'Delivering premium corporate workplaces, executive suites, laboratories, and functional modern commercial environments.',
  },
  {
    id: 'kitchens-wardrobes',
    category: 'Kitchens & Wardrobes',
    eyebrow: 'Joinery & modular',
    title: 'Modular kitchen & wardrobe design',
    subtitle:
      'Precision-engineered German hardware, quartz waterfall islands, acrylic finishes, and custom luxury walk-in wardrobes.',
  },
  {
    id: 'lighting',
    category: 'Lighting',
    eyebrow: 'Lighting architecture',
    title: 'Architectural lighting & ceiling design',
    subtitle:
      'Curated ambient ceiling fixtures, magnetic track profiles, warm cove illumination, and bespoke decorative chandeliers.',
  },
]


interface RhythmicRow {
  rowType: 'four' | 'three' | 'two' | 'single'
  items: PortfolioPhoto[]
  startIndex: number
}

/**
 * Chunks photos into alternating rhythmic rows:
 * Row 1: 4 photos across the container
 * Row 2: 3 photos across the container
 * Row 3: 4 photos across the container
 * Row 4: 3 photos across the container
 * Matches the reference luxury interior design gallery structure.
 */
function chunkPhotosIntoRhythmicRows(photos: PortfolioPhoto[]): RhythmicRow[] {
  const rows: RhythmicRow[] = []
  let index = 0
  let isFour = true

  while (index < photos.length) {
    const targetSize = isFour ? 4 : 3
    const chunk = photos.slice(index, index + targetSize)

    let rowType: 'four' | 'three' | 'two' | 'single' = 'four'
    if (chunk.length === 4) rowType = 'four'
    else if (chunk.length === 3) rowType = 'three'
    else if (chunk.length === 2) rowType = 'two'
    else rowType = 'single'

    rows.push({
      rowType,
      items: chunk,
      startIndex: index,
    })

    index += targetSize
    isFour = !isFour
  }

  return rows
}

/**
 * Individual Image Card
 * Clean, borderless image presentation with subtle rounded corners and "SAID" watermark
 * on the bottom right (matching "HBI" in reference design).
 */
function GalleryPhotoCard({
  photo,
  aspectRatio = 'aspect-[4/3]',
  onClick,
}: {
  photo: PortfolioPhoto
  aspectRatio?: string
  onClick: () => void
}) {
  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick()
        }
      }}
      data-cursor="View"
      className={`group s-sheen relative w-full ${aspectRatio} overflow-hidden rounded-[4px] bg-[var(--sand)] cursor-pointer select-none ring-1 ring-black/5 shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:shadow-[0_40px_70px_-35px_rgba(23,32,27,0.6)] hover:-translate-y-1 transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]`}
    >
      <img
        src={photo.src}
        alt={photo.title}
        loading="lazy"
        className="w-full h-full object-cover transition-[transform,filter] duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:saturate-[1.1]"
      />

      {/* Subtle Studio Monogram/Watermark in bottom-right corner (matches reference site) */}
      <div className="absolute bottom-2.5 right-3 z-10 pointer-events-none select-none text-right">
        <span
          className="font-serif text-[11px] sm:text-xs tracking-[0.25em] uppercase text-white/80 font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
          style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
        >
          SAID
        </span>
      </div>

      {/* Elegant Hover Overlay with Room/Photo Title & Magnify Icon */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f1411]/90 via-[#0f1411]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 sm:p-5 text-white">
        <div className="flex items-end justify-between gap-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <div className="space-y-1 pr-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#e0c08a] font-bold block">
              {photo.projectTitle}
            </span>
            <p className="font-serif text-sm sm:text-base font-normal text-white line-clamp-1 leading-snug">
              {photo.title}
            </p>
          </div>
          <span className="shrink-0 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center border border-white/30 shadow-md transform translate-y-1 group-hover:translate-y-0 transition-transform">
            <ZoomIn className="w-4 h-4 text-white" />
          </span>
        </div>
      </div>
    </div>
  )
}

export default function PortfolioPage() {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all')
  const [viewMode, setViewMode] = useState<'gallery' | 'projects'>('projects')

  // Lightbox Modal state
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean
    images: LightboxItem[]
    currentIndex: number
  }>({
    isOpen: false,
    images: [],
    currentIndex: 0,
  })

  // Open Lightbox handler
  const handleOpenLightbox = useCallback(
    (photoList: PortfolioPhoto[], photoIndex: number) => {
      const items: LightboxItem[] = photoList.map((p) => ({
        src: p.src,
        title: p.title,
        desc: p.desc,
        category: p.category,
        projectTitle: p.projectTitle,
        slug: p.projectSlug,
      }))

      setLightboxState({
        isOpen: true,
        images: items,
        currentIndex: Math.min(Math.max(photoIndex, 0), items.length - 1),
      })
    },
    []
  )

  const handleCloseLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }))
  }, [])

  const handleNavigateLightbox = useCallback((newIndex: number) => {
    setLightboxState((prev) => ({ ...prev, currentIndex: newIndex }))
  }, [])

  // All projects list
  const allProjectsList: ProjectData[] = useMemo(() => Object.values(projectsData), [])

  // Group photos by category config
  const categorizedSections = useMemo(() => {
    return portfolioCategories.map((catConfig) => {
      const photos = allPortfolioPhotos.filter((p) =>
        p.category.toLowerCase().includes(catConfig.category.toLowerCase())
      )
      const rows = chunkPhotosIntoRhythmicRows(photos)
      return {
        ...catConfig,
        photos,
        rows,
      }
    })
  }, [])

  // Filtered sections to display
  const displayedSections = useMemo(() => {
    if (activeCategoryFilter === 'all') {
      return categorizedSections
    }
    return categorizedSections.filter((sec) => sec.id === activeCategoryFilter)
  }, [activeCategoryFilter, categorizedSections])

  // Filtered projects for Project Mode
  const filteredProjects = useMemo(() => {
    if (activeCategoryFilter === 'all') return allProjectsList
    const targetCat = portfolioCategories.find((c) => c.id === activeCategoryFilter)?.category
    if (!targetCat) return allProjectsList
    return allProjectsList.filter((p) =>
      p.category.toLowerCase().includes(targetCat.toLowerCase())
    )
  }, [activeCategoryFilter, allProjectsList])

  return (
    <main className="min-h-screen w-full bg-[#f3f0ea] text-[#1c211e] selection:bg-[#1c211e] selection:text-[#f3f0ea] flex flex-col justify-between overflow-x-hidden">
      <Navbar />

      <PageHero
        label="Portfolio archive"
        lines={['Made for the', 'everyday.']}
        image="/images/courtyard/tt-house-psa-architecture_10.jpg"
        intro="Real homes, workplaces and photorealistic renders from our studio. Filter by space, or open a project album to walk through it room by room."
      />
      <div className="pb-24">
        {/* Top Filter and Controls Bar */}
        <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-10 sm:mb-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#e2ddd3]">
            {/* Category Filter Pills (Matches luxury UI) */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <button
                onClick={() => setActiveCategoryFilter('all')}
                className={`relative text-sm font-medium px-4 py-2 rounded-full transition-colors duration-500 cursor-pointer border ${
                  activeCategoryFilter === 'all'
                    ? 'text-white border-transparent'
                    : 'bg-transparent border-[#e2ddd3] text-[#4b4741] hover:border-[#1c211e] hover:text-[#1c211e] hover:-translate-y-0.5'
                }`}
              >
                {activeCategoryFilter === 'all' && (
                  <motion.span layoutId="portfolio-filter" className="absolute inset-0 -z-0 rounded-full bg-[var(--kadappa)]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">All Designs</span>
                <span className="relative ml-1.5 opacity-60 text-[10px] font-mono">
                  ({allPortfolioPhotos.length})
                </span>
              </button>

              {portfolioCategories.map((cat) => {
                const count = allPortfolioPhotos.filter((p) =>
                  p.category.toLowerCase().includes(cat.category.toLowerCase())
                ).length
                const isActive = activeCategoryFilter === cat.id

                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategoryFilter(cat.id)}
                    className={`relative text-sm font-medium px-4 py-2 rounded-full transition-[color,border-color,transform] duration-500 cursor-pointer border ${
                      isActive
                        ? 'text-white border-transparent'
                        : 'bg-transparent border-[#e2ddd3] text-[#4b4741] hover:border-[#1c211e] hover:text-[#1c211e] hover:-translate-y-0.5'
                    }`}
                  >
                    {isActive && (
                      <motion.span layoutId="portfolio-filter" className="absolute inset-0 -z-0 rounded-full bg-[var(--kadappa)]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                    <span className="relative">{cat.category}</span>
                    <span className="relative ml-1.5 opacity-60 text-[10px] font-mono">
                      ({count})
                    </span>
                  </button>
                )
              })}
            </div>

            {/* View Switcher: Gallery Mode vs Album Projects */}
            <div className="flex items-center p-1 rounded-full border border-[#e2ddd3] shrink-0 self-start md:self-auto">
              <button
                onClick={() => setViewMode('gallery')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-500 cursor-pointer ${
                  viewMode === 'gallery'
                    ? 'bg-[#1c211e] text-white'
                    : 'text-[#615c54] hover:text-[#1c211e]'
                }`}
                title="View in 4-column and 3-column rhythmic editorial gallery"
              >
                <Grid3X3 className="w-3.5 h-3.5" />
                <span>All photographs</span>
              </button>
              <button
                onClick={() => setViewMode('projects')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-500 cursor-pointer ${
                  viewMode === 'projects'
                    ? 'bg-[#1c211e] text-white'
                    : 'text-[#615c54] hover:text-[#1c211e]'
                }`}
                title="View grouped by project albums"
              >
                <FolderKanban className="w-3.5 h-3.5" />
                <span>Projects ({filteredProjects.length})</span>
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* VIEW 1: THE REQUESTED 4-THEN-3 RHYTHMIC EDITORIAL GALLERY VIEW */}
        {/* ============================================================== */}
        {viewMode === 'gallery' && (
          <div className="space-y-16 sm:space-y-24">
            {displayedSections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="px-6 md:px-12 max-w-[1440px] mx-auto w-full scroll-mt-28"
              >
                {/* SECTION HEADER: Matches user reference screenshot exactly */}
                <div className="mb-6 sm:mb-8 text-left">
                  <span className="s-label block mb-3">
                    {section.eyebrow}
                  </span>
                  <h2 className="font-serif text-[clamp(2rem,4vw,3.6rem)] leading-[1.02] tracking-[-0.03em] text-[#1c211e] mb-3">
                    {section.title}
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-[#615c54] max-w-3xl leading-relaxed">
                    {section.subtitle}
                  </p>
                </div>

                {/* THE RHYTHMIC IMAGE GRID (Alternating 4-col then 3-col rows) */}
                <div className="flex flex-col gap-3 md:gap-4 w-full">
                  {section.rows.map((row, rowIndex) => (
                    <div key={`row-${section.id}-${rowIndex}`} className="w-full">
                      {/* Row with 4 Images (Matches Row 1 of reference image) */}
                      {row.rowType === 'four' && (
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 w-full">
                          {row.items.map((photo, itemIdx) => (
                            <GalleryPhotoCard
                              key={photo.id}
                              photo={photo}
                              aspectRatio="aspect-[4/3]"
                              onClick={() =>
                                handleOpenLightbox(
                                  section.photos,
                                  row.startIndex + itemIdx
                                )
                              }
                            />
                          ))}
                        </div>
                      )}

                      {/* Row with 3 Images (Matches Row 2 of reference image) */}
                      {row.rowType === 'three' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 w-full">
                          {row.items.map((photo, itemIdx) => (
                            <GalleryPhotoCard
                              key={photo.id}
                              photo={photo}
                              aspectRatio="aspect-[16/10] sm:aspect-[4/3]"
                              onClick={() =>
                                handleOpenLightbox(
                                  section.photos,
                                  row.startIndex + itemIdx
                                )
                              }
                            />
                          ))}
                        </div>
                      )}

                      {/* Fallback for Remaining 2 Images */}
                      {row.rowType === 'two' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 w-full">
                          {row.items.map((photo, itemIdx) => (
                            <GalleryPhotoCard
                              key={photo.id}
                              photo={photo}
                              aspectRatio="aspect-[16/10] sm:aspect-[16/9]"
                              onClick={() =>
                                handleOpenLightbox(
                                  section.photos,
                                  row.startIndex + itemIdx
                                )
                              }
                            />
                          ))}
                        </div>
                      )}

                      {/* Fallback for Remaining 1 Image */}
                      {row.rowType === 'single' && (
                        <div className="grid grid-cols-1 max-w-4xl mx-auto gap-3 md:gap-4 w-full">
                          {row.items.map((photo, itemIdx) => (
                            <GalleryPhotoCard
                              key={photo.id}
                              photo={photo}
                              aspectRatio="aspect-[16/9]"
                              onClick={() =>
                                handleOpenLightbox(
                                  section.photos,
                                  row.startIndex + itemIdx
                                )
                              }
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Sub-footer for category section */}
                <div className="mt-5 flex items-center justify-between text-xs text-[#615c54] border-t border-[#ebe7df] pt-3 px-1">
                  <span className="flex items-center gap-1.5 font-sans">
                    <Sparkles className="w-3.5 h-3.5 text-[#8a6531]" />
                    <span>
                      Showing <strong>{section.photos.length}</strong> photographs in {section.title}
                    </span>
                  </span>
                  <span className="font-sans text-[11px] text-[#8a6531] font-semibold flex items-center gap-1">
                    <Maximize2 className="w-3 h-3" /> Click any photo to magnify &amp; explore
                  </span>
                </div>
              </section>
            ))}
          </div>
        )}

        {/* ============================================================== */}
        {/* VIEW 2: PROJECT ALBUM CARDS                                     */}
        {/* ============================================================== */}
        {viewMode === 'projects' && filteredProjects.length > 0 && (
          <section className="px-6 md:px-12 max-w-[1440px] mx-auto w-full">
            {/* Featured project: one wide, full-bleed card */}
            {(() => {
              const featured = filteredProjects[0]
              return (
                <Link
                  href={`/projects/${featured.slug}`}
                  className="group relative block overflow-hidden rounded-[4px] bg-[#1c211e] aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]"
                >
                  <RevealImage
                    src={featured.image}
                    alt={featured.title}
                    parallax={4}
                    priority
                    className="!absolute inset-0 h-full w-full"
                    imgClassName="object-cover object-center"
                    sizes="100vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(28,33,30,0)_20%,rgba(28,33,30,.92)_100%)] sm:bg-[linear-gradient(180deg,rgba(28,33,30,0)_35%,rgba(28,33,30,.85)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 text-[#f3f0ea]">
                    <div className="max-w-2xl">
                      <p className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.08em] text-[#e0c08a] [text-shadow:0_1px_10px_rgba(0,0,0,.5)]">
                        <span className="inline-block w-8 h-px bg-current" />
                        Featured project · {featured.number}
                      </p>
                      <h2 className="mt-4 font-serif font-normal !text-[#f3f0ea] text-[clamp(2rem,3.8vw,3.6rem)] leading-[1.02] tracking-[-0.03em]">
                        {featured.title}
                      </h2>
                      <p className="mt-4 hidden sm:block text-[15px] leading-relaxed text-white/75 max-w-xl">{featured.intro}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-3 text-[13px] sm:text-sm text-white/85 lg:justify-end shrink-0">
                      <span>{featured.category}</span>
                      <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#c8a165]" />
                      <span>{featured.location}</span>
                      <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#c8a165]" />
                      <span>{featured.gallery.length} photographs</span>
                      <span className="ml-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#f3f0ea] text-[#1c211e] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45">
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })()}

            {/* The rest: a three-column editorial grid; the middle column is arch-masked and set lower */}
            {filteredProjects.length > 1 && (
              <div className="mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-14 md:gap-y-20 lg:pb-16">
                {filteredProjects.slice(1).map((project, i) => {
                  const middle = i % 3 === 1
                  return (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className={`group block ${middle ? 'lg:translate-y-16' : ''}`}
                    >
                      <div
                        className={`relative aspect-[4/5] w-full overflow-hidden bg-[#e2ddd3] ${
                          middle ? 'rounded-[4px] lg:rounded-t-full lg:rounded-b-none' : 'rounded-[4px]'
                        }`}
                      >
                        <RevealImage
                          src={project.image}
                          alt={project.title}
                          parallax={4}
                          delay={(i % 3) * 0.08}
                          className="!absolute inset-0 h-full w-full"
                          imgClassName="object-cover object-center"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(28,33,30,0)_45%,rgba(28,33,30,.8)_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 flex items-end justify-between text-[#f3f0ea] opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                          <span className="text-[13px] text-white/85">
                            {project.gallery.length} photographs · {project.location}
                          </span>
                          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f3f0ea] text-[#1c211e]">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                        <span className="absolute top-4 left-4 rounded-full bg-[#faf8f4]/90 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#1c211e]">
                          {project.category}
                        </span>
                      </div>
                      <div className="mt-5 flex items-start gap-4">
                        <span className="font-serif text-[22px] leading-none text-[#8a6531] tabular-nums pt-1">{project.number}</span>
                        <div className="min-w-0">
                          <h3 className="font-serif text-[clamp(1.5rem,2vw,1.9rem)] leading-[1.1] tracking-[-0.02em] text-[#1c211e] transition-colors duration-500 group-hover:text-[#8a6531]">
                            {project.title}
                          </h3>
                          <p className="mt-1.5 text-[13px] text-[#615c54]">
                            {project.category} · {project.location}
                          </p>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </section>
        )}
      </div>

      {/* High-Definition Interactive Lightbox Modal with Magnifier Loupe & Arrows */}
      <ImageLightboxModal
        isOpen={lightboxState.isOpen}
        onClose={handleCloseLightbox}
        images={lightboxState.images}
        currentIndex={lightboxState.currentIndex}
        onNavigate={handleNavigateLightbox}
      />

      <ImageBreak
        src="/images/slider/slide-1.jpg"
        alt="A finished Satwika living room"
        label="Your space, next"
        title="Every home here began as a *conversation.*"
        caption="Tell us how you live and we will design the rooms around it — from the first sketch to the last brass handle."
        cta={{ label: 'Start your project', href: '/contact' }}
      />

      <Footer />
    </main>
  )
}
