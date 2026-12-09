'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Magnetic, SplitLines, DrawLine } from '@/components/Motion'

const columns = [
  {
    title: 'Studio',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Our story', href: '/our-story' },
      { label: 'Services', href: '/services' },
      { label: 'Brands we work with', href: '/brands' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Blogs & journal', href: '/blogs' },
      { label: 'Client voices', href: '/testimonials' },
      { label: 'Contact us', href: '/contact' },
    ],
  },
]

export default function Footer() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const wordY = useTransform(scrollYProgress, [0.3, 1], ['45%', '0%'])
  const wordOpacity = useTransform(scrollYProgress, [0.3, 0.9], [0, 1])

  return (
    <footer ref={ref} className="s-dark relative overflow-hidden bg-[var(--kadappa)] text-[var(--chalk)]">
      {/* Invitation */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-24 md:pt-36 pb-16">
        <p className="s-label mb-8 flex items-center gap-3">
          <span className="inline-block w-8 h-px bg-current" />
          Begin your project
        </p>
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <SplitLines
            as="h2"
            className="lg:col-span-9 font-serif font-normal text-[clamp(2.2rem,5vw,5rem)] leading-[0.95] tracking-[-0.035em] !text-[var(--chalk)]"
            lineClassName={(i) => (i === 1 ? 'md:pl-[10%] italic text-[var(--brass)]' : '')}
            lines={['Spaces designed around you,', 'crafted for life.']}
          />
          <div className="lg:col-span-3 flex lg:justify-end">
            <Magnetic strength={0.35}>
              <Link
                href="/contact"
                className="group relative flex h-40 w-40 md:h-48 md:w-48 items-center justify-center rounded-full bg-[var(--brass)] text-[var(--kadappa)] overflow-hidden"
              >
                <span className="absolute inset-0 rounded-full bg-[var(--chalk)] scale-0 group-hover:scale-100 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                <span className="relative flex flex-col items-center gap-2 text-[15px] font-semibold">
                  <ArrowUpRight className="w-6 h-6 transition-transform duration-500 group-hover:rotate-45" />
                  Book a consultation
                </span>
              </Link>
            </Magnetic>
          </div>
        </div>
        <p className="mt-10 max-w-md text-white/60 leading-relaxed">
          Visit our Vidya Nagar studio for a design consultation, or speak with our principal architect directly.
        </p>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <DrawLine dark />
      </div>

      {/* Directory */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-16 grid grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-12 text-[15px]">
        <div className="col-span-2 md:col-span-4 flex flex-col gap-5">
          <Link href="/" aria-label="Satwika Architecture and Interior Design — home" className="self-start mb-3 group">
            <span className="inline-block bg-white p-3.5 rounded-xs shadow-lg transition-transform duration-500 group-hover:scale-[1.03]">
              <img
                src="/images/satwika-logo.png"
                alt="Satwika Architecture and Interior Design"
                className="h-12 md:h-14 w-auto object-contain"
              />
            </span>
          </Link>
          <p className="s-label">Visit</p>
          <address className="not-italic text-white/80 leading-relaxed max-w-xs">
            Block 21, F-1, Vignanpuri Colony,
            <br />
            Vidya Nagar, Hyderabad 500044
          </address>
          <p className="text-white/50 text-sm">Mon to Sat, 10:00 AM to 7:00 PM</p>
        </div>

        <div className="col-span-2 md:col-span-3 flex flex-col gap-3">
          <p className="s-label mb-2">Talk to us</p>
          <a href="tel:+919908001558" className="s-link self-start text-white/85 hover:text-white">+91 99080 01558</a>
          <a href="mailto:satwikaarchitects@gmail.com" className="s-link self-start text-white/85 hover:text-white">
            satwikaarchitects@gmail.com
          </a>
          <a
            href="https://wa.me/919908001558?text=Hello%20SAID%20Studio%2C%20I%20would%20like%20to%20discuss%20an%20interior%20architecture%20project."
            target="_blank"
            rel="noreferrer"
            className="s-link self-start text-white/85 hover:text-white"
          >
            WhatsApp <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="md:col-span-2 flex flex-col gap-3">
            <p className="s-label mb-2">{col.title}</p>
            {col.links.map((l) => (
              <Link key={l.href} href={l.href} className="s-link self-start text-white/85 hover:text-white">
                {l.label}
              </Link>
            ))}
          </div>
        ))}

        <div className="md:col-span-1 flex flex-col gap-3">
          <p className="s-label mb-2">Follow</p>
          <a href="https://instagram.com/saidsays_" target="_blank" rel="noreferrer" className="s-link self-start text-white/85 hover:text-white">
            Instagram
          </a>
          <a
            href="https://youtube.com/@ArchitectsandInteriorDesigners"
            target="_blank"
            rel="noreferrer"
            className="s-link self-start text-white/85 hover:text-white"
          >
            YouTube
          </a>
        </div>
      </div>

      {/* Wordmark */}
      <div aria-hidden className="relative px-4 md:px-8 select-none pointer-events-none">
        <motion.p
          style={reduce ? undefined : { y: wordY, opacity: wordOpacity }}
          className="font-serif italic text-center leading-[0.78] tracking-[-0.06em] text-[24vw] text-[var(--chalk)]/[0.11]"
        >
          Satwika
        </motion.p>
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-8 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between text-[13px] text-white/50">
        <span>© 2026 Satwika Architecture &amp; Interior Design (SAID). All rights reserved.</span>
        <div className="flex gap-8">
          <Link href="/privacy" className="s-link hover:text-white">Privacy</Link>
          <Link href="/terms" className="s-link hover:text-white">Terms</Link>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="s-link hover:text-white"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
