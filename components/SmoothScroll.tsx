'use client'

import { useEffect, useState, ReactNode } from 'react'
import { motion } from 'framer-motion'
import Lenis from 'lenis'
import { ArrowUp } from 'lucide-react'

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [showTopBtn, setShowTopBtn] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.8,
    })

    let rafId = 0
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)
    ;(window as unknown as { __lenis?: Lenis }).__lenis = lenis

    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true)
      } else {
        setShowTopBtn(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      rafId = 0
      window.removeEventListener('scroll', handleScroll)
      lenis.destroy()
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {children}

      {/* Scroll To Top Button */}
      {showTopBtn && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 left-6 z-40 w-12 h-12 bg-[var(--kadappa)] hover:bg-[var(--brass-deep)] text-[var(--chalk)] rounded-full shadow-[0_10px_30px_-10px_rgba(28,33,30,.5)] flex items-center justify-center transition-colors duration-500 group cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-200" />
        </motion.button>
      )}
    </>
  )
}
