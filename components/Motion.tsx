'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

export const expo = [0.16, 1, 0.3, 1] as const
export const curtain = [0.76, 0, 0.24, 1] as const

/* ------------------------------------------------------------------ */
/* SplitLines — each line rises out of its own mask                     */
/* ------------------------------------------------------------------ */
type SplitLinesProps = {
  lines: React.ReactNode[]
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  className?: string
  lineClassName?: (i: number) => string
  delay?: number
  stagger?: number
  immediate?: boolean
}

export function SplitLines({
  lines,
  as = 'h2',
  className = '',
  lineClassName,
  delay = 0,
  stagger = 0.09,
  immediate = false,
}: SplitLinesProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref as React.RefObject<Element>, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const show = immediate || inView
  const Tag = as as React.ElementType

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`s-line ${lineClassName ? lineClassName(i) : ''}`}>
          <motion.span
            initial={reduce ? false : { y: '110%', rotate: 2 }}
            animate={show ? { y: '0%', rotate: 0 } : undefined}
            transition={{ duration: 1.15, ease: expo, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/* ------------------------------------------------------------------ */
/* RevealImage — curtain lift + slow settle, optional parallax & arch   */
/* ------------------------------------------------------------------ */
type RevealImageProps = {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
  arch?: boolean
  parallax?: number
  delay?: number
  direction?: 'up' | 'left' | 'right'
}

export function RevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  arch = false,
  parallax = 0,
  delay = 0,
  direction = 'up',
}: RevealImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`])

  const hidden =
    direction === 'left' ? 'inset(0 100% 0 0)' : direction === 'right' ? 'inset(0 0 0 100%)' : 'inset(100% 0 0 0)'

  return (
    <div ref={ref} className={`relative overflow-hidden ${arch ? 's-arch' : ''} ${className}`}>
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { clipPath: hidden }}
        animate={inView ? { clipPath: 'inset(0 0 0 0)' } : undefined}
        transition={{ duration: 1.4, ease: curtain, delay }}
      >
        <motion.div
          className="absolute inset-0"
          style={parallax && !reduce ? { y, scale: 1 + parallax / 50 } : undefined}
        >
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.25 }}
            animate={inView ? { scale: 1 } : undefined}
            transition={{ duration: 2, ease: expo, delay }}
          >
            <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Fade — a quiet rise for supporting copy                             */
/* ------------------------------------------------------------------ */
export function Fade({
  children,
  className = '',
  delay = 0,
  y = 28,
  as = 'div',
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'p' | 'span' | 'li'
}) {
  const reduce = useReducedMotion()
  const M = motion[as] as typeof motion.div
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.1, ease: expo, delay }}
    >
      {children}
    </M>
  )
}

/* ------------------------------------------------------------------ */
/* DrawLine — a hairline that draws itself                              */
/* ------------------------------------------------------------------ */
export function DrawLine({ className = '', delay = 0, dark = false }: { className?: string; delay?: number; dark?: boolean }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden
      className={`block h-px origin-left ${dark ? 'bg-white/15' : 'bg-[var(--line)]'} ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.6, ease: expo, delay }}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Magnetic — follows the cursor a little                              */
/* ------------------------------------------------------------------ */
export function Magnetic({ children, strength = 0.3, className = '' }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/* ScrollLitText — words light up as the paragraph scrolls past         */
/* ------------------------------------------------------------------ */
function LitWord({ word, range, progress }: { word: string; range: [number, number]; progress: ReturnType<typeof useScroll>['scrollYProgress'] }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {word}
    </motion.span>
  )
}

export function ScrollLitText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  if (reduce) return <p className={className}>{text}</p>
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <LitWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  )
}

/* ------------------------------------------------------------------ */
/* CountUp                                                              */
/* ------------------------------------------------------------------ */
export function CountUp({ to, suffix = '', duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / (duration * 1000))
      setVal(Math.round(to * (1 - Math.pow(1 - p, 4))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, duration])
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* PageHero — shared inner-page opening                                 */
/* ------------------------------------------------------------------ */
type PageHeroProps = {
  label: string
  lines: React.ReactNode[]
  intro?: React.ReactNode
  image?: string
  imageAlt?: string
  children?: React.ReactNode
  dark?: boolean
}

export function PageHero({ label, lines, intro, image, imageAlt = '', children, dark = false }: PageHeroProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const reduce = useReducedMotion()

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden px-6 md:px-12 lg:px-16 pt-36 md:pt-44 pb-16 md:pb-24 ${
        dark ? 's-dark bg-[var(--kadappa)] text-[var(--chalk)]' : 'bg-[var(--chalk)] text-[var(--kadappa)]'
      }`}
    >
      {image ? (
        <div className="max-w-[1440px] mx-auto">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16 items-center">
            <motion.div style={reduce ? undefined : { y: titleY }} className="lg:col-span-7">
              <motion.p
                className="s-label mb-8 md:mb-10 flex items-center gap-3"
                initial={reduce ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: expo, delay: 0.35 }}
              >
                <span className="inline-block w-8 h-px bg-current" />
                {label}
              </motion.p>
              <SplitLines
                as="h1"
                immediate
                delay={0.45}
                lines={lines}
                className={`s-display text-[clamp(2.3rem,4.6vw,5.2rem)] ${dark ? '!text-[var(--chalk)]' : ''}`}
                lineClassName={(i) => (i % 2 === 1 ? 'md:pl-[12%] italic' : '')}
              />
              {intro && (
                <Fade delay={1.05} className="mt-8 md:mt-10 max-w-xl">
                  <div className={`s-lead ${dark ? '!text-white/70' : ''}`}>{intro}</div>
                </Fade>
              )}
            </motion.div>

            <div className="lg:col-span-5 relative w-full max-w-[520px] mx-auto lg:mr-0">
              {/* thin brass arch offset behind the photo */}
              <span
                aria-hidden
                className="hidden sm:block absolute inset-0 translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 rounded-t-full border border-[var(--brass)]/60"
              />
              <RevealImage
                src={image}
                alt={imageAlt}
                arch
                priority
                parallax={8}
                delay={0.6}
                className="aspect-[4/5] w-full shadow-[0_50px_90px_-50px_rgba(28,33,30,0.55)]"
                imgClassName="object-cover object-center"
                sizes="(max-width: 1024px) 90vw, 520px"
              />
            </div>
          </div>

          {children && (
            <>
              <DrawLine className="mt-14 md:mt-20" delay={0.9} dark={dark} />
              <Fade delay={1.15} className="mt-10">
                {children}
              </Fade>
            </>
          )}
        </div>
      ) : (
      <div className="max-w-[1440px] mx-auto">
        <motion.p
          className="s-label mb-8 md:mb-10 flex items-center gap-3"
          initial={reduce ? false : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: expo, delay: 0.35 }}
        >
          <span className="inline-block w-8 h-px bg-current" />
          {label}
        </motion.p>

        <div className={`grid gap-12 ${image ? 'lg:grid-cols-12 lg:gap-10 items-end' : ''}`}>
          <motion.div style={reduce ? undefined : { y: titleY }} className={image ? 'lg:col-span-8' : ''}>
            <SplitLines
              as="h1"
              immediate
              delay={0.45}
              lines={lines}
              className={`s-display ${image ? "text-[clamp(2.3rem,4.8vw,5rem)]" : "text-[clamp(2.4rem,5.8vw,6rem)]"} ${dark ? '!text-[var(--chalk)]' : ''}`}
              lineClassName={(i) => (i % 2 === 1 ? 'md:pl-[12%] italic' : '')}
            />
          </motion.div>

          {image && (
            <div className="lg:col-span-4 lg:justify-self-end w-full max-w-[360px]">
              <RevealImage
                src={image}
                alt={imageAlt}
                arch
                priority
                parallax={8}
                delay={0.6}
                className="aspect-[3/4] w-full"
                sizes="(max-width: 1024px) 80vw, 360px"
              />
            </div>
          )}
        </div>

        <DrawLine className="mt-14 md:mt-20" delay={0.9} dark={dark} />

        {(intro || children) && (
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            {intro && (
              <Fade delay={1.05} className="lg:col-span-6 lg:col-start-7">
                <div className={`s-lead ${dark ? '!text-white/70' : ''}`}>{intro}</div>
              </Fade>
            )}
            {children && (
              <Fade delay={1.15} className="lg:col-span-12">
                {children}
              </Fade>
            )}
          </div>
        )}
      </div>
      )}
    </section>
  )
}
