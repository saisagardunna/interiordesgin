import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Check, Sparkles, Layers, ShieldCheck, Compass, Award } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ImageBreak from '@/components/ImageBreak'
import { RevealSection, ParallaxImage, SharpPhotoFrame } from '@/components/ScrollAnimation'
import ThreeDHouseTourViewer from '@/components/ThreeDHouseTourViewer'
import ServiceShowcaseInteractive from '@/components/ServiceShowcaseInteractive'
import WallTextureShowcase from '@/components/WallTextureShowcase'

export interface ServiceDetail {
  number: string
  category: 'Residential Interior' | 'Commercial Architecture'
  title: string
  badge: string
  intro: string
  description: string
  image: string
  points: string[]
  materials: string[]
  gallery: {
    src: string
    title: string
    subtitle: string
  }[]
}

const serviceData: Record<string, ServiceDetail> = {
  // =================== RESIDENTIAL SERVICES ===================
  'modular-kitchens': {
    number: '01',
    category: 'Residential Interior',
    title: 'Modular Kitchen',
    badge: 'Culinary Ergonomics & Precision German Hardware',
    intro: 'Precision ergonomics, seamless storage and refined culinary architecture.',
    description: 'We engineer bespoke modular kitchens centered on the classic golden work triangle. Every kitchen is precision-tailored using moisture-resistant HDMR/BWR plywood carcasses, Blum Aventos lift-ups and Tandembox drawer hardware, heat-resistant sintered quartz stone countertops, and flush-integrated appliance tall units.',
    image: '/images/services/modular-kitchens.jpg',
    points: [
      'Ergonomic golden triangle workflow planning (Cooking, Preparation, Cleaning)',
      'Soft-close Austrian Blum Servo-Drive, Tandembox & Aventos hardware',
      'Anti-stain sintered stone, quartz & granite 20mm seamless countertops',
      'Custom floor-to-ceiling pantry pull-outs, spice carousels & appliance garages',
      'Under-cabinet 3000K LED task lighting channels with touch sensor dimmer',
      'Factory precision CNC machine edge-banding and 10-year carcass warranty',
    ],
    materials: [
      'Austrian Blum Servo-Drive & Tandembox Hardware',
      'Action TESA / Century HDMR Moisture-Resistant Carcass',
      '20mm Anti-Bacterial Sintered Marble Countertop',
      'PU High-Gloss / Matte Acrylic & Fluted Oak Shutters',
    ],
    gallery: [
      {
        src: '/images/services/modular-kitchens.jpg',
        title: 'Sintered Marble Island & Fluted Oak',
        subtitle: 'Waterfall stone island with breakfast seating and fluted joinery',
      },
      {
        src: '/images/kitchen-wardrobes/kitchen-wardrobe-1.jpg',
        title: 'Tall Pantry & Integrated Appliance Wall',
        subtitle: 'Flush built-in oven, microwave and wine conditioning units',
      },
      {
        src: '/images/kitchen-wardrobes/kitchen-wardrobe-2.jpg',
        title: 'Handleless Matte Polyurethane Finish',
        subtitle: 'Gola profile handleless cabinetry with soft-close drawers',
      },
      {
        src: '/images/kitchen-detail.png',
        title: 'Precision Quartz Detailing & Joinery',
        subtitle: 'Under-mount quartz sink with pull-out brass spray mixer',
      },
    ],
  },

  'false-ceiling': {
    number: '02',
    category: 'Residential Interior',
    title: 'False Ceiling & Architectural Lighting',
    badge: 'Ambient Illumination & Multi-Tiered Ceiling Architecture',
    intro: 'Enhance interior volume, cove lighting & ambient architectural ceilings.',
    description: 'The ceiling is the fifth wall and the architectural sky of your home. We combine Saint-Gobain Gyproc framing with indirect warm LED cove troughs, dimmable magnetic slim tracks, linear AC slot diffusers, and acoustic timber baffles to elevate interior volume, daylight distribution, and nighttime mood.',
    image: '/images/services/false-ceiling.jpg',
    points: [
      'Reflected ceiling plan (RCP) & MEP integrated lighting layout drawings',
      'Peripheral 48V magnetic track light channels with directional spots',
      'Warm indirect LED cove light troughs (CRI 95+ 2700K–3000K)',
      'Concealed linear AC slot diffusers flush with ceiling surface',
      'Acoustic sound-dampening ceiling baffles and natural wood rafters',
      'Saint-Gobain Gyproc boards with anti-crack joint tape & zero-shadow putty',
    ],
    materials: [
      'Saint-Gobain Gyproc Heavy-Gauge Galvanized Framework',
      '48V Low-Voltage Dimmable Magnetic Track Profiles',
      'Philips / Osram Architectural LED Light Strips CRI 95+',
      'Moisture-Resistant Fire-Retardant Gypsum & POP Boarding',
    ],
    gallery: [
      {
        src: '/images/services/false-ceiling.jpg',
        title: 'Multi-Level Ambient Cove Ceiling',
        subtitle: 'Recessed warm light trough with dark timber accents and tracks',
      },
      {
        src: '/images/lighting/lighting-1.jpg',
        title: 'Magnetic Track & Artwork Spotlights',
        subtitle: 'Museum-grade directional spotlighting focusing on art pieces',
      },
      {
        src: '/images/lighting/lighting-2.jpg',
        title: 'Flush Minimalist Gypsum Architecture',
        subtitle: 'Seamless clean ceiling with integrated linear slot diffusers',
      },
      {
        src: '/images/lighting/lighting-3.jpg',
        title: 'Statement Chandelier Structural Mount',
        subtitle: 'Reinforced junction box integration with scene-dimming controls',
      },
    ],
  },

  'wall-painting': {
    number: '03',
    category: 'Residential Interior',
    title: 'Wall Painting & Luxury Textures',
    badge: 'Italian Venetian Plaster, Stucco & Artisanal Textures',
    intro: 'Tactile finishes, Venetian plaster, Italian stucco & custom palette curation.',
    description: 'Walls must offer tactile depth and character rather than generic flat paint. Our master artisans hand-trowel Italian lime stucco, Marmorino, metallic pearl textures, and breathable anti-fungal microcement, accented with solid brass hairline inlays and bespoke color palettes rigorously tested in morning and evening light.',
    image: '/images/services/wall-painting.jpg',
    points: [
      'Curated color palettes tested with physical daylight swatches on-site',
      'Authentic hand-burnished Italian Venetian lime stucco & Marmorino',
      'Architectural microcement & lime-wash matte natural wall finishes',
      'Solid brass hairline T-profile inlays and timber border transitions',
      'Royale Aspira luxury washable, anti-bacterial & anti-fungal emulsions',
      'Laser-guided masking, edge lining and complete furniture protection during site works',
    ],
    materials: [
      'Authentic Italian Imported Venetian Plaster & Lime Stucco',
      'Asian Paints Royale Aspira & PU Luxury Enamel',
      'Solid Architectural Brass 3mm Hairline Inlays',
      'Breathable Waterproof Microcement Plasters',
    ],
    gallery: [
      {
        src: '/images/textures/venetian-plaster.jpg',
        title: 'Italian Venetian Plaster',
        subtitle: 'Hand-burnished multi-layer marble-dust plaster with lustrous depth (₹350–500/sqft)',
      },
      {
        src: '/images/textures/stucco-texture.jpg',
        title: 'Classic Italian Stucco',
        subtitle: 'Smooth slightly uneven surface with timeless warmth and sophistication (₹150–200/sqft)',
      },
      {
        src: '/images/textures/metallic-texture.jpg',
        title: 'Royal Play Metallic Finish',
        subtitle: 'Shimmering gold and bronze light-reflective bedroom accent wall (₹200–300/sqft)',
      },
      {
        src: '/images/textures/marble-effect-texture.jpg',
        title: 'Veined Marble Effect',
        subtitle: 'Artisanal feathering technique creating realistic Italian marble veining (₹250–350/sqft)',
      },
    ],
  },

  'complete-woodwork': {
    number: '04',
    category: 'Residential Interior',
    title: 'Complete Woodwork & Custom Millwork',
    badge: 'Bespoke Teak Veneers, Wall Paneling & Master Carpentry',
    intro: 'Bespoke teak joinery, custom cabinetry, fluted wall paneling & millwork.',
    description: 'From cantilevered TV credenzas with bookmatched marble tops to solid Burma teak door jambs and fluted acoustic timber dividers, our dedicated carpentry team manufactures bespoke woodwork using selected American walnut, natural teak veneers, and Austrian Egger cores finished in silky PU matte lacquer.',
    image: '/images/services/complete-woodwork.jpg',
    points: [
      'Full-height vertical fluted timber wall paneling with acoustic felt backing',
      'Cantilevered TV credenzas and floating consoles with marble tops',
      'Solid hardwood door frames, architraves, jambs and flush hidden doors',
      'Master joinery partitions, room dividers and integrated bookshelf credenzas',
      'PU multi-coat anti-yellowing matte and high-gloss lacquer finishes',
      'German Hafele concealed pivot hinges and German soft-close slide systems',
    ],
    materials: [
      'Natural Burma Teak & American Walnut Quarter-Cut Veneers',
      'Austrian Egger & Action TESA High-Density Wood Cores',
      'Hafele Concealed Concealed 3D Adjustable Pivot Hinges',
      'Polyurethane (PU) Anti-Scratch Matte Protective Lacquer',
    ],
    gallery: [
      {
        src: '/images/services/complete-woodwork.jpg',
        title: 'Vertical Fluted Timber & Marble Console',
        subtitle: 'Floating media credenza with warm LED uplighting and hidden door',
      },
      {
        src: '/images/kitchen-detail.png',
        title: 'Master Joinery Corner Details',
        subtitle: 'Precision 45-degree mitered corners and seamless shadow gaps',
      },
      {
        src: '/images/slider/slide-1.jpg',
        title: 'Full-Height Architectural Wood Paneling',
        subtitle: 'Seamless bedroom door concealed in floor-to-ceiling timber wall',
      },
      {
        src: '/images/slider/slide-2.jpg',
        title: 'Custom Dining Storage Credenza',
        subtitle: 'Fluted timber drawer fronts with recessed brass edge pulls',
      },
    ],
  },

  'wardrobe-design': {
    number: '05',
    category: 'Residential Interior',
    title: 'Wardrobe Design & Walk-In Closets',
    badge: 'Tinted Glass Closets, Sensory Lighting & Vanity Islands',
    intro: 'Bespoke storage, walk-in closets & intelligent dressing room architecture.',
    description: 'We turn daily dressing into a luxury boutique experience. We engineer bespoke walk-in dressing rooms and floor-to-ceiling sliding wardrobes featuring anodized dark aluminum frames, fluted bronze glass shutters, internal LED rod sensors, pull-out trouser racks, and central marble-topped jewelry islands.',
    image: '/images/services/wardrobe-design.jpg',
    points: [
      'Floor-to-ceiling walk-in wardrobes and soft-close sliding closet systems',
      'Fluted and tinted bronze tempered glass doors in slim anodized aluminum',
      'Integrated motion-sensor vertical LED lighting bars inside each bay',
      'Velvet-lined pull-out jewelry drawers, watch winders and belt organizers',
      'Custom shoe display galleries with angled shelves and perimeter lighting',
      'Central marble-topped accessory island dresser with dual-side pull-outs',
    ],
    materials: [
      'Anodized Dark Bronze & Matte Black Aluminum Profile Frames',
      'Saint-Gobain Fluted & Tinted Toughened Safety Glass',
      'Velvet Jewelry Inserts with Leather Pull Details',
      '3000K Sensory LED Warm Clothing Rods & Shelf Lighting',
    ],
    gallery: [
      {
        src: '/images/services/wardrobe-design.jpg',
        title: 'Tinted Glass Walk-In Dressing Suite',
        subtitle: 'Vertical integrated LED illumination and central marble island',
      },
      {
        src: '/images/kitchen-wardrobes/kitchen-wardrobe-4.jpg',
        title: 'Floor-to-Ceiling Sliding Wardrobe',
        subtitle: 'Matte lacquer shutters with German soft-close damping',
      },
      {
        src: '/images/kitchen-wardrobes/kitchen-wardrobe-5.jpg',
        title: 'Modular Interior Wardrobe Organizers',
        subtitle: 'Dedicated hanging zones, pull-out trouser racks and drawers',
      },
      {
        src: '/images/kitchen-wardrobes/kitchen-wardrobe-6.jpg',
        title: 'Minimalist Push-to-Open Wardrobe Fronts',
        subtitle: 'Flush floor-to-ceiling wardrobes with seamless corner wrap',
      },
    ],
  },

  'living-dining-design': {
    number: '06',
    category: 'Residential Interior',
    title: 'Living & Dining Interiors',
    badge: 'Open-Plan Social Architecture & Marble Dining Suites',
    intro: 'Open-concept luxury living, statement dining tables & bespoke chandeliers.',
    description: 'The living and dining zone is the social centerpiece of every villa and penthouse. We craft cohesive spatial narratives uniting grand entertaining with comfortable family living—featuring double-height glazing, custom Italian marble dining suites, statement chandeliers, and sculptural seating.',
    image: '/images/services/living-dining-design.jpg',
    points: [
      'Open-plan spatial circulation planning connecting living, dining & terrace',
      'Custom monolithic Italian marble dining tables with chamfered edge details',
      'Bespoke living room sofa suites upholstered in imported performance velvets',
      'Statement modern chandeliers and multi-circuit lighting scenes',
      'Full-height acoustic drapery with motorized recessed curtain tracks',
      'Curated art wall niches and bespoke marble coffee table suites',
    ],
    materials: [
      'Imported Italian Statuario & Bottochino Marble Slabs',
      'High-Resilience Performance Designer Velvets & Linens',
      'Bespoke Architectural Branching Brass Chandeliers',
      'Solid Walnut & Brushed Bronze Metal Framing',
    ],
    gallery: [
      {
        src: '/images/services/living-dining-design.jpg',
        title: 'Grand Open-Plan Living & Dining Space',
        subtitle: 'Marble dining table with velvet dining chairs and terrace views',
      },
      {
        src: '/images/courtyard-residence.png',
        title: 'Double-Height Architectural Lounge',
        subtitle: 'Floor-to-ceiling glazing with curated contemporary furniture',
      },
      {
        src: '/images/slider/slide-4.jpg',
        title: 'Intimate Dining Alcove',
        subtitle: 'Linear pendant lighting and custom wall art integration',
      },
      {
        src: '/images/slider/slide-6.jpg',
        title: 'Luxury Formal Conversation Salon',
        subtitle: 'Sculptural seating with layered texture rugs and timber accents',
      },
    ],
  },

  'pooja-room-design': {
    number: '07',
    category: 'Residential Interior',
    title: 'Pooja Room & Mandir Architecture',
    badge: 'Backlit Marble Jali, Teak Sanctum & Traditional Brass Inlays',
    intro: 'Sacred serenity, backlit marble jali, teak wood shrines & brass inlay artistry.',
    description: 'A spiritual sanctuary crafted with profound reverence and timeless beauty. We design contemporary and classical mandirs featuring hand-carved solid CP teak wood shrines, backlit translucent onyx or CNC marble jali screens, hanging antique brass bell clusters, and strictly Vastu-aligned layouts.',
    image: '/images/services/pooja-room-design.jpg',
    points: [
      'Vastu-aligned sanctum orientation (North-East / Ishanya placement)',
      'Intricately hand-carved solid CP teak wood mandir temple and pillars',
      'Backlit translucent onyx stone wall & precision CNC white marble jali',
      'Hand-forged hanging brass bells, brass diyas and traditional metal inlays',
      'Concealed storage for pooja samagri, brassware and sacred texts',
      'Soft 2700K indirect devotional lighting with warm ambient glow',
    ],
    materials: [
      'Solid Seasoned Central Province (CP) Teak Wood',
      'Backlit Translucent Onyx & Makrana White Marble',
      'Solid Cast Brass Diyas, Bells & Floor Inlay Accents',
      'Veneered Low-Smoke Storage Cabinets & Pull-Out Trays',
    ],
    gallery: [
      {
        src: '/images/services/pooja-room-design.jpg',
        title: 'Bespoke Carved Teak Mandir Shrine',
        subtitle: 'Backlit geometric marble lattice with suspended brass diyas',
      },
      {
        src: '/images/mukunda-nilayam/mukunda-1.jpg',
        title: 'Contemporary Villa Pooja Alcove',
        subtitle: 'Fluted wood surround with warm devotional illumination',
      },
      {
        src: '/images/mukunda-nilayam/mukunda-2.jpg',
        title: 'Sacred Sanctum Detail & Bell Cluster',
        subtitle: 'Intricate brass metalwork and marble inlay flooring',
      },
      {
        src: '/images/sai-vanamali/sai-vanamali-1.jpg',
        title: 'Compact Modern Mandir Unit',
        subtitle: 'Seamless pull-out prasad drawers and bell-metal accents',
      },
    ],
  },

  'bedroom-design': {
    number: '08',
    category: 'Residential Interior',
    title: 'Master Bedroom Suite Design',
    badge: 'Circadian Acoustics, Fluted Headboards & Private Dressing',
    intro: 'Acoustic fluted headboards, floating timber nightstands & serene master retreats.',
    description: 'We design private master sanctuaries focused on sleep acoustics, tactile softness, and calm circadian rhythms. Featuring oversized fluted leather and linen headboard walls, floating nightstands with concealed wireless charging, reading sconces, and seamless transitions into private ensuite dressing rooms.',
    image: '/images/services/bedroom-design.jpg',
    points: [
      'Acoustic padded headboard feature walls extending floor-to-ceiling',
      'Cantilevered floating teak/walnut nightstands with hidden wire channels',
      'Circadian warm lighting scenes (dimmable 2700K night reading controls)',
      'Dual-layer motorized blackout drapery & sheer linen window dressings',
      'Custom lounge seating, accent reading armchairs & boucle benches',
      'Integrated dressing table with illuminated vanity mirror and jewelry drawers',
    ],
    materials: [
      'Acoustic Core Upholstered in Natural Italian Leather & Belgian Linen',
      'Cantilevered Solid Hardwood Floating Bedside Tables',
      'Circadian Low-Glare LED Architectural Reading Sconces',
      'Herringbone European Oak Timber Parquet Flooring',
    ],
    gallery: [
      {
        src: '/images/services/bedroom-design.jpg',
        title: 'Grand Villa Master Bedroom Suite',
        subtitle: 'Oversized fluted leather headboard and panoramic garden glazing',
      },
      {
        src: '/images/sai-vanamali/sai-vanamali-3.jpg',
        title: 'Contemporary Master Bedroom',
        subtitle: 'Curved ceiling cove lighting with warm minimal styling',
      },
      {
        src: '/images/sai-vanamali/sai-vanamali-4.jpg',
        title: 'Guest Suite with Integrated Wardrobes',
        subtitle: 'Matte lacquer joinery and plush textile headboard',
      },
      {
        src: '/images/sai-vanamali/sai-vanamali-5.jpg',
        title: 'Bespoke Nightstand & Reading Nook',
        subtitle: 'Recessed reading fixtures and natural oak surfaces',
      },
    ],
  },

  'bathroom-fitout': {
    number: '09',
    category: 'Residential Interior',
    title: 'Luxury Bathroom & Sanitary Fit-Out',
    badge: 'Bookmatched Calacatta Marble, Fluted Glass & Spa Ensuites',
    intro: 'Bookmatched Calacatta slabs, freestanding soaker tubs & brushed brass rain showers.',
    description: 'We elevate wet areas into five-star spa retreats. Every bathroom fit-out incorporates bookmatched large-format porcelain slabs, frameless fluted glass shower screens, concealed Geberit cisterns, brushed champagne brass fixtures from Hansgrohe and Kohler, and floating double vanities with anti-fog LED mirrors.',
    image: '/images/services/bathroom-fitout.jpg',
    points: [
      'Bookmatched Italian Calacatta marble slab wall claddings & slip-resistant floors',
      'Frameless fluted toughened glass shower enclosures with brass hardware',
      'Hansgrohe / Kohler thermostatic concealed rain showers and hand showers',
      'Geberit in-wall concealed cisterns with rimless wall-hung WC bowls',
      'Floating double sink vanity in seamless quartz with under-cabinet warm wash',
      'Freestanding composite stone soaking tubs with floor-mounted tub fillers',
    ],
    materials: [
      'Bookmatched Italian Calacatta & Nero Marquina Large Slabs',
      'Hansgrohe & Kohler PVD Champagne Brass Tapware',
      'Geberit Concealed In-Wall Cisterns & Wall-Hung Toilets',
      'Toughened 10mm Frameless Fluted Shower Glass',
    ],
    gallery: [
      {
        src: '/images/services/bathroom-fitout.jpg',
        title: 'Villa Spa Ensuite with Soaker Tub',
        subtitle: 'Bookmatched marble walls, garden courtyard view and rain shower',
      },
      {
        src: '/images/sai-vanamali/sai-vanamali-11.jpg',
        title: 'Floating Stone Double Vanity',
        subtitle: 'Under-cabinet warm wash lighting and recessed medicine cabinet',
      },
      {
        src: '/images/sai-vanamali/sai-vanamali-12.jpg',
        title: 'Walk-In Fluted Glass Shower Zone',
        subtitle: 'Linear concealed trench drain and thermostatic mixer',
      },
      {
        src: '/images/sai-vanamali/sai-vanamali-13.jpg',
        title: 'Designer Powder Room with Accent Wall',
        subtitle: 'Backlit sculptural mirror and monolithic stone basin',
      },
    ],
  },

  // =================== COMMERCIAL SERVICES ===================
  'office-spaces': {
    number: '10',
    category: 'Commercial Architecture',
    title: 'Executive Office Spaces & Corporate Interiors',
    badge: 'Leadership Cabins, Ergonomics & Collaborative Workplaces',
    intro: 'Productivity-driven commercial workspace architecture & executive suites.',
    description: 'Workplaces engineered for leadership, focus, and collaboration. We design high-performance corporate headquarters, managing director suites, ergonomic hot-desking clusters, and visitor reception zones integrating acoustic double-glazed glass partitions, cable raceways, and biophilic indoor architecture.',
    image: '/images/walnut/walnut_1.jpg',
    points: [
      'Ergonomic spatial planning, department zoning & circulation arteries',
      'Bespoke executive desk joinery in American walnut with leather writing inlays',
      'Double-glazed acoustic aluminum partition systems (STC 45 rating)',
      'Integrated under-floor and raceway power, CAT6A data & AV cable management',
      'Executive washrooms, private discussion pods and boardroom connectivity',
      'Biophilic indoor greenery walls and corporate branding reception desks',
    ],
    materials: [
      'Natural American Walnut & Quarter-Cut Teak Wood Veneers',
      'Double-Glazed Acoustic Demountable Glass Partitions',
      'Herman Miller Ergonomic Task Seating & Haworth Workstations',
      'Acoustic Commercial Carpet Tiles & Bolon Woven Flooring',
    ],
    gallery: [
      {
        src: '/images/walnut/walnut_1.jpg',
        title: 'Executive Managing Director Cabin',
        subtitle: 'Bespoke walnut desk, leather credenza and panoramic office views',
      },
      {
        src: '/images/walnut/walnut_2.jpg',
        title: 'Collaborative Open Workstations',
        subtitle: 'Ergonomic benching systems with acoustic privacy screens',
      },
      {
        src: '/images/walnut/walnut_3.jpg',
        title: 'Corporate Meeting Room & AV Pod',
        subtitle: 'Integrated screen display wall with hidden wire raceways',
      },
      {
        src: '/images/services/commercial-acoustics.jpg',
        title: 'Acoustic Boardroom Suite',
        subtitle: 'Slatted timber acoustic paneling and boat-shaped conference table',
      },
    ],
  },

  'laboratory-fitout': {
    number: '11',
    category: 'Commercial Architecture',
    title: 'Laboratory & Bio-Pharma Cleanroom Fit-Out',
    badge: 'Cleanrooms, Chemical Benches & Biosafety Standards',
    intro: 'Biosafety compliance, chemical-resistant workbenches & certified cleanroom engineering.',
    description: 'Specialized healthcare, clinical, and biotechnology research spaces require rigorous adherence to safety, airflow, and hygiene protocols. Drawing from our successful Sri BioAesthetics project, we execute cleanroom sandwich partitions, anti-static epoxy flooring, chemical-resistant phenolic worktops, and laminar airflow ducting.',
    image: '/images/sri-bio/sri-bio-1.jpg',
    points: [
      'ISO Cleanroom Class 7 & Class 8 compliant sandwich panel partitions',
      'Seamless anti-static conductive epoxy flooring with coved wall skirting',
      'Chemical-resistant solid Trespa / phenolic resin laboratory workbenches',
      'HEPA filtered HVAC laminar airflow ducting and positive pressure zoning',
      'Integrated medical gas lines, deionized water taps & eye-wash safety stations',
      'Stainless steel 316 pass-through boxes and interlocked airlock doors',
    ],
    materials: [
      'Trespa TopLab Chemical-Resistant Solid Phenolic Benches',
      'Puff-Insulated Cleanroom Modular Wall & Ceiling Panels',
      'Conductive Seamless Epoxy Floor Coatings with R10 Anti-Slip',
      'Medical Grade Stainless Steel SS304 & SS316 Lab Furniture',
    ],
    gallery: [
      {
        src: '/images/sri-bio/sri-bio-1.jpg',
        title: 'Clinical Research Laboratory Suite',
        subtitle: 'Chemical-resistant island workbenches with overhead reagent racks',
      },
      {
        src: '/images/sri-bio/sri-bio-2.jpg',
        title: 'Cleanroom Airlock & Gowning Zone',
        subtitle: 'Interlocked doors and positive-pressure climate ducting',
      },
      {
        src: '/images/sri-bio/sri-bio-3.jpg',
        title: 'Specialized Sample Processing Stations',
        subtitle: 'Integrated utility conduits, nitrogen gas taps and sink units',
      },
      {
        src: '/images/sri-bio/sri-bio-4.jpg',
        title: 'Medical Consultation & Diagnostics Cabin',
        subtitle: 'Hygiene-certified wipeable wall finishes and modern client seating',
      },
    ],
  },

  'retail-showrooms': {
    number: '12',
    category: 'Commercial Architecture',
    title: 'Retail Showrooms & Luxury Boutiques',
    badge: 'Visual Merchandising, Display Joinery & Directional Lighting',
    intro: 'High-impact visual merchandising, bespoke display joinery & retail architecture.',
    description: 'Commercial retail environments designed to captivate customers and elevate brand equity. We build experiential retail flagships, jewellery boutiques, and luxury showrooms featuring custom brass and walnut display units, high CRI directional spotlights, cash wrap counters, and VIP client lounges.',
    image: '/images/services/retail-showrooms.jpg',
    points: [
      'Customer foot-traffic circulation mapping & visual merchandising focal points',
      'Custom display vitrines, floating shelving with integrated LED under-glow',
      'Museum-grade 97+ CRI directional track lighting highlighting products without glare',
      'Monolithic cash-wrap checkout counters in terrazzo, marble & fluted timber',
      'Private VIP consultation rooms for high-value client presentations',
      'High-durability commercial terrazzo, polished concrete or porcelain flooring',
    ],
    materials: [
      'Solid Brushed Brass Architectural Display Framework',
      'American Walnut & Matte Polyurethane Cabinetry',
      'High-CRI 97+ Directional Retail Spotlight Projectors',
      'High-Traffic Terrazzo Flooring with Solid Brass Inlay Dividers',
    ],
    gallery: [
      {
        src: '/images/services/retail-showrooms.jpg',
        title: 'Luxury Boutique Showroom with Archways',
        subtitle: 'Bespoke walnut display shelves, brass fixtures and terrazzo floors',
      },
      {
        src: '/images/slider/slide-7.jpg',
        title: 'Curated Product Vitrine & Lighting',
        subtitle: 'Directional spot lighting framing display merchandise',
      },
      {
        src: '/images/slider/slide-8.jpg',
        title: 'VIP Client Lounge & Consultation Suite',
        subtitle: 'Plush velvet sofa seating and discreet product presentation table',
      },
      {
        src: '/images/services/hospitality-interiors.jpg',
        title: 'Monolithic Reception & Cash Wrap Counter',
        subtitle: 'Backlit stone reception desk with seamless transaction surface',
      },
    ],
  },

  'hospitality-interiors': {
    number: '13',
    category: 'Commercial Architecture',
    title: 'Hospitality & Restaurant Architecture',
    badge: 'Fine Dining Ambiance, Onyx Bars & Commercial Kitchen MEP',
    intro: 'Thematic dining ambiance, backlit onyx bar counters & acoustic dining layouts.',
    description: 'Hospitality spaces must create memorable sensory journeys. We execute fine-dining restaurants, cocktail lounges, and boutique cafe interiors with custom curved banquette booths, backlit onyx bar counters, specialized commercial kitchen MEP coordination, and intimate mood illumination.',
    image: '/images/services/hospitality-interiors.jpg',
    points: [
      'Thematic ambiance concept design, mood board curation & acoustic balance',
      'Bespoke curved fluted walnut bar counters with illuminated onyx front slabs',
      'Plush velvet circular booth seating designed for privacy and comfort',
      'Commercial kitchen MEP coordination: kitchen exhaust hoods, fresh air & grease traps',
      'Smart multi-zone sound system & acoustic fabric ceiling baffle dampening',
      'Low-glare architectural lighting scenes transforming from lunch to late night',
    ],
    materials: [
      'Backlit Translucent Amber Onyx Slabs & Fluted Walnut Timber',
      'Commercial Heavy-Duty Contract Velvets & Full-Grain Leathers',
      'Acoustic Micro-Perforated Timber Ceiling & Wall Panels',
      'Commercial Non-Slip Kitchen Epoxy & Dining Terrazzo Tiles',
    ],
    gallery: [
      {
        src: '/images/services/hospitality-interiors.jpg',
        title: 'Fine-Dining Cocktail Bar & Lounge',
        subtitle: 'Backlit onyx bar counter with velvet circular booths and mood lighting',
      },
      {
        src: '/images/courtyard-residence.png',
        title: 'Double-Height Dining Atrium',
        subtitle: 'Indoor-outdoor dining experience with lush botanical courtyards',
      },
      {
        src: '/images/services/retail-showrooms.jpg',
        title: 'Architectural Arches & Private Dining Nooks',
        subtitle: 'Acoustic plaster alcoves offering intimate semi-private dining',
      },
      {
        src: '/images/services/commercial-acoustics.jpg',
        title: 'Acoustic Ceiling & Wall Panel Integration',
        subtitle: 'Sound absorption keeping dinner conversation intimate without echo',
      },
    ],
  },

  'commercial-acoustics': {
    number: '14',
    category: 'Commercial Architecture',
    title: 'Acoustic Conference Boardrooms & Auditoriums',
    badge: 'Speech Intelligibility, Soundproofing & Integrated Video Conferencing',
    intro: 'Soundproofed boardroom suites, video conference acoustics & timber baffles.',
    description: 'In executive boardrooms and training halls, crystal-clear speech intelligibility and confidential speech privacy are paramount. We engineer acoustic timber wall panels with recycled PET felt backing, suspended micro-perforated ceiling baffles, soundproof double-glazed acoustic doors, and invisible AV microphone integration.',
    image: '/images/services/commercial-acoustics.jpg',
    points: [
      'Reverberation time (RT60) acoustic modeling and sound decay optimization',
      'Vertical acoustic slatted oak wall panels with sound-absorbing black felt backing',
      'Custom boat-shaped conference tables with integrated pop-up HDMI/Type-C & power ports',
      'Video-conference acoustic wall with flush 4K display and concealed microphones',
      'Soundproof drop-seal acoustic doors with 42dB noise reduction performance',
      'Linear glare-free ceiling profile lights engineered for camera video recording',
    ],
    materials: [
      'Natural White Oak Slatted Acoustic Panels with 9mm Recycled PET Felt',
      'Micro-Perforated Sound Absorption Gypsum Ceiling Systems',
      'Heavy-Duty Solid Core 42dB Soundproof Acoustic Doors',
      'Integrated Extron / Crestron AV Cable Raceways & Table Boxes',
    ],
    gallery: [
      {
        src: '/images/services/commercial-acoustics.jpg',
        title: 'Executive Conference Boardroom',
        subtitle: 'Slatted timber acoustic wall, linear ceiling illumination & boardroom table',
      },
      {
        src: '/images/walnut/walnut_1.jpg',
        title: 'Private Discussion Suite',
        subtitle: 'Acoustic double-glazed glass enclosures providing complete confidentiality',
      },
      {
        src: '/images/walnut/walnut_2.jpg',
        title: 'Acoustic Phone Booths & Pods',
        subtitle: 'Dedicated single-person video call booths for hybrid work models',
      },
      {
        src: '/images/lighting/lighting-4.jpg',
        title: 'Architectural Glare-Free Boardroom Lighting',
        subtitle: 'Unified glare rating UGR<19 for effortless prolonged meetings',
      },
    ],
  },

  'turnkey-commercial': {
    number: '15',
    category: 'Commercial Architecture',
    title: 'Turnkey Commercial Build & MEP Execution',
    badge: 'Single-Source Civil, HVAC, Firefighting, Electrical & Handover',
    intro: 'Single-source civil, HVAC, firefighting, data networking & white-glove handover.',
    description: 'Delivering commercial projects on time and within budget requires flawless technical coordination. We offer comprehensive turnkey commercial execution covering civil modifications, VRV/VRF air-conditioning, fire safety compliance, power distribution, biometric access control, and complete interior finishes under single-point accountability.',
    image: '/images/sri-bio/sri-bio-5.jpg',
    points: [
      'End-to-end turnkey project management with Gantt schedule tracking',
      'Civil modifications, structural framing and demountable wall systems',
      'High-efficiency VRV/VRF air conditioning and ventilation ducting',
      'Fire hydrant, sprinkler and smoke detection system authority compliance',
      'HT/LT power distribution, UPS backup integration & structured data cabling',
      'Final snag-free audit, deep cleaning, and white-glove facility handover',
    ],
    materials: [
      'Schneider / Legrand Commercial Modular Switchgear & Panels',
      'Daikin / Blue Star Energy-Efficient VRV Commercial HVAC Units',
      'UL-Listed Fire Sprinklers & Smoke Detection Sensors',
      'Heavy-Duty Anti-Static Raised Access Flooring Systems',
    ],
    gallery: [
      {
        src: '/images/sri-bio/sri-bio-5.jpg',
        title: 'Turnkey Facility Corridor & Utility Spine',
        subtitle: 'Concealed overhead MEP ducting, fire safety systems and cable trays',
      },
      {
        src: '/images/sri-bio/sri-bio-6.jpg',
        title: 'Power & Server Infrastructure Room',
        subtitle: 'Dedicated server racks, UPS battery bank and climate control',
      },
      {
        src: '/images/sri-bio/sri-bio-7.jpg',
        title: 'Finished Cleanroom & Office Facilities',
        subtitle: 'Handover-ready space with complete MEP certification documentation',
      },
      {
        src: '/images/walnut/walnut_3.jpg',
        title: 'Integrated Commercial Office Interior',
        subtitle: 'Seamless convergence of civil, MEP, woodwork and glass systems',
      },
    ],
  },

  // =================== BACKWARD COMPATIBILITY ALIASES ===================
  'interior-architecture': {
    number: '01',
    category: 'Residential Interior',
    title: 'Interior Architecture',
    badge: 'Spatial Planning & Circulation',
    intro: 'The quiet structure behind spaces that feel effortless.',
    description: 'We shape the bones of a room before we dress it. From spatial planning and circulation to light, proportion and material rhythm, every decision is made to support the way you live.',
    image: '/images/hero-interior.png',
    points: [
      'Spatial planning & zoning',
      'Lighting and material strategies',
      'Detailed architectural drawings and CAD documentation',
      'Residential and commercial interior architecture',
    ],
    materials: ['CAD/BIM Spatial Documentation', 'Daylight Modeling', 'Material Boards'],
    gallery: [
      { src: '/images/hero-interior.png', title: 'Spatial Flow', subtitle: 'Proportion and material rhythm' },
      { src: '/images/courtyard-residence.png', title: 'Light Strategy', subtitle: 'Double height volume' },
      { src: '/images/kitchen-detail.png', title: 'Material Detailing', subtitle: 'Craft-led joinery' },
      { src: '/images/slider/slide-1.jpg', title: 'Finished Interior', subtitle: 'Turnkey execution' },
    ],
  },
  'interior-fit-out': {
    number: '02',
    category: 'Commercial Architecture',
    title: 'Interior Fit-Out',
    badge: 'Craft, Coordination & Handover',
    intro: 'Craft, coordination and precision from shell to finished space.',
    description: 'Our fit-out team turns considered design into a finished interior. We coordinate every trade, finish and installation with one clear standard of quality.',
    image: '/images/courtyard-residence.png',
    points: [
      'Civil and MEP coordination',
      'Joinery and finish execution',
      'Site supervision and quality control',
      'Handover-ready detailing',
    ],
    materials: ['Civil Engineering', 'MEP Infrastructure', 'Quality Audits'],
    gallery: [
      { src: '/images/courtyard-residence.png', title: 'Finished Fit-Out', subtitle: 'Turnkey villa handover' },
      { src: '/images/walnut/walnut_1.jpg', title: 'Corporate Fit-Out', subtitle: 'Executive office execution' },
      { src: '/images/sri-bio/sri-bio-1.jpg', title: 'Clinical Fit-Out', subtitle: 'Certified laboratory installation' },
      { src: '/images/lighting/lighting-1.jpg', title: 'Lighting Coordination', subtitle: 'Precision MEP installation' },
    ],
  },
  'turnkey-interiors': {
    number: '03',
    category: 'Residential Interior',
    title: 'Turnkey Interiors',
    badge: 'Single Point Accountability',
    intro: 'One accountable team. One beautifully resolved result.',
    description: 'From the first conversation to the final styling, we manage the complete journey. You get a single point of contact and a space that arrives ready to belong to you.',
    image: '/images/kitchen-detail.png',
    points: [
      'Concept to completion management',
      'Transparent project planning and budgeting',
      'Vendor and procurement management',
      'Final styling and white-glove handover',
    ],
    materials: ['Single-Source Accountability', 'Transparent Timelines', 'Procurement Network'],
    gallery: [
      { src: '/images/kitchen-detail.png', title: 'Turnkey Kitchen', subtitle: 'Delivered ready to use' },
      { src: '/images/courtyard-residence.png', title: 'Villa Residence', subtitle: 'Complete turnkey interior' },
      { src: '/images/mukunda-nilayam/mukunda-1.jpg', title: 'Luxury Apartment', subtitle: 'White-glove handover' },
      { src: '/images/slider/slide-2.jpg', title: 'Custom Millwork', subtitle: 'Tailored on-site joinery' },
    ],
  },
  '3d-visualization': {
    number: '04',
    category: 'Residential Interior',
    title: '3D Visualization & VR Tours',
    badge: 'Photorealistic Atmosphere Previews',
    intro: 'See the atmosphere before the first wall is built.',
    description: 'Our visualizations make an idea tangible. Explore the warmth of a finish, the fall of daylight and the balance of a room before construction begins.',
    image: '/images/hero-interior.png',
    points: [
      'Photorealistic 3D interior renders',
      'Material texture and daylight fall studies',
      'Walkthrough-ready 360 scene previews',
      'Interactive spatial layout planning',
    ],
    materials: ['Unreal Engine / 3ds Max Renders', 'Interactive 360 Panoramas', 'Daylight Simulation'],
    gallery: [
      { src: '/images/hero-interior.png', title: 'Living Room 3D Render', subtitle: 'Atmospheric light study' },
      { src: '/images/services/modular-kitchens.jpg', title: 'Kitchen 3D Model', subtitle: 'Material texture preview' },
      { src: '/images/services/false-ceiling.jpg', title: 'Lighting Simulation', subtitle: 'Nighttime scene visualization' },
      { src: '/images/services/wardrobe-design.jpg', title: 'Closet 3D Layout', subtitle: 'Storage optimization preview' },
    ],
  },
  'custom-furniture': {
    number: '05',
    category: 'Residential Interior',
    title: 'Custom Furniture',
    badge: 'Craft-Led Precision Prototyping',
    intro: 'Objects made around your rituals, not a catalogue.',
    description: 'We design and make furniture that completes the architecture. Each piece is drawn around its purpose, crafted with honest materials and made to last.',
    image: '/images/kitchen-detail.png',
    points: [
      'Bespoke storage, wardrobes and cabinetry',
      'Material and hardware selection',
      'Shop drawings and master craftsman prototypes',
      'Craft-led precision installation',
    ],
    materials: ['Solid Hardwoods', 'Natural Stone Table Tops', 'Custom Brass Details'],
    gallery: [
      { src: '/images/kitchen-detail.png', title: 'Custom Joinery', subtitle: 'Precision craftsmanship' },
      { src: '/images/services/complete-woodwork.jpg', title: 'Media Credenza', subtitle: 'Floating timber and marble' },
      { src: '/images/services/living-dining-design.jpg', title: 'Bespoke Dining Suite', subtitle: 'Statuario marble dining table' },
      { src: '/images/services/bedroom-design.jpg', title: 'Custom Bedframe', subtitle: 'Upholstered leather headboard' },
    ],
  },
}

export function generateStaticParams() {
  return Object.keys(serviceData).map((slug) => ({ slug }))
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = serviceData[slug] ?? serviceData['modular-kitchens']

  // Find related services in the same category or overall
  const relatedSlugs = Object.entries(serviceData)
    .filter(([k, s]) => k !== slug && s.category === service.category && !['interior-architecture', 'interior-fit-out', 'turnkey-interiors', '3d-visualization', 'custom-furniture'].includes(k))
    .slice(0, 3)

  return (
    <main className="service-page min-h-screen bg-[#f3f0ea] text-[#1c211e] flex flex-col justify-between selection:bg-[#8a6531] selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-36 md:pt-44 pb-20 px-6 sm:px-10 lg:px-16 max-w-[1440px] mx-auto w-full">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] font-sans text-[#615c54] mb-10">
          <Link href="/" className="hover:text-[#8a6531] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#8a6531] transition-colors">Services</Link>
          <span>/</span>
          <span className="text-[#8a6531] font-semibold">{service.category}</span>
          <span>/</span>
          <span className="text-[#1c211e] font-medium truncate max-w-[200px] sm:max-w-none">{service.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center">
            <RevealSection delay={0.05}>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[11px] font-sans font-bold tracking-[0.2em] uppercase text-[#8a6531] bg-[#8a6531]/10 px-3 py-1 rounded-full border border-[#8a6531]/20">
                  {service.category}
                </span>
                <span className="text-xs font-sans text-[#6b665e] tracking-wider font-semibold">
                  Studio architecture, {service.number}
                </span>
              </div>
            </RevealSection>

            <RevealSection delay={0.15}>
              <h1 className="s-rise font-serif text-[clamp(2.6rem,5vw,4.8rem)] font-normal leading-[0.98] text-[#1c211e] tracking-[-0.035em] mb-6">
                {service.title}
              </h1>
            </RevealSection>

            <RevealSection delay={0.25}>
              <p className="s-label mb-3">
                {service.badge}
              </p>
              <p className="font-sans text-sm sm:text-base text-[#5f5b54] leading-relaxed mb-6 font-normal">
                {service.intro}
              </p>

              {/* Architectural Value Badges */}
              <div className="grid grid-cols-2 gap-2.5 mb-8">
                <div className="flex items-center gap-2.5 bg-white px-3 py-2.5 rounded-sm border border-[#e2ddd3] shadow-2xs text-xs font-sans text-[#2c2824]">
                  <ShieldCheck className="w-4 h-4 text-[#8a6531] shrink-0" />
                  <span className="font-medium">10-Year Framework Warranty</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white px-3 py-2.5 rounded-sm border border-[#e2ddd3] shadow-2xs text-xs font-sans text-[#2c2824]">
                  <Sparkles className="w-4 h-4 text-[#8a6531] shrink-0" />
                  <span className="font-medium">Laser-Aligned Zero Cracks</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white px-3 py-2.5 rounded-sm border border-[#e2ddd3] shadow-2xs text-xs font-sans text-[#2c2824]">
                  <Compass className="w-4 h-4 text-[#8a6531] shrink-0" />
                  <span className="font-medium">Detailed CAD &amp; RCP Drawings</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white px-3 py-2.5 rounded-sm border border-[#e2ddd3] shadow-2xs text-xs font-sans text-[#2c2824]">
                  <Award className="w-4 h-4 text-[#8a6531] shrink-0" />
                  <span className="font-medium">Certified Premium Materials</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="s-btn s-btn-dark"
                >
                  <span>Book Architecture Consultation</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <a
                  href="#showcase"
                  className="s-btn s-btn-ghost"
                >
                  <span>Explore Designs &amp; Angles</span>
                </a>
              </div>
            </RevealSection>
          </div>

          {/* Right Column: Hero Visual Presentation */}
          <div className="lg:col-span-6 xl:col-span-7">
            <RevealSection delay={0.2}>
              <div className="s-curtain-in relative aspect-[4/3] sm:aspect-[16/11] rounded-[2px] overflow-hidden group bg-[#ebe7df]">
                {slug === '3d-visualization' ? (
                  <ThreeDHouseTourViewer className="w-full h-full min-h-[460px] lg:min-h-[520px]" />
                ) : (
                  <>
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />

                    {/* Studio Top Watermark Badge */}
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-sm text-[11px] font-sans font-bold uppercase tracking-widest text-[#1c211e] shadow-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#8a6531]" />
                      <span>SAID studio architecture</span>
                    </div>

                    {/* Bottom Architectural Info Pill */}
                    <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md text-white p-4 rounded-md border border-white/10 flex items-center justify-between">
                      <div>
                        <p className="text-[11px] uppercase tracking-widest text-[#d8a86c] font-bold">Execution Standard</p>
                        <p className="text-xs sm:text-sm font-sans font-medium text-white/95">Turnkey On-Site Precision, Premium Finishing &amp; Warranty</p>
                      </div>
                      <div className="text-right pl-4 border-l border-white/20">
                        <span className="text-[10px] uppercase font-sans text-white/70 tracking-wider block">Studio Rating</span>
                        <p className="text-xs sm:text-sm font-bold text-amber-400">★ 4.9 / 5.0</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Architectural Specifications & Scope */}
      <section className="py-20 px-6 sm:px-10 lg:px-16 bg-[#ece8e0] border-y border-[#e2ddd3]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <RevealSection>
            <span className="s-label block mb-2">
              Design methodology &amp; engineering
            </span>
            <h2 className="font-serif font-normal ] text-[#1c211e] mt-2 mb-6 text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
              Architectural Precision <br />
              <i className="font-serif italic">&amp; Craftsmanship Standards.</i>
            </h2>

            <div className="bg-white p-6 md:p-8 border border-[#e0dad0] rounded-md shadow-sm space-y-4">
              <h3 className="font-sans text-xs uppercase tracking-widest font-extrabold text-[#1c211e] flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#8a6531]" /> Key Material Specifications:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {service.materials.map((mat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs font-sans text-[#3a3530] bg-[#f3f0ea] p-3 rounded-sm border border-[#ebe7df]">
                    <ShieldCheck className="w-4 h-4 text-[#8a6531] shrink-0 mt-0.5" />
                    <span className="font-medium leading-relaxed">{mat}</span>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>

          <div className="flex flex-col justify-between">
            <RevealSection delay={0.15}>
              <p className="text-[#444] text-sm sm:text-base leading-relaxed mb-6 font-normal">
                {service.description}
              </p>

              <h3 className="font-sans text-xs uppercase tracking-widest font-extrabold text-[#1c211e] mb-4">
                Included Deliverables &amp; Technical Scope:
              </h3>
              <div className="grid gap-3 mb-8">
                {service.points.map((point) => (
                  <div key={point} className="flex items-start gap-3 bg-white p-3 rounded-sm border border-[#e4ded4] text-xs font-sans text-[#2a2622]">
                    <Check className="w-4 h-4 text-[#8a6531] shrink-0 mt-0.5" />
                    <span className="leading-relaxed font-medium">{point}</span>
                  </div>
                ))}
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="s-btn s-btn-dark"
              >
                <span>Consult Studio Architect for this Service</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Modular Interior Showcase with Angles & Specifications OR Wall Textures Guide */}
      <div id="showcase">
        {slug === 'wall-painting' ? (
          <WallTextureShowcase />
        ) : (
          <ServiceShowcaseInteractive initialPackageId={slug} />
        )}
      </div>

      {/* Visual Reference & Inspiration Gallery ("put the images to fo rthe reference do it") */}
      <section id="references" className="service-gallery py-20 px-[6vw] lg:px-[8vw] bg-[#f3f0ea] border-t border-[#e2ddd3]">
        <RevealSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="s-label block mb-2">
                Design inspiration &amp; references
              </span>
              <h2 className="font-serif font-normal text-[#1c211e] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
                Reference Gallery &amp; <i className="font-serif italic">Execution Details.</i>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5f5b54] max-w-md font-sans">
              High-resolution design references showcasing material harmony, detailing, lighting moods and bespoke craftsmanship executed by our architecture team.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.gallery.map((item, idx) => (
              <div
                key={idx}
                className="group bg-white border border-[#e2ddd3] rounded-xs overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e0ded8]">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#1c211e]/85 backdrop-blur-md text-white text-[10px] font-sans font-bold px-2.5 py-1 tracking-widest uppercase rounded-xs">
                    REF 0{idx + 1}
                  </div>
                </div>

                <div className="p-5 flex flex-col justify-between flex-1 bg-white">
                  <div>
                    <h3 className="font-serif text-lg text-[#1c211e] font-semibold group-hover:text-[#8a6531] transition-colors mb-1.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#666] font-sans leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#ebe7df] flex items-center justify-between">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}&reference=${encodeURIComponent(item.title)}`}
                      className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#8a6531] hover:text-[#6b4c24] flex items-center gap-1 group/btn"
                    >
                      <span>Request Similar Finish</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* Related Services in Same Category */}
      {relatedSlugs.length > 0 && (
        <section className="py-20 px-[6vw] lg:px-[8vw] bg-[#ece8e0] border-t border-[#e2ddd3]">
          <RevealSection>
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="font-sans text-xs uppercase tracking-widest font-extrabold text-[#8a6531] block mb-1">
                  MORE IN THIS CATEGORY
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-[#1c211e]">
                  Explore Related {service.category} Solutions
                </h3>
              </div>
              <Link
                href="/services"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-sans font-bold uppercase tracking-wider text-[#8a6531] hover:underline"
              >
                <span>All 15 Services</span> <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedSlugs.map(([rSlug, rService]) => (
                <Link
                  key={rSlug}
                  href={`/services/${rSlug}`}
                  className="group bg-white p-6 border border-[#e2ddd3] rounded-xs shadow-sm hover:shadow-lg hover:border-[#8a6531] transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="font-sans text-xs font-bold text-[#8a6531] block mb-2">
                      {rService.number} · {rService.category}
                    </span>
                    <h4 className="font-serif text-2xl text-[#1c211e] group-hover:text-[#8a6531] transition-colors mb-2">
                      {rService.title}
                    </h4>
                    <p className="text-xs text-[#666] font-sans line-clamp-2 leading-relaxed">
                      {rService.intro}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-[#ebe7df] flex items-center justify-between text-xs font-sans font-bold text-[#8a6531]">
                    <span>View Specifications</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </RevealSection>
        </section>
      )}

      {/* Next Step Navigation */}
      <section className="service-next p-[6vw] lg:p-[8vw] bg-[#f3f0ea] text-[#1c211e] border-t border-[#e2ddd3]">
        <RevealSection>
          <p className="eyebrow text-[#8a6531] font-sans font-bold text-xs uppercase tracking-widest mb-2">
            Next steps with SAID studio
          </p>
          <div className="flex flex-col sm:flex-row justify-between gap-6 mt-6">
            <Link
              href="/portfolio"
              className="font-serif text-2xl sm:text-3xl md:text-4xl border-b border-[#8a6531] pb-3 text-[#1c211e] hover:text-[#8a6531] hover:border-[#6b4c24] transition-colors flex items-center gap-3 group"
            >
              <span>Explore Portfolio Projects</span>
              <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="font-serif text-2xl sm:text-3xl md:text-4xl border-b border-[#8a6531] pb-3 text-[#1c211e] hover:text-[#8a6531] hover:border-[#6b4c24] transition-colors flex items-center gap-3 group"
            >
              <span>Book Site Architecture Consultation</span>
              <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </RevealSection>
      </section>

      <ImageBreak
        src="/images/courtyard/tt-house-psa-architecture_15.jpg"
        alt="Satwika courtyard interior"
        label="Made to measure"
        title="Designed around the way *you* live."
        cta={{ label: 'Start your project', href: '/contact' }}
      />

      <Footer />
    </main>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = serviceData[slug]
  return {
    title: service ? `${service.title} | SAID Studio Hyderabad` : 'Services | SAID Studio',
    description: service?.intro ?? 'Satwika Architecture and Interior Design services in Hyderabad.',
  }
}
