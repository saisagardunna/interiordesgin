'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Move,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { ProjectData } from '@/lib/projectsData'

interface ProjectFullscreenGalleryProps {
  project: ProjectData
  initialIndex?: number
}

const luxuryEase = [0.22, 1, 0.36, 1] as const

export default function ProjectFullscreenGallery({
  project,
  initialIndex = 0,
}: ProjectFullscreenGalleryProps) {
  const router = useRouter()
  const gallery = project.gallery || []

  const [currentIndex, setCurrentIndex] = useState(
    Math.min(Math.max(initialIndex, 0), Math.max(gallery.length - 1, 0))
  )
  const [zoomScale, setZoomScale] = useState(1)
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  // Magnifier Loupe Lens State
  const [isMagnifierActive, setIsMagnifierActive] = useState(false)
  const [magnifierCoords, setMagnifierCoords] = useState({
    x: 0,
    y: 0,
    bgX: 0,
    bgY: 0,
    width: 0,
    height: 0,
  })
  const magnifierSize = 180 // Diameter of circular lens in px
  const magnifierZoomLevel = 2.85 // Magnification level inside the lens

  const imageContainerRef = useRef<HTMLDivElement>(null)
  const thumbnailsRef = useRef<HTMLDivElement>(null)
  const currentPhoto = gallery[currentIndex] || {
    src: project.image,
    title: project.title,
    desc: project.intro,
  }

  // Reset zoom & pan
  const resetZoom = useCallback(() => {
    setZoomScale(1)
    setPanOffset({ x: 0, y: 0 })
    setIsDragging(false)
    setIsMagnifierActive(false)
  }, [])

  // Navigation handlers
  const handlePrev = useCallback(() => {
    if (gallery.length <= 1) return
    resetZoom()
    setCurrentIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
  }, [gallery.length, resetZoom])

  const handleNext = useCallback(() => {
    if (gallery.length <= 1) return
    resetZoom()
    setCurrentIndex((prev) => (prev + 1) % gallery.length)
  }, [gallery.length, resetZoom])

  // Zoom controls
  const handleZoomIn = () => {
    setIsMagnifierActive(false)
    setZoomScale((prev) => Math.min(Number((prev + 0.5).toFixed(1)), 3.5))
  }

  const handleZoomOut = () => {
    setZoomScale((prev) => {
      const next = Math.max(Number((prev - 0.5).toFixed(1)), 1)
      if (next === 1) setPanOffset({ x: 0, y: 0 })
      return next
    })
  }

  // Magnifier position calculation on mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging && zoomScale > 1) {
      setPanOffset({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
      return
    }

    if (zoomScale > 1) {
      setIsMagnifierActive(false)
      return
    }

    const el = imageContainerRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const width = rect.width
    const height = rect.height

    let x = e.clientX - rect.left
    let y = e.clientY - rect.top

    x = Math.max(0, Math.min(x, width))
    y = Math.max(0, Math.min(y, height))

    const bgX = -(x * magnifierZoomLevel - magnifierSize / 2)
    const bgY = -(y * magnifierZoomLevel - magnifierSize / 2)

    setMagnifierCoords({ x, y, bgX, bgY, width, height })
    setIsMagnifierActive(true)
  }

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (zoomScale === 1) {
      handleMouseMove(e)
    }
  }

  const handleMouseLeave = () => {
    setIsMagnifierActive(false)
    setIsDragging(false)
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomScale > 1) {
      setIsDragging(true)
      setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // Click image to toggle full 2x zoom
  const handleImageClick = (e: React.MouseEvent) => {
    if (isDragging) return
    if (zoomScale > 1) {
      resetZoom()
    } else {
      setIsMagnifierActive(false)
      setZoomScale(2)
      setPanOffset({ x: 0, y: 0 })
    }
  }

  // Wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    if (e.deltaY < 0) {
      setIsMagnifierActive(false)
      setZoomScale((prev) => Math.min(Number((prev + 0.25).toFixed(2)), 3.5))
    } else {
      setZoomScale((prev) => {
        const next = Math.max(Number((prev - 0.25).toFixed(2)), 1)
        if (next === 1) setPanOffset({ x: 0, y: 0 })
        return next
      })
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        router.push(`/projects/${project.slug}`)
      } else if (e.key === 'ArrowLeft') {
        handlePrev()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn()
      } else if (e.key === '-') {
        handleZoomOut()
      } else if (e.key === '0') {
        resetZoom()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handlePrev, handleNext, resetZoom, router])

  // Scroll active thumbnail into view
  useEffect(() => {
    if (!thumbnailsRef.current) return
    const activeThumb = thumbnailsRef.current.children[currentIndex] as HTMLElement
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
  }, [currentIndex])

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between text-white selection:bg-[#1c211e] selection:text-[#f3f0ea] overflow-hidden select-none"
      style={{
        background: 'radial-gradient(circle at 50% 40%, #1c1b18 0%, #0d0d0c 55%, #1c211e 100%)',
      }}
    >
      {/* Subtle architectural vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none z-10" />

      {/* TOP HEADER CONTROLS (Classic, minimal, bespoke) */}
      <header className="relative w-full px-5 sm:px-8 py-5 flex items-center justify-between z-40 shrink-0">
        {/* Top-Left: Clean Monospace Counter Capsule with Breathing Accent Dot */}
        <div className="flex items-center gap-2 bg-[#1c211e]/80 backdrop-blur-xl border border-white/15 px-3.5 py-1.5 rounded-full shadow-xl">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c8a165] animate-pulse" />
          <span className="font-mono text-xs font-bold text-[#c8a165] tracking-widest">
            {String(currentIndex + 1).padStart(2, '0')}
          </span>
          <span className="font-mono text-xs text-white/30">/</span>
          <span className="font-mono text-xs text-white/70 tracking-widest">
            {String(gallery.length).padStart(2, '0')}
          </span>
        </div>

        {/* Top-Center: Minimalist Frosted Capsule: (-) 100% (+) */}
        <div className="flex items-center gap-1.5 sm:gap-2 bg-[#1c211e]/85 backdrop-blur-xl px-4 py-1.5 rounded-full border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <button
            onClick={handleZoomOut}
            disabled={zoomScale <= 1}
            aria-label="Zoom Out"
            title="Zoom Out (-)"
            className="p-1 text-white/70 hover:text-white hover:scale-110 disabled:opacity-25 transition-all cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono text-[#c8a165] font-bold px-2 min-w-[44px] text-center tracking-wider">
            {Math.round(zoomScale * 100)}%
          </span>

          <button
            onClick={handleZoomIn}
            aria-label="Zoom In"
            title="Zoom In (+)"
            className="p-1 text-white/70 hover:text-white hover:scale-110 transition-all cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {zoomScale > 1 && (
            <button
              onClick={resetZoom}
              aria-label="Reset Zoom"
              title="Reset to 100% (0)"
              className="p-1 text-[#c8a165] hover:text-white hover:scale-110 transition-all cursor-pointer ml-0.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Top-Right: Clean Circular Glass Close Button (X) back to Portfolio */}
        <Link
          href={`/projects/${project.slug}`}
          aria-label="Close and return to the project"
          title="Back to the project (Esc)"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/20 bg-[#1c211e]/80 hover:bg-[#c8a165] hover:border-[#c8a165] text-white flex items-center justify-center transition-all duration-300 shadow-xl cursor-pointer group hover:scale-105"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-90 transition-transform duration-300" />
        </Link>
      </header>

      {/* FLOATING LEFT ARROW BUTTON (Tactile, museum-quality glass button) */}
      {gallery.length > 1 && (
        <button
          onClick={handlePrev}
          aria-label="Previous photo"
          title="Previous photo (Left Arrow key)"
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/20 hover:border-[#c8a165] bg-[#1c211e]/75 hover:bg-[#1c211e]/95 text-white/80 hover:text-white backdrop-blur-xl flex items-center justify-center transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_25px_rgba(184,151,104,0.35)] hover:scale-105 active:scale-95 cursor-pointer group"
        >
          <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 -translate-x-0.5 group-hover:-translate-x-1 transition-transform duration-300 text-white" />
        </button>
      )}

      {/* FLOATING RIGHT ARROW BUTTON (Tactile, museum-quality glass button) */}
      {gallery.length > 1 && (
        <button
          onClick={handleNext}
          aria-label="Next photo"
          title="Next photo (Right Arrow key)"
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/20 hover:border-[#c8a165] bg-[#1c211e]/75 hover:bg-[#1c211e]/95 text-white/80 hover:text-white backdrop-blur-xl flex items-center justify-center transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_25px_rgba(184,151,104,0.35)] hover:scale-105 active:scale-95 cursor-pointer group"
        >
          <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 translate-x-0.5 group-hover:translate-x-1 transition-transform duration-300 text-white" />
        </button>
      )}

      {/* MAIN CENTER IMAGE WITH BESPOKE FRAMER-MOTION SMOOTH TRANSITION */}
      <div
        className="relative flex-1 w-full flex items-center justify-center p-3 sm:p-5 z-20 overflow-hidden"
        onWheel={handleWheel}
      >
        <div
          ref={imageContainerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onClick={handleImageClick}
          className={`relative max-w-full max-h-[60vh] sm:max-h-[66vh] md:max-h-[70vh] flex items-center justify-center ${
            zoomScale > 1
              ? isDragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
              : 'cursor-crosshair'
          }`}
        >
          {/* Main Photo with High-End Fade Transition */}
          <AnimatePresence mode="wait">
            <motion.img
              key={currentPhoto.src}
              src={currentPhoto.src}
              alt={currentPhoto.title || project.title}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{
                opacity: 1,
                scale: zoomScale,
                x: panOffset.x,
                y: panOffset.y,
              }}
              exit={{ opacity: 0, scale: 1.01 }}
              transition={{
                opacity: { duration: 0.35, ease: luxuryEase },
                scale: { duration: isDragging ? 0 : 0.25 },
                x: { duration: isDragging ? 0 : 0.25 },
                y: { duration: isDragging ? 0 : 0.25 },
              }}
              className="max-h-[58vh] sm:max-h-[65vh] md:max-h-[68vh] max-w-[88vw] sm:max-w-[80vw] w-auto h-auto object-contain rounded-[2px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] border border-white/10 pointer-events-none"
              draggable={false}
            />
          </AnimatePresence>

          {/* INTERACTIVE PRECISION OPTICAL MAGNIFIER LOUPE LENS */}
          {isMagnifierActive && zoomScale === 1 && magnifierCoords.width > 0 && (
            <div
              style={{
                left: `${magnifierCoords.x}px`,
                top: `${magnifierCoords.y}px`,
                width: `${magnifierSize}px`,
                height: `${magnifierSize}px`,
                transform: 'translate(-50%, -50%)',
                backgroundImage: `url(${currentPhoto.src})`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: `${magnifierCoords.width * magnifierZoomLevel}px ${
                  magnifierCoords.height * magnifierZoomLevel
                }px`,
                backgroundPosition: `${magnifierCoords.bgX}px ${magnifierCoords.bgY}px`,
              }}
              className="pointer-events-none absolute z-30 rounded-full border-[2.5px] border-white ring-1 ring-[#c8a165]/80 shadow-[0_15px_45px_rgba(0,0,0,0.75),0_0_0_1px_rgba(0,0,0,0.3)] animate-in fade-in zoom-in-95 duration-120"
            >
              {/* Optical Lens Glare Reflection & Soft Vignette */}
              <div className="absolute inset-0 rounded-full shadow-[inset_0_0_25px_rgba(0,0,0,0.45)]" />
              <div className="absolute top-2 left-4 w-12 h-6 rounded-full bg-white/20 blur-[1px] rotate-[-28deg]" />

              {/* Minimalist Center Hairline Focus Dot */}
              <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8a165] shadow-xs" />
            </div>
          )}

          {/* Pan Hint Pill when Zoomed In */}
          {zoomScale > 1 && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md text-white text-[11px] font-sans px-3.5 py-1 rounded-full border border-white/20 pointer-events-none flex items-center gap-1.5 shadow-2xl">
              <Move className="w-3.5 h-3.5 text-[#c8a165]" /> Drag to explore · Click image to reset
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM SECTION: EDITORIAL CAPTION & THUMBNAIL FILMSTRIP */}
      <footer className="relative w-full pb-5 sm:pb-7 px-4 z-40 flex flex-col items-center gap-3.5 shrink-0">
        {/* Caption text with guaranteed high-contrast pure white typography */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPhoto.src}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="max-w-3xl text-center space-y-1 px-4"
          >
            <div
              style={{ color: '#ffffff' }}
              className="font-serif text-base sm:text-lg md:text-xl font-normal tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
            >
              {currentPhoto.title || `${String(currentIndex + 1).padStart(2, '0')} / ${project.title}`}
            </div>
            {currentPhoto.desc && (
              <div
                style={{ color: '#d6d0c4' }}
                className="font-sans text-xs sm:text-[13px] max-w-xl mx-auto leading-relaxed drop-shadow-[0_1px_5px_rgba(0,0,0,0.8)]"
              >
                {currentPhoto.desc}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Minimalist Frosted Thumbnail Strip */}
        {gallery.length > 1 && (
          <div
            ref={thumbnailsRef}
            className="flex items-center gap-2 max-w-[94vw] sm:max-w-[85vw] md:max-w-3xl overflow-x-auto px-4 py-2 scrollbar-none rounded-full bg-[#1c211e]/85 backdrop-blur-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
          >
            {gallery.map((photo, idx) => {
              const isActive = currentIndex === idx
              return (
                <button
                  key={`${photo.src}-${idx}`}
                  onClick={() => {
                    resetZoom()
                    setCurrentIndex(idx)
                  }}
                  aria-label={`Jump to photo ${idx + 1}`}
                  className={`relative shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-[2px] overflow-hidden border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-[#c8a165] scale-110 opacity-100 ring-2 ring-[#c8a165] shadow-[0_0_12px_rgba(184,151,104,0.5)]'
                      : 'border-white/15 opacity-40 hover:opacity-100 hover:border-white/50 hover:scale-105'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title || `Thumbnail ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              )
            })}
          </div>
        )}
      </footer>
    </div>
  )
}
