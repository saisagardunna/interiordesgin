'use client'

import React, { useRef, useState, useEffect } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useInView,
  Variants,
} from 'framer-motion'

// Classic luxury architectural ease curve (Awwwards / Atelier standard)
export const luxuryEase = [0.16, 1, 0.3, 1] as const
export const luxurySmooth = [0.22, 1, 0.36, 1] as const

interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  distance?: number
  duration?: number
  role?: string
}

export function RevealSection({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 18,
  duration = 0.75,
  role,
}: RevealProps) {
  const getInitialY = () => {
    if (direction === 'up') return distance
    if (direction === 'down') return -distance
    return 0
  }

  const getInitialX = () => {
    if (direction === 'left') return distance
    if (direction === 'right') return -distance
    return 0
  }

  return (
    <motion.div
      role={role}
      initial={{
        opacity: 0,
        y: getInitialY(),
        x: getInitialX(),
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        x: 0,
      }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{
        duration,
        delay,
        ease: luxuryEase,
      }}
      className={`transform-gpu ${className}`}
    >
      {children}
    </motion.div>
  )
}

interface StaggerContainerProps {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
  delay?: number
}

export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.09,
  delay = 0,
}: StaggerContainerProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-20px' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: luxuryEase,
      },
    },
  }

  return (
    <motion.div variants={itemVariants} className={`transform-gpu ${className}`}>
      {children}
    </motion.div>
  )
}

interface ParallaxImageProps {
  src: string
  alt: string
  className?: string
  aspectRatio?: string
  speed?: number
}

export function ParallaxImage({
  src,
  alt,
  className = '',
  speed = 4,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [`-${speed}%`, `${speed}%`])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.04, 1.01, 1.04])

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        className="w-full h-full object-cover will-change-transform transform-gpu"
      />
    </div>
  )
}

interface SharpPhotoFrameProps {
  children: React.ReactNode
  className?: string
  number?: string
  badgeText?: string
  onClick?: () => void
}

export function SharpPhotoFrame({
  children,
  className = '',
  number,
  badgeText,
}: SharpPhotoFrameProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.45, ease: luxuryEase }}
      className={`sharp-frame relative group cursor-pointer overflow-hidden border border-[#d8d0c3] bg-white text-[#1c211e] shadow-sm transition-all duration-500 hover:shadow-2xl ${className}`}
    >
      <div className="absolute inset-1.5 border border-black/10 z-10 pointer-events-none transition-colors duration-500 group-hover:border-[#8a6531]/40" />

      {number && (
        <span className="absolute top-4 left-4 z-20 font-mono text-[11px] font-semibold tracking-widest text-[#1c211e] px-2.5 py-1 bg-white/90 backdrop-blur-md border border-black/10 rounded-xs shadow-sm">
          {number}
        </span>
      )}

      {badgeText && (
        <span className="absolute top-4 right-4 z-20 text-[10px] font-mono tracking-wider text-[#8a6531] uppercase bg-white/90 backdrop-blur-md px-2.5 py-1 border border-[#8a6531]/30 rounded-xs font-bold shadow-xs">
          {badgeText}
        </span>
      )}

      <div className="w-full h-full relative overflow-hidden">{children}</div>
    </motion.div>
  )
}

/**
 * High-precision animated number counter for architectural credentials and heritage
 * e.g., 25+, 100+, 100%
 */
export function CountUpNumber({
  to,
  from = 0,
  duration = 2.0,
  prefix = '',
  suffix = '',
  className = '',
}: {
  to: number
  from?: number
  duration?: number
  prefix?: string
  suffix?: string
  className?: string
}) {
  const [value, setValue] = useState(from)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-30px' })

  useEffect(() => {
    if (!isInView) return

    let startTime: number | null = null
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)

      // easeOutExpo for ultra-smooth deceleration
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      const current = Math.floor(from + (to - from) * ease)
      setValue(current)

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        setValue(to)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [isInView, from, to, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  )
}

/**
 * 3D Interactive Perspective Tilt Card with Specular Glare Reflection
 * Replicates high-end tactile architectural materials (marble, brass, polished lacquer)
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 7,
  glare = true,
}: {
  children: React.ReactNode
  className?: string
  maxTilt?: number
  glare?: boolean
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  // Spring physics for smooth tilt and return
  const springConfig = { damping: 24, stiffness: 260 }
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [maxTilt, -maxTilt]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-maxTilt, maxTilt]), springConfig)

  const [isHovered, setIsHovered] = useState(false)
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    mouseX.set(x)
    mouseY.set(y)
    setGlarePos({ x: x * 100, y: y * 100 })
  }

  const handleMouseEnter = () => setIsHovered(true)
  const handleMouseLeave = () => {
    setIsHovered(false)
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1100 }}
      className={`relative ${className}`}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full relative"
      >
        {children}

        {/* Dynamic Specular Glare / Reflection */}
        {glare && (
          <div
            className="absolute inset-0 pointer-events-none rounded-[inherit] transition-opacity duration-500 z-30"
            style={{
              opacity: isHovered ? 0.22 : 0,
              background: `radial-gradient(circle 320px at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 80%)`,
              mixBlendMode: 'overlay',
            }}
          />
        )}
      </motion.div>
    </div>
  )
}

/**
 * Subtle Magnetic Pull Effect for Buttons, Pills, and Badges
 */
export function MagneticElement({
  children,
  className = '',
  pullStrength = 0.25,
}: {
  children: React.ReactNode
  className?: string
  pullStrength?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { damping: 18, stiffness: 220 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const distanceX = (e.clientX - centerX) * pullStrength
    const distanceY = (e.clientY - centerY) * pullStrength
    x.set(distanceX)
    y.set(distanceY)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}

/**
 * Editorial Curtain Reveal with Architectural Clip-Path Wipe
 */
export function CurtainReveal({
  children,
  className = '',
  delay = 0,
  direction = 'vertical',
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'vertical' | 'horizontal'
}) {
  const initialClip =
    direction === 'vertical'
      ? 'inset(100% 0% 0% 0%)'
      : 'inset(0% 100% 0% 0%)'

  return (
    <motion.div
      initial={{ clipPath: initialClip, opacity: 0.9 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{
        duration: 0.95,
        delay,
        ease: luxuryEase,
      }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  )
}

/**
 * Staggered Split Word Reveal for Architectural Headings
 */
export function TextRevealWords({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
}: {
  text: string
  className?: string
  wordClassName?: string
  delay?: number
}) {
  const words = text.split(' ')

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.045,
        delayChildren: delay,
      },
    },
  }

  const wordVariants: Variants = {
    hidden: { y: '100%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: luxuryEase,
      },
    },
  }

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-20px' }}
      className={`inline-block ${className}`}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-top mr-[0.25em]">
          <motion.span variants={wordVariants} className={`inline-block ${wordClassName}`}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}
