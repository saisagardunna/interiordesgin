'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Phone, Mail, MessageCircle } from 'lucide-react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { SplitLines, RevealImage, Fade, DrawLine, expo } from '@/components/Motion'

const channels = [
  { label: 'Call the studio', value: '+91 99080 01558', href: 'tel:+919908001558', Icon: Phone },
  { label: 'Write to us', value: 'satwikaarchitects@gmail.com', href: 'mailto:satwikaarchitects@gmail.com', Icon: Mail },
  {
    label: 'WhatsApp',
    value: 'Message the principal architect',
    href: 'https://wa.me/919908001558?text=Hello%20SAID%20Studio%2C%20I%20would%20like%20to%20schedule%20a%20project%20consultation.',
    Icon: MessageCircle,
  },
]

export function ContactHero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const backY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const frontY = useTransform(scrollYProgress, [0, 1], ['0%', '-42%'])

  return (
    <section ref={ref} className="relative overflow-hidden px-6 md:px-12 lg:px-16 pt-36 md:pt-44 pb-24 md:pb-32 bg-[var(--chalk)]">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-14 lg:gap-10 items-start">
        <div className="lg:col-span-7">
          <motion.p
            className="s-label mb-8 flex items-center gap-3"
            initial={reduce ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: expo, delay: 0.35 }}
          >
            <span className="inline-block w-8 h-px bg-current" />
            Start a project
          </motion.p>
          <SplitLines
            as="h1"
            immediate
            delay={0.45}
            className="s-display text-[clamp(2.4rem,5.6vw,5.8rem)]"
            lines={["Let's build", 'something quietly', 'extraordinary.']}
            lineClassName={(i) => (i === 1 ? 'italic md:pl-[10%] s-foil' : '')}
          />
          <Fade delay={0.9} className="mt-10 max-w-xl">
            <p className="s-lead">
              Visit our studio in Vidya Nagar, Hyderabad, or fill in the consultation form below to connect with our architectural design team.
            </p>
          </Fade>

          <div className="mt-14 border-t border-[var(--kadappa)]">
            {channels.map(({ label, value, href, Icon }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: expo, delay: 1 + i * 0.1 }}
                className="group relative flex items-center justify-between gap-6 py-6 border-b border-[var(--line)] overflow-hidden"
              >
                <span className="absolute inset-0 bg-[var(--kadappa)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                <span className="relative flex items-center gap-5 md:pl-4 transition-colors duration-500 group-hover:text-[var(--chalk)]">
                  <Icon className="w-5 h-5 text-[var(--brass-deep)] group-hover:text-[var(--brass)] transition-colors" />
                  <span>
                    <span className="block text-[13px] text-[var(--muted)] group-hover:text-white/60 transition-colors">{label}</span>
                    <span className="block font-serif text-[clamp(1.4rem,2.4vw,2.2rem)] leading-tight">{value}</span>
                  </span>
                </span>
                <ArrowUpRight className="relative w-6 h-6 md:mr-4 transition-all duration-500 group-hover:rotate-45 group-hover:text-[var(--brass)]" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Studio collage */}
        <div className="lg:col-span-5 relative h-[520px] md:h-[640px]">
          <motion.div className="absolute right-0 top-0 w-[72%]" style={reduce ? undefined : { y: backY }}>
            <RevealImage
              src="/images/story-3.jpg"
              alt="Brass tapware and marble in a Satwika bathroom"
              arch
              priority
              delay={0.5}
              className="aspect-[3/4] w-full"
              sizes="(max-width: 1024px) 70vw, 420px"
            />
          </motion.div>
          <motion.div className="absolute left-0 bottom-6 w-[52%] shadow-[0_40px_80px_-30px_rgba(28,33,30,.55)]" style={reduce ? undefined : { y: frontY }}>
            <RevealImage
              src="/images/story-2.jpg"
              alt="A calm living space by Satwika"
              priority
              delay={0.8}
              direction="left"
              className="aspect-[4/5] w-full rounded-[2px]"
              sizes="(max-width: 1024px) 50vw, 300px"
            />
          </motion.div>
          <motion.div
            className="absolute right-4 bottom-0 rounded-full bg-[var(--kadappa)] text-[var(--chalk)] w-32 h-32 flex flex-col items-center justify-center text-center"
            initial={reduce ? false : { scale: 0, rotate: -40 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 1.4 }}
          >
            <span className="font-serif text-3xl leading-none">25+</span>
            <span className="text-[11px] text-white/70 mt-1 leading-tight">years of
              <br />
              design &amp; build</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const strip = [
  '/images/slider/slide-1.jpg',
  '/images/services/pooja-room-design.jpg',
  '/images/slider/slide-4.jpg',
  '/images/services/modular-kitchens.jpg',
  '/images/slider/slide-7.jpg',
  '/images/services/living-dining-design.jpg',
  '/images/slider/slide-2.jpg',
  '/images/services/bedroom-design.jpg',
]

export function ContactPhotoStrip() {
  return (
    <section className="py-24 md:py-32 bg-[var(--chalk-raised)] overflow-hidden" data-no-ar>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <SplitLines
          className="s-display text-[clamp(2.2rem,4.6vw,4.4rem)]"
          lines={['Spaces our clients', 'now come home to.']}
          lineClassName={(i) => (i === 1 ? 'italic md:pl-[10%]' : '')}
        />
        <DrawLine className="md:w-1/3" />
      </div>
      <div className="s-marquee-wrap">
        <div className="s-marquee gap-6 pl-6" style={{ ['--marquee-speed' as string]: '55s' }}>
          {[...strip, ...strip].map((src, i) => (
            <div
              key={i}
              className={`relative shrink-0 overflow-hidden ${i % 3 === 1 ? 's-arch w-[240px] h-[320px]' : 'w-[340px] h-[320px] rounded-[2px]'} group`}
            >
              <Image src={src} alt="" fill sizes="340px" className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
