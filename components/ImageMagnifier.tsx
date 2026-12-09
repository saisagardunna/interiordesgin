'use client'

import React, { useState, useRef } from 'react'

interface ImageMagnifierProps {
  src: string
  alt: string
  className?: string
  imageClassName?: string
  magnifierSize?: number // Diameter of the circular lens in px
  zoomLevel?: number // Magnification factor (e.g. 2.5x)
  onClick?: () => void
  children?: React.ReactNode
}

export default function ImageMagnifier({
  src,
  alt,
  className = '',
  imageClassName = '',
  magnifierSize = 150,
  zoomLevel = 2.5,
  onClick,
  children,
}: ImageMagnifierProps) {
  const [isActive, setIsActive] = useState(false)
  const [coords, setCoords] = useState({ x: 0, y: 0, bgX: 0, bgY: 0, width: 0, height: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    updatePosition(e)
    setIsActive(true)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updatePosition(e)
  }

  const handleMouseLeave = () => {
    setIsActive(false)
  }

  const updatePosition = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const width = rect.width
    const height = rect.height

    // Calculate relative cursor position within image
    let x = e.clientX - rect.left
    let y = e.clientY - rect.top

    // Keep within bounds
    x = Math.max(0, Math.min(x, width))
    y = Math.max(0, Math.min(y, height))

    // Calculate background position to center the magnified spot inside the circular lens
    const bgX = -(x * zoomLevel - magnifierSize / 2)
    const bgY = -(y * zoomLevel - magnifierSize / 2)

    setCoords({ x, y, bgX, bgY, width, height })
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative overflow-hidden cursor-crosshair select-none ${className}`}
    >
      {/* Base Image */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover pointer-events-none ${imageClassName}`}
      />

      {/* Circular Magnifying Glass Lens (Loupe) */}
      {isActive && coords.width > 0 && (
        <div
          style={{
            left: `${coords.x}px`,
            top: `${coords.y}px`,
            width: `${magnifierSize}px`,
            height: `${magnifierSize}px`,
            transform: 'translate(-50%, -50%)',
            backgroundImage: `url(${src})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${coords.width * zoomLevel}px ${coords.height * zoomLevel}px`,
            backgroundPosition: `${coords.bgX}px ${coords.bgY}px`,
          }}
          className="pointer-events-none absolute z-30 rounded-full border-[3px] border-white shadow-[0_10px_35px_rgba(0,0,0,0.5),0_0_0_1.5px_rgba(184,151,104,0.8)] animate-in fade-in zoom-in-90 duration-150"
        >
          {/* Subtle Lens Glare & Inner Shadow */}
          <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.35)]" />
          <div className="absolute top-1.5 left-3 w-8 h-4 rounded-full bg-white/20 blur-[1px] rotate-[-25deg]" />
          
          {/* Lens Center Crosshair Dot */}
          <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8a165]/80 shadow-xs" />
        </div>
      )}

      {/* Any overlays/badges passed as children */}
      {children}
    </div>
  )
}
