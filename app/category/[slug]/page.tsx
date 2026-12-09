import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Filter } from 'lucide-react'
import { PageHero } from '@/components/Motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { RevealSection, SharpPhotoFrame, StaggerContainer, StaggerItem } from '@/components/ScrollAnimation'

const categoryData: Record<string, { title: string; subtitle: string; description: string; projects: Array<{ title: string; meta: string; image: string; slug: string }> }> = {
  design: {
    title: 'Design',
    subtitle: 'Interior Architecture & Spatial Design',
    description: 'Explore our architectural design studies, spatial planning, and residential interior compositions crafted across India.',
    projects: [
      { title: 'The Courtyard Residence', meta: 'Hyderabad · Residential', image: '/images/courtyard-residence.png', slug: 'the-courtyard-residence' },
      { title: 'The Walnut Office', meta: 'Hyderabad · Commercial', image: '/images/walnut/walnut_1.jpg', slug: 'the-walnut-office' },
      { title: 'A House in Light', meta: 'Secunderabad · Residential', image: '/images/courtyard-residence.png', slug: 'a-house-in-light' },
    ],
  },
  decor: {
    title: 'Decor',
    subtitle: 'Tactile Materials & Custom Joinery',
    description: 'Curated materials, natural stone, warm timber, and custom joinery details designed for modern luxury living.',
    projects: [
      { title: 'The Stone Kitchen', meta: 'Vizag · Residential', image: '/images/kitchen-detail.png', slug: 'the-stone-kitchen' },
      { title: 'The Material Study', meta: 'Hyderabad · Custom interiors', image: '/images/kitchen-detail.png', slug: 'the-material-study' },
    ],
  },
  lifestyle: {
    title: 'Lifestyle',
    subtitle: 'Spaces Made to Belong',
    description: 'Residential architecture and interiors brought together around daily rhythms, light, and modern living.',
    projects: [
      { title: 'The Quiet Retreat', meta: 'Hyderabad · Residential', image: '/images/hero-interior.png', slug: 'the-quiet-retreat' },
      { title: 'The Courtyard Residence', meta: 'Hyderabad · Residential', image: '/images/courtyard-residence.png', slug: 'the-courtyard-residence' },
    ],
  },
  art: {
    title: 'Art',
    subtitle: 'Craftsmanship & Artistic Detail',
    description: 'Curated artworks, sculptural installations, and bespoke craft embedded into architectural spaces.',
    projects: [
      { title: 'The Material Study', meta: 'Hyderabad · Custom interiors', image: '/images/kitchen-detail.png', slug: 'the-material-study' },
      { title: 'The Walnut Office', meta: 'Hyderabad · Commercial', image: '/images/walnut/walnut_1.jpg', slug: 'the-walnut-office' },
    ],
  },
  wellness: {
    title: 'Wellness',
    subtitle: 'Quiet & Restorative Environments',
    description: 'Harmonious spatial proportions, natural ventilation, and daylight integration designed for personal wellbeing.',
    projects: [
      { title: 'The Quiet Retreat', meta: 'Hyderabad · Residential', image: '/images/hero-interior.png', slug: 'the-quiet-retreat' },
      { title: 'A House in Light', meta: 'Secunderabad · Residential', image: '/images/courtyard-residence.png', slug: 'a-house-in-light' },
    ],
  },
  architecture: {
    title: 'Architecture',
    subtitle: 'Structural Clarity & Form',
    description: 'Full-scale architectural design and build projects incorporating contemporary simplicity and climate responsiveness.',
    projects: [
      { title: 'The Courtyard Residence', meta: 'Hyderabad · Residential', image: '/images/courtyard-residence.png', slug: 'the-courtyard-residence' },
      { title: 'The Walnut Office', meta: 'Hyderabad · Commercial', image: '/images/walnut/walnut_1.jpg', slug: 'the-walnut-office' },
      { title: 'The Stone Kitchen', meta: 'Vizag · Residential', image: '/images/kitchen-detail.png', slug: 'the-stone-kitchen' },
    ],
  },
  interiors: {
    title: 'Interiors',
    subtitle: 'Turnkey Luxury Fit-Outs',
    description: 'Complete interior design and execution for high-end residential homes and boutique commercial workplaces.',
    projects: [
      { title: 'The Stone Kitchen', meta: 'Vizag · Residential', image: '/images/kitchen-detail.png', slug: 'the-stone-kitchen' },
      { title: 'The Quiet Retreat', meta: 'Hyderabad · Residential', image: '/images/hero-interior.png', slug: 'the-quiet-retreat' },
      { title: 'The Material Study', meta: 'Hyderabad · Custom interiors', image: '/images/kitchen-detail.png', slug: 'the-material-study' },
    ],
  },
}

export function generateStaticParams() {
  return Object.keys(categoryData).map((slug) => ({ slug }))
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const catKey = slug.toLowerCase()
  const data = categoryData[catKey] ?? categoryData['design']

  return (
    <main className="category-page min-h-screen bg-[#f3f0ea] text-[#1c211e] selection:bg-[#1c211e] selection:text-[#f3f0ea] flex flex-col justify-between">
      <Navbar />

      <PageHero
        label="Editorial category"
        lines={[data.title, '& space.']}
        intro={data.description}
      />

      {/* Category Projects Grid */}
      <section className="px-6 md:px-16 lg:px-24 py-24 w-full bg-[#f3f0ea]">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-12 flex items-center justify-between border-b border-[#e2ddd3] pb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#8a6531] font-bold">
              {data.projects.length} CURATED PROJECTS IN {data.title.toUpperCase()}
            </span>
            <div className="flex flex-wrap gap-2.5 font-mono text-xs uppercase tracking-widest font-normal">
              {Object.keys(categoryData).map((key) => {
                const isActive = key === catKey
                return (
                  <Link
                    key={key}
                    href={`/category/${key}`}
                    className={`px-3.5 py-1.5 rounded-full border transition-all duration-300 flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#1c211e] !text-white border-[#1c211e] shadow-md scale-[1.04] font-semibold'
                        : 'bg-white text-[#333333] border-[#e2ddd3] hover:border-[#c8a165] hover:text-[#c8a165] hover:scale-[1.02]'
                    }`}
                  >
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c8a165] animate-pulse" />
                    )}
                    <span className={isActive ? '!text-white font-semibold' : ''}>
                      {key.toUpperCase()}
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10" staggerDelay={0.12}>
            {data.projects.map((project, idx) => (
              <StaggerItem key={project.title}>
                <Link href={`/projects/${project.slug}`} className="group block">
                  <SharpPhotoFrame number={`0${idx + 1}`} badgeText={data.title} className="w-full aspect-[4/3]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 760px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-end p-5">
                      <span className="w-10 h-10 bg-white text-[#1c211e] rounded-full flex items-center justify-center shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                    </div>
                  </SharpPhotoFrame>

                  <div className="project-meta pt-4 mt-3 border-t border-[#e2ddd3] flex justify-between items-start gap-4">
                    <div>
                      <h3 className="font-serif text-2xl font-normal text-[#1c211e] group-hover:text-[#8a6531] transition-colors">
                        {project.title}
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-widest text-[#6b6459] mt-1 font-semibold">
                        {project.meta}
                      </p>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#ece8e0] py-24 px-6 md:px-16 border-t border-[#e2ddd3] w-full text-center">
        <div className="max-w-3xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-widest text-[#8a6531] font-bold mb-3">HAVE A PROJECT IN MIND?</p>
          <h2 className="font-serif font-normal text-[#1c211e] mb-8 text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
            Let&apos;s create something <i className="font-serif italic">lasting.</i>
          </h2>
          <Link
            href={`/contact?category=${encodeURIComponent(data.title)}`}
            className="s-btn s-btn-dark"
          >
            Start a project in {data.title} <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
