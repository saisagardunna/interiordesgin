'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Plus } from 'lucide-react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'

const expo = [0.16, 1, 0.3, 1] as const
const curtain = [0.76, 0, 0.24, 1] as const

export const navItems: { label: string; href: string; hasDropdown?: boolean; wide?: boolean }[] = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/about' },
  { label: 'Services', href: '/services', hasDropdown: true },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Brands we work with', href: '/brands-we-work-with', wide: true },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Testimonials', href: '/testimonials', wide: true },
  { label: 'Contact us', href: '/contact' },
]

export const dropdownCategories = {
  residential: [
    { title: 'Modular kitchen', href: '/services/modular-kitchens', image: '/images/services/modular-kitchens.jpg' },
    { title: 'False ceiling & lighting', href: '/services/false-ceiling', image: '/images/services/false-ceiling.jpg' },
    { title: 'Wall painting & textures', href: '/services/wall-painting', image: '/images/services/wall-painting.jpg' },
    { title: 'Complete woodwork', href: '/services/complete-woodwork', image: '/images/services/complete-woodwork.jpg' },
    { title: 'Wardrobes & closets', href: '/services/wardrobe-design', image: '/images/services/wardrobe-design.jpg' },
    { title: 'Living & dining interiors', href: '/services/living-dining-design', image: '/images/services/living-dining-design.jpg' },
    { title: 'Pooja room & mandir', href: '/services/pooja-room-design', image: '/images/services/pooja-room-design.jpg' },
    { title: 'Master bedroom suites', href: '/services/bedroom-design', image: '/images/services/bedroom-design.jpg' },
    { title: 'Luxury bathroom fit-out', href: '/services/bathroom-fitout', image: '/images/services/bathroom-fitout.jpg' },
  ],
  commercial: [
    { title: 'Executive office spaces', href: '/services/office-spaces', image: '/images/walnut/walnut_1.jpg' },
    { title: 'Laboratory fit-out', href: '/services/laboratory-fitout', image: '/images/sri-bio/sri-bio-1.jpg' },
    { title: 'Retail showrooms & boutiques', href: '/services/retail-showrooms', image: '/images/services/retail-showrooms.jpg' },
    { title: 'Hospitality & restaurants', href: '/services/hospitality-interiors', image: '/images/services/hospitality-interiors.jpg' },
    { title: 'Acoustic boardrooms', href: '/services/commercial-acoustics', image: '/images/services/commercial-acoustics.jpg' },
    { title: 'Turnkey commercial execution', href: '/services/turnkey-commercial', image: '/images/hero-interior.png' },
  ],
}

const allServices = [...dropdownCategories.residential, ...dropdownCategories.commercial]

/** Label that rolls up to a duplicate of itself on hover */
function RollText({ children }: { children: string }) {
  return (
    <span className="relative inline-flex overflow-hidden align-top">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/roll:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/roll:translate-y-0 italic font-serif text-[1.08em] leading-none pt-[0.08em]"
      >
        {children}
      </span>
    </span>
  )
}

export default function Navbar() {
  const pathname = usePathname() || '/'
  const [menuOpen, setMenuOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [preview, setPreview] = useState(allServices[0].image)
  const [hovered, setHovered] = useState<string | null>(null)
  const { scrollY } = useScroll()

  // The bar stays fixed and visible; scrolling only tightens it and adds a soft shadow.
  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 24)
  })

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    setMenuOpen(false)
    setMegaOpen(false)
  }, [pathname])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    if (href === '/portfolio') return pathname === '/portfolio' || pathname.startsWith('/projects')
    if (href === '/about') return ['/about', '/about-us', '/our-story'].includes(pathname)
    if (href === '/brands-we-work-with') return pathname === '/brands-we-work-with' || pathname === '/brands'
    if (href === '/blogs') return pathname.startsWith('/blogs') || pathname.startsWith('/category')
    return pathname === href || pathname.startsWith(href + '/')
  }

  const desktopItems = navItems.filter((i) => i.href !== '/contact')
  const activeHref = desktopItems.find((i) => isActive(i.href))?.href ?? null
  const markerHref = hovered ?? activeHref

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 select-none"
        onMouseLeave={() => {
          setMegaOpen(false)
          setHovered(null)
        }}
      >
        <div
          className={`relative border-b border-[#e2ddd3] bg-[#f3f0ea]/85 backdrop-blur-xl backdrop-saturate-150 transition-[padding,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled || megaOpen
              ? 'py-2.5 bg-[#f3f0ea]/92 shadow-[0_14px_34px_-24px_rgba(28,33,30,0.45)]'
              : 'py-3 md:py-4'
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 flex items-center justify-between gap-6">
            <Link
              href="/"
              aria-label="Satwika Architecture and Interior Design — home"
              className="relative shrink-0 flex items-center self-center pt-1 group"
            >
              <img
                src="/images/satwika-logo.png"
                alt="Satwika Architects & Interior Designers"
                className="block h-[44px] md:h-[54px] w-auto object-contain object-left origin-left transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>

            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-1 xl:gap-2 font-sans text-[13px] 2xl:text-[14px] font-semibold tracking-[0.02em] text-[#1c211e]"
            >
              {desktopItems.map((item) => {
                const active = isActive(item.href)
                return (
                  <div
                    key={item.href}
                    onMouseEnter={() => {
                      setHovered(item.href)
                      setMegaOpen(!!item.hasDropdown)
                    }}
                    className={`relative ${item.wide ? 'hidden xl:block' : ''}`}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      aria-expanded={item.hasDropdown ? megaOpen : undefined}
                      className={`group/roll relative inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-2.5 transition-colors duration-300 ${
                        active ? 'text-[#8a6531]' : 'hover:text-[#8a6531]'
                      }`}
                    >
                      <RollText>{item.label}</RollText>
                      {item.hasDropdown && (
                        <Plus className={`w-3.5 h-3.5 transition-transform duration-500 ${megaOpen ? 'rotate-45' : ''}`} />
                      )}
                      {markerHref === item.href && (
                        <motion.span
                          layoutId="nav-brass-line"
                          aria-hidden
                          className="absolute left-2.5 right-2.5 xl:left-3 xl:right-3 -bottom-px h-[2px] rounded-full bg-[#c8a165]"
                          transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        />
                      )}
                    </Link>
                  </div>
                )
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/contact"
                onMouseEnter={() => {
                  setMegaOpen(false)
                  setHovered(null)
                }}
                className="hidden md:inline-flex s-btn s-btn-dark !py-3 !px-5"
              >
                Book a consultation
                <ArrowUpRight />
              </Link>

              <button
                className="xl:hidden relative w-11 h-11 rounded-full border border-[#e2ddd3] bg-[#faf8f4] flex flex-col items-center justify-center gap-[5px] text-[#1c211e] transition-colors hover:border-[#c8a165]"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
              >
                <span className="block w-5 h-[1.5px] bg-current" />
                <span className="block w-5 h-[1.5px] bg-current translate-x-1" />
              </button>
            </div>
          </div>

          {/* Services mega panel */}
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                key="mega"
                initial={{ clipPath: 'inset(0 0 100% 0)' }}
                animate={{ clipPath: 'inset(0 0 0% 0)' }}
                exit={{ clipPath: 'inset(0 0 100% 0)' }}
                transition={{ duration: 0.7, ease: curtain }}
                className="hidden xl:block absolute left-0 right-0 top-full bg-[var(--chalk)] border-b border-[var(--line)] shadow-[0_40px_60px_-40px_rgba(28,33,30,.35)]"
              >
                <div className="max-w-[1440px] mx-auto px-16 py-12 grid grid-cols-12 gap-10">
                  {(['residential', 'commercial'] as const).map((group, gi) => (
                    <div key={group} className="col-span-4">
                      <p className="s-label mb-5">{group === 'residential' ? 'For homes' : 'For workplaces'}</p>
                      <ul className="flex flex-col">
                        {dropdownCategories[group].map((s, i) => (
                          <motion.li
                            key={s.href}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: expo, delay: 0.15 + gi * 0.08 + i * 0.03 }}
                          >
                            <Link
                              href={s.href}
                              onMouseEnter={() => setPreview(s.image)}
                              onFocus={() => setPreview(s.image)}
                              className="group flex items-center justify-between py-2 border-b border-[var(--line)] font-serif text-[22px] leading-tight text-[var(--kadappa)] hover:text-[var(--brass-deep)] transition-colors"
                            >
                              <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                                {s.title}
                              </span>
                              <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />
                            </Link>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="col-span-4 flex flex-col gap-5">
                    <div className="relative aspect-[4/5] w-full s-arch bg-[var(--line)]">
                      <AnimatePresence mode="popLayout">
                        <motion.div
                          key={preview}
                          className="absolute inset-0"
                          initial={{ opacity: 0, scale: 1.08 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.8, ease: expo }}
                        >
                          <Image src={preview} alt="" fill sizes="400px" className="object-cover" />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <Link href="/services" className="s-link s-link-static self-start text-sm font-semibold text-[var(--kadappa)]">
                      See all 15 services <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile / tablet full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            className="s-dark fixed inset-0 z-[60] bg-[var(--kadappa)] text-[var(--chalk)] flex flex-col overflow-y-auto"
            initial={{ clipPath: 'circle(0% at calc(100% - 48px) 48px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 48px) 48px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 48px) 48px)' }}
            transition={{ duration: 0.9, ease: curtain }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between px-6 md:px-12 py-5">
              <span className="inline-flex rounded-md bg-[#faf8f4] px-3 py-1.5"><img src="/images/satwika-logo.png" alt="Satwika" className="h-9 w-auto object-contain" /></span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[var(--kadappa)] transition-colors"
              >
                <Plus className="w-5 h-5 rotate-45" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 px-6 md:px-12 pt-6 pb-10">
              <ul>
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: expo, delay: 0.25 + i * 0.05 }}
                    className="border-b border-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`block py-3 font-serif text-[clamp(2rem,8vw,3.4rem)] leading-none tracking-tight ${
                          isActive(item.href) ? 'italic text-[var(--brass)]' : ''
                        }`}
                      >
                        {item.label}
                      </Link>
                      {item.hasDropdown && (
                        <button
                          onClick={() => setMobileServicesOpen((v) => !v)}
                          aria-expanded={mobileServicesOpen}
                          aria-label="Show services"
                          className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center"
                        >
                          <Plus className={`w-4 h-4 transition-transform duration-500 ${mobileServicesOpen ? 'rotate-45' : ''}`} />
                        </button>
                      )}
                    </div>
                    {item.hasDropdown && (
                      <AnimatePresence initial={false}>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.6, ease: expo }}
                            className="overflow-hidden"
                          >
                            <div className="grid sm:grid-cols-2 gap-x-8 pb-6">
                              {allServices.map((s) => (
                                <Link
                                  key={s.href}
                                  href={s.href}
                                  onClick={() => setMenuOpen(false)}
                                  className="py-2 text-[15px] text-white/70 hover:text-[var(--brass)] transition-colors"
                                >
                                  {s.title}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="px-6 md:px-12 pb-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/60"
            >
              <a href="tel:+919908001558" className="s-link">+91 99080 01558</a>
              <a href="mailto:satwikaarchitects@gmail.com" className="s-link">satwikaarchitects@gmail.com</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
