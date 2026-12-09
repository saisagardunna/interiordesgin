'use client'

import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import ImageLightboxModal, { LightboxItem } from './ImageLightboxModal'
import ImageMagnifier from './ImageMagnifier'

export interface GalleryGridItem {
  src: string
  title: string
  desc: string
  colSpan?: string
}

interface ProjectGalleryGridProps {
  items: GalleryGridItem[]
}

function GalleryCard({
  item,
  index,
  total,
  onOpen,
}: {
  item: GalleryGridItem
  index: number
  total: number
  onOpen: () => void
}) {
  return (
    <div
      className={`${item.colSpan || 'col-span-12 lg:col-span-6'} flex flex-col gap-4 group cursor-pointer`}
    >
      {/* Interactive Loupe Image Magnifier on Mouseover */}
      <ImageMagnifier
        src={item.src}
        alt={item.title}
        magnifierSize={165}
        zoomLevel={2.6}
        onClick={onOpen}
        className="w-full rounded-xs border border-[#e0d9cc] hover:border-[#8a6531] bg-[#ece8e0] shadow-sm hover:shadow-xl transition-all duration-300"
        imageClassName="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
      >
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 pointer-events-none">
          <span className="px-3.5 py-1.5 bg-black/70 backdrop-blur-md border border-white/20 text-white rounded-full font-sans text-[11px] flex items-center gap-1.5 shadow-lg">
            <Maximize2 className="w-3.5 h-3.5 text-[#c8a165]" /> Hover to magnify · Click to expand ({index + 1}/{total})
          </span>
        </div>
      </ImageMagnifier>

      <div className="flex flex-col gap-1 px-1">
        <h3 className="font-serif text-base md:text-lg font-medium text-[#1c211e] group-hover:text-[#8a6531] transition-colors">
          {item.title}
        </h3>
        <p className="font-sans text-xs text-[#6e685e] leading-relaxed">
          {item.desc}
        </p>
      </div>
    </div>
  )
}

export default function ProjectGalleryGrid({ items }: ProjectGalleryGridProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const lightboxItems: LightboxItem[] = items.map((item) => ({
    src: item.src,
    title: item.title,
    desc: item.desc,
  }))

  const handleOpen = (index: number) => {
    setCurrentIndex(index)
    setIsOpen(true)
  }

  return (
    <>
      <div className="grid grid-cols-12 gap-8 md:gap-12">
        {items.map((item, index) => (
          <GalleryCard
            key={item.src}
            item={item}
            index={index}
            total={items.length}
            onOpen={() => handleOpen(index)}
          />
        ))}
      </div>

      <ImageLightboxModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        images={lightboxItems}
        currentIndex={currentIndex}
        onNavigate={(newIndex) => setCurrentIndex(newIndex)}
      />
    </>
  )
}
