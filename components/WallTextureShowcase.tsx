'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Clock,
  Wrench,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  HelpCircle,
  Calculator,
  Compass,
  PhoneCall,
  MessageCircle,
} from 'lucide-react'

export interface TextureItem {
  id: string
  number: string
  name: string
  price: string
  priceRange: [number, number]
  difficulty: 'Low' | 'Medium' | 'Med-High' | 'High' | 'Very High' | 'Expert only'
  diy: 'Yes' | 'With practice' | 'No'
  durability: string
  bestFor: string
  tagline: string
  description: string
  image: string
  tier: 'budget' | 'mid' | 'premium'
}

export const textureData: TextureItem[] = [
  {
    id: 'sand-texture',
    number: '01',
    name: 'Sand Texture',
    price: '₹80–120/sqft',
    priceRange: [80, 120],
    difficulty: 'Low',
    diy: 'Yes',
    durability: '8–10 years',
    bestFor: 'Any room',
    tier: 'budget',
    tagline: 'Warm, understated, and excellent at hiding minor wall imperfections',
    description:
      'The most popular texture paint in Indian homes. A fine, gritty finish that mimics natural sandstone — warm, understated, and excellent at hiding minor wall imperfections. Works in any room with any colour.',
    image: '/images/textures/sand-texture.jpg',
  },
  {
    id: 'sponge-texture',
    number: '02',
    name: 'Sponge Texture',
    price: '₹80–120/sqft',
    priceRange: [80, 120],
    difficulty: 'Low',
    diy: 'Yes',
    durability: '7–9 years',
    bestFor: 'Bedrooms, kids rooms, feature walls',
    tier: 'budget',
    tagline: 'Organic mottled pattern, beginner-friendly and customisable',
    description:
      'Created by dabbing a natural sea sponge on wet paint — organic, mottled, no two sections identical. One of the most beginner-friendly texture options. The randomness of the sponge means minor inconsistencies add to the finish.',
    image: '/images/textures/sponge-texture.jpg',
  },
  {
    id: 'combing-texture',
    number: '03',
    name: 'Combing Texture',
    price: '₹100–150/sqft',
    priceRange: [100, 150],
    difficulty: 'Medium',
    diy: 'With practice',
    durability: '8–10 years',
    bestFor: 'Bedroom accent walls, study rooms',
    tier: 'budget',
    tagline: 'Precise parallel lines dragged through wet paint, calm and ordered',
    description:
      'A toothed comb dragged through wet paint creates precise parallel lines or wave patterns. Asian Paints Royal Play Combing is one of the most requested finishes for bedroom accent walls — ordered, calm, and deliberate. Can be applied in straight horizontal, diagonal, or wave patterns.',
    image: '/images/textures/combing-texture.jpg',
  },
  {
    id: 'canvas-texture',
    number: '04',
    name: 'Canvas Texture',
    price: '₹100–150/sqft',
    priceRange: [100, 150],
    difficulty: 'Medium',
    diy: 'With practice',
    durability: '8–10 years',
    bestFor: 'Bedrooms, home offices, living rooms',
    tier: 'budget',
    tagline: 'Fine crosshatch woven pattern, subtle fabric-like surface quality',
    description:
      'Fine, uniform crosshatch lines give the wall a fabric-like, woven quality. Subtle enough to work as a full-room treatment — not just accent walls. Adds significant visual interest without demanding attention. Versatile across modern, traditional, and contemporary Indian interiors.',
    image: '/images/textures/canvas-texture.jpg',
  },
  {
    id: 'ragging-texture',
    number: '05',
    name: 'Ragging Texture',
    price: '₹100–150/sqft',
    priceRange: [100, 150],
    difficulty: 'Medium',
    diy: 'With practice',
    durability: '7–9 years',
    bestFor: 'Living rooms, dining rooms, bedroom accent walls',
    tier: 'budget',
    tagline: 'Crumpled cloth creates rich layered organic depth',
    description:
      'A crumpled cloth pressed repeatedly on wet paint creates an irregular, organic pattern where every section looks slightly different. Richer and more complex than sponge texture. Works particularly well with deep colours — burgundy, forest green, navy.',
    image: '/images/textures/ragging-texture.jpg',
  },
  {
    id: 'dune-drizzle-texture',
    number: '06',
    name: 'Dune Drizzle Texture',
    price: '₹120–180/sqft',
    priceRange: [120, 180],
    difficulty: 'Medium',
    diy: 'No',
    durability: '8–10 years',
    bestFor: 'Bedrooms, nurseries, meditation rooms',
    tier: 'mid',
    tagline: 'Asian Paints Royal Play signature finish inspired by wind-swept sand dunes',
    description:
      'A signature Asian Paints Royal Play finish — soft, flowing patterns inspired by wind-swept sand dunes. The subtle movement gives walls a calm, meditative quality. One of the most popular Royal Play finishes for master bedrooms and nurseries in 2025–26.',
    image: '/images/textures/dune-drizzle-texture.jpg',
  },
  {
    id: 'colorwash-texture',
    number: '07',
    name: 'Colorwash Texture',
    price: '₹120–180/sqft',
    priceRange: [120, 180],
    difficulty: 'Medium',
    diy: 'No',
    durability: '7–9 years',
    bestFor: 'Bedrooms, living rooms, feature walls',
    tier: 'mid',
    tagline: 'Soft translucent glaze layers creating a painterly watercolour effect',
    description:
      'A translucent glaze applied over a base coat and wiped in random directions — creating a soft watercolour-like effect where the base colour shows through in varying intensities. Atmospheric and painterly. Particularly beautiful in terracotta, sage green, and dusty blue.',
    image: '/images/textures/colorwash-texture.jpg',
  },
  {
    id: 'stucco-texture',
    number: '08',
    name: 'Stucco Texture',
    price: '₹150–200/sqft',
    priceRange: [150, 200],
    difficulty: 'Med-High',
    diy: 'No',
    durability: '10+ years',
    bestFor: 'Living rooms, dining rooms, lobbies',
    tier: 'mid',
    tagline: 'Classic Italian plaster finish with timeless depth and sophistication',
    description:
      'Classic Italian plaster-style finish — smooth, slightly uneven surface with real depth. Timeless, sophisticated, feels premium and lived-in. Works especially well in living rooms and dining areas. Best used on all four walls (not just accent) because the subtlety of stucco builds gradually.',
    image: '/images/textures/stucco-texture.jpg',
  },
  {
    id: 'brick-effect-texture',
    number: '09',
    name: 'Brick Effect Texture',
    price: '₹150–200/sqft',
    priceRange: [150, 200],
    difficulty: 'Medium',
    diy: 'No',
    durability: '10+ years',
    bestFor: 'Living rooms, home offices, studio apartments',
    tier: 'mid',
    tagline: 'Realistic exposed brick look without structural brickwork',
    description:
      'Realistic exposed brick look without actual brickwork cost or structural implications. Popular in urban Indian apartments where industrial-chic is trending. Available in red-brown, white-washed, and grey. Best as a single feature wall.',
    image: '/images/textures/brick-effect-texture.jpg',
  },
  {
    id: 'infinitex-texture',
    number: '10',
    name: 'Infinitex Texture',
    price: '₹150–200/sqft',
    priceRange: [150, 200],
    difficulty: 'Med-High',
    diy: 'No',
    durability: '8–10 years',
    bestFor: 'Bedrooms, nurseries, meditation rooms',
    tier: 'mid',
    tagline: 'Royal Play exclusive cloud-like infinite depth effect, soft and dreamy',
    description:
      'Asian Paints Royal Play exclusive — a finish that creates an infinite, cloud-like depth effect where gradients of colour seem to emerge from within the wall. Works best in light tones — whites, soft blues, and lavender. One of the most requested Royal Play finishes for master bedrooms.',
    image: '/images/textures/infinitex-texture.jpg',
  },
  {
    id: 'antico-texture',
    number: '11',
    name: 'Antico Texture',
    price: '₹180–250/sqft',
    priceRange: [180, 250],
    difficulty: 'High',
    diy: 'No',
    durability: '10+ years',
    bestFor: 'Living room accent walls, dining rooms, hallways',
    tier: 'mid',
    tagline: 'Rustic aged Mediterranean plaster, full of warmth and character',
    description:
      'Rustic, aged plaster look evoking old Mediterranean interiors — worn, warm, full of character. Adds a sense of history no smooth paint can replicate. Best as a single accent wall. Can feel overwhelming on all four walls.',
    image: '/images/textures/antico-texture.jpg',
  },
  {
    id: 'metallic-texture',
    number: '12',
    name: 'Metallic Texture',
    price: '₹200–300/sqft',
    priceRange: [200, 300],
    difficulty: 'High',
    diy: 'No',
    durability: '8–10 years',
    bestFor: 'Bedroom headboard walls, TV walls, lobbies',
    tier: 'premium',
    tagline: 'Royal Play gold shimmer finish, transforms with changing light',
    description:
      'Shimmering finish that reflects light and changes character through the day. Royal Play Metallics in gold, silver, copper, and bronze are the most popular. Use on one wall only — all four in metallic is excessive. Particularly stunning as a headboard wall.',
    image: '/images/textures/metallic-texture.jpg',
  },
  {
    id: 'marble-effect-texture',
    number: '13',
    name: 'Marble Effect Texture',
    price: '₹250–350/sqft',
    priceRange: [250, 350],
    difficulty: 'Very High',
    diy: 'No',
    durability: '10+ years',
    bestFor: 'Bathrooms, pooja rooms, lobbies, headboard walls',
    tier: 'premium',
    tagline: 'Realistic veined marble at a fraction of real marble cost',
    description:
      'Realistic veined marble finish using specialised paints and feathering technique. When executed by a skilled painter, indistinguishable from real marble (which costs ₹800–2,000/sqft installed). Most popular in white-grey, black-gold, and green-gold combinations.',
    image: '/images/textures/marble-effect-texture.jpg',
  },
  {
    id: 'geometric-3d-texture',
    number: '14',
    name: 'Geometric 3D Texture',
    price: '₹300–400/sqft',
    priceRange: [300, 400],
    difficulty: 'Very High',
    diy: 'No',
    durability: '10+ years',
    bestFor: 'TV walls, headboard walls, lobbies',
    tier: 'premium',
    tagline: 'Dimensional patterns create dramatic shadow play through the day',
    description:
      'Structured three-dimensional relief patterns — hexagons, diamonds, chevrons — that create dramatic shadow play as light shifts through the day. A single well-lit 3D texture wall becomes the defining feature of an entire room.',
    image: '/images/textures/geometric-3d-texture.jpg',
  },
  {
    id: 'venetian-plaster',
    number: '15',
    name: 'Venetian Plaster',
    price: '₹350–500/sqft',
    priceRange: [350, 500],
    difficulty: 'Expert only',
    diy: 'No',
    durability: '15+ years',
    bestFor: 'Luxury homes, entrance lobbies, master bedroom feature walls',
    tier: 'premium',
    tagline: 'Premium burnished multi-layer finish, lustrous depth that lasts 15+ years',
    description:
      'The most premium wall finish available. Traditional Italian technique — multiple thin layers of marble-dust plaster, each burnished with a steel trowel to a smooth, lustrous finish. Requires a highly skilled applicator. Lasts 15+ years and never looks dated. The result is unlike anything else available in paint finishes.',
    image: '/images/textures/venetian-plaster.jpg',
  },
]

const decisionGuide = [
  {
    situation: 'Small bedroom, want character without reducing space',
    choice: 'Sand or Canvas',
    why: 'Subtle — adds depth without visually shrinking the room',
  },
  {
    situation: 'Master bedroom, want a premium feel',
    choice: 'Dune Drizzle or Infinitex',
    why: 'Calm, meditative — premium without drama',
  },
  {
    situation: 'Living room TV wall, want a statement',
    choice: 'Geometric 3D or Metallic',
    why: 'High impact — becomes the room’s focal point',
  },
  {
    situation: 'Entrance lobby, want to impress guests',
    choice: 'Venetian Plaster or Marble Effect',
    why: 'The most premium options — sets the tone for the whole home',
  },
  {
    situation: 'Kids room, want something fun',
    choice: 'Sponge or Combing',
    why: 'Playful, durable, forgiving to apply',
  },
  {
    situation: 'Budget ₹80–150/sqft',
    choice: 'Sand, Sponge, Canvas, Combing, Ragging',
    why: 'All deliver genuine texture at the lowest cost tier',
  },
  {
    situation: 'Budget ₹150–250/sqft',
    choice: 'Stucco, Brick Effect, Infinitex, Antico',
    why: 'Mid-premium — strong visual impact, long durability',
  },
  {
    situation: 'No budget constraint',
    choice: 'Venetian Plaster or Geometric 3D',
    why: 'Finest results available — timeless investment',
  },
]

const fullHomeCost = [
  {
    homeType: '1BHK — 1 accent wall',
    area: '~80 sqft',
    budget: '₹6,400–9,600',
    mid: '₹12,000–16,000',
    premium: '₹24,000–40,000',
  },
  {
    homeType: '2BHK — 2 accent walls',
    area: '~160 sqft',
    budget: '₹12,800–19,200',
    mid: '₹24,000–32,000',
    premium: '₹48,000–80,000',
  },
  {
    homeType: '3BHK — 3 accent walls',
    area: '~240 sqft',
    budget: '₹19,200–28,800',
    mid: '₹36,000–48,000',
    premium: '₹72,000–1,20,000',
  },
  {
    homeType: '4BHK / Villa — 4+ accent walls',
    area: '~360 sqft',
    budget: '₹28,800–43,200',
    mid: '₹54,000–72,000',
    premium: '₹1,08,000–1,80,000',
  },
]

const faqs = [
  {
    q: 'What is the most popular texture paint design in India?',
    a: 'Sand texture is the single most applied texture paint finish in Indian homes — affordable, durable, and works in any room. For premium choices, Metallic and Dune Drizzle are the most requested Royal Play finishes in 2025–26.',
  },
  {
    q: 'Which texture is best for a bedroom?',
    a: 'Sand, Dune Drizzle, Infinitex, Canvas, or Colorwash. Avoid Metallic, Geometric 3D, or Brick Effect in bedrooms — too visually active for a rest space.',
  },
  {
    q: 'Can texture paint be applied over existing paint?',
    a: 'Yes — the wall must be clean, dry, stable, and free of flaking paint. A bonding primer is recommended before applying texture over existing paint to ensure adhesion.',
  },
  {
    q: 'How long does texture paint last in India?',
    a: 'Most interior texture paints last 8–12 years. Venetian Plaster and Stucco last 15+ years. Sand and Sponge typically need refreshing after 7–9 years. Durability depends heavily on surface preparation — poor prep is the #1 cause of early failure.',
  },
  {
    q: 'Is texture paint suitable for humid cities like Mumbai or Chennai?',
    a: 'Yes — Royal Play and Berger Silk Illusions are formulated for Indian climate including humidity. Critical: any active seepage or dampness must be fixed before applying texture. Texture applied over a damp wall will fail regardless of product quality.',
  },
  {
    q: 'Can I do texture painting myself?',
    a: 'Sand and Sponge are DIY-able with practice. Combing and Canvas require more skill but are learnable. Stucco, Antico, Metallic, Marble Effect, and Venetian Plaster require professional hands — a poorly applied premium texture looks worse than plain paint.',
  },
  {
    q: 'What does texture painting cost for a full 2BHK?',
    a: 'For one accent wall per room (~160 sqft total): ₹12,800–19,200 for Sand/Sponge, ₹24,000–32,000 for mid-range, ₹48,000–80,000 for premium finishes. SAID Studio provides a room-by-room architectural estimate during our site visit.',
  },
]

export default function WallTextureShowcase() {
  const [selectedTier, setSelectedTier] = useState<'all' | 'budget' | 'mid' | 'premium'>('all')
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)
  const [selectedTextureForQuote, setSelectedTextureForQuote] = useState<string | null>(null)

  const filteredTextures = useMemo(() => {
    if (selectedTier === 'all') return textureData
    return textureData.filter((t) => t.tier === selectedTier)
  }, [selectedTier])

  return (
    <div className="w-full bg-[#f3f0ea] text-[#1c211e] py-16 sm:py-24 border-t border-[#e2ddd3]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="s-label block mb-3">
            Architectural wall finishes &amp; textures (2026 guide)
          </span>
          <h2 className="font-serif font-normal text-[#1c211e] mb-4 text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
            Texture Painting <i className="font-serif italic">Designs &amp; Costs</i>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#5f5b54] leading-relaxed">
            From budget-friendly sand and sponge finishes to master-applied Italian Venetian plaster and 3D relief acoustics. Real Indian home pricing, durability metrics, and room recommendations.
          </p>

          {/* Tier Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-8">
            {[
              { id: 'all', label: 'All 15 Textures' },
              { id: 'budget', label: 'Budget Tier (₹80–150/sqft)' },
              { id: 'mid', label: 'Mid-Range (₹120–250/sqft)' },
              { id: 'premium', label: 'Luxury & Premium (₹200–500/sqft)' },
            ].map((tab) => {
              const active = selectedTier === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTier(tab.id as any)}
                  className={`relative font-sans text-xs uppercase tracking-wider font-bold py-2.5 px-4 sm:px-5 rounded-full transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-white text-[#615c54] hover:bg-[#efeae1] hover:text-[#1c211e] border border-[#e4ded4]'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="textureFilterTab"
                      className="absolute inset-0 bg-[#8a6531] rounded-full shadow-md z-0"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 15 Textures Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredTextures.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#e2ddd3] hover:border-[#8a6531] rounded-lg overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Card Image with Watermark & Price Pill */}
              <div className="relative aspect-[16/11] overflow-hidden bg-[#efeae1]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

                {/* Top Badge: Number + Tier */}
                <div className="absolute top-3 left-3 bg-[#1c211e]/85 backdrop-blur-md text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-sm uppercase tracking-widest shadow">
                  NO. {item.number}
                </div>

                {/* Top Right: DIY Badge */}
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-[#1c211e] text-[10px] font-sans font-bold px-2.5 py-1 rounded-sm uppercase tracking-wider shadow">
                  DIY: {item.diy}
                </div>

                {/* Bottom Left: Price Highlight */}
                <div className="absolute bottom-3 left-3 text-white">
                  <span className="font-serif text-lg sm:text-xl font-bold text-[#f7d8a7] drop-shadow">
                    {item.price}
                  </span>
                </div>

                {/* Subtle Studio Watermark */}
                <div className="absolute bottom-3 right-3 pointer-events-none text-right">
                  <span
                    className="font-serif text-[11px] tracking-[0.2em] uppercase text-white/80 font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
                    style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                  >
                    SAID
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#1c211e] font-normal group-hover:text-[#8a6531] transition-colors mb-2 leading-snug">
                    {item.name}
                  </h3>
                  <p className="font-sans text-xs text-[#8a6531] font-semibold mb-3 italic">
                    {item.tagline}
                  </p>
                  <p className="font-sans text-xs sm:text-[13px] text-[#4b4741] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Metric Pills */}
                <div className="pt-3 border-t border-[#ebe7df] space-y-2 text-xs font-sans">
                  <div className="flex items-center justify-between text-[#615c54]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Wrench className="w-3.5 h-3.5 text-[#8a6531]" /> Difficulty:
                    </span>
                    <span className="font-bold text-[#1c211e]">{item.difficulty}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#615c54]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#8a6531]" /> Durability:
                    </span>
                    <span className="font-bold text-[#1c211e]">{item.durability}</span>
                  </div>
                  <div className="flex items-start justify-between text-[#615c54] gap-2 pt-1 border-t border-[#f5f1eb]">
                    <span className="flex items-center gap-1.5 font-medium shrink-0">
                      <Compass className="w-3.5 h-3.5 text-[#8a6531]" /> Best for:
                    </span>
                    <span className="font-medium text-[#2d2822] text-right truncate">
                      {item.bestFor}
                    </span>
                  </div>
                </div>

                {/* Book Finish CTA */}
                <div className="pt-3 border-t border-[#ebe7df]">
                  <Link
                    href={`/contact?service=Wall%20Painting&texture=${encodeURIComponent(item.name)}`}
                    className="w-full bg-[#f3f0ea] hover:bg-[#8a6531] text-[#8a6531] hover:text-white border border-[#e4ded4] hover:border-[#8a6531] py-2.5 px-4 rounded-sm text-xs font-sans font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 group/btn"
                  >
                    <span>Request This Finish</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SECTION 2: FULL COST & DIFFICULTY COMPARISON TABLE */}
        <div className="bg-white rounded-lg border border-[#e2ddd3] p-6 sm:p-10 mb-20 shadow-sm overflow-hidden">
          <div className="mb-8">
            <span className="s-label block mb-2">
              Comprehensive specification metrics
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1c211e]">
              Full Cost and Difficulty Comparison Table
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#615c54] mt-1">
              Side-by-side technical evaluation across all 15 interior wall textures.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
              <thead>
                <tr className="border-b-2 border-[#e2ddd3] bg-[#f3f0ea] text-[#1c211e] uppercase tracking-wider font-bold text-[11px]">
                  <th className="py-3.5 px-4">Texture Name</th>
                  <th className="py-3.5 px-4 text-[#8a6531]">Cost (₹/sqft)</th>
                  <th className="py-3.5 px-4">Difficulty</th>
                  <th className="py-3.5 px-4">Best Recommended Room</th>
                  <th className="py-3.5 px-4">Durability</th>
                  <th className="py-3.5 px-4">DIY Possible?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebe7df]">
                {textureData.map((row, idx) => (
                  <tr key={row.id} className="hover:bg-[#f3f0ea]/80 transition-colors">
                    <td className="py-3 px-4 font-semibold text-[#1c211e] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8a6531]" />
                      <span>{row.name}</span>
                    </td>
                    <td className="py-3 px-4 font-bold text-[#8a6531] font-mono">{row.price.replace('/sqft', '')}</td>
                    <td className="py-3 px-4 text-[#444]">{row.difficulty}</td>
                    <td className="py-3 px-4 text-[#555]">{row.bestFor}</td>
                    <td className="py-3 px-4 text-[#444] font-medium">{row.durability}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase tracking-wider ${
                          row.diy === 'Yes'
                            ? 'bg-emerald-100 text-emerald-800'
                            : row.diy === 'With practice'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-stone-100 text-stone-700'
                        }`}
                      >
                        {row.diy}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SECTION 3: DECISION GUIDE: WHICH TEXTURE IS RIGHT FOR YOU? */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="s-label block mb-2">
              Selection framework
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-normal text-[#1c211e]">
              Which Texture is Right for You? — <i className="font-serif italic">Decision Guide</i>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {decisionGuide.map((card, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#e2ddd3] hover:border-[#8a6531] p-6 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8a6531] font-bold block mb-2">
                    SCENARIO 0{idx + 1}
                  </span>
                  <h4 className="font-serif text-base sm:text-lg text-[#1c211e] font-semibold mb-3 leading-snug">
                    {card.situation}
                  </h4>
                  <div className="bg-[#f3f0ea] p-3 rounded-md border border-[#ebe7df] mb-3">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-[#8a6531] block">
                      Recommended Choice:
                    </span>
                    <span className="font-serif text-base text-[#1c211e] font-bold block mt-0.5">
                      {card.choice}
                    </span>
                  </div>
                </div>
                <p className="font-sans text-xs text-[#615c54] leading-relaxed pt-2 border-t border-[#f5f1eb]">
                  <strong className="text-[#1c211e]">Why:</strong> {card.why}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 4: FULL HOME TEXTURE PAINT COST TABLE (2026) */}
        <div className="bg-[#ece8e0] border border-[#e2ddd3] rounded-lg p-6 sm:p-10 mb-20 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="s-label block mb-2">
                Estimated turnout budgets
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1c211e]">
                Texture Paint Cost for Full Home (2026)
              </h3>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#5f5b54] max-w-md">
              Based on standard 10ft ceiling height accent walls with complete surface preparation, primer coats, and protective topcoats.
            </p>
          </div>

          <div className="overflow-x-auto bg-white rounded-md border border-[#e4ded4]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
              <thead>
                <tr className="border-b border-[#e2ddd3] bg-[#f3f0ea] text-[#1c211e] uppercase tracking-wider font-bold text-[11px]">
                  <th className="py-4 px-5">Home Type</th>
                  <th className="py-4 px-5">Accent Walls Area</th>
                  <th className="py-4 px-5 text-[#8a6531]">Budget Tier (₹80–120)</th>
                  <th className="py-4 px-5 text-[#8a6531]">Mid-Range (₹150–200)</th>
                  <th className="py-4 px-5 text-[#8a6531]">Premium (₹300–500)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebe7df]">
                {fullHomeCost.map((row, i) => (
                  <tr key={i} className="hover:bg-[#f3f0ea]/80 transition-colors">
                    <td className="py-4 px-5 font-bold text-[#1c211e]">{row.homeType}</td>
                    <td className="py-4 px-5 text-[#615c54] font-mono">{row.area}</td>
                    <td className="py-4 px-5 font-semibold text-[#2a2622]">{row.budget}</td>
                    <td className="py-4 px-5 font-semibold text-[#2a2622]">{row.mid}</td>
                    <td className="py-4 px-5 font-bold text-[#8a6531]">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SECTION 5: GET PROFESSIONAL TEXTURE PAINTING DONE (SAID STUDIO) */}
        <div className="bg-[#1c211e] text-white rounded-lg p-8 sm:p-12 mb-20 shadow-xl border border-white/10 relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <span className="s-label block mb-3">
              SAID studio architectural applicators
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal leading-tight text-white mb-4">
              Get Professional Texture Painting Done with Studio Precision
            </h3>
            <p className="font-sans text-sm sm:text-base text-white/80 leading-relaxed mb-8">
              SAID Studio provides master-grade architectural texture painting across Hyderabad, Vijayawada, Vizag, and Bangalore. Our master applicators are trained in Asian Paints Royal Play, Berger Silk Illusions, and authentic imported Italian Venetian lime stucco &amp; Marmorino. Free on-site laser inspection and daylight swatch testing included.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <Link
                href="/contact?service=Wall%20Painting"
                className="s-btn s-btn-dark"
              >
                <span>Get a Free Texture Painting Estimate</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href="https://wa.me/919908001558?text=Hello%20SAID%20Studio%2C%20I%20would%20like%20to%20get%20a%20texture%20painting%20estimate."
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba59] text-white font-sans text-xs uppercase tracking-widest font-bold py-4 px-6 rounded-sm transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Studio</span>
              </a>
              <a
                href="tel:+919908001558"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-sans text-xs uppercase tracking-widest font-semibold py-4 px-6 rounded-sm transition-all flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-[#d8a86c]" />
                <span>+91 99080 01558</span>
              </a>
            </div>
          </div>

          {/* Decorative Corner Watermark */}
          <div className="absolute right-6 -bottom-6 text-white/5 font-serif text-[120px] select-none pointer-events-none">
            SAID
          </div>
        </div>

        {/* SECTION 6: FREQUENTLY ASKED QUESTIONS ACCORDION */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="s-label block mb-2">
              Expert guidance
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-normal text-[#1c211e]">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx
              return (
                <div
                  key={idx}
                  className="bg-white border border-[#e2ddd3] rounded-lg overflow-hidden shadow-2xs transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#f3f0ea]/60 transition-colors"
                  >
                    <span className="font-serif text-base sm:text-lg font-medium text-[#1c211e]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8a6531] transition-transform duration-300 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#4b4741] leading-relaxed border-t border-[#ebe7df] font-sans">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
