'use client'

import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function LuxuryCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(true)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Snappy physics for center dot
  const dotSpring = { damping: 35, stiffness: 500 }
  const dotX = useSpring(mouseX, dotSpring)
  const dotY = useSpring(mouseY, dotSpring)

  // Fluid luxury lag physics for outer ring
  const ringSpring = { damping: 22, stiffness: 190 }
  const ringX = useSpring(mouseX, ringSpring)
  const ringY = useSpring(mouseY, ringSpring)

  useEffect(() => {
    // Detect touch-only screen
    if (typeof window !== 'undefined') {
      const hasFinePointer = window.matchMedia('(pointer: fine)').matches
      if (!hasFinePointer) {
        setIsTouchDevice(true)
        return
      }
      setIsTouchDevice(false)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      const isInteractive = Boolean(
        target.closest(
          'a, button, [role="button"], input, textarea, select, .cursor-pointer, [data-interactive="true"]'
        )
      )
      setIsHovered(isInteractive)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseover', handleMouseOver, { passive: true })
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [mouseX, mouseY, isVisible])

  if (isTouchDevice) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999] overflow-hidden select-none">
      {/* Outer Luxury Architectural Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 1.9 : isClicking ? 0.75 : 1,
          opacity: isVisible ? (isHovered ? 0.9 : 0.6) : 0,
          borderColor: isHovered ? '#c8a165' : '#8a6531',
          backgroundColor: isHovered ? 'rgba(184, 151, 104, 0.08)' : 'rgba(143, 101, 48, 0)',
        }}
        transition={{
          scale: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.2 },
          backgroundColor: { duration: 0.2 },
        }}
        className="w-9 h-9 rounded-full border border-[#8a6531]/50 backdrop-blur-[0.5px] will-change-transform shadow-[0_0_12px_rgba(184,151,104,0.15)]"
      />

      {/* Inner Precision Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 0.5 : isClicking ? 1.4 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          scale: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.15 },
        }}
        className="w-1.5 h-1.5 rounded-full bg-[#8a6531] shadow-[0_0_6px_rgba(143,101,48,0.7)] will-change-transform"
      />
    </div>
  )
}
