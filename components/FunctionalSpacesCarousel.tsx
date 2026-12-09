'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'

export interface FunctionalSpaceItem {
  id: string
  title: string
  tag: string
  src: string
  href: string
  description: string
  specs: string[]
  accentColor?: string
}

const functionalSpaces: FunctionalSpaceItem[] = [
  {
    id: 'kitchen-tiles',
    title: 'Kitchen Ergonomics',
    tag: 'Culinary Architecture',
    src: '/images/kitchen/RadianceU.jpg',
    href: '/services/modular-kitchens',
    description:
      'This is where culinary preparation and high daily traffic intersect. We specify moisture-resistant Action TESA HDHMR, Blum soft-close Tandembox drawers, and seamless anti-bacterial sintered stone.',
    specs: ['IS:710 Marine BWR Plywood', 'Blum Soft-Close Mechanism', '20mm Heat-Resistant Quartz'],
  },
  {
    id: 'bathroom-tiles',
    title: 'Spa-Inspired Bathrooms',
    tag: 'Hygiene & Wellness',
    src: '/images/services/bathroom-fitout.jpg',
    href: '/services/bathroom-fitout',
    description:
      'This is the place where hygiene and safety are most important. We select R10 anti-slip large-format porcelain slabs, Grohe thermostatic shower mixers, and concealed anti-odour floor drains.',
    specs: ['Kohler & Grohe German Brassware', 'Anti-Slip R10 Vitrified Slabs', 'Toughened Glass Wet Enclosure'],
  },
  {
    id: 'bedroom-suite',
    title: 'Bespoke Wardrobes & Suites',
    tag: 'Custom Joinery',
    src: '/images/wardrobe/cane-royale-hinged-wardrobe.jpg',
    href: '/services/wardrobe-design',
    description:
      'Where deep rest begins. Designed with woven cane rattan accents, floor-to-ceiling tinted fluted glass wardrobes, and automated sensor LED illumination channels.',
    specs: ['Natural Cane Rattan & Teak', 'Tinted Fluted Glass Wardrobes', 'Zero-Glare Warm Cove Lighting'],
  },
  {
    id: 'living-dining',
    title: 'Living & Dining Architecture',
    tag: 'Grand Hospitality',
    src: '/images/renders/20260622_181157.jpg',
    href: '/services/living-dining-design',
    description:
      'The heart of family gathering and welcoming guests. We balance double-height ceilings with custom Italian Statuario marble floors, bespoke teakwood paneling, and acoustic sound-dampening baffles.',
    specs: ['Italian Statuario Marble Floors', 'Bespoke Burma Teak Paneling', 'Double-Height Lighting Fixtures'],
  },
  {
    id: 'pooja-mandir',
    title: 'Sacred Pooja Architecture',
    tag: 'Vastu & Tranquility',
    src: '/images/services/pooja-room-design.jpg',
    href: '/services/pooja-room-design',
    description:
      'Sanctified north-east prayer spaces designed strictly according to Vastu Shastra, integrating intricately backlit CNC Corian jali screens, natural teakwood mandapams, and brass hardware.',
    specs: ['Vastu Shastra North-East Alignment', 'Backlit Corian & Onyx Jali', 'Natural Solid Teakwood Detailing'],
  },
  {
    id: 'terrace-facade',
    title: 'Ceilings & Architectural Lighting',
    tag: 'Fifth Wall Design',
    src: '/images/lighting/lighting-1.jpg',
    href: '/services/false-ceiling',
    description:
      'The fifth wall defines the ambient soul of a residence. We integrate Saint-Gobain Gyproc false ceilings with low-glare 48V magnetic tracks, linear AC slot diffusers, and warm 2700K indirect coves.',
    specs: ['Saint-Gobain Gyproc Heavy Framework', '48V Low-Voltage Magnetic Tracks', 'Philips CRI 95+ Warm LEDs'],
  },
]

export default function FunctionalSpacesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [hoveredCardId, setHoveredCardId] = useState<string | null>('bathroom-tiles')

  const visibleCount = 3 // Cards visible simultaneously on desktop
  const maxIndex = Math.max(0, functionalSpaces.length - visibleCount)

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))
  }

  return (
    <section className="py-24 sm:py-28 px-6 md:px-12 max-w-[1440px] mx-auto w-full bg-[#f3f0ea] border-y border-[#e2ddd3]">
      {/* SECTION HEADER: Matches Image 1 from H&R Johnson */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <span className="s-label block mb-3">
          Tailored functionality &amp; substrates
        </span>
        <h2 className="font-serif font-normal ] text-[#1c211e] mb-4 text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
          Spaces &amp; Finishes to suit your <i className="font-serif italic">functionality</i>
        </h2>
        <p className="font-sans text-xs sm:text-sm text-[#615c54] max-w-xl mx-auto leading-relaxed">
          Every room has a purpose. We pair certified marine-grade substrates and precision hardware with architectural aesthetics tailored to your daily rituals.
        </p>
      </div>

      {/* CAROUSEL WRAPPER WITH NAVIGATION ARROWS */}
      <div className="relative w-full">
        {/* Left Arrow Button */}
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          aria-label="Previous Spaces"
          className={`absolute -left-3 md:-left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white border border-[#d8d0c2] text-[#1c211e] flex items-center justify-center shadow-lg transition-all duration-300 cursor-pointer ${
            currentIndex === 0
              ? 'opacity-40 cursor-not-allowed'
              : 'hover:bg-[#8a6531] hover:text-white hover:border-[#8a6531] hover:scale-105'
          }`}
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Right Arrow Button */}
        <button
          onClick={handleNext}
          disabled={currentIndex >= maxIndex}
          aria-label="Next Spaces"
          className={`absolute -right-3 md:-right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white border border-[#d8d0c2] text-[#1c211e] flex items-center justify-center shadow-lg transition-all duration-300 cursor-pointer ${
            currentIndex >= maxIndex
              ? 'opacity-40 cursor-not-allowed'
              : 'hover:bg-[#8a6531] hover:text-white hover:border-[#8a6531] hover:scale-105'
          }`}
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Cards Row */}
        <div className="overflow-hidden w-full px-1">
          <motion.div
            className="flex gap-6 sm:gap-8 w-full"
            animate={{ x: `-${currentIndex * (100 / visibleCount)}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          >
            {functionalSpaces.map((item) => {
              const isHoveredOrActive = hoveredCardId === item.id

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredCardId(item.id)}
                  className="w-full sm:w-[calc(50%-16px)] lg:w-[calc(33.333%-22px)] shrink-0 flex flex-col group cursor-pointer transition-all duration-300"
                >
                  {/* Card Container: Matches Image 1 layout where one card reveals text recommendations */}
                  <div className={`relative aspect-[4/3] rounded-[4px] overflow-hidden bg-white border shadow-sm transition-all duration-500 ${
                    isHoveredOrActive
                      ? 'shadow-2xl border-[#8a6531] -translate-y-1.5'
                      : 'border-[#e2ddd3] hover:shadow-xl hover:-translate-y-1'
                  }`}>
                    {/* Default Image View */}
                    <img
                      src={item.src}
                      alt={item.title}
                      className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isHoveredOrActive ? 'scale-108 brightness-95' : 'group-hover:scale-105'
                      }`}
                    />

                    {/* Subtle Studio Watermark */}
                    <div className="absolute bottom-2.5 right-3 z-10 pointer-events-none select-none text-right">
                      <span
                        className="font-serif text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-white/75 font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
                        style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                      >
                        SAID
                      </span>
                    </div>

                    {/* Interactive Reveal Overlay (Matches center card of Image 1) */}
                    <div
                      className={`absolute inset-0 p-6 flex flex-col justify-between transition-all duration-300 ${
                        isHoveredOrActive
                          ? 'bg-[#f3f0ea]/95 backdrop-blur-md opacity-100 pointer-events-auto'
                          : 'bg-black/25 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:bg-[#f3f0ea]/95'
                      }`}
                    >
                      <div>
                        <span className="font-sans text-[10px] uppercase tracking-widest font-extrabold text-[#8a6531] block mb-2">
                          {item.tag}
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl text-[#1c211e] font-normal leading-snug mb-3">
                          {item.title}
                        </h3>
                        <p className="font-sans text-xs sm:text-[13px] text-[#4f4a43] leading-relaxed mb-4">
                          {item.description}
                        </p>
                        <div className="space-y-1.5 border-t border-[#ebe7df] pt-3">
                          {item.specs.map((spec, sIdx) => (
                            <div key={sIdx} className="flex items-center gap-1.5 text-[11px] font-sans text-[#615c54]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#8a6531] shrink-0" />
                              <span className="truncate">{spec}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Link
                        href={item.href}
                        className="mt-4 inline-flex items-center justify-between text-xs font-sans font-bold uppercase tracking-wider text-[#8a6531] hover:text-[#6b4c24] pt-2 border-t border-[#ebe7df] group/link"
                      >
                        <span>Explore Recommendation</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Card Title Label Below (Matches Image 1) */}
                  <div className="mt-3.5 text-center px-1">
                    <h3 className="font-sans text-sm sm:text-base font-medium text-[#1c211e] group-hover:text-[#8a6531] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>

        {/* Bottom Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === i ? 'w-8 bg-[#8a6531]' : 'w-2 bg-[#d8d0c2] hover:bg-[#8a6531]/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
