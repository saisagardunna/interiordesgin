'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Sparkles, Compass, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { RevealSection } from '@/components/ScrollAnimation'

interface ServiceItem {
  no: string
  title: string
  slug: string
  category: string
  tagline: string
  description: string
  image: string
  specs: string[]
  colSpanDesktop: string
  minHeight: string
  featured?: boolean
}

const services: ServiceItem[] = [
  {
    no: '01',
    title: 'Modular Kitchen',
    slug: 'modular-kitchens',
    category: 'Culinary Architecture',
    tagline: 'Precision Ergonomics & Blum Joinery',
    description: 'High-performance culinary layouts featuring moisture-resistant HDMR carcasses, Blum soft-close hardware, sintered stone islands, and integrated appliance tall units.',
    image: '/images/services/modular-kitchens.jpg',
    specs: ['Blum Servo-Drive Hardware', '20mm Sintered Stone', 'Moisture-Proof HDMR'],
    colSpanDesktop: 'lg:col-span-8',
    minHeight: 'min-h-[460px] lg:min-h-[500px]',
    featured: true,
  },
  {
    no: '02',
    title: 'False Ceiling',
    slug: 'false-ceiling',
    category: 'Ambient Lighting',
    tagline: 'Multi-Tiered Gypsum & Magnetic Tracks',
    description: 'Modern gypsum ceiling architecture integrating indirect warm LED coves, flush linear AC diffusers, and 48V magnetic track lighting grids.',
    image: '/images/services/false-ceiling.jpg',
    specs: ['Gyproc Galvanized Grid', '48V Magnetic Tracks', 'CRI 95+ Warm LEDs'],
    colSpanDesktop: 'lg:col-span-4',
    minHeight: 'min-h-[440px] lg:min-h-[500px]',
  },
  {
    no: '03',
    title: 'Wall Painting',
    slug: 'wall-painting',
    category: 'Tactile Finishes',
    tagline: 'Venetian Plaster & Italian Stucco',
    description: 'Hand-burnished Italian lime stucco, Marmorino, breathable microcement, and metallic textures accented with solid hairline brass inlays.',
    image: '/images/services/wall-painting.jpg',
    specs: ['Italian Lime Plaster', 'Asian Paints Royale Aspira', 'Solid Brass Inlays'],
    colSpanDesktop: 'lg:col-span-4 sm:col-span-6',
    minHeight: 'min-h-[400px] lg:min-h-[440px]',
  },
  {
    no: '04',
    title: 'Office Spaces',
    slug: 'office-spaces',
    category: 'Commercial Interiors',
    tagline: 'Leadership Cabins & Ergonomics',
    description: 'Productivity-driven corporate suites, executive director cabins, acoustic double-glazed glass partitions, and integrated cable raceways.',
    image: '/images/walnut/walnut_1.jpg',
    specs: ['American Walnut Joinery', 'STC 45 Acoustic Glass', 'Ergonomic Benching'],
    colSpanDesktop: 'lg:col-span-4 sm:col-span-6',
    minHeight: 'min-h-[400px] lg:min-h-[440px]',
  },
  {
    no: '05',
    title: 'Complete Woodwork',
    slug: 'complete-woodwork',
    category: 'Custom Millwork',
    tagline: 'Bespoke Teak Veneers & Fluted Paneling',
    description: 'Master-craftsman joinery, vertical fluted wall paneling, cantilevered marble TV credenzas, and solid hardwood jambs finished in matte PU lacquer.',
    image: '/images/services/complete-woodwork.jpg',
    specs: ['Burma Teak Veneers', 'Concealed Pivot Hinges', 'PU Matte Lacquer'],
    colSpanDesktop: 'lg:col-span-4 sm:col-span-12',
    minHeight: 'min-h-[400px] lg:min-h-[440px]',
  },
  {
    no: '06',
    title: 'Wardrobe Design',
    slug: 'wardrobe-design',
    category: 'Dressing Architecture',
    tagline: 'Tinted Bronze Glass & Vanity Islands',
    description: 'Floor-to-ceiling walk-in wardrobes featuring slim anodized bronze aluminum frames, fluted glass, integrated sensor LED rods, and velvet jewelry drawers.',
    image: '/images/services/wardrobe-design.jpg',
    specs: ['Anodized Aluminum Frames', 'Fluted Bronze Glass', 'Sensory LED Clothing Rods'],
    colSpanDesktop: 'lg:col-span-8',
    minHeight: 'min-h-[440px] lg:min-h-[480px]',
    featured: true,
  },
]

export default function EditorialServicesGrid() {
  return (
    <section className="py-24 sm:py-32 px-6 md:px-12 lg:px-16 bg-[#f3f0ea] text-[#1c211e] border-b border-[#e2ddd3] relative overflow-hidden">
      {/* Subtle architectural ambient texture / grid line */}
      <div className="absolute inset-0 bg-[radial-gradient(#d6cbb8_1px,transparent_1px)] [background-size:32px_32px] opacity-25 pointer-events-none" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* 1. Services Section Introduction */}
        <div className="mb-16 lg:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <RevealSection delay={0.05}>
                <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#f0e8db] border border-[#ded3bf] rounded-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8a6531] animate-pulse" />
                  <span className="font-sans text-[11px] font-extrabold tracking-[0.22em] uppercase text-[#8a6531]">
                    OUR EXPERTISE
                  </span>
                </div>
              </RevealSection>

              <RevealSection delay={0.15} distance={24}>
                <h2 className="font-serif font-normal text-[#1c211e] ] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
                  Spaces Designed <br />
                  <i className="font-serif italic">Around You.</i>
                </h2>
              </RevealSection>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <RevealSection delay={0.25}>
                <p className="text-sm sm:text-base text-[#4a453e] leading-relaxed font-light">
                  Thoughtful interior architecture that unites functional ergonomics, tactile materials, and master craftsmanship. From bespoke culinary layouts to architectural ceilings and handcrafted joinery, every element is tailored around the way you live.
                </p>
              </RevealSection>

              <RevealSection delay={0.35}>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2ddd3]">
                  {/* Decorative expanding line */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100px' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="h-[2px] bg-[#8a6531]"
                  />

                  {/* Scroll cue / count pill */}
                  <div className="flex items-center gap-2 text-xs font-sans text-[#6b665e]">
                    <span className="font-mono text-[#8a6531] font-bold">06</span>
                    <span className="uppercase tracking-widest text-[10px] font-bold">Specialized Disciplines</span>
                  </div>
                </div>
              </RevealSection>
            </div>
          </div>
        </div>

        {/* 2. Asymmetrical Magazine-Inspired Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Row 1 & 2: Items 01 through 05 */}
          {services.slice(0, 5).map((service, index) => (
            <RevealSection
              key={service.slug}
              delay={0.1 + index * 0.08}
              className={`col-span-1 ${service.colSpanDesktop} flex`}
            >
              <Link
                href={`/services/${service.slug}`}
                aria-label={`Explore ${service.title} details`}
                className={`group relative w-full ${service.minHeight} rounded-xs overflow-hidden border border-[#e2ddd3] shadow-sm hover:shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6531] flex flex-col justify-between`}
              >
                {/* Background Photography with Luxury Scale & Contrast Transition */}
                <div className="absolute inset-0 overflow-hidden bg-[#24211d]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover object-center transform-gpu transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] group-hover:contrast-[1.04] group-hover:brightness-[1.02]"
                  />

                  {/* Editorial Multi-Stop Gradient Overlay (Preserves readability) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-black/10 transition-opacity duration-500 group-hover:from-black/95 group-hover:via-black/55" />
                </div>

                {/* Top Bar: Number & Category Tag */}
                <div className="relative z-10 p-6 sm:p-7 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#f5ebd7] bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-xs border border-white/15 tracking-widest">
                      {service.no}
                    </span>
                    <span className="text-[10px] font-sans uppercase tracking-[0.2em] font-extrabold text-[#d8c39e] drop-shadow-sm">
                      {service.category}
                    </span>
                  </div>

                  {/* Circular Arrow Button (Always visible on mobile, animated hover on desktop) */}
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/25 bg-black/45 backdrop-blur-md flex items-center justify-center text-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[#8a6531] group-hover:border-[#c8a165] group-hover:scale-110 shadow-lg">
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-white" />
                  </div>
                </div>

                {/* Bottom Content Area: Title, Expanding Line, Description & Specs */}
                <div className="relative z-10 p-6 sm:p-8 text-white">
                  <div className="space-y-3">
                    {/* Tagline */}
                    <p className="text-[11px] font-sans uppercase tracking-[0.18em] font-bold text-[#c8a165] drop-shadow-xs">
                      {service.tagline}
                    </p>

                    {/* Title with upward glide on hover */}
                    <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                      {service.title}
                    </h3>

                    {/* Warm expanding accent line */}
                    <div className="w-10 group-hover:w-20 h-[2px] bg-[#c8a165] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />

                    {/* Description: Always visible on mobile, reveals on desktop */}
                    <p className="text-xs sm:text-sm text-[#e8e2d8] leading-relaxed font-light line-clamp-3 sm:line-clamp-2 lg:line-clamp-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:opacity-90 lg:group-hover:opacity-100 lg:translate-y-1 lg:group-hover:translate-y-0">
                      {service.description}
                    </p>

                    {/* Material & Feature Pills */}
                    <div className="pt-2 flex flex-wrap gap-2">
                      {service.specs.map((spec) => (
                        <span
                          key={spec}
                          className="text-[10px] font-sans font-medium px-2 py-0.5 rounded-xs bg-white/10 backdrop-blur-xs text-[#ded8cc] border border-white/10"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </RevealSection>
          ))}

          {/* Row 3: Card 06 (Wardrobe Design) spanning 8 cols */}
          {(() => {
            const wardrobeService = services[5]
            return (
              <RevealSection
                key={wardrobeService.slug}
                delay={0.5}
                className="col-span-1 sm:col-span-2 lg:col-span-8 flex"
              >
                <Link
                  href={`/services/${wardrobeService.slug}`}
                  aria-label={`Explore ${wardrobeService.title} details`}
                  className="group relative w-full min-h-[440px] lg:min-h-[480px] rounded-xs overflow-hidden border border-[#e2ddd3] shadow-sm hover:shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6531] flex flex-col justify-between"
                >
                  <div className="absolute inset-0 overflow-hidden bg-[#24211d]">
                    <img
                      src={wardrobeService.image}
                      alt={wardrobeService.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transform-gpu transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] group-hover:contrast-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-black/10 transition-opacity duration-500 group-hover:from-black/95 group-hover:via-black/55" />
                  </div>

                  <div className="relative z-10 p-6 sm:p-7 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#f5ebd7] bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-xs border border-white/15 tracking-widest">
                        {wardrobeService.no}
                      </span>
                      <span className="text-[10px] font-sans uppercase tracking-[0.2em] font-extrabold text-[#d8c39e] drop-shadow-sm">
                        {wardrobeService.category}
                      </span>
                    </div>

                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/25 bg-black/45 backdrop-blur-md flex items-center justify-center text-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[#8a6531] group-hover:border-[#c8a165] group-hover:scale-110 shadow-lg">
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-white" />
                    </div>
                  </div>

                  <div className="relative z-10 p-6 sm:p-8 text-white space-y-3">
                    <p className="text-[11px] font-sans uppercase tracking-[0.18em] font-bold text-[#c8a165]">
                      {wardrobeService.tagline}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-white transition-transform duration-500 group-hover:-translate-y-1">
                      {wardrobeService.title}
                    </h3>
                    <div className="w-10 group-hover:w-20 h-[2px] bg-[#c8a165] transition-all duration-500" />
                    <p className="text-xs sm:text-sm text-[#e8e2d8] leading-relaxed font-light max-w-xl">
                      {wardrobeService.description}
                    </p>
                    <div className="pt-2 flex flex-wrap gap-2">
                      {wardrobeService.specs.map((spec) => (
                        <span
                          key={spec}
                          className="text-[10px] font-sans font-medium px-2 py-0.5 rounded-xs bg-white/10 backdrop-blur-xs text-[#ded8cc] border border-white/10"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </RevealSection>
            )
          })()}

          {/* Row 3 Supporting Complement: Studio Architectural Philosophy & Consultation (4 cols) */}
          <RevealSection
            delay={0.58}
            className="col-span-1 sm:col-span-2 lg:col-span-4 flex"
          >
            <div className="w-full min-h-[440px] lg:min-h-[480px] bg-[#f0e8dc] border border-[#d8cdbc] rounded-xs p-8 sm:p-9 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-500">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#8a6531]">
                  <Compass className="w-5 h-5" />
                  <span className="s-label ">
                    atelier philosophy
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#1c211e] font-normal leading-snug">
                  Precision in Every Detail. <br />
                  <i className="font-serif italic">Beauty in Every Plane.</i>
                </h3>

                <p className="text-xs sm:text-sm text-[#5a544b] leading-relaxed font-light">
                  From initial spatial zoning and 3D modeling to civil installation and white-glove handover, SAID coordinates every trade under single-point architectural accountability.
                </p>

                <div className="space-y-2.5 pt-2">
                  {[
                    '10-Year Carcass Durability Warranty',
                    'Single-Point Site Management',
                    'Direct Factory Joinery Fabrication',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-xs text-[#3a352d] font-sans font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#8a6531] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#d8cdbc]">
                <Link
                  href="/contact"
                  className="s-btn s-btn-dark w-full"
                >
                  <span>Book Design Consultation</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>

        {/* Bottom Navigation CTA */}
        <div className="mt-14 pt-8 border-t border-[#e2ddd3] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#615c54] font-sans">
            Looking for commercial fit-outs, laboratories or corporate offices?
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-[#8a6531] hover:text-[#6b4c24] hover:underline"
          >
            <span>Explore All 15 Residential &amp; Commercial Disciplines</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
