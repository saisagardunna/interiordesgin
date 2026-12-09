'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn, ArrowUpRight, Sparkles, SlidersHorizontal, Check } from 'lucide-react'
import ImageLightboxModal, { LightboxItem } from './ImageLightboxModal'

export interface SpaceItem {
  id: string
  title: string
  category: 'Living' | 'Bedroom' | 'Kitchen' | 'Pooja' | 'Dining' | 'Renders'
  categoryLabel: string
  project: string
  src: string
  aspectRatio: string
  spanClass: string
  description: string
  isRender?: boolean
}

const spacesData: SpaceItem[] = [
  {
    id: 'space-pooja-1',
    title: 'Sacred Pooja Mandir Architecture',
    category: 'Pooja',
    categoryLabel: 'Pooja Mandir',
    project: 'The Courtyard Residence',
    src: '/images/services/pooja-room-design.jpg',
    aspectRatio: 'aspect-[3/4]',
    spanClass: 'col-span-12 sm:col-span-6 lg:col-span-3 sm:row-span-2',
    description: 'Vastu-oriented sacred prayer sanctuary with arched warm backlighting, intricate brass bells, and natural teakwood mandapam.',
  },
  {
    id: 'space-living-1',
    title: 'Curved Lounge & Chandelier Living',
    category: 'Living',
    categoryLabel: 'Living & Lounge',
    project: 'Mukunda Nilayam Residence',
    src: '/images/renders/20260622_181157.jpg',
    aspectRatio: 'aspect-[16/10]',
    spanClass: 'col-span-12 sm:col-span-6 lg:col-span-6',
    description: 'Double-height formal living suite featuring curved bouclé seating, bespoke brass chandelier, and fluted acoustic wall paneling.',
    isRender: true,
  },
  {
    id: 'space-kitchen-1',
    title: 'Radiance U-Shape Kitchen with Breakfast Bar',
    category: 'Kitchen',
    categoryLabel: 'Modular Kitchen',
    project: 'Modern Culinary Suite',
    src: '/images/kitchen/RadianceU.jpg',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'col-span-12 sm:col-span-6 lg:col-span-3',
    description: 'Black sintered marble waterfall counter paired with warm backlit fluted cabinetry and German soft-close mechanisms.',
  },
  {
    id: 'space-wardrobe-cane',
    title: 'Cane Royale Natural Rattan Wardrobe',
    category: 'Bedroom',
    categoryLabel: 'Master Bedroom',
    project: 'Handcrafted Joinery Suite',
    src: '/images/wardrobe/cane-royale-hinged-wardrobe.jpg',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'col-span-12 sm:col-span-6 lg:col-span-5',
    description: 'Natural woven cane rattan shutters set within rich solid teakwood framework with soft-close hinges.',
  },
  {
    id: 'space-kitchen-charcoal',
    title: 'Charcoal Modern U-Shape with Integrated Appliances',
    category: 'Kitchen',
    categoryLabel: 'Modular Kitchen',
    project: 'Contemporary Fit-Out',
    src: '/images/kitchen/charcoal-u-shape-modular-kitchen-design.jpg',
    aspectRatio: 'aspect-[16/10]',
    spanClass: 'col-span-12 sm:col-span-6 lg:col-span-4',
    description: 'Matte charcoal cabinetry with integrated washer, dishwasher and marble backsplash.',
  },
  {
    id: 'space-living-2',
    title: 'Architectural TV Credenza & Fluted Paneling',
    category: 'Living',
    categoryLabel: 'Living & Lounge',
    project: 'Vijay RV Sai Vanamali',
    src: '/images/sai-vanamali/sai-vanamali-2.jpg',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'col-span-12 sm:col-span-6 lg:col-span-3',
    description: 'Wall-hung Italian Statuario marble TV credenza paired with custom fluted timber paneling and indirect mood LED profile illumination.',
  },
  {
    id: 'space-wardrobe-dualis',
    title: 'Dualis Contemporary Hinged Wardrobe',
    category: 'Bedroom',
    categoryLabel: 'Master Bedroom',
    project: 'Master Dressing Suite',
    src: '/images/wardrobe/dualis-hinged-modular-wardrobe.jpg',
    aspectRatio: 'aspect-[16/10]',
    spanClass: 'col-span-12 sm:col-span-6 lg:col-span-6',
    description: 'Two-tone contrast facia with vertical routed finger-pull handles and full-height loft storage.',
  },
  {
    id: 'space-renders-1',
    title: 'Photorealistic 3D Spatial Visualization',
    category: 'Renders',
    categoryLabel: '3D Renders',
    project: 'Mukunda Nilayam Visualization',
    src: '/images/mukunda-nilayam/mukunda-1.jpg',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'col-span-12 sm:col-span-6 lg:col-span-3',
    description: 'Ultra-high-definition 3D rendering exploring daylight orientation, material reflection, and custom timber joinery before site execution.',
    isRender: true,
  },
  {
    id: 'space-wardrobe-nimbus',
    title: 'Nimbus Grey Matte Floor-to-Ceiling Wardrobe',
    category: 'Bedroom',
    categoryLabel: 'Master Bedroom',
    project: 'Modern Villa Suite',
    src: '/images/wardrobe/nimbus-grey-hinged-modular-wardrobe.jpg',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'col-span-12 sm:col-span-6 lg:col-span-3',
    description: 'Ultra-matte anti-scratch nimbus grey shutters with floor-to-ceiling loft storage and sleek hardware.',
  },
  {
    id: 'space-kitchen-nexus',
    title: 'Nexus Modular Island & Breakfast Bar',
    category: 'Kitchen',
    categoryLabel: 'Modular Kitchen',
    project: 'Open Plan Residence',
    src: '/images/kitchen/Nexus.jpg',
    aspectRatio: 'aspect-[16/10]',
    spanClass: 'col-span-12 sm:col-span-6 lg:col-span-6',
    description: 'Open island configuration with dual breakfast bar seating and ambient under-counter task illumination.',
  },
  {
    id: 'space-wardrobe-fluted',
    title: 'Tinted Fluted Glass Wardrobe Suite',
    category: 'Bedroom',
    categoryLabel: 'Master Bedroom',
    project: 'Luxury Walk-in Suite',
    src: '/images/wardrobe/8.jpg',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'col-span-12 sm:col-span-6 lg:col-span-3',
    description: 'Anti-fingerprint matte acrylic cabinetry with German soft-close Tandembox drawers and seamless quartz backsplash integration.',
  },
]

const filterTabs = [
  { key: 'all', label: 'All Spaces' },
  { key: 'Living', label: 'Living & Lounge' },
  { key: 'Bedroom', label: 'Master Bedroom' },
  { key: 'Kitchen', label: 'Modular Kitchen' },
  { key: 'Pooja', label: 'Pooja Mandir' },
  { key: 'Dining', label: 'Dining & Bar' },
  { key: 'Renders', label: '3D Renders' },
]

export default function BeautifulSpacesGallery() {
  const [activeTab, setActiveTab] = useState<string>('all')
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean
    currentIndex: number
  }>({
    isOpen: false,
    currentIndex: 0,
  })

  const filteredSpaces = useMemo(() => {
    if (activeTab === 'all') return spacesData
    return spacesData.filter((space) => space.category === activeTab)
  }, [activeTab])

  const lightboxItems: LightboxItem[] = useMemo(() => {
    return filteredSpaces.map((space) => ({
      src: space.src,
      title: space.title,
      desc: space.description,
      category: space.categoryLabel,
      projectTitle: space.project,
    }))
  }, [filteredSpaces])

  const handleOpenLightbox = (index: number) => {
    setLightboxState({
      isOpen: true,
      currentIndex: index,
    })
  }

  return (
    <section className="py-24 sm:py-28 px-6 md:px-12 max-w-[1440px] mx-auto w-full">
      {/* SECTION HEADER: Matches Image 5 verbatim */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <span className="s-label block mb-3">
          Spaces made to be lived in
        </span>
        <h2 className="font-serif font-normal ] text-[#1c211e] mb-4 text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
          Beautiful Spaces <i className="font-serif italic">Await you</i>
        </h2>
        <p className="font-sans text-xs sm:text-sm text-[#615c54] max-w-xl mx-auto leading-relaxed">
          Discover how every corner can become a story of style and comfort. Explore our real project photographs and photorealistic 3D renders.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 pt-8">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.key
            const count =
              tab.key === 'all'
                ? spacesData.length
                : spacesData.filter((s) => s.category === tab.key).length

            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`relative font-sans text-xs uppercase tracking-wider font-bold py-2.5 px-4 sm:px-5 rounded-full transition-colors cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'text-white'
                    : 'bg-[#f3f0ea] text-[#615c54] hover:bg-[#ebe7df] hover:text-[#1c211e]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeBentoTab"
                    className="absolute inset-0 bg-[#1c211e] rounded-full shadow-md z-0"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
                <span className={`relative z-10 text-[10px] font-mono ${isActive ? 'text-[#d8a86c]' : 'opacity-60'}`}>
                  ({count})
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* BENTO / MASONRY GRID (Matches Image 5 format) */}
      <motion.div
        layout
        className="grid grid-cols-12 gap-3.5 sm:gap-4 md:gap-5 w-full auto-rows-auto sm:auto-rows-[220px] lg:auto-rows-[230px] sm:grid-flow-dense"
      >
        <AnimatePresence>
          {filteredSpaces.map((space, index) => (
            <motion.div
              layout
              key={space.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className={`${space.spanClass} group relative ${space.aspectRatio} sm:aspect-auto overflow-hidden rounded-[4px] bg-[#efeae1] cursor-pointer select-none shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-2xl transition-all duration-500`}
              onClick={() => handleOpenLightbox(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handleOpenLightbox(index)
                }
              }}
            >
              <img
                src={space.src}
                alt={space.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
              />

              {/* Category / Render Badge on Top Left */}
              <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 pointer-events-none">
                <span className="bg-[#1c211e]/80 backdrop-blur-md text-white text-[10px] font-sans uppercase tracking-widest font-bold px-2.5 py-1 rounded-xs border border-white/10 shadow-sm">
                  {space.categoryLabel}
                </span>
                {space.isRender && (
                  <span className="bg-[#8a6531]/90 backdrop-blur-md text-white text-[9px] font-mono uppercase tracking-wider font-bold px-2 py-1 rounded-xs shadow-sm">
                    3D Render
                  </span>
                )}
              </div>

              {/* Subtle Studio Watermark in bottom-right corner */}
              <div className="absolute bottom-2.5 right-3 z-10 pointer-events-none select-none text-right">
                <span
                  className="font-serif text-[11px] sm:text-xs tracking-[0.25em] uppercase text-white/80 font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
                  style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                >
                  SAID
                </span>
              </div>

              {/* Hover Overlay with Room Title & Magnify Action */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5 text-white">
                <div className="flex items-end justify-between gap-3">
                  <div className="space-y-1 pr-2">
                    <span className="text-[10px] font-sans uppercase tracking-widest text-[#e0c08a] font-bold block">
                      {space.project}
                    </span>
                    <h3 className="font-serif text-sm sm:text-base font-normal text-white line-clamp-1 leading-snug">
                      {space.title}
                    </h3>
                    <p className="font-sans text-[11px] text-white/80 line-clamp-2 leading-relaxed hidden sm:block">
                      {space.description}
                    </p>
                  </div>
                  <span className="shrink-0 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center border border-white/30 shadow-md transform translate-y-1 group-hover:translate-y-0 transition-transform">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <ImageLightboxModal
        isOpen={lightboxState.isOpen}
        onClose={() => setLightboxState((prev) => ({ ...prev, isOpen: false }))}
        images={lightboxItems}
        currentIndex={lightboxState.currentIndex}
        onNavigate={(newIndex) =>
          setLightboxState((prev) => ({ ...prev, currentIndex: newIndex }))
        }
      />
    </section>
  )
}
