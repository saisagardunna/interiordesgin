'use client'

import { useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Expand } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { SplitLines, RevealImage, Fade, expo } from '@/components/Motion'
import type { ProjectData } from '@/lib/projectsData'

const cleanCaption = (t: string) =>
  t.replace(/\s*\(\d+\/\d+\)\s*$/, '').replace(/\s*\(Photo \d+\/\d+\)\s*$/, '').trim()

/**
 * Bento rhythm for the gallery: every ninth photo is a large 2x2 tile (alternating sides),
 * the rest are single cells of a fixed row height, so crops stay consistent (object-cover).
 * The last photo stretches to close its row, so the grid never ends with a hole.
 */
function tileClass(i: number, n: number) {
  const isBig = (k: number) => k % 9 === 0 && k + 4 < n
  const big = isBig(i)
  if (big) return `col-span-2 row-span-2 ${(i / 9) % 2 === 1 ? 'md:col-start-3' : ''}`
  if (i !== n - 1) return 'col-span-1 row-span-1'
  const bigs = Array.from({ length: n }, (_, k) => k).filter(isBig).length
  const cells = n + 3 * bigs
  const fillMobile = cells % 2 === 0 ? 1 : 2
  const fillDesktop = 1 + ((4 - (cells % 4)) % 4)
  const mobile = fillMobile === 2 ? 'col-span-2' : 'col-span-1'
  const desktop = ['', 'md:col-span-1', 'md:col-span-2', 'md:col-span-3', 'md:col-span-4'][fillDesktop]
  return `${mobile} ${desktop} row-span-1`
}

const pad = (n: number) => String(n).padStart(2, '0')

function Hero({ project }: { project: ProjectData }) {
  const facts: [string, string][] = [
    ['Type', project.category],
    ['Location', project.location],
    ['Photographs', String(project.gallery.length)],
    ['Delivered by', 'SAID studio'],
  ]

  return (
    <section className="relative px-6 md:px-12 lg:px-16 pt-32 md:pt-40 pb-20 md:pb-28">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6 xl:col-span-6 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: expo }}
            className="flex items-center gap-6 mb-8 text-sm"
          >
            <Link href="/portfolio" className="s-link text-[var(--muted)] hover:text-[var(--kadappa)]">
              <ArrowLeft className="w-4 h-4" /> All projects
            </Link>
            <span className="h-4 w-px bg-[#e2ddd3]" />
            <span className="s-label">
              Project {project.number} · {project.category}
            </span>
          </motion.div>

          <SplitLines
            as="h1"
            immediate
            delay={0.35}
            className="font-serif font-normal text-[clamp(2.4rem,4.4vw,4.6rem)] leading-[1] tracking-[-0.035em] text-[var(--kadappa)] max-w-[18ch]"
            lines={[project.title]}
          />

          <Fade className="mt-7">
            <p className="s-lead max-w-xl">{project.intro}</p>
          </Fade>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-10 grid grid-cols-2 border-t border-[#e2ddd3]"
          >
            {facts.map(([k, v], i) => (
              <div
                key={k}
                className={`py-5 border-b border-[#e2ddd3] ${i % 2 === 0 ? 'pr-6' : 'pl-6 border-l'}`}
              >
                <dt className="text-[12px] font-semibold tracking-[0.06em] text-[var(--brass-deep)] mb-1.5">{k}</dt>
                <dd className="font-serif text-[22px] leading-tight text-[var(--kadappa)]">{v}</dd>
              </div>
            ))}
          </motion.dl>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href={`/projects/${project.slug}?photo=0`} className="s-btn s-btn-dark">
              View full-screen gallery <Expand />
            </Link>
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noreferrer"
                className="s-link s-link-static text-sm font-semibold"
              >
                Visit client website <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2">
          <div className="relative mx-auto w-full max-w-[620px]">
            <RevealImage
              src={project.image}
              alt={project.title}
              arch
              priority
              parallax={4}
              className="aspect-[4/5] w-full bg-[#e2ddd3] shadow-[0_50px_90px_-50px_rgba(28,33,30,0.55)]"
              imgClassName="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <span className="absolute -bottom-5 left-6 md:-left-6 rounded-full bg-[var(--kadappa)] text-[var(--chalk)] px-5 py-3 text-[13px] font-semibold shadow-lg">
              <span className="text-[var(--brass)] font-serif text-lg mr-2 tabular-nums">{project.number}</span>
              {project.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function ProjectDetail({ project, next }: { project: ProjectData; next: ProjectData }) {
  // Show a caption only when it is unique within this project; repeated titles add nothing.
  const captions = useMemo(() => {
    const cleaned = project.gallery.map((p) => cleanCaption(p.title))
    const counts = new Map<string, number>()
    cleaned.forEach((c) => counts.set(c, (counts.get(c) || 0) + 1))
    return cleaned.map((c) => (c && counts.get(c) === 1 && c !== project.title ? c : ''))
  }, [project])

  const total = project.gallery.length

  return (
    <main className="bg-[var(--chalk)] text-[var(--kadappa)] min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero project={project} />

      {/* The brief */}
      <section className="px-6 md:px-12 lg:px-16 py-20 md:py-28 bg-[var(--chalk-raised)] border-y border-[#e2ddd3]">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-3">
            <p className="s-label flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-current" />
              The brief
            </p>
          </div>
          <div className="lg:col-span-9">
            <Fade>
              <p className="font-serif text-[clamp(1.45rem,2.3vw,2.2rem)] leading-[1.3] tracking-[-0.015em] text-[var(--kadappa)] max-w-[40ch]">
                {project.details}
              </p>
            </Fade>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="px-6 md:px-12 lg:px-16 py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
            <div>
              <p className="s-label mb-4 flex items-center gap-3">
                <span className="inline-block w-8 h-px bg-current" />
                The gallery
              </p>
              <h2 className="font-serif font-normal text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.02] tracking-[-0.03em]">
                Every room, <i className="italic text-[var(--brass-deep)]">photographed.</i>
              </h2>
            </div>
            <div className="flex items-center gap-6 text-sm text-[var(--muted)]">
              <span>{total} photographs</span>
              <Link
                href={`/projects/${project.slug}?photo=0`}
                className="s-link s-link-static font-semibold text-[var(--kadappa)]"
              >
                Open full screen <Expand className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[150px] sm:auto-rows-[200px] lg:auto-rows-[230px] 2xl:auto-rows-[270px] grid-flow-dense gap-3 md:gap-4">
            {project.gallery.map((p, i) => (
              <Link
                key={p.src + i}
                href={`/projects/${project.slug}?photo=${i}`}
                aria-label={`Open photo ${i + 1} of ${total}${captions[i] ? `: ${captions[i]}` : ''}`}
                className={`group relative block overflow-hidden rounded-[4px] bg-[#e2ddd3] ${tileClass(i, total)}`}
              >
                <Image
                  src={p.src}
                  alt={captions[i] || `${project.title}, photo ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(28,33,30,0)_50%,rgba(28,33,30,.7)_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#faf8f4]/90 backdrop-blur px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[var(--kadappa)]">
                  {pad(i + 1)}
                </span>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 md:p-4 flex items-end justify-between gap-3 text-[var(--chalk)] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-[opacity,transform] duration-500">
                  <span className="text-[13px] leading-snug line-clamp-2">{captions[i]}</span>
                  <span className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--chalk)] text-[var(--kadappa)]">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Next project */}
      <section className="px-6 md:px-12 lg:px-16 pb-20 md:pb-28">
        <Link
          href={`/projects/${next.slug}`}
          className="group max-w-[1440px] mx-auto grid md:grid-cols-12 gap-8 md:gap-12 items-center border-t border-[#e2ddd3] pt-12 md:pt-16"
        >
          <div className="md:col-span-7">
            <p className="s-label mb-5 flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-current transition-all duration-700 group-hover:w-16" />
              Next project · {next.number}
            </p>
            <p className="font-serif text-[clamp(2rem,4vw,3.8rem)] leading-[1] tracking-[-0.035em] text-[var(--kadappa)] transition-colors duration-500 group-hover:text-[var(--brass-deep)]">
              {next.title}
            </p>
            <p className="mt-4 text-sm text-[var(--muted)]">{next.meta}</p>
            <span className="mt-8 inline-flex items-center gap-3 text-sm font-semibold">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--kadappa)] transition-colors duration-500 group-hover:bg-[var(--kadappa)] group-hover:text-[var(--chalk)]">
                <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" />
              </span>
              View the project
            </span>
          </div>
          <div className="md:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#e2ddd3]">
              <Image
                src={next.image}
                alt={next.title}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>
          </div>
        </Link>
      </section>

      {/* Consultation */}
      <section className="px-6 md:px-12 lg:px-16 pb-24 md:pb-32">
        <div className="max-w-[1440px] mx-auto rounded-[6px] bg-[var(--chalk-raised)] border border-[#e2ddd3] px-6 py-12 md:px-16 md:py-16 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <p className="s-label mb-4">Your project</p>
            <h2 className="font-serif font-normal text-[clamp(1.9rem,3.2vw,3rem)] leading-[1.05] tracking-[-0.03em]">
              Planning a space like <i className="italic text-[var(--brass-deep)]">this one?</i>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--muted)] max-w-lg">
              Visit our Vidya Nagar studio or book a call with our principal architect. We will walk you through
              materials, timelines and budgets for your home or workplace.
            </p>
          </div>
          <div className="md:col-span-5 flex flex-wrap gap-3 md:justify-end">
            <Link href="/contact" className="s-btn s-btn-dark">
              Book a consultation <ArrowUpRight />
            </Link>
            <a href="tel:+919908001558" className="s-btn s-btn-ghost">
              Call +91 99080 01558
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
