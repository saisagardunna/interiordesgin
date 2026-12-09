export interface ProjectGalleryItem {
  src: string
  title: string
  desc: string
}

export interface ProjectData {
  number: string
  title: string
  meta: string
  category: string
  location: string
  image: string
  slug: string
  intro: string
  details: string
  website?: string
  gallery: ProjectGalleryItem[]
}

export const projectsData: Record<string, ProjectData> = {
  'sri-bioaesthetics': {
    number: '01',
    title: 'Sri BioAesthetics Laboratory & Office',
    meta: 'Hyderabad · Commercial Fit-Out & Office',
    category: 'Commercial',
    location: 'Hyderabad',
    image: '/images/sri-bio/sri-bio-1.jpg',
    slug: 'sri-bioaesthetics',
    intro: 'Specialized commercial interior architecture, laboratory fit-out, and executive workplace design for Sri BioAesthetics in Hyderabad.',
    details: 'SAID executed full spatial planning, sterile workflow zoning, custom joinery, specialized ventilation ceilings, and white-glove handover for Sri BioAesthetics (https://sribioaesthetics.com/).',
    website: 'https://sribioaesthetics.com/',
    gallery: Array.from({ length: 12 }, (_, idx) => ({
      src: `/images/sri-bio/sri-bio-${idx + 1}.jpg`,
      title: `Sri BioAesthetics | Commercial Fit-Out (Photo ${idx + 1}/12)`,
      desc: `Real site photo of commercial laboratory fit-out, MEP ducting & executive workspace phase ${idx + 1}.`,
    })),
  },

  'sai-vanamali-miyapur': {
    number: '02',
    title: 'Vijay RV’s Sai Vanamali (3 Flat Interiors)',
    meta: 'Miyapur, Hyderabad · 3 Residential Flats',
    category: 'Residential',
    location: 'Miyapur, Hyderabad',
    image: '/images/sai-vanamali/sai-vanamali-4.jpg',
    slug: 'sai-vanamali-miyapur',
    intro: 'Turnkey residential interior design and execution for 3 apartments at Vijay RV’s Sai Vanamali, Miyapur.',
    details: 'Complete interior architecture across 3 residential flats—including custom modular kitchens, teak wardrobes, ambient LED lighting design, civil modifications, and turnkey handover.',
    gallery: Array.from({ length: 18 }, (_, idx) => ({
      src: `/images/sai-vanamali/sai-vanamali-${idx + 1}.jpg`,
      title: `Sai Vanamali | Residential Interiors (Photo ${idx + 1}/18)`,
      desc: `Real site photo of apartment fit-out, joinery, modular kitchen & lighting execution at Vijay RV's Sai Vanamali, Miyapur.`,
    })),
  },

  'mukunda-nilayam': {
    number: '03',
    title: 'Mukunda Nilayam',
    meta: 'Hyderabad · Luxury Architectural Residence',
    category: 'Residential',
    location: 'Hyderabad',
    image: '/images/mukunda-nilayam/mukunda-1.jpg',
    slug: 'mukunda-nilayam',
    intro: 'Comprehensive 3D architectural renders and interior spatial visualization for Mukunda Nilayam.',
    details: 'Full 3D visualization suite—exploring daylight orientation, double-height spatial volume, custom slatted timber accents, and luxury finish selections before site construction.',
    gallery: [
      { src: '/images/mukunda-nilayam/mukunda-1.jpg', title: 'Mukunda Nilayam | 3D Render (1/5)', desc: 'Photorealistic 3D visualization render showing interior layout, ambient lighting, and timber finishes.' },
      { src: '/images/mukunda-nilayam/mukunda-2.jpg', title: 'Mukunda Nilayam | 3D Render (2/5)', desc: 'Double-height ceiling volume with slatted teak wood wall cladding and marble flooring.' },
      { src: '/images/mukunda-nilayam/mukunda-3.jpg', title: 'Mukunda Nilayam | 3D Render (3/5)', desc: 'Master bedroom suite 3D render featuring concealed LED headboard cove lighting.' },
      { src: '/images/mukunda-nilayam/mukunda-4.jpg', title: 'Mukunda Nilayam | 3D Render (4/5)', desc: 'Open dining and lounge area transition with custom brass chandelier fixture.' },
      { src: '/images/mukunda-nilayam/mukunda-5.jpg', title: 'Mukunda Nilayam | 3D Render (5/5)', desc: 'Exterior facade perspective and architectural landscaping layout.' },
    ],
  },

  'kitchens-and-wardrobes': {
    number: '04',
    title: 'Bespoke Modular Kitchens & Luxury Wardrobes',
    meta: 'Hyderabad · German Hardware, Teak & Veneer Fit-Outs',
    category: 'Kitchens & Wardrobes',
    location: 'Hyderabad',
    image: '/images/kitchen/RadianceU.jpg',
    slug: 'kitchens-and-wardrobes',
    intro: 'Custom luxury modular kitchens, acrylic & quartz island counters, walk-in closets, and cane & fluted glass wardrobes executed in Hyderabad.',
    details: 'Crafted joinery solutions combining moisture-resistant IS:710 Marine BWR/HDMR carcasses, Blum soft-close mechanisms, Italian marble and quartz countertops, LED wardrobe profile channels, and custom cane & veneer paneling.',
    gallery: [
      { src: '/images/kitchen/RadianceU.jpg', title: 'Radiance U-Shape Modular Kitchen', desc: 'Black sintered marble waterfall counter paired with warm backlit fluted cabinetry and Blum mechanisms.' },
      { src: '/images/wardrobe/cane-royale-hinged-wardrobe.jpg', title: 'Cane Royale Natural Rattan Wardrobe', desc: 'Natural woven cane rattan shutters set within rich solid teakwood framework with soft-close hinges.' },
      { src: '/images/kitchen/charcoal-u-shape-modular-kitchen-design.jpg', title: 'Charcoal Modern U-Shape Kitchen', desc: 'Matte charcoal cabinetry with integrated washer, dishwasher, and marble backsplash.' },
      { src: '/images/wardrobe/dualis-hinged-modular-wardrobe.jpg', title: 'Dualis Contemporary Hinged Wardrobe', desc: 'Two-tone contrast facia with vertical routed finger-pull handles and full-height loft storage.' },
      { src: '/images/kitchen/Nexus.jpg', title: 'Nexus Modular Island & Breakfast Bar', desc: 'Open island configuration with dual breakfast bar seating and ambient under-counter task lighting.' },
      { src: '/images/wardrobe/nimbus-grey-hinged-modular-wardrobe.jpg', title: 'Nimbus Grey Matte Hinged Wardrobe', desc: 'Ultra-matte anti-scratch nimbus grey shutters with floor-to-ceiling loft storage.' },
      { src: '/images/kitchen/SerenityU.jpg', title: 'Serenity Contemporary Kitchen', desc: 'Clean minimalist off-white cabinetry with concealed Gola profile handles and quartz tops.' },
      { src: '/images/wardrobe/infill-studio-hinged-wardrobe.jpg', title: 'Infill Studio Minimalist Wardrobe', desc: 'Seamless wall-integrated wardrobe with discreet full-height vertical profiles.' },
      { src: '/images/kitchen/MianaKitchenDesign.jpg', title: 'Miana Luxury Kitchen Design', desc: 'Contemporary European styling with two-tone finish and deep Blum Tandembox pantry storage.' },
      { src: '/images/wardrobe/8.jpg', title: 'Tinted Bronze Fluted Glass Wardrobe', desc: 'Slim aluminum anodized bronze frame with internal automated LED sensor illumination.' },
    ],
  },

  'architectural-lighting': {
    number: '05',
    title: 'Architectural Lighting & Ceiling Fixtures',
    meta: 'Hyderabad · Lighting Architecture & Ceilings',
    category: 'Lighting',
    location: 'Hyderabad',
    image: '/images/lighting/lighting-1.jpg',
    slug: 'architectural-lighting',
    intro: 'Curated architectural lighting design, ambient ceiling installations, LED channel integration, and luxury chandelier fit-outs across Hyderabad residences.',
    details: 'Specialized lighting architecture designed to highlight tactile stone textures, wood veneer warm tones, recessed cove illumination, magnetic track lights, and custom decorative ceiling fixtures.',
    gallery: [
      { src: '/images/lighting/lighting-1.jpg', title: 'Architectural Lighting (1/8)', desc: 'Custom recessed ceiling cove with soft warm LED illumination and magnetic track highlights.' },
      { src: '/images/lighting/lighting-2.jpg', title: 'Architectural Lighting (2/8)', desc: 'Statement decorative chandelier casting ambient light across modern entrance foyers.' },
      { src: '/images/lighting/lighting-3.jpg', title: 'Architectural Lighting (3/8)', desc: 'Precision linear LED slot lighting flush-mounted within seamless gypsum ceilings.' },
      { src: '/images/lighting/lighting-4.jpg', title: 'Architectural Lighting (4/8)', desc: 'Architectural wall washers and warm spotlighting emphasizing natural stone textures.' },
      { src: '/images/lighting/lighting-5.jpg', title: 'Architectural Lighting (5/8)', desc: 'Bespoke pendant light cluster creating warm, focused dining ambience.' },
      { src: '/images/lighting/lighting-6.jpg', title: 'Architectural Lighting (6/8)', desc: 'Modular ceiling grid with downlights integrated into acoustic timber baffles.' },
      { src: '/images/lighting/lighting-7.jpg', title: 'Architectural Lighting (7/8)', desc: 'Concealed LED strip illumination framing custom upholstered bed backdrops.' },
      { src: '/images/lighting/lighting-8.jpg', title: 'Architectural Lighting (8/8)', desc: 'Low-glare outdoor architectural up-lighters highlighting building facade geometry.' },
    ],
  },

  'the-courtyard-residence': {
    number: '06',
    title: 'The Courtyard Residence',
    meta: 'Jubilee Hills, Hyderabad · Residential Villa',
    category: 'Residential',
    location: 'Jubilee Hills, Hyderabad',
    image: '/images/courtyard/tt-house-psa-architecture_10.jpg',
    slug: 'the-courtyard-residence',
    intro: 'A calm, light-filled home shaped around the everyday rituals of family life.',
    details: 'We composed this residence as a sequence of quiet thresholds: shaded courts, warm timber, tactile stone and openings that bring the garden into view.',
    gallery: [
      { src: '/images/courtyard/tt-house-psa-architecture_10.jpg', title: 'The Courtyard Residence (1/13)', desc: 'Light timber louvers and open garden courtyard welcoming sunlight into the core.' },
      { src: '/images/courtyard/tt-house-psa-architecture_2.jpg', title: 'The Courtyard Residence (2/13)', desc: 'Seamless transition between interior lounge and lush outdoor verandah greenery.' },
      { src: '/images/courtyard/tt-house-psa-architecture_11.jpg', title: 'The Courtyard Residence (3/13)', desc: 'Morning sun angles creating architectural shadows across raw plaster walls.' },
      { src: '/images/courtyard/tt-house-psa-architecture_12.jpg', title: 'The Courtyard Residence (4/13)', desc: 'High-ceilinged open pavilion lounge with uninterrupted garden views.' },
      { src: '/images/courtyard/tt-house-psa-architecture_13.jpg', title: 'The Courtyard Residence (5/13)', desc: 'Warm Teak wood wall cladding, tailored furniture and soft ambient lighting.' },
      { src: '/images/courtyard/tt-house-psa-architecture_14.jpg', title: 'The Courtyard Residence (6/13)', desc: 'Hand-chiselled natural stone feature wall paired with low visual noise.' },
      { src: '/images/courtyard/tt-house-psa-architecture_15.jpg', title: 'The Courtyard Residence (7/13)', desc: 'A serene circulation passage flanked by glass and open sky.' },
      { src: '/images/courtyard/tt-house-psa-architecture_17.jpg', title: 'The Courtyard Residence (8/13)', desc: 'Ergonomic dining layout with bespoke cabinetry and minimalist hardware.' },
      { src: '/images/courtyard/tt-house-psa-architecture_20.jpg', title: 'The Courtyard Residence (9/13)', desc: 'Private master suite sanctuary overlooking internal foliage and water feature.' },
      { src: '/images/courtyard/tt-house-psa-architecture_21.jpg', title: 'The Courtyard Residence (10/13)', desc: 'Bespoke architectural louvers providing privacy and micro-climate airflow.' },
      { src: '/images/courtyard/tt-house-psa-architecture_22.jpg', title: 'The Courtyard Residence (11/13)', desc: 'Warm LED accent illumination bringing out material depth at dusk.' },
      { src: '/images/courtyard/tt-house-psa-architecture_3.jpg', title: 'The Courtyard Residence (12/13)', desc: 'Close-up of crafted joinery junctions and honest material palettes.' },
      { src: '/images/courtyard/3-second-floor-3.jpg', title: 'The Courtyard Residence (13/13)', desc: 'Upper level terrace layout, spatial circulation and bedroom suite orientation.' },
    ],
  },

  'the-walnut-office': {
    number: '07',
    title: 'The Walnut Office',
    meta: 'Hyderabad · Executive Commercial Workspace',
    category: 'Commercial',
    location: 'Hyderabad',
    image: '/images/walnut/walnut_1.jpg',
    slug: 'the-walnut-office',
    intro: 'A considered executive workspace in Hyderabad where focus, hospitality and material warmth meet.',
    details: 'Rich natural walnut wood paneling, soft daylight and carefully proportioned work zones create an executive workplace that feels both purposeful and welcoming.',
    gallery: [
      { src: '/images/walnut/walnut_1.jpg', title: 'The Walnut Office (1/4)', desc: 'Rich natural walnut wood wall paneling, acoustic ceiling baffles and bespoke executive desk.' },
      { src: '/images/walnut/walnut_2.jpg', title: 'The Walnut Office (2/4)', desc: 'Integrated linear LED lighting, custom conference table and ergonomic lounge seating.' },
      { src: '/images/walnut/walnut_3.jpg', title: 'The Walnut Office (3/4)', desc: 'Proportioned desk bays, acoustic felt dividers and glass partition walls.' },
      { src: '/images/walnut/walnut_4.jpg', title: 'The Walnut Office (4/4)', desc: 'Warm hospitality foyer, marble reception desk and architectural slatted timber backdrop.' },
    ],
  },

  'the-stone-kitchen': {
    number: '08',
    title: 'The Stone Kitchen',
    meta: 'Vizag · Bespoke Residential Kitchen',
    category: 'Kitchens & Wardrobes',
    location: 'Vizag',
    image: '/images/kitchen-detail.png',
    slug: 'the-stone-kitchen',
    intro: 'A tactile kitchen study in natural stone, timber and precise joinery.',
    details: 'Every edge and junction was resolved to make daily movement feel effortless, while a restrained palette gives the room a lasting character.',
    gallery: [
      { src: '/images/kitchen-detail.png', title: 'The Stone Kitchen (1/1)', desc: 'Tactile kitchen study with sintered marble waterfall island and fluted oak joinery.' },
    ],
  },

  'the-quiet-retreat': {
    number: '09',
    title: 'The Quiet Retreat',
    meta: 'Financial District, Hyderabad · Private Villa',
    category: 'Residential',
    location: 'Financial District, Hyderabad',
    image: '/images/hero-interior.png',
    slug: 'the-quiet-retreat',
    intro: 'A private retreat designed for slower mornings and softer evenings.',
    details: 'The interiors balance privacy with openness through layered light, low visual noise and a palette that ages beautifully.',
    gallery: [
      { src: '/images/hero-interior.png', title: 'The Quiet Retreat (1/1)', desc: 'Low visual noise living room with neutral warm tones, textured linen and stone accents.' },
    ],
  },
}

export interface PortfolioPhoto {
  id: string
  src: string
  title: string
  desc: string
  category: string
  projectSlug: string
  projectTitle: string
  location: string
  indexInProject: number
}

export const allPortfolioPhotos: PortfolioPhoto[] = Object.values(projectsData).flatMap((project) =>
  project.gallery.map((item, index) => ({
    id: `${project.slug}-${index + 1}`,
    src: item.src,
    title: item.title,
    desc: item.desc,
    category: project.category,
    projectSlug: project.slug,
    projectTitle: project.title,
    location: project.location,
    indexInProject: index,
  }))
)
