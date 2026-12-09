'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Clock,
  Award,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  Maximize2,
  Layers,
  Sparkle,
} from 'lucide-react'

export interface DesignAngle {
  id: string
  title: string
  src: string
  badge: string
  description?: string
}

export interface DesignPackage {
  id: string
  name: string
  category: string
  tagline: string
  specs: {
    primaryMaterial: string
    shutterFinish: string
    hardware: string
    warranty: string
    handoverTime: string
    workmanship: string
  }
  angles: DesignAngle[]
}

const designPackages: DesignPackage[] = [
  {
    id: 'modular-kitchens',
    name: 'Radiance & Charcoal Modular Kitchens',
    category: 'Modular Kitchens',
    tagline: 'Precision culinary ergonomics, moisture-proof carcasses & German Blum hardware',
    specs: {
      primaryMaterial: 'IS:710 Marine Grade BWR / BWP Plywood (100% Waterproof)',
      shutterFinish: 'Action TESA HDHMR with High Gloss Acrylic & Anti-Scratch Matte',
      hardware: 'Austrian Blum Soft-Close / Hettich Branded Channels & Tandembox',
      warranty: '10-Year Comprehensive Carcass & Joinery Warranty',
      handoverTime: '45 Days Factory-to-Site Installation & Handover',
      workmanship: 'German PUR 1.5mm Machine Edge-Banding with Zero-Joint Finish',
    },
    angles: [
      {
        id: 'k-radiance',
        title: 'Radiance U-Shape Kitchen with Breakfast Bar',
        src: '/images/kitchen/RadianceU.jpg',
        badge: 'Radiance U',
        description: 'Black sintered marble waterfall counter paired with warm backlit fluted cabinetry.',
      },
      {
        id: 'k-charcoal',
        title: 'Charcoal Modern U-Shape with Integrated Appliances',
        src: '/images/kitchen/charcoal-u-shape-modular-kitchen-design.jpg',
        badge: 'Charcoal U',
        description: 'Matte charcoal cabinetry with integrated washer, dishwasher and marble backsplash.',
      },
      {
        id: 'k-serenity',
        title: 'Serenity Contemporary U-Shape Kitchen',
        src: '/images/kitchen/SerenityU.jpg',
        badge: 'Serenity U',
        description: 'Clean minimalist off-white cabinetry with concealed Gola profile handles.',
      },
      {
        id: 'k-nexus',
        title: 'Nexus Modular Island & Breakfast Bar',
        src: '/images/kitchen/Nexus.jpg',
        badge: 'Nexus Island',
        description: 'Open island configuration with dual breakfast bar seating and ambient task lights.',
      },
      {
        id: 'k-miana',
        title: 'Miana Luxury Kitchen Design',
        src: '/images/kitchen/MianaKitchenDesign.jpg',
        badge: 'Miana Design',
        description: 'Contemporary European styling with two-tone finish and deep pantry storage.',
      },
      {
        id: 'k-ushape5',
        title: 'Ergonomic U-Shape Culinary Layout',
        src: '/images/kitchen/ushaped5.jpg',
        badge: 'U-Shape 05',
        description: 'Optimized golden work triangle ensuring seamless movement between prep and cooking.',
      },
      {
        id: 'k-peachy',
        title: 'Peachy Warm Contemporary Kitchen',
        src: '/images/kitchen/Peachy.jpg',
        badge: 'Peachy Modern',
        description: 'Warm peach-toned facia with soft-close Blum lift-up wall cabinets.',
      },
      {
        id: 'k-island-detail',
        title: 'Quartz Waterfall Island Detail',
        src: '/images/kitchen/8.jpg',
        badge: 'Island Detail',
        description: 'Under-counter warm LED accent channel highlighting sintered stone textures.',
      },
      {
        id: 'k-tall-pantry',
        title: 'Floor-to-Ceiling Pantry Pull-Out Units',
        src: '/images/kitchen/33.jpg',
        badge: 'Tall Pantry',
        description: 'Full-extension heavy-duty pantry hardware with multi-tiered spice racks.',
      },
    ],
  },
  {
    id: 'modular-wardrobes',
    name: 'Luxury Wardrobes & Walk-In Closets',
    category: 'Modular Wardrobes',
    tagline: 'Custom floor-to-ceiling joinery, cane rattan accents & fluted glass suites',
    specs: {
      primaryMaterial: 'BWP Marine Grade Plywood & Solid Hardwood Internal Framing',
      shutterFinish: 'Natural Cane Rattan / Anodized Bronze Glass / Matte PU',
      hardware: 'Hafele / Blum Concealed Soft-Close Pivots & Heavy-Duty Sliders',
      warranty: '10-Year Comprehensive Structural & Substrate Warranty',
      handoverTime: '40 Days Precision Site Handover',
      workmanship: 'Velvet-Lined Jewelry Compartments with Sensor LED Channels',
    },
    angles: [
      {
        id: 'w-cane',
        title: 'Cane Royale Natural Rattan Hinged Wardrobe',
        src: '/images/wardrobe/cane-royale-hinged-wardrobe.jpg',
        badge: 'Cane Royale',
        description: 'Natural woven cane rattan shutters set within rich solid teakwood framework.',
      },
      {
        id: 'w-dualis',
        title: 'Dualis Contemporary Hinged Wardrobe',
        src: '/images/wardrobe/dualis-hinged-modular-wardrobe.jpg',
        badge: 'Dualis Design',
        description: 'Two-tone contrast facia with vertical routed finger-pull handles.',
      },
      {
        id: 'w-nimbus',
        title: 'Nimbus Grey Matte Hinged Wardrobe',
        src: '/images/wardrobe/nimbus-grey-hinged-modular-wardrobe.jpg',
        badge: 'Nimbus Grey',
        description: 'Ultra-matte anti-scratch nimbus grey shutters with floor-to-ceiling loft storage.',
      },
      {
        id: 'w-infill',
        title: 'Infill Studio Minimalist Wardrobe Suite',
        src: '/images/wardrobe/infill-studio-hinged-wardrobe.jpg',
        badge: 'Infill Studio',
        description: 'Seamless wall-integrated wardrobe with discreet full-height vertical profiles.',
      },
      {
        id: 'w-walkin',
        title: 'Bespoke Walk-in Dressing Suite',
        src: '/images/wardrobe/7.jpg',
        badge: 'Walk-In Suite',
        description: 'Custom open dressing suite with glass displays and velvet-lined jewelry drawers.',
      },
      {
        id: 'w-fluted',
        title: 'Tinted Bronze Fluted Glass Wardrobe',
        src: '/images/wardrobe/8.jpg',
        badge: 'Fluted Glass',
        description: 'Slim aluminum anodized bronze frame with internal automated LED sensor strips.',
      },
      {
        id: 'w-master-bed',
        title: 'Master Bedroom Integrated Wardrobe & Vanity',
        src: '/images/wardrobe/10.jpg',
        badge: 'Master Suite',
        description: 'Coordinated wardrobe and dressing credenza with frameless illuminated mirror.',
      },
      {
        id: 'w-high-loft',
        title: 'Floor-to-Ceiling High Loft Storage System',
        src: '/images/wardrobe/19.jpg',
        badge: 'High Loft',
        description: 'Maximizes vertical room height with seamless touch-latch upper cabinets.',
      },
      {
        id: 'w-timber',
        title: 'Natural Teakwood Grain Joinery Wardrobe',
        src: '/images/wardrobe/26.jpg',
        badge: 'Teak Grain',
        description: 'Matching horizontal wood grain with hand-burnished protective polyurethane finish.',
      },
    ],
  },
  {
    id: 'living-dining-architecture',
    name: 'Architectural Living & Dining Suites',
    category: 'Living & Dining',
    tagline: 'Double-height volume, Italian Statuario marble & bespoke ceiling coves',
    specs: {
      primaryMaterial: 'Saint-Gobain Gyproc Framework & Italian Statuario Marble',
      shutterFinish: 'Natural Burma Teak Veneer with Matte Polyurethane Lacquer',
      hardware: 'Heavy-Duty Concealed Brackets & Push-to-Open Precision Latches',
      warranty: '10-Year Structural & Ceiling Framework Warranty',
      handoverTime: '35 Days Complete Handover',
      workmanship: 'Zero-Shadow Gypsum Finishing with 95+ CRI Warm LED Coves',
    },
    angles: [
      {
        id: 'l-lounge-render',
        title: 'Grand Living Lounge with Designer Chandelier',
        src: '/images/renders/20260622_181157.jpg',
        badge: '3D Render',
        description: 'Curved sofa seating, fluted timber feature wall, and architectural brass chandelier.',
      },
      {
        id: 'l-tv-unit',
        title: 'Sai Vanamali Wall-Hung Marble TV Credenza',
        src: '/images/sai-vanamali/sai-vanamali-2.jpg',
        badge: 'Real Site',
        description: 'Wall-mounted marble TV shelf with slatted timber backdrop and warm backlighting.',
      },
      {
        id: 'l-courtyard',
        title: 'Courtyard Residence Open Verandah Living',
        src: '/images/courtyard/tt-house-psa-architecture_10.jpg',
        badge: 'Villa Site',
        description: 'Light timber louvers and open garden courtyard welcoming morning light indoors.',
      },
      {
        id: 'l-ceiling',
        title: 'Recessed Gyproc False Ceiling & Magnetic Tracks',
        src: '/images/lighting/lighting-1.jpg',
        badge: 'Ceiling Architecture',
        description: '48V magnetic track lighting integrated flush within multi-tiered gypsum ceiling.',
      },
      {
        id: 'l-dining',
        title: 'Ergonomic Dining Suite & Garden Outlook',
        src: '/images/courtyard/tt-house-psa-architecture_17.jpg',
        badge: 'Dining Space',
        description: 'Solid marble dining table paired with minimalist brass pendant lighting.',
      },
      {
        id: 'l-daylight',
        title: 'Daylight Study Across Living & Lounge',
        src: '/images/renders/20260622_181417.jpg',
        badge: 'Light Study',
        description: 'Natural light penetration analysis across textured lime stucco walls.',
      },
    ],
  },
  {
    id: 'false-ceiling',
    name: 'Architectural False Ceilings & Lighting',
    category: 'Ceiling & Lighting',
    tagline: 'Reflected ceiling plans (RCP), 48V magnetic tracks & warm indirect LED cove lighting',
    specs: {
      primaryMaterial: 'Saint-Gobain Gyproc Heavy-Gauge Galvanized Framework & Gypsum Boards',
      shutterFinish: 'Anti-Crack Joint Tape with Zero-Shadow Smooth Putty & Acrylic Matte Finish',
      hardware: '48V Low-Voltage Dimmable Magnetic Slim Track Profiles & Flush Diffusers',
      warranty: '10-Year Anti-Crack & Structural Framework Warranty',
      handoverTime: '20 Days Precision Ceiling & Lighting Execution',
      workmanship: 'Laser-Guided Leveling, 95+ CRI Warm LED Troughs & Flush Linear AC Slots',
    },
    angles: [
      {
        id: 'fc-magnetic',
        title: 'Magnetic Track & Warm Cove Lighting',
        src: '/images/lighting/lighting-1.jpg',
        badge: 'Magnetic Track',
        description: 'Directional 48V magnetic spot fixtures paired with warm indirect cove troughs.',
      },
      {
        id: 'fc-minimalist',
        title: 'Minimalist Gypsum Plane & Slot Diffusers',
        src: '/images/lighting/lighting-2.jpg',
        badge: 'Minimalist Plane',
        description: 'Clean architectural ceiling with flush integrated linear AC diffusers and zero shadows.',
      },
      {
        id: 'fc-hero',
        title: 'Multi-Level Ambient Cove Architecture',
        src: '/images/services/false-ceiling.jpg',
        badge: 'Ambient Cove',
        description: 'Refined perimeter drop with warm 3000K LED illumination highlighting ceiling height.',
      },
      {
        id: 'fc-chandelier',
        title: 'Statement Chandelier & Focused Spots',
        src: '/images/lighting/lighting-3.jpg',
        badge: 'Chandelier Mount',
        description: 'Reinforced junction framing supporting designer feature pendant with dimmable circuits.',
      },
      {
        id: 'fc-acoustic',
        title: 'Acoustic Baffle & Architectural Rafts',
        src: '/images/lighting/lighting-4.jpg',
        badge: 'Acoustic Baffle',
        description: 'Sound-dampening acoustic panels harmonized with linear downlights.',
      },
      {
        id: 'fc-living-tiered',
        title: 'Multi-Tiered Living Room Ceiling Framework',
        src: '/images/lighting/lighting-5.jpg',
        badge: 'Tiered Framework',
        description: 'Layered false ceiling with subtle shadow gap details along boundary walls.',
      },
      {
        id: 'fc-perimeter',
        title: 'Perimeter Wall Grazing Light Channel',
        src: '/images/lighting/lighting-6.jpg',
        badge: 'Wall Grazing',
        description: 'Concealed ceiling trough casting soft downward illumination over textured feature stone.',
      },
      {
        id: 'fc-dining-glow',
        title: 'Dining Area Symmetrical Recessed Tray',
        src: '/images/lighting/lighting-7.jpg',
        badge: 'Dining Tray',
        description: 'Balanced geometric ceiling tray framing the dining table with warm mood lighting.',
      },
      {
        id: 'fc-bed-accent',
        title: 'Bedroom Floating Ceiling with Backlit Valence',
        src: '/images/lighting/lighting-8.jpg',
        badge: 'Floating Valence',
        description: 'Floating headboard ceiling drop creating a restful, glare-free evening ambiance.',
      },
    ],
  },
]

export default function ServiceShowcaseInteractive({ initialPackageId }: { initialPackageId?: string }) {
  const initialIndex = initialPackageId
    ? Math.max(0, designPackages.findIndex((p) => p.id === initialPackageId))
    : 0

  const [activePackageIndex, setActivePackageIndex] = useState(initialIndex >= 0 ? initialIndex : 0)
  const [activeAngleIndex, setActiveAngleIndex] = useState(0)
  const [activeTab, setActiveTab] = useState<'angles' | 'specs'>('angles')

  const currentPkg = designPackages[activePackageIndex]
  const currentAngle = currentPkg.angles[activeAngleIndex] || currentPkg.angles[0]

  const handlePrevAngle = () => {
    setActiveAngleIndex(
      (prev) => (prev - 1 + currentPkg.angles.length) % currentPkg.angles.length
    )
  }

  const handleNextAngle = () => {
    setActiveAngleIndex((prev) => (prev + 1) % currentPkg.angles.length)
  }

  const selectPackage = (idx: number) => {
    setActivePackageIndex(idx)
    setActiveAngleIndex(0)
  }

  return (
    <section className="py-20 sm:py-28 px-6 md:px-12 max-w-[1440px] mx-auto w-full">
      {/* ============================================================== */}
      {/* ANIMATED SMOOTH SCROLLING NAME TICKER / MARQUEE                */}
      {/* ============================================================== */}
      <div className="w-full overflow-hidden border-y border-[#e2ddd3] py-3.5 mb-12 sm:mb-16 bg-[#f3f0ea]">
        <motion.div
          className="flex items-center gap-8 whitespace-nowrap will-change-transform"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 28 }}
        >
          {[...currentPkg.angles, ...currentPkg.angles].map((angle, i) => (
            <div key={`marquee-${i}`} className="flex items-center gap-4 shrink-0">
              <span className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-[#1c211e]">
                {angle.title}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#8a6531] shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Top Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 border-b border-[#e2ddd3] pb-6">
        <div>
          <span className="s-label block mb-2">
            Design perspectives &amp; specifications
          </span>
          <h2 className="font-serif font-normal text-[#1c211e] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
            Curated Designs &amp; <i className="font-serif italic">Material Finishes.</i>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#615c54] mt-2 max-w-xl">
            {currentPkg.tagline}
          </p>
        </div>

        {/* Package Selector Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {designPackages.map((pkg, idx) => (
            <button
              key={pkg.id}
              onClick={() => selectPackage(idx)}
              className={`font-sans text-xs uppercase tracking-wider font-bold py-2.5 px-4 rounded-full transition-all cursor-pointer ${
                activePackageIndex === idx
                  ? 'bg-[#1c211e] text-white shadow-md'
                  : 'bg-[#f3f0ea] text-[#615c54] hover:bg-[#ebe7df] hover:text-[#1c211e]'
              }`}
            >
              {pkg.category}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN TWO-COLUMN SHOWCASE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* ============================================================== */}
        {/* LEFT COLUMN: HERO SHOWCASE WITH SMOOTH CROSSFADE & ARROWS      */}
        {/* ============================================================== */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-[4px] overflow-hidden bg-[#eeeae1] border border-[#e2ddd3] shadow-md group">
            {/* Active Image with smooth cross-fade animation */}
            <AnimatePresence mode="wait">
              <motion.img
                key={`${currentPkg.id}-${currentAngle.id}`}
                src={currentAngle.src}
                alt={currentAngle.title}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Previous Arrow Button */}
            <button
              onClick={handlePrevAngle}
              aria-label="Previous Design Angle"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1c211e] backdrop-blur-md flex items-center justify-center shadow-lg transition-all hover:scale-110 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 text-[#1c211e]" />
            </button>

            {/* Next Arrow Button */}
            <button
              onClick={handleNextAngle}
              aria-label="Next Design Angle"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1c211e] backdrop-blur-md flex items-center justify-center shadow-lg transition-all hover:scale-110 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 text-[#1c211e]" />
            </button>

            {/* Top Left Badge */}
            <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2 pointer-events-none">
              <span className="bg-[#1c211e]/85 backdrop-blur-md text-white text-[10px] font-sans uppercase tracking-widest font-bold px-2.5 py-1 rounded-xs border border-white/10 shadow-sm">
                {currentAngle.badge}
              </span>
              <span className="bg-[#8a6531]/90 backdrop-blur-md text-white text-[10px] font-mono px-2 py-0.5 rounded-xs shadow-sm">
                {activeAngleIndex + 1}/{currentPkg.angles.length}
              </span>
            </div>

            {/* Subtle Studio Watermark in bottom right */}
            <div className="absolute bottom-3 right-3 z-10 pointer-events-none select-none text-right">
              <span
                className="font-serif text-[11px] sm:text-xs tracking-[0.25em] uppercase text-white/80 font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                SAID
              </span>
            </div>

            {/* Bottom Caption Bar */}
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end text-white pointer-events-none">
              <span className="font-serif text-base sm:text-lg text-white font-normal truncate">
                {currentAngle.title}
              </span>
              {currentAngle.description && (
                <span className="text-xs font-sans text-white/80 line-clamp-1 mt-0.5">
                  {currentAngle.description}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#615c54] px-1">
            <span className="font-sans">Click any thumbnail or use arrows to view angle</span>
            <span className="font-mono text-[11px] font-bold text-[#8a6531]">
              Design {activeAngleIndex + 1} of {currentPkg.angles.length}
            </span>
          </div>
        </div>

        {/* ============================================================== */}
        {/* RIGHT COLUMN: CLEAN ANGLE THUMBNAILS & TECHNICAL SPECS         */}
        {/* ============================================================== */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full bg-white p-6 sm:p-7 border border-[#e2ddd3] rounded-[4px] shadow-sm">
          <div>
            {/* Header: Design Title (NO PRICE) */}
            <div className="pb-3 border-b border-[#ebe7df]">
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#8a6531] font-bold block mb-1">
                {currentPkg.category}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#1c211e] font-normal leading-snug">
                {currentAngle.title}
              </h3>
            </div>

            {/* View Switcher Tabs */}
            <div className="flex items-center gap-2 mt-5 bg-[#f3f0ea] p-1 rounded-xs border border-[#ebe7df]">
              <button
                onClick={() => setActiveTab('angles')}
                className={`flex-1 py-1.5 text-xs font-sans uppercase tracking-wider font-bold rounded-xs transition-all cursor-pointer ${
                  activeTab === 'angles'
                    ? 'bg-white text-[#8a6531] shadow-xs'
                    : 'text-[#615c54] hover:text-[#1c211e]'
                }`}
              >
                <span>Design Views ({currentPkg.angles.length})</span>
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`flex-1 py-1.5 text-xs font-sans uppercase tracking-wider font-bold rounded-xs transition-all cursor-pointer ${
                  activeTab === 'specs'
                    ? 'bg-white text-[#8a6531] shadow-xs'
                    : 'text-[#615c54] hover:text-[#1c211e]'
                }`}
              >
                <span>Technical Specifications</span>
              </button>
            </div>

            {/* TAB 1: THUMBNAILS GRID (Accurately matches images with names) */}
            {activeTab === 'angles' && (
              <div className="mt-5">
                <span className="font-sans text-[11px] uppercase tracking-wider text-[#615c54] font-bold block mb-3">
                  Select a finish or configuration:
                </span>
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3 max-h-[300px] overflow-y-auto pr-1">
                  {currentPkg.angles.map((angle, aIdx) => {
                    const isSelected = activeAngleIndex === aIdx

                    return (
                      <button
                        key={angle.id}
                        onClick={() => setActiveAngleIndex(aIdx)}
                        className={`group/thumb relative aspect-[4/3] rounded-[3px] overflow-hidden bg-[#f0ebe1] transition-all duration-300 cursor-pointer text-left border ${
                          isSelected
                            ? 'border-2 border-[#8a6531] shadow-md ring-2 ring-[#8a6531]/20 scale-[1.02]'
                            : 'border-black/10 hover:border-[#8a6531] hover:scale-[1.02]'
                        }`}
                      >
                        <img
                          src={angle.src}
                          alt={angle.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                        />
                        {isSelected && (
                          <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#8a6531] text-white flex items-center justify-center shadow-sm">
                            <CheckCircle2 className="w-3 h-3" />
                          </div>
                        )}
                        <div className="absolute inset-x-0 bottom-0 p-1 bg-black/75 backdrop-blur-xs text-[9px] font-sans text-white text-center truncate">
                          {angle.badge}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: TECHNICAL SPECIFICATIONS (Clean, Professional, No Price) */}
            {activeTab === 'specs' && (
              <div className="mt-5 space-y-2.5 text-xs">
                <div className="flex items-start justify-between py-1.5 border-b border-[#ece8e0]">
                  <span className="text-[#615c54] font-sans w-2/5">Substrate Core</span>
                  <span className="text-[#1c211e] font-sans font-semibold text-right w-3/5">
                    {currentPkg.specs.primaryMaterial}
                  </span>
                </div>
                <div className="flex items-start justify-between py-1.5 border-b border-[#ece8e0]">
                  <span className="text-[#615c54] font-sans w-2/5">Shutter Surface</span>
                  <span className="text-[#1c211e] font-sans font-semibold text-right w-3/5">
                    {currentPkg.specs.shutterFinish}
                  </span>
                </div>
                <div className="flex items-start justify-between py-1.5 border-b border-[#ece8e0]">
                  <span className="text-[#615c54] font-sans w-2/5">Hardware Channels</span>
                  <span className="text-[#1c211e] font-sans font-semibold text-right w-3/5">
                    {currentPkg.specs.hardware}
                  </span>
                </div>
                <div className="flex items-start justify-between py-1.5 border-b border-[#ece8e0]">
                  <span className="text-[#615c54] font-sans w-2/5">Joinery Finish</span>
                  <span className="text-[#1c211e] font-sans font-semibold text-right w-3/5">
                    {currentPkg.specs.workmanship}
                  </span>
                </div>
                <div className="flex items-start justify-between py-1.5 border-b border-[#ece8e0]">
                  <span className="text-[#615c54] font-sans w-2/5">Warranty</span>
                  <span className="text-[#8a6531] font-sans font-bold text-right w-3/5">
                    {currentPkg.specs.warranty}
                  </span>
                </div>
                <div className="flex items-start justify-between py-1.5">
                  <span className="text-[#615c54] font-sans w-2/5">Delivery &amp; Handover</span>
                  <span className="text-[#1c211e] font-sans font-semibold text-right w-3/5">
                    {currentPkg.specs.handoverTime}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 4 Clean Value Badges */}
          <div className="mt-6 pt-5 border-t border-[#ebe7df]">
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-2 bg-[#f3f0ea] rounded-xs border border-[#ebe7df]">
                <Users className="w-4 h-4 mx-auto text-[#8a6531] mb-1" />
                <span className="font-serif text-xs font-bold text-[#1c211e] block">100+</span>
                <span className="font-sans text-[9px] text-[#615c54] leading-tight block">Delivered</span>
              </div>
              <div className="p-2 bg-[#f3f0ea] rounded-xs border border-[#ebe7df]">
                <Award className="w-4 h-4 mx-auto text-[#8a6531] mb-1" />
                <span className="font-serif text-xs font-bold text-[#1c211e] block">25+ Yrs</span>
                <span className="font-sans text-[9px] text-[#615c54] leading-tight block">Heritage</span>
              </div>
              <div className="p-2 bg-[#f3f0ea] rounded-xs border border-[#ebe7df]">
                <Clock className="w-4 h-4 mx-auto text-[#8a6531] mb-1" />
                <span className="font-serif text-xs font-bold text-[#1c211e] block">45 Days*</span>
                <span className="font-sans text-[9px] text-[#615c54] leading-tight block">Handover</span>
              </div>
              <div className="p-2 bg-[#f3f0ea] rounded-xs border border-[#ebe7df]">
                <ShieldCheck className="w-4 h-4 mx-auto text-[#8a6531] mb-1" />
                <span className="font-serif text-xs font-bold text-[#1c211e] block">10 Yrs</span>
                <span className="font-sans text-[9px] text-[#615c54] leading-tight block">Warranty</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
              <Link
                href={`/contact?design=${encodeURIComponent(currentAngle.title)}`}
                className="s-btn s-btn-ghost"
              >
                Book Consultation
              </Link>
              <Link
                href="/contact"
                className="s-btn s-btn-dark justify-center"
              >
                <span>Request Custom Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
