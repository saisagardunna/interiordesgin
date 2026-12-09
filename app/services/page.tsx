'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, CheckCircle2, Box, Layers, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react'
import { PageHero } from '@/components/Motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ImageBreak from '@/components/ImageBreak'
import ThreeDHouseTourViewer from '@/components/ThreeDHouseTourViewer'
import { RevealSection } from '@/components/ScrollAnimation'
import EditorialServicesGrid from '@/components/EditorialServicesGrid'

interface ServiceOverview {
  no: string
  title: string
  slug: string
  category: 'residential' | 'commercial'
  categoryLabel: string
  subtitle: string
  image: string
  description: string
  deliverables: string[]
  materials: string[]
  has3DViewer?: boolean
}

const allServicesData: ServiceOverview[] = [
  // ================= RESIDENTIAL (01 - 09) =================
  {
    no: '01',
    title: 'Modular Kitchen',
    slug: 'modular-kitchens',
    category: 'residential',
    categoryLabel: 'Residential Interior',
    subtitle: 'Precision Ergonomics, Blum Hardware & Sintered Stone Surfaces',
    image: '/images/services/modular-kitchens.jpg',
    description: 'We engineer bespoke modular kitchens centered on the classic golden work triangle. High-performance culinary layouts featuring moisture-resistant HDMR carcasses, Blum soft-close hardware, quartz countertops, and integrated appliance tall units.',
    deliverables: [
      'Ergonomic golden triangle workflow planning',
      'Blum Servo-Drive & Aventos lift-up mechanisms',
      'Seamless quartz & Neolith stone countertops',
      'Integrated pantry pulls & corner carousel units',
    ],
    materials: [
      'Austrian Blum Servo-Drive Hardware',
      'Action TESA / Century HDMR Carcass',
      '20mm Anti-Bacterial Sintered Marble',
      'Fluted Oak & Acrylic Shutters',
    ],
  },
  {
    no: '02',
    title: 'False Ceiling & Lighting',
    slug: 'false-ceiling',
    category: 'residential',
    categoryLabel: 'Residential Interior',
    subtitle: 'Multi-Tiered Gypsum Architecture & Dimmable Track Illumination',
    image: '/images/services/false-ceiling.jpg',
    description: 'Enhance interior volume with indirect warm LED cove troughs, dimmable magnetic slim tracks, linear AC slot diffusers, and acoustic timber baffles to elevate interior atmosphere.',
    deliverables: [
      'Reflected ceiling plan & MEP lighting layout',
      'Peripheral 48V magnetic track light channels',
      'CRI 95+ warm indirect LED cove lighting',
      'Seamless zero-shadow gypsum plastering',
    ],
    materials: [
      'Saint-Gobain Gyproc Heavy-Gauge Framework',
      'Low-Voltage Dimmable Magnetic Tracks',
      'Philips / Osram Architectural LED Strips',
      'Fire-Retardant Gypsum & POP Boarding',
    ],
  },
  {
    no: '03',
    title: 'Wall Painting & Textures',
    slug: 'wall-painting',
    category: 'residential',
    categoryLabel: 'Residential Interior',
    subtitle: 'Italian Venetian Plaster, Tactile Stucco & Metallic Accents',
    image: '/images/services/wall-painting.jpg',
    description: 'Artisanal hand-burnished Venetian lime plaster, Italian stucco, metallic pearl textures, and breathable anti-fungal microcement accented with solid brass hairline inlays.',
    deliverables: [
      'Daylight-tested physical color palette curation',
      'Authentic Italian Venetian stucco & Marmorino',
      'Solid brass hairline T-profile divider inlays',
      'Anti-bacterial luxury washable wall coatings',
    ],
    materials: [
      'Authentic Italian Imported Lime Stucco',
      'Asian Paints Royale Aspira Low-VOC',
      'Solid Architectural Brass 3mm Inlays',
      'Breathable Waterproof Microcement',
    ],
  },
  {
    no: '04',
    title: 'Complete Woodwork',
    slug: 'complete-woodwork',
    category: 'residential',
    categoryLabel: 'Residential Interior',
    subtitle: 'Bespoke Teak Joinery, Fluted Wall Paneling & Media Units',
    image: '/images/services/complete-woodwork.jpg',
    description: 'Master-craftsman joinery, veneer wall paneling, solid teak wood fittings, cantilevered marble TV credenzas, and tailored storage solutions made in our dedicated carpentry facility.',
    deliverables: [
      'Teak, oak & American walnut veneer wall paneling',
      'Floating TV media units & credenza joinery',
      'Hardwood door frames, architraves & concealed doors',
      'PU anti-scratch matte and high-gloss lacquer finishes',
    ],
    materials: [
      'Burma Teak & American Walnut Veneers',
      'Austrian Egger High-Density Wood Cores',
      'Hafele Concealed 3D Pivot Hinges',
      'Polyurethane (PU) Protective Lacquer',
    ],
  },
  {
    no: '05',
    title: 'Wardrobe & Closets',
    slug: 'wardrobe-design',
    category: 'residential',
    categoryLabel: 'Residential Interior',
    subtitle: 'Tinted Glass Closets, Sensory Lighting & Vanity Islands',
    image: '/images/services/wardrobe-design.jpg',
    description: 'Bespoke walk-in dressing sanctuaries and full-height sliding wardrobes featuring anodized dark aluminum frames, fluted bronze glass shutters, internal LED rod sensors, and central jewelry islands.',
    deliverables: [
      'Floor-to-ceiling walk-in & sliding wardrobe systems',
      'Tinted fluted glass & aluminum profile wardrobe doors',
      'Integrated motion-sensor LED clothing rods & drawers',
      'Velvet jewelry organizers, tie pull-outs & shoe galleries',
    ],
    materials: [
      'Anodized Dark Bronze Aluminum Profiles',
      'Saint-Gobain Fluted & Tinted Glass',
      'Velvet Jewelry Inserts & Watch Winders',
      '3000K Sensory LED Warm Rail Lighting',
    ],
  },
  {
    no: '06',
    title: 'Living & Dining Interiors',
    slug: 'living-dining-design',
    category: 'residential',
    categoryLabel: 'Residential Interior',
    subtitle: 'Open-Concept Architecture, Marble Dining & Chandeliers',
    image: '/images/services/living-dining-design.jpg',
    description: 'Fluid spatial layouts uniting grand entertaining with intimate everyday comfort. Features double-height glazing, custom Italian marble dining suites, layered ambient illumination, and bespoke sofas.',
    deliverables: [
      'Open-plan circulation mapping for living & dining',
      'Monolithic Italian marble dining tables',
      'Bespoke performance velvet sofa suites',
      'Motorized acoustic curtains and chandelier mounts',
    ],
    materials: [
      'Imported Italian Statuario & Bottochino Marble',
      'Designer Contract Velvet & Linen Upholstery',
      'Bespoke Architectural Branching Chandeliers',
      'Solid Walnut & Brushed Bronze Metal Framing',
    ],
  },
  {
    no: '07',
    title: 'Pooja Room & Mandir',
    slug: 'pooja-room-design',
    category: 'residential',
    categoryLabel: 'Residential Interior',
    subtitle: 'Hand-Carved Teak Sanctum, Backlit Marble Jali & Brass Bells',
    image: '/images/services/pooja-room-design.jpg',
    description: 'A serene spiritual sanctuary built to Vastu principles. Incorporates hand-carved solid CP teak wood shrines, backlit translucent onyx or marble jali screens, and traditional hand-forged brass bells.',
    deliverables: [
      'Vastu-aligned Ishanya (North-East) sanctum orientation',
      'Hand-carved solid CP teak wood mandir shrine',
      'Backlit translucent onyx & CNC white marble jali',
      'Suspended brass bell clusters and devotional lighting',
    ],
    materials: [
      'Solid Seasoned Central Province (CP) Teak',
      'Backlit Translucent Onyx & Makrana Marble',
      'Solid Cast Brass Bells & Floor Inlays',
      'Low-Smoke Veneered Storage Pull-Outs',
    ],
  },
  {
    no: '08',
    title: 'Master Bedroom Suites',
    slug: 'bedroom-design',
    category: 'residential',
    categoryLabel: 'Residential Interior',
    subtitle: 'Acoustic Fluted Headboards, Nightstands & Circadian Moods',
    image: '/images/services/bedroom-design.jpg',
    description: 'Private master sanctuaries engineered for acoustic quiet and tactile softness. Oversized fluted leather and linen headboard walls, floating nightstands with wireless charging, and private dressing transitions.',
    deliverables: [
      'Floor-to-ceiling acoustic padded headboard wall',
      'Floating cantilevered bedside tables with hidden wiring',
      'Dimmable 2700K circadian night reading controls',
      'Dual motorized blackout drapery & sheer curtains',
    ],
    materials: [
      'Acoustic Core with Italian Leather & Linen',
      'Solid Hardwood Cantilevered Bedside Tables',
      'Circadian Low-Glare LED Architectural Sconces',
      'Herringbone European Oak Timber Parquet',
    ],
  },
  {
    no: '09',
    title: 'Luxury Bathroom Fit-Out',
    slug: 'bathroom-fitout',
    category: 'residential',
    categoryLabel: 'Residential Interior',
    subtitle: 'Bookmatched Calacatta Marble, Soaking Tubs & Rain Showers',
    image: '/images/services/bathroom-fitout.jpg',
    description: 'Five-star ensuite spa bathrooms featuring bookmatched large-format marble slabs, frameless fluted glass shower partitions, concealed Geberit cisterns, and brushed champagne brass tapware.',
    deliverables: [
      'Bookmatched Italian Calacatta large-format slabs',
      'Frameless fluted glass walk-in shower enclosures',
      'Hansgrohe / Kohler thermostatic rain showers',
      'Geberit in-wall cisterns and rimless wall-hung toilets',
    ],
    materials: [
      'Bookmatched Italian Calacatta Marble Slabs',
      'Hansgrohe & Kohler PVD Champagne Brassware',
      'Geberit In-Wall Concealed Cistern Systems',
      'Toughened 10mm Frameless Fluted Shower Glass',
    ],
  },

  // ================= COMMERCIAL (10 - 15) =================
  {
    no: '10',
    title: 'Executive Office Spaces',
    slug: 'office-spaces',
    category: 'commercial',
    categoryLabel: 'Commercial Architecture',
    subtitle: 'Managing Director Suites, Ergonomics & Collaborative Spaces',
    image: '/images/walnut/walnut_1.jpg',
    description: 'Workplaces engineered for leadership, focus, and collaboration. Executive cabins, ergonomic workstation clusters, acoustic conference suites, and corporate branding reception architecture.',
    deliverables: [
      'Ergonomic spatial planning & department zoning',
      'American walnut executive desk joinery',
      'Double-glazed acoustic aluminum partition systems',
      'Integrated underfloor power & CAT6A networking',
    ],
    materials: [
      'American Walnut & Natural Quarter-Cut Veneers',
      'Double-Glazed STC 45 Acoustic Glass Partitions',
      'Herman Miller & Haworth Ergonomic Seating',
      'Commercial Acoustic Carpet Tiles & Bolon Flooring',
    ],
  },
  {
    no: '11',
    title: 'Laboratory Fit-Out',
    slug: 'laboratory-fitout',
    category: 'commercial',
    categoryLabel: 'Commercial Architecture',
    subtitle: 'Certified Cleanrooms, Chemical Benches & Biosafety Protocols',
    image: '/images/sri-bio/sri-bio-1.jpg',
    description: 'Specialized healthcare and biotechnology research spaces engineered to biosafety standards. Certified sandwich panel cleanroom partitions, anti-static epoxy flooring, and chemical-resistant phenolic worktops.',
    deliverables: [
      'ISO Cleanroom Class 7 & Class 8 compliant partitions',
      'Anti-static conductive epoxy flooring with coving',
      'Chemical-resistant solid phenolic laboratory worktops',
      'HEPA filtered HVAC laminar airflow ducting',
    ],
    materials: [
      'Trespa TopLab Chemical-Resistant Solid Benches',
      'Puff-Insulated Modular Cleanroom Wall Panels',
      'Conductive Seamless Epoxy Flooring',
      'Medical Grade Stainless Steel SS316 Lab Units',
    ],
  },
  {
    no: '12',
    title: 'Retail Showrooms & Boutiques',
    slug: 'retail-showrooms',
    category: 'commercial',
    categoryLabel: 'Commercial Architecture',
    subtitle: 'Visual Merchandising, Display Vitrines & High-CRI Spotlights',
    image: '/images/services/retail-showrooms.jpg',
    description: 'High-impact retail environments designed to elevate product value. Experiential boutiques, custom brass and walnut display joinery, high CRI directional spotlights, and VIP presentation suites.',
    deliverables: [
      'Foot-traffic circulation mapping & visual merchandising',
      'Custom display vitrines with integrated LED under-glow',
      'Museum-grade 97+ CRI directional retail spotlighting',
      'Monolithic terrazzo & marble cash wrap counters',
    ],
    materials: [
      'Solid Brushed Brass Architectural Display Framework',
      'American Walnut & Matte Polyurethane Cabinetry',
      'High-CRI 97+ Directional Retail Spotlight Projectors',
      'High-Traffic Terrazzo Flooring with Brass Inlays',
    ],
  },
  {
    no: '13',
    title: 'Hospitality & Restaurants',
    slug: 'hospitality-interiors',
    category: 'commercial',
    categoryLabel: 'Commercial Architecture',
    subtitle: 'Thematic Ambiance, Backlit Onyx Bars & Banquette Lounges',
    image: '/images/services/hospitality-interiors.jpg',
    description: 'Fine-dining restaurants, cocktail lounges, and boutique cafes with custom curved banquette booths, backlit amber onyx bar counters, commercial kitchen MEP coordination, and mood lighting.',
    deliverables: [
      'Thematic ambiance concept & acoustic design',
      'Bespoke curved fluted bar with illuminated onyx slab',
      'Plush velvet circular booth seating clusters',
      'Commercial kitchen MEP exhaust & grease trap planning',
    ],
    materials: [
      'Backlit Translucent Amber Onyx Slabs & Fluted Walnut',
      'Heavy-Duty Contract Velvets & Full-Grain Leathers',
      'Acoustic Micro-Perforated Timber Ceiling Baffles',
      'Commercial Non-Slip Kitchen Epoxy & Dining Terrazzo',
    ],
  },
  {
    no: '14',
    title: 'Acoustic Boardrooms',
    slug: 'commercial-acoustics',
    category: 'commercial',
    categoryLabel: 'Commercial Architecture',
    subtitle: 'Speech Intelligibility, Soundproofing & Integrated Video Conferencing',
    image: '/images/services/commercial-acoustics.jpg',
    description: 'Executive boardrooms and training halls engineered for pristine speech intelligibility and confidentiality. Acoustic slatted timber panels, soundproof doors, and concealed video-conferencing AV.',
    deliverables: [
      'Reverberation time (RT60) acoustic decay modeling',
      'Slatted oak acoustic panels with recycled PET felt backing',
      'Custom boat-shaped conference table with pop-up ports',
      '42dB soundproof drop-seal acoustic commercial doors',
    ],
    materials: [
      'White Oak Slatted Acoustic Panels with 9mm PET Felt',
      'Micro-Perforated Sound Absorption Gypsum Ceilings',
      'Heavy-Duty Solid Core 42dB Soundproof Doors',
      'Integrated Extron / Crestron AV Table Conduits',
    ],
  },
  {
    no: '15',
    title: 'Turnkey Commercial Execution',
    slug: 'turnkey-commercial',
    category: 'commercial',
    categoryLabel: 'Commercial Architecture',
    subtitle: 'Civil, HVAC, Firefighting, Power Distribution & Fast-Track Handover',
    image: '/images/sri-bio/sri-bio-5.jpg',
    description: 'Comprehensive turnkey commercial execution covering civil modifications, VRV air conditioning, fire safety compliance, power distribution, biometric security, and interior finishes.',
    deliverables: [
      'End-to-end turnkey project management & Gantt schedules',
      'Civil modifications and demountable wall systems',
      'VRV/VRF air conditioning and ventilation ducting',
      'Fire safety compliance, HT/LT electrical & access control',
    ],
    materials: [
      'Schneider / Legrand Commercial Modular Switchgear',
      'Daikin / Blue Star High-Efficiency VRV HVAC Units',
      'UL-Listed Fire Sprinklers & Smoke Detection Sensors',
      'Heavy-Duty Anti-Static Raised Access Flooring',
    ],
  },
]

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'residential' | 'commercial'>('all')
  const [activeServiceIdx, setActiveServiceIdx] = useState(0)

  const filteredServices = allServicesData.filter((item) => {
    if (activeCategory === 'all') return true
    return item.category === activeCategory
  })

  // Ensure active index is within bounds of filtered list
  const currentItem = filteredServices[activeServiceIdx] ?? filteredServices[0]

  return (
    <main className="services-page min-h-screen w-full bg-[#f3f0ea] text-[#1c211e] selection:bg-[#8a6531] selection:text-white flex flex-col justify-between overflow-x-hidden">
      <Navbar />

      <div>
        <PageHero
          label="Comprehensive design & build"
          lines={['Residential interiors &', 'commercial architecture.']}
          image="/images/services/living-dining-design.jpg"
          intro="Explore our full suite of residential and commercial specializations. Each service is executed with dedicated architectural drawings, precision material selection, factory joinery fabrication, and single-point turnkey accountability."
        >
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => { setActiveCategory('all'); setActiveServiceIdx(0) }}
              className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-colors duration-500 ${
                activeCategory === 'all' ? 'bg-[var(--kadappa)] text-[var(--chalk)] border-[var(--kadappa)]' : 'border-[var(--line)] text-[var(--muted)] hover:border-[var(--kadappa)] hover:text-[var(--kadappa)]'
              }`}
            >
              All specializations (15)
            </button>
            <button
              onClick={() => { setActiveCategory('residential'); setActiveServiceIdx(0) }}
              className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-colors duration-500 ${
                activeCategory === 'residential' ? 'bg-[var(--kadappa)] text-[var(--chalk)] border-[var(--kadappa)]' : 'border-[var(--line)] text-[var(--muted)] hover:border-[var(--kadappa)] hover:text-[var(--kadappa)]'
              }`}
            >
              Residential interiors (09)
            </button>
            <button
              onClick={() => { setActiveCategory('commercial'); setActiveServiceIdx(0) }}
              className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-colors duration-500 ${
                activeCategory === 'commercial' ? 'bg-[var(--kadappa)] text-[var(--chalk)] border-[var(--kadappa)]' : 'border-[var(--line)] text-[var(--muted)] hover:border-[var(--kadappa)] hover:text-[var(--kadappa)]'
              }`}
            >
              Commercial architecture (06)
            </button>
          </div>
        </PageHero>

        {/* Featured Editorial Disciplines Showcase */}
        <EditorialServicesGrid />

        {/* Interactive Services Showcase Grid */}
        <section className="py-20 lg:py-28 px-6 md:px-16 max-w-[1440px] mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Nav List */}
            <div className="lg:col-span-5 flex flex-col divide-y divide-[#e2ddd3] border-t border-b border-[#e2ddd3] max-h-[720px] overflow-y-auto pr-2">
              {filteredServices.map((item, idx) => (
                <button
                  key={item.slug}
                  onClick={() => setActiveServiceIdx(idx)}
                  className={`py-5 px-5 text-left transition-all duration-300 flex items-center justify-between group ${
                    activeServiceIdx === idx
                      ? 'bg-white border-l-4 border-[#8a6531] shadow-md text-[#8a6531]'
                      : 'hover:bg-white/60 text-[#1c211e]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-sans text-xs font-bold text-[#8a6531] w-6">{item.no}</span>
                    <div>
                      <span className="font-serif text-xl sm:text-2xl font-normal group-hover:text-[#8a6531] transition-colors block">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#6b665e]">
                        {item.categoryLabel}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`w-5 h-5 transition-transform ${
                      activeServiceIdx === idx ? 'text-[#8a6531] translate-x-1 -translate-y-1' : 'opacity-40'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Right Detailed Card with Image & Full Page Link */}
            {currentItem && (
              <div className="lg:col-span-7 bg-white p-8 md:p-12 border border-[#e2ddd3] rounded-xs shadow-xl space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-sans text-xs text-[#8a6531] font-bold tracking-widest uppercase">
                    {currentItem.categoryLabel} · {currentItem.no}
                  </span>
                  <Link
                    href={`/services/${currentItem.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-bold uppercase tracking-wider text-[#8a6531] hover:text-[#6b4c24] hover:underline"
                  >
                    <span>Open Dedicated Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <h2 className="font-serif font-normal text-[#1c211e] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
                  {currentItem.title}
                </h2>

                <p className="font-sans text-xs uppercase tracking-widest text-[#8a6531] font-bold">
                  {currentItem.subtitle}
                </p>

                {/* High-Resolution Reference Preview Image */}
                <div className="relative aspect-[16/9] w-full rounded-xs overflow-hidden shadow-md group">
                  <img
                    src={currentItem.image}
                    alt={currentItem.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 bg-[#1c211e]/85 backdrop-blur-md text-white text-[10px] font-sans font-bold px-3 py-1.5 tracking-widest uppercase rounded-xs">
                    Reference Visual · {currentItem.title}
                  </div>
                </div>

                <p className="text-base text-[#3b3732] leading-relaxed font-light">
                  {currentItem.description}
                </p>

                {/* Material Highlights */}
                <div className="bg-[#f3f0ea] p-5 border border-[#ebe7df] rounded-xs space-y-3">
                  <h3 className="font-sans text-xs uppercase tracking-widest font-extrabold text-[#1c211e] flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#8a6531]" /> Key Material Specifications:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-[#444]">
                    {currentItem.materials.map((mat, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8a6531]" />
                        <span>{mat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Deliverables */}
                <div className="border-t border-[#e2ddd3] pt-6">
                  <h3 className="font-sans text-xs uppercase tracking-widest font-bold text-[#1c211e] mb-4">
                    Key Deliverables &amp; Architectural Scope:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentItem.deliverables.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs font-sans text-[#333]">
                        <CheckCircle2 className="w-4 h-4 text-[#8a6531] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-6 border-t border-[#e2ddd3]">
                  <Link
                    href={`/services/${currentItem.slug}`}
                    className="s-btn s-btn-dark"
                  >
                    <span>View Full {currentItem.title} Page &amp; References</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href={`/contact?service=${encodeURIComponent(currentItem.title)}`}
                    className="s-btn s-btn-ghost"
                  >
                    <span>Enquire for Site Visit</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 5-Step Execution Process */}
        <section className="py-24 px-6 md:px-16 bg-[#f3f0ea] text-[#1c211e] border-t border-[#e2ddd3]">
          <div className="max-w-[1440px] mx-auto text-center space-y-8">
            <span className="s-label block">
              Our 5-step architectural process
            </span>
            <h2 className="font-serif font-normal mb-14 text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
              From first sketch to <i className="font-serif italic">white-glove handover.</i>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-left">
              {[
                { no: '01', title: 'DISCOVER', desc: 'Understanding your lifestyle, architectural preferences, daylight flow & budget.' },
                { no: '02', title: 'DEFINE', desc: 'Spatial zoning, mood boards, material selection & structural feasibility.' },
                { no: '03', title: 'DESIGN', desc: 'Photorealistic 3D renders, working CAD blueprints & custom joinery specs.' },
                { no: '04', title: 'DETAIL', desc: 'Sourcing authentic materials, site civil fit-out & precision carpentry.' },
                { no: '05', title: 'DELIVER', desc: 'Quality audit, deep cleaning, soft furnishing setup & white-glove key handover.' },
              ].map((step) => (
                <div key={step.no} className="bg-white p-7 border border-[#e2ddd3] rounded-xs space-y-3 shadow-sm hover:shadow-md transition-shadow">
                  <span className="font-sans text-xs font-bold text-[#8a6531] block">{step.no}</span>
                  <h3 className="font-serif text-2xl font-normal text-[#1c211e]">{step.title}</h3>
                  <p className="text-xs text-[#444] leading-relaxed font-sans">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <ImageBreak
        src="/images/kitchen/MianaKitchenDesign.jpg"
        alt="Modular kitchen by Satwika"
        label="Design and build"
        title="One studio, from sketch to *handover.*"
        caption="Architecture, joinery, lighting and finishes delivered by a single team, so nothing is lost between drawings and site."
        cta={{ label: 'Book a consultation', href: '/contact' }}
      />

      <Footer />
    </main>
  )
}
