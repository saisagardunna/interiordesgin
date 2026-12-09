'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ImageBreak from '@/components/ImageBreak'
import EditorialServicesGrid from '@/components/EditorialServicesGrid'
import FunctionalSpacesCarousel from '@/components/FunctionalSpacesCarousel'
import BeautifulSpacesGallery from '@/components/BeautifulSpacesGallery'
import { SplitLines, RevealImage, Fade, DrawLine, Magnetic, ScrollLitText, CountUp, expo, curtain } from '@/components/Motion'

const heroSlides = [
  {
    id: 1,
    category: 'LUXURY ARCHITECTURAL RESIDENCE',
    title: 'Modern Organic Lounge & Bespoke Joinery Fit-Outs',
    image: '/images/slider/slide-1.jpg',
    link: '/portfolio',
  },
  {
    id: 2,
    category: 'ENTRYWAY & FOYER ARCHITECTURE',
    title: 'Natural Stone, Ficus Plant & Minimalist Wood Craft',
    image: '/images/slider/slide-2.jpg',
    link: '/portfolio',
  },
  {
    id: 3,
    category: 'BOUTIQUE RETAIL & SALON INTERIORS',
    title: 'Arched Wall Niches, Fluted Panel Joinery & Ambient Glow',
    image: '/images/slider/slide-3.jpg',
    link: '/portfolio',
  },
  {
    id: 4,
    category: 'MASTER BEDROOM ARCHITECTURE',
    title: 'Slatted Teak Headboard Backdrop & Mountain Views',
    image: '/images/slider/slide-4.jpg',
    link: '/portfolio',
  },
  {
    id: 5,
    category: 'OPEN-PLAN LIVING & DINING',
    title: 'Italian Travertine Table & Minimalist Brass Chandelier',
    image: '/images/slider/slide-5.jpg',
    link: '/portfolio',
  },
  {
    id: 6,
    category: 'BESPOKE MODULAR KITCHEN',
    title: 'Sintered Marble Island & Fluted Oak Joinery',
    image: '/images/slider/slide-6.jpg',
    link: '/services/modular-kitchens',
  },
  {
    id: 7,
    category: 'PENTHOUSE SPA SUITE',
    title: 'Freestanding Stone Tub & Fluted Glass Shower Screen',
    image: '/images/slider/slide-7.jpg',
    link: '/portfolio',
  },
  {
    id: 8,
    category: 'COURTYARD VILLAS & VERANDAH',
    title: 'Teak Louvers, Open Garden Courtyard & Outdoor Lounge',
    image: '/images/slider/slide-8.jpg',
    link: '/projects/the-courtyard-residence',
  },
]

const featuredProjects = [
  { title: 'The Courtyard Residence', category: 'ARCHITECTURE', meta: 'Hyderabad · Residential Villa', image: '/images/courtyard-residence.png', slug: 'the-courtyard-residence' },
  { title: 'The Walnut Office', category: 'COMMERCIAL', meta: 'Hyderabad · Executive Office', image: '/images/walnut/walnut_1.jpg', slug: 'the-walnut-office' },
  { title: 'The Stone Kitchen', category: 'INTERIORS', meta: 'Vizag · Bespoke Kitchen & Dining', image: '/images/kitchen-detail.png', slug: 'the-stone-kitchen' },
]

const happyPatronsData = [
  {
    id: 'patron-1',
    name: 'K. Satyanarayana & Family',
    role: 'Private Villa Client',
    project: 'The Courtyard Residence',
    location: 'Jubilee Hills, Hyderabad',
    quote: 'Every detail felt intentional and crafted around the way we live. SAID transformed our home into a peaceful sanctuary.',
    image: '/images/courtyard-residence.png',
    link: '/projects/the-courtyard-residence',
  },
  {
    id: 'patron-2',
    name: 'Vijay RV & Homeowners',
    role: '3 Flat Interiors Client',
    project: 'Sai Vanamali',
    location: 'Miyapur, Hyderabad',
    quote: 'Entrusting SAID with 3 residential flat interior works was our best decision. Modular kitchens to wardrobes are flawless!',
    image: '/images/sai-vanamali/sai-vanamali-1.jpg',
    link: '/projects/sai-vanamali-miyapur',
  },
  {
    id: 'patron-3',
    name: 'Sri BioAesthetics Team',
    role: 'Commercial Client',
    project: 'Sri BioAesthetics Laboratory',
    location: 'Hyderabad',
    quote: 'Delivered our specialized commercial laboratory fit-out & executive offices with exceptional speed & precision.',
    image: '/images/sri-bio/sri-bio-1.jpg',
    link: '/projects/sri-bioaesthetics',
  },
  {
    id: 'patron-4',
    name: 'Dr. Vikram Reddy',
    role: 'Villa Owner',
    project: 'The Quiet Retreat',
    location: 'Financial District, Hyderabad',
    quote: 'Single-point accountability meant we never had to chase contractors or joinery workers. White-glove handover!',
    image: '/images/hero-interior.png',
    link: '/portfolio',
  },
  {
    id: 'patron-5',
    name: 'Mukunda Nilayam Residence',
    role: 'Architectural Residence',
    project: 'Mukunda Nilayam',
    location: 'Hyderabad',
    quote: 'Photorealistic 3D visualization allowed us to experience daylight orientation and timber finishes before site execution.',
    image: '/images/mukunda-nilayam/mukunda-1.jpg',
    link: '/projects/mukunda-nilayam',
  },
  {
    id: 'patron-6',
    name: 'Executive Workplace Client',
    role: 'Commercial Workspace',
    project: 'The Walnut Office',
    location: 'Hyderabad',
    quote: 'Rich natural walnut paneling and daylight create an executive workplace that feels purposeful and welcoming.',
    image: '/images/walnut/walnut_1.jpg',
    link: '/projects/the-walnut-office',
  },
  {
    id: 'patron-7',
    name: 'Modern Culinary Patrons',
    role: 'Kitchen Fit-Out',
    project: 'The Stone Kitchen',
    location: 'Vizag',
    quote: 'A tactile kitchen study in natural stone, timber and precise joinery with Blum soft-close hardware.',
    image: '/images/kitchen-detail.png',
    link: '/services/modular-kitchens',
  },
]


const journal = [
  {
    kind: 'Architecture journal',
    title: 'The art of natural light in modern Hyderabad villas',
    text: 'How courtyard architecture and strategic skylights transform indoor temperature and ambient mood in South Indian luxury residences.',
    href: '/blogs/the-art-of-natural-light-hyderabad-villas',
    image: '/images/courtyard/tt-house-psa-architecture_10.jpg',
  },
  {
    kind: 'Material guide',
    title: 'Choosing between sintered Italian marble and quartz',
    text: 'A comprehensive technical comparison of porosity, scratch resistance, heat endurance, and maintenance for high-end kitchens.',
    href: '/blogs/sintered-italian-marble-vs-quartz-kitchens',
    image: '/images/kitchen-detail.png',
  },
]

const sentence = (s: string) => s.charAt(0) + s.slice(1).toLowerCase()
const SLIDE_MS = 6500

function Hero() {
  const [current, setCurrentRaw] = useState(0)
  const [prev, setPrev] = useState(0)
  const setCurrent = useCallback((next: number | ((c: number) => number)) => {
    setCurrentRaw((c) => {
      const n = typeof next === 'function' ? next(c) : next
      if (n !== c) setPrev(c)
      return n
    })
  }, [])
  const [paused, setPaused] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const go = useCallback((d: number) => setCurrent((c) => (c + d + heroSlides.length) % heroSlides.length), [setCurrent])

  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => go(1), SLIDE_MS)
    return () => clearTimeout(t)
  }, [current, paused, go])

  const slide = heroSlides[current]

  return (
    <section
      ref={ref}
      id="top"
      className="s-dark relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[var(--kadappa)] text-[var(--chalk)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured spaces"
    >
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: imgY }}>
        {heroSlides.map((s, i) =>
          i === current || i === prev ? (
            <motion.div
              key={`${s.id}-${i === current ? 'in' : 'under'}`}
              className="absolute inset-0"
              style={{ zIndex: i === current ? 2 : 1 }}
              initial={i === current && prev !== current ? { clipPath: 'inset(0 0 0 100%)' } : false}
              animate={{ clipPath: 'inset(0 0 0 0%)' }}
              transition={{ duration: 1.3, ease: curtain }}
            >
              <div className={`absolute inset-0 ${i === current ? 's-kenburns' : ''}`} style={i === current ? undefined : { transform: 'scale(1)' }}>
                <Image src={s.image} alt={s.title} fill priority={i === 0} sizes="100vw" className="object-cover" />
              </div>
            </motion.div>
          ) : null
        )}
        <div className="absolute inset-0 z-[3] pointer-events-none bg-[linear-gradient(180deg,rgba(20,24,22,.5)_0%,rgba(20,24,22,.08)_28%,rgba(20,24,22,.35)_55%,rgba(20,24,22,.92)_100%)]" />
        <div className="absolute inset-0 z-[3] pointer-events-none bg-[linear-gradient(90deg,rgba(20,24,22,.78)_0%,rgba(20,24,22,.5)_38%,rgba(20,24,22,0)_70%)]" />
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
        className="relative z-10 h-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col justify-end pb-28 md:pb-24"
      >
        <motion.p
          className="s-label hero-label mb-6 flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <span className="inline-block w-8 h-px bg-current" />
          Satwika Architecture &amp; Interior Design, Hyderabad
        </motion.p>
        <SplitLines
          as="h1"
          immediate
          delay={0.75}
          stagger={0.12}
          className="hero-shadow font-serif font-normal text-[clamp(2.4rem,6vw,6.6rem)] leading-[0.92] tracking-[-0.045em] !text-[#fbf8f2]"
          lineClassName={(i) => (i === 1 ? 'md:pl-[14%] italic' : '')}
          lines={['Spaces made to be lived in,', 'not simply looked at.']}
        />

        <div className="mt-12 md:mt-16 grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-5 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.7, ease: expo }}
              >
                <p className="hero-shadow-sm text-[12px] uppercase tracking-[0.18em] text-[#e0c08a] font-semibold mb-2">{sentence(slide.category)}</p>
                <Link href={slide.link} className="group inline-flex items-start gap-3 hero-shadow-sm text-lg md:text-xl leading-snug text-white hover:text-[#e0c08a] transition-colors">
                  <span className="s-link">{slide.title}</span>
                  <ArrowUpRight className="w-5 h-5 mt-1 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="md:col-span-7 lg:col-span-8 flex items-center gap-5 md:justify-end">
            <span className="hero-shadow-sm font-serif text-2xl tabular-nums whitespace-nowrap text-white">
              {String(current + 1).padStart(2, '0')}
              <span className="text-white/75 text-base"> / {String(heroSlides.length).padStart(2, '0')}</span>
            </span>
            <div className="flex gap-1.5 flex-1 md:flex-none md:w-72" role="tablist" aria-label="Choose slide">
              {heroSlides.map((s, i) => (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Slide ${i + 1}: ${s.title}`}
                  onClick={() => setCurrent(i)}
                  className="relative h-6 flex-1 group"
                >
                  <span className="absolute left-0 right-0 top-1/2 h-[2px] -mt-px rounded-full bg-white/40 group-hover:bg-white/80 transition-colors" />
                  {i < current && <span className="absolute left-0 right-0 top-1/2 h-[2px] -mt-px rounded-full bg-[#e0c08a]" />}
                  {i === current && (
                    <span
                      key={`${current}-${paused}`}
                      className="absolute left-0 right-0 top-1/2 h-[2px] -mt-px rounded-full bg-[#e0c08a] s-progress"
                      style={{ ['--dur' as string]: `${SLIDE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                    />
                  )}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {[
                { d: -1, label: 'Previous slide', Icon: ArrowLeft },
                { d: 1, label: 'Next slide', Icon: ArrowRight },
              ].map(({ d, label, Icon }) => (
                <Magnetic key={d} strength={0.4}>
                  <button
                    onClick={() => go(d)}
                    aria-label={label}
                    className="w-12 h-12 rounded-full border border-white/70 bg-[rgba(20,24,22,0.35)] backdrop-blur-sm text-white flex items-center justify-center hover:bg-[var(--chalk)] hover:text-[var(--kadappa)] hover:border-transparent transition-colors duration-500"
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-[11px] text-white/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="relative block h-10 w-px overflow-hidden bg-white/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-white"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        Scroll
      </motion.div>
    </section>
  )
}

function Intro() {
  const stats = [
    { value: <CountUp to={25} suffix="+" />, label: 'Years of heritage', note: 'Crafting homes since 2001' },
    { value: <CountUp to={100} suffix="+" />, label: 'Turnkey projects', note: 'Private villas & penthouses' },
    { value: 'IS:710', label: 'Marine substrates', note: '100% waterproof joinery' },
    { value: <CountUp to={100} suffix="%" />, label: 'Single-point handover', note: 'Zero contractor friction' },
  ]
  return (
    <section className="relative px-6 md:px-12 lg:px-16 py-28 md:py-40 bg-[var(--chalk)]">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-3">
          <p className="s-label flex items-center gap-3 lg:sticky lg:top-32">
            <span className="inline-block w-8 h-px bg-current" />
            About us &amp; our story
          </p>
        </div>
        <div className="lg:col-span-9">
          <ScrollLitText
            className="font-serif text-[clamp(1.9rem,3.6vw,3.6rem)] leading-[1.12] tracking-[-0.02em] text-[var(--kadappa)]"
            text="We make space for better living. SAID — Satwika Architecture and Interior Design — is a design and build atelier shaping personal homes, executive workplaces, and quiet residential sanctuaries across South India."
          />
          <Fade className="mt-12 flex flex-wrap gap-4">
            <Link href="/our-story" className="s-btn s-btn-dark">
              Read our story <ArrowUpRight />
            </Link>
            <Link href="/about" className="s-btn s-btn-ghost">
              About our studio <ArrowUpRight />
            </Link>
          </Fade>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto mt-24 md:mt-32">
        <DrawLine />
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Fade
              key={s.label}
              delay={i * 0.08}
              className={`group py-10 pr-6 ${i % 2 === 1 ? 'pl-6 border-l' : 'lg:pl-6'} ${i > 0 ? 'lg:border-l' : ''} border-[var(--line)]`}
            >
              <p className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-none tracking-[-0.04em] text-[var(--kadappa)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                {s.value}
              </p>
              <p className="mt-5 font-semibold text-[15px] text-[var(--kadappa)]">{s.label}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{s.note}</p>
            </Fade>
          ))}
        </div>
        <DrawLine />
      </div>
    </section>
  )
}

function FeaturedWork() {
  const layout = [
    'md:col-span-7',
    'md:col-span-5 md:mt-48',
    'md:col-span-8 md:col-start-3 md:-mt-10',
  ]
  const ratio = ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-[16/10]']
  return (
    <section className="px-6 md:px-12 lg:px-16 py-28 md:py-40 bg-[var(--chalk-raised)]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16 md:mb-24">
          <div>
            <p className="s-label mb-6 flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-current" />
              Portfolio archive
            </p>
            <SplitLines
              className="s-display text-[clamp(2.2rem,4.8vw,4.8rem)]"
              lineClassName={(i) => (i === 1 ? 'md:pl-[18%] italic' : '')}
              lines={['Made for the', 'everyday.']}
            />
          </div>
          <Fade>
            <Link href="/portfolio" className="s-btn s-btn-ghost">
              View complete portfolio <ArrowUpRight />
            </Link>
          </Fade>
        </div>

        <div className="grid md:grid-cols-12 gap-x-8 gap-y-20">
          {featuredProjects.map((p, i) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className={`group block ${layout[i]}`}>
              <div className="relative">
                <RevealImage
                  src={p.image}
                  alt={p.title}
                  parallax={6}
                  className={`${ratio[i]} w-full s-zoom ${i === 1 ? 's-arch' : ''}`}
                  sizes="(max-width: 768px) 100vw, 60vw"
                />
                <span className="pointer-events-none absolute right-5 bottom-5 w-14 h-14 rounded-full bg-[var(--chalk)] text-[var(--kadappa)] flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-6 border-t border-[var(--line)] pt-5">
                <h3 className="font-serif text-[clamp(1.6rem,2.4vw,2.4rem)] leading-tight text-[var(--kadappa)]">
                  <span className="s-link">{p.title}</span>
                </h3>
                <span className="text-sm text-[var(--muted)] shrink-0">{sentence(p.category)}</span>
              </div>
              <p className="mt-2 text-sm text-[var(--muted)]">{p.meta}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Journal() {
  return (
    <section className="px-6 md:px-12 lg:px-16 py-28 md:py-36 bg-[var(--chalk)]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-14">
          <div>
            <p className="s-label mb-6 flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-current" />
              Our blogs
            </p>
            <SplitLines className="s-display text-[clamp(2.4rem,5vw,5rem)]" lines={['Design journal', 'and articles.']} lineClassName={(i) => (i === 1 ? 'italic md:pl-[12%]' : '')} />
          </div>
          <Fade>
            <Link href="/blogs" className="s-btn s-btn-ghost">
              Read all articles <ArrowUpRight />
            </Link>
          </Fade>
        </div>

        <div className="border-t border-[var(--kadappa)]">
          {journal.map((a, i) => (
            <Fade key={a.href} delay={i * 0.1}>
              <Link
                href={a.href}
                className="group relative grid md:grid-cols-12 gap-6 items-center py-10 md:py-12 border-b border-[var(--line)] overflow-hidden"
              >
                <span className="absolute inset-0 bg-[var(--kadappa)] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                <span className="relative md:col-span-2 text-sm text-[var(--brass-deep)] group-hover:text-[var(--brass)] transition-colors duration-500 md:pl-4">
                  {a.kind}
                </span>
                <h3 className="relative md:col-span-5 font-serif text-[clamp(1.6rem,2.6vw,2.6rem)] leading-[1.1] text-[var(--kadappa)] group-hover:text-[var(--chalk)] transition-colors duration-500">
                  {a.title}
                </h3>
                <p className="relative md:col-span-3 text-[15px] leading-relaxed text-[var(--muted)] group-hover:text-white/70 transition-colors duration-500">
                  {a.text}
                </p>
                <div className="relative md:col-span-2 flex md:justify-end md:pr-4">
                  <span className="relative w-28 h-20 overflow-hidden rounded-[2px] hidden md:block">
                    <Image src={a.image} alt="" fill sizes="120px" className="object-cover scale-125 group-hover:scale-100 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                  </span>
                  <ArrowUpRight className="md:hidden w-5 h-5" />
                </div>
              </Link>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}

function Patrons() {
  return (
    <section className="s-dark py-28 md:py-36 bg-[var(--kadappa)] text-[var(--chalk)] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="s-label mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-current" />
            Our happy patrons
          </p>
          <SplitLines
            className="font-serif font-normal text-[clamp(2.4rem,5vw,5rem)] leading-[0.95] tracking-[-0.035em] !text-[var(--chalk)]"
            lines={['We treat every client', 'like family.']}
            lineClassName={(i) => (i === 1 ? 'italic md:pl-[12%] text-[var(--brass)]' : '')}
          />
        </div>
        <Fade>
          <Link href="/testimonials" className="s-btn s-btn-ghost">
            Read client testimonials <ArrowUpRight />
          </Link>
        </Fade>
      </div>

      <div className="s-marquee-wrap relative" data-no-ar>
        <div className="s-marquee gap-6 pl-6" style={{ ['--marquee-speed' as string]: '60s' }}>
          {[...happyPatronsData, ...happyPatronsData].map((p, idx) => (
            <Link
              key={`${p.id}-${idx}`}
              href={p.link}
              className="group w-[300px] sm:w-[400px] shrink-0 bg-[var(--kadappa-2)] rounded-[2px] overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={p.image} alt={p.project} fill sizes="400px" className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" />
                <span className="absolute top-4 left-4 bg-[var(--kadappa)]/80 backdrop-blur px-3 py-1 rounded-full text-[12px] text-white/90">{p.role}</span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                <blockquote className="font-serif text-xl leading-snug text-white/90">&ldquo;{p.quote}&rdquo;</blockquote>
                <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-4">
                  <div>
                    <p className="text-[15px] text-white">{p.name}</p>
                    <p className="text-[13px] text-[var(--brass)] mt-0.5">{p.location}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/60 transition-transform duration-500 group-hover:rotate-45 group-hover:text-white" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonial() {
  return (
    <section className="px-6 md:px-12 lg:px-16 py-32 md:py-44 bg-[var(--chalk)]">
      <div className="max-w-[1100px] mx-auto">
        <motion.span
          aria-hidden
          className="block font-serif text-[9rem] leading-[0.6] text-[var(--brass)] h-16"
          initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: expo }}
        >
          &ldquo;
        </motion.span>
        <SplitLines
          as="p"
          stagger={0.07}
          className="font-serif text-[clamp(1.9rem,4vw,3.8rem)] leading-[1.1] tracking-[-0.02em] text-[var(--kadappa)]"
          lines={['Every detail felt intentional and', 'crafted around the way we live.', 'SAID transformed our home into', 'a peaceful sanctuary.']}
          lineClassName={(i) => (i % 2 === 1 ? 'italic' : '')}
        />
        <Fade className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-[15px] text-[var(--muted)]">
            <span className="text-[var(--kadappa)] font-semibold">K. Satyanarayana &amp; family</span>, Jubilee Hills villa client
          </p>
          <Link href="/testimonials" className="s-link s-link-static self-start text-sm font-semibold text-[var(--kadappa)]">
            Read more client testimonials <ArrowUpRight className="w-4 h-4" />
          </Link>
        </Fade>
      </div>
    </section>
  )
}

function Collaborate() {
  return (
    <section className="px-6 md:px-12 lg:px-16 py-28 md:py-36 bg-[var(--chalk-raised)] border-t border-[var(--line)]">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <p className="s-label mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-current" />
            Collaborate with SAID atelier
          </p>
          <SplitLines
            className="s-display text-[clamp(2.4rem,5.4vw,5.4rem)]"
            lines={['Ready to start your', 'project journey?']}
            lineClassName={(i) => (i === 1 ? 'italic md:pl-[12%]' : '')}
          />
          <Fade className="mt-8">
            <p className="s-lead">
              Whether designing a private residence or fitting out a corporate headquarters, our architectural team will guide you from initial spatial concept to turnkey handover.
            </p>
          </Fade>
          <Fade className="mt-10 flex flex-wrap gap-4" delay={0.1}>
            <Link href="/contact" className="s-btn s-btn-dark">
              Book architectural consultation <ArrowUpRight />
            </Link>
            <a
              href="https://wa.me/919908001558?text=Hello%20SAID%20Studio%2C%20I%20would%20like%20to%20discuss%20an%20interior%20architecture%20project."
              target="_blank"
              rel="noreferrer"
              className="s-btn s-btn-ghost"
            >
              Chat on WhatsApp <ArrowUpRight />
            </a>
            <a href="tel:+919908001558" className="s-btn s-btn-ghost">
              Call +91 99080 01558
            </a>
          </Fade>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <RevealImage
            src="/images/slider/slide-3.jpg"
            alt="Arched wall niches with fluted panel joinery"
            arch
            parallax={8}
            className="aspect-[3/4] w-full max-w-[420px] mx-auto"
            sizes="(max-width: 1024px) 80vw, 420px"
          />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main className="site-shell bg-[var(--chalk)] text-[var(--kadappa)] min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <Hero />
      <Intro />
      <FunctionalSpacesCarousel />
      <BeautifulSpacesGallery />
      <FeaturedWork />
      <ImageBreak
        src="/images/courtyard/tt-house-psa-architecture_2.jpg"
        alt="The Courtyard Residence by Satwika"
        label="Featured — The Courtyard Residence"
        title="Rooms that open to the *sky.*"
        caption="A Hyderabad home planned around a central courtyard, teak louvres and stone that stays cool through summer."
        cta={{ label: 'Walk through the project', href: '/projects/the-courtyard-residence' }}
      />
      <EditorialServicesGrid />
      <Journal />
      <Patrons />
      <Testimonial />
      <ImageBreak
        src="/images/slider/slide-7.jpg"
        alt="Freestanding stone tub and fluted glass"
        label="Crafted in detail"
        title="Quiet luxury, *built* to be lived in."
        align="center"
        height="md"
      />
      <Collaborate />
      <Footer />
    </main>
  )
}
