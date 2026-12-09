'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const expo = [0.16, 1, 0.3, 1] as const

type ImageBreakProps = {
  src: string
  alt?: string
  label?: string
  /** Words wrapped in *asterisks* are set in brass italic */
  title: string
  caption?: string
  cta?: { label: string; href: string }
  align?: 'left' | 'center'
  height?: 'md' | 'lg'
}

/**
 * Full-bleed photographic pause between sections: the picture drifts on scroll,
 * a curtain lifts on entry and the headline rises word by word.
 */
export default function ImageBreak({
  src,
  alt = '',
  label,
  title,
  caption,
  cta,
  align = 'left',
  height = 'lg',
}: ImageBreakProps) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.08, 1.18])

  const words = title.split(' ')
  const centered = align === 'center'

  return (
    <section
      ref={ref}
      data-no-ar
      className={`s-dark relative w-full overflow-hidden bg-[var(--kadappa)] text-[var(--chalk)] ${
        height === 'lg' ? 'h-[78svh] min-h-[520px]' : 'h-[60svh] min-h-[420px]'
      }`}
    >
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { clipPath: 'inset(12% 6% 12% 6%)' }}
        animate={inView ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.div className="absolute inset-[-14%_0]" style={reduce ? undefined : { y, scale }}>
          <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1411]/92 via-[#0f1411]/45 to-[#0f1411]/15" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,20,17,.55)_0%,rgba(15,20,17,0)_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(201,162,107,0.22),transparent_55%)]" />
      </motion.div>

      <div
        className={`relative z-10 h-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pb-14 md:pb-20 flex flex-col justify-end ${
          centered ? 'items-center text-center' : ''
        }`}
      >
        {label && (
          <motion.p
            className="s-label hero-label mb-6 flex items-center gap-3 !text-[#e0c08a]"
            initial={reduce ? false : { opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 1, ease: expo, delay: 0.6 }}
          >
            <span className="inline-block w-10 h-px bg-current" />
            {label}
          </motion.p>
        )}
        <h2 className="font-serif font-normal text-[clamp(2.1rem,4.8vw,4.8rem)] leading-[0.98] tracking-[-0.035em] !text-[#fbf8f2] hero-shadow max-w-5xl">
          {words.map((w, i) => {
            const accent = w.startsWith('*') && w.endsWith('*')
            const text = accent ? w.slice(1, -1) : w
            return (
              <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]">
                <motion.span
                  className={`inline-block ${accent ? 'italic s-foil' : ''}`}
                  initial={reduce ? false : { y: '110%', rotate: 4, filter: 'blur(6px)' }}
                  animate={inView ? { y: '0%', rotate: 0, filter: 'blur(0px)' } : undefined}
                  transition={{ duration: 1.1, ease: expo, delay: 0.7 + i * 0.06 }}
                >
                  {text}
                  {i < words.length - 1 ? ' ' : ''}
                </motion.span>
              </span>
            )
          })}
        </h2>
        {(caption || cta) && (
          <motion.div
            className={`mt-8 flex flex-col md:flex-row gap-6 md:items-end ${centered ? 'items-center' : 'md:justify-between'} w-full`}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, ease: expo, delay: 1.1 }}
          >
            {caption && <p className="max-w-md text-[15px] leading-relaxed text-white/75">{caption}</p>}
            {cta && (
              <Link href={cta.href} className="s-btn s-btn-light shrink-0">
                {cta.label}
                <ArrowUpRight />
              </Link>
            )}
          </motion.div>
        )}
      </div>
    </section>
  )
}
