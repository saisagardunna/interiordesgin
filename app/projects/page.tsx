'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { PageHero } from '@/components/Motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { RevealSection } from '@/components/ScrollAnimation'
import ImageLightboxModal, { LightboxItem } from '@/components/ImageLightboxModal'
import { projectsData } from '@/lib/projectsData'

const categories = ['All', 'Residential', 'Commercial', 'Kitchens & Wardrobes', 'Lighting']
const luxuryEase = [0.22, 1, 0.36, 1] as const

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [activeGalleryItems, setActiveGalleryItems] = useState<LightboxItem[]>([])
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const allProjectsList = Object.values(projectsData)

  const filteredProjects = activeCategory === 'All'
    ? allProjectsList
    : allProjectsList.filter((p) => p.category.toLowerCase().includes(activeCategory.toLowerCase()))

  const openProjectUniqueGallery = (projectSlug: string) => {
    const proj = projectsData[projectSlug]
    if (proj && proj.gallery.length > 0) {
      setActiveGalleryItems(proj.gallery)
      setLightboxIndex(0)
      setIsLightboxOpen(true)
    }
  }

  return (
    <main className="min-h-screen w-full bg-[#f3f0ea] text-[#1c211e] selection:bg-[#1c211e] selection:text-[#f3f0ea] flex flex-col justify-between overflow-x-hidden">
      <Navbar />

      <PageHero
        label="SAID project archive"
        lines={['Architectural', 'projects.']}
        image="/images/walnut/walnut_2.jpg"
      />
      <div className="pb-20">
        <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-12 sm:mb-16">
          {/* Minimalist Centered Filter Tabs */}
          <RevealSection delay={0.3}>
            <div className="flex flex-wrap items-center gap-6 sm:gap-10 pt-2 border-b border-[#e2ddd3] pb-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-sans text-sm sm:text-[15px] transition-colors duration-300 relative py-1 font-medium ${
                    activeCategory === cat
                      ? 'text-[#8a6531] font-bold'
                      : 'text-[#615c54] hover:text-[#1c211e]'
                  }`}
                >
                  {cat}
                  {activeCategory === cat && (
                    <motion.div
                      layoutId="projectsActiveUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8a6531]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </RevealSection>
        </section>

        {/* Clean 3-Column Portrait Grid */}
        <section className="px-6 md:px-12 max-w-[1440px] mx-auto w-full">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 sm:gap-y-16 w-full"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                return (
                  <motion.article
                    layout
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.45, delay: index * 0.06, ease: luxuryEase }}
                    className="group flex flex-col items-center w-full"
                    key={project.slug}
                  >
                    <div
                      onClick={() => openProjectUniqueGallery(project.slug)}
                      className="block w-full overflow-hidden rounded-xs relative aspect-[4/5] bg-[#f3f0ea] shadow-xs hover:shadow-xl transition-shadow duration-500 cursor-pointer"
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        priority={index < 3}
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="px-3.5 py-2 bg-black/60 backdrop-blur-md border border-white/20 text-white rounded-full font-sans text-xs flex items-center gap-1.5 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          <Maximize2 className="w-3.5 h-3.5 text-[#c8a165]" /> View Gallery ({project.gallery.length})
                        </span>
                      </div>
                    </div>

                    {/* Centered Minimalist Typography */}
                    <div className="mt-4 text-center space-y-1">
                      <Link href={`/projects/${project.slug}`} className="group/title">
                        <h3 className="font-serif text-lg sm:text-xl font-normal text-[#1c211e] group-hover/title:text-[#8a6531] transition-colors leading-snug">
                          {project.title} <span className="font-sans text-xs text-[#8a6531] mx-1">|</span> <span className="font-sans text-xs uppercase tracking-widest text-[#4b4741] font-bold">{project.category}</span>
                        </h3>
                      </Link>
                      <p className="font-sans text-xs text-[#615c54] tracking-wide">
                        {project.location}
                      </p>
                    </div>
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </section>
      </div>

      {/* Fullscreen Unique Gallery Lightbox Modal */}
      <ImageLightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        images={activeGalleryItems}
        currentIndex={lightboxIndex}
        onNavigate={(newIndex) => setLightboxIndex(newIndex)}
      />

      <Footer />
    </main>
  )
}
