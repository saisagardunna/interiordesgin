'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Compass, ShieldCheck, Award, Layers, Quote } from 'lucide-react'
import { PageHero } from '@/components/Motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ImageBreak from '@/components/ImageBreak'
import { RevealSection, SharpPhotoFrame, StaggerContainer, StaggerItem } from '@/components/ScrollAnimation'

export default function AboutPage() {
  return (
    <main className="about-page min-h-screen w-full bg-[#f3f0ea] text-[#1c211e] selection:bg-[#1c211e] selection:text-[#f3f0ea] flex flex-col justify-between overflow-x-hidden">
      <Navbar />

      <div>
        <PageHero
          label="About us & our story"
          lines={['Spaces made to be lived in,', 'not simply looked at.']}
          image="/images/story-1.jpg"
          imageAlt="A Satwika residence interior"
          intro="Satwika Architecture and Interior Design (SAID) is a premier design & build studio shaping deeply personal residential villas, luxury workspaces, and quiet architectural sanctuaries across Hyderabad and South India."
        />

        {/* Founder & Heritage Section */}
        <section className="py-28 px-6 md:px-16 bg-[var(--chalk-raised)] border-b border-[#e2ddd3]">
          <div className="max-w-[1440px] mx-auto">
            <RevealSection className="mb-14">
              <span className="s-label block mb-3">
                Chapter I / heritage &amp; leadership
              </span>
              <h2 className="font-serif font-normal text-[#1c211e] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
                Experience &amp; Fresh Ideas, <i className="font-serif italic">Timeless &amp; Contemporary.</i>
              </h2>
            </RevealSection>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <RevealSection className="lg:col-span-5">
                <SharpPhotoFrame badgeText="FOUNDER & PRINCIPAL ARCHITECT" className="w-full aspect-[4/5] rounded-xs shadow-xl">
                  <img
                    src="/images/g-ramesh-goud.png"
                    alt="G. Ramesh Goud - Founder, SAID"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </SharpPhotoFrame>
              </RevealSection>

              <RevealSection className="lg:col-span-7 flex flex-col justify-center space-y-6">
                <div className="border-b border-[#e2ddd3] pb-6 mb-2">
                  <h3 className="font-serif text-3xl md:text-4xl font-normal text-[#1c211e]">
                    G. Ramesh Goud
                  </h3>
                  <p className="s-label mt-1">
                    Founder &amp; Principal Architect, SAID
                  </p>
                </div>

                <div className="space-y-4 text-base text-[#2c2a26] leading-relaxed">
                  <p>
                    Architecture has always been close to me. Growing up with my father, who has spent over 25 years in the profession, I was introduced to architecture early on. His experience taught me to appreciate the fundamentals—the importance of proportion, materials, functionality, and most importantly, the process behind bringing an idea to life.
                  </p>
                  <p>
                    My own journey brought a different perspective—one shaped by curiosity, contemporary design, and a desire to explore new possibilities. SAID grew from bringing these two perspectives together: experience and fresh ideas, timeless principles and contemporary thinking.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-[#e2ddd3]">
                  <div>
                    <span className="block font-sans text-2xl md:text-3xl font-bold text-[#1c211e]">25+</span>
                    <span className="font-sans text-[10px] uppercase tracking-wider text-[#8a6531] font-bold">Years Foundation</span>
                  </div>
                  <div>
                    <span className="block font-sans text-2xl md:text-3xl font-bold text-[#1c211e]">100+</span>
                    <span className="font-sans text-[10px] uppercase tracking-wider text-[#8a6531] font-bold">Projects Delivered</span>
                  </div>
                  <div>
                    <span className="block font-sans text-2xl md:text-3xl font-bold text-[#1c211e]">100%</span>
                    <span className="font-sans text-[10px] uppercase tracking-wider text-[#8a6531] font-bold">Single-Point Handover</span>
                  </div>
                </div>
              </RevealSection>
            </div>
          </div>
        </section>

        {/* Chapter II: People & Purpose */}
        <section className="py-28 px-6 md:px-16 bg-[#f3f0ea] border-b border-[#e2ddd3]">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <RevealSection className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-center space-y-6">
              <span className="s-label block">
                Chapter II / people &amp; purpose
              </span>
              <h2 className="font-serif font-normal text-[#1c211e] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
                Designed around the <br />
                <i className="font-serif italic">people who inhabit them.</i>
              </h2>
              <div className="space-y-5 text-base text-[#2c2a26] leading-relaxed font-normal">
                <p>
                  We approach every project by first understanding the people behind it—their lifestyle, aspirations, routines, and stories—and then translating them into spaces that feel personal and purposeful.
                </p>
                <p>
                  From architecture and interiors to execution and project management, we believe in being involved from the first thought to the final detail. Our work balances aesthetics with practicality, creating spaces that are refined, comfortable, and built to last.
                </p>
              </div>
            </RevealSection>

            <RevealSection className="lg:col-span-6 order-1 lg:order-2">
              <SharpPhotoFrame badgeText="TURNKEY EXECUTION" className="w-full aspect-[4/3] rounded-xs shadow-lg">
                <img
                  src="/images/hero-interior.png"
                  alt="SAID Studio Bespoke Interior Design"
                  className="w-full h-full object-cover"
                />
              </SharpPhotoFrame>
            </RevealSection>
          </div>
        </section>

        {/* Signature Statement Banner */}
        <section className="py-24 px-6 md:px-16 bg-gradient-to-br from-[#1c211e] via-[#1c211e] to-[#1c211e] text-[#ece8e0] border-b border-[#2c2a26] relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#8a6531]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
            <Quote className="w-12 h-12 text-[#c8a165] mx-auto opacity-80" />
            <blockquote className="font-serif text-2xl sm:text-4xl font-normal italic text-white leading-snug tracking-wide">
              “We bring together ideas, experience and intention to create spaces that are made to be lived in, not simply looked at.”
            </blockquote>
            <p className="s-label !text-[#e0c08a]">
              — SAID Studio · Satwika Architects &amp; Interior Designers
            </p>
          </div>
        </section>

        {/* CHAPTER III: THE ARCHITECTURAL METHODOLOGY */}
        <section className="py-28 px-6 md:px-16 bg-[#f3f0ea] border-b border-[#e2ddd3]">
          <div className="max-w-[1440px] mx-auto">
            <RevealSection className="text-center max-w-3xl mx-auto mb-20 space-y-3">
              <span className="s-label block">
                Chapter iii / our methodology
              </span>
              <h2 className="font-serif font-normal text-[#1c211e] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
                How We Bring <i className="font-serif italic">Architecture To Life.</i>
              </h2>
              <p className="text-base text-[#4b4741] leading-relaxed max-w-2xl mx-auto font-light">
                A disciplined, 4-stage turnkey design and build journey ensuring architectural integrity, zero hidden costs, and flawless key handover.
              </p>
            </RevealSection>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" staggerDelay={0.12}>
              <StaggerItem className="bg-white p-8 border border-[#e2ddd3] hover:border-[#8a6531] rounded-xs shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-4">
                  <span className="font-mono text-2xl font-bold text-[#8a6531] block">01</span>
                  <span className="font-sans text-[11px] uppercase tracking-widest text-[#8a6531] font-bold block">DISCOVERY &amp; ZONING</span>
                  <h3 className="font-serif text-xl font-normal text-[#1c211e] group-hover:text-[#8a6531] transition-colors">
                    Spatial Programming
                  </h3>
                  <p className="text-sm text-[#4b4741] leading-relaxed font-light">
                    In-depth lifestyle mapping, family circulation patterns, natural light orientation, and custom architectural space planning.
                  </p>
                </div>
                <div className="pt-6 border-t border-[#e2ddd3] text-[11px] font-sans text-[#8a6531] font-bold uppercase tracking-wider">
                  Phase 1 · Site Discovery
                </div>
              </StaggerItem>

              <StaggerItem className="bg-white p-8 border border-[#e2ddd3] hover:border-[#8a6531] rounded-xs shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-4">
                  <span className="font-mono text-2xl font-bold text-[#8a6531] block">02</span>
                  <span className="font-sans text-[11px] uppercase tracking-widest text-[#8a6531] font-bold block">3D VISUALIZATION</span>
                  <h3 className="font-serif text-xl font-normal text-[#1c211e] group-hover:text-[#8a6531] transition-colors">
                    Photorealistic CGI
                  </h3>
                  <p className="text-sm text-[#4b4741] leading-relaxed font-light">
                    Virtual daylight simulations, material moodboards, and photo-accurate 3D renders before a single hammer strikes site.
                  </p>
                </div>
                <div className="pt-6 border-t border-[#e2ddd3] text-[11px] font-sans text-[#8a6531] font-bold uppercase tracking-wider">
                  Phase 2 · Concept Approval
                </div>
              </StaggerItem>

              <StaggerItem className="bg-white p-8 border border-[#e2ddd3] hover:border-[#8a6531] rounded-xs shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-4">
                  <span className="font-mono text-2xl font-bold text-[#8a6531] block">03</span>
                  <span className="font-sans text-[11px] uppercase tracking-widest text-[#8a6531] font-bold block">ENGINEERING &amp; JOINERY</span>
                  <h3 className="font-serif text-xl font-normal text-[#1c211e] group-hover:text-[#8a6531] transition-colors">
                    Material Sourcing
                  </h3>
                  <p className="text-sm text-[#4b4741] leading-relaxed font-light">
                    100% genuine IS:710 boiling waterproof ply, German Blum soft-close fittings, and certified factory-warranted substrates.
                  </p>
                </div>
                <div className="pt-6 border-t border-[#e2ddd3] text-[11px] font-sans text-[#8a6531] font-bold uppercase tracking-wider">
                  Phase 3 · Precision Build
                </div>
              </StaggerItem>

              <StaggerItem className="bg-white p-8 border border-[#e2ddd3] hover:border-[#8a6531] rounded-xs shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-4">
                  <span className="font-mono text-2xl font-bold text-[#8a6531] block">04</span>
                  <span className="font-sans text-[11px] uppercase tracking-widest text-[#8a6531] font-bold block">WHITE-GLOVE DELIVERY</span>
                  <h3 className="font-serif text-xl font-normal text-[#1c211e] group-hover:text-[#8a6531] transition-colors">
                    Turnkey Handover
                  </h3>
                  <p className="text-sm text-[#4b4741] leading-relaxed font-light">
                    Rigorous millimeter-tolerance quality checks, deep cleaning, single-point accountability, and immaculate key handover.
                  </p>
                </div>
                <div className="pt-6 border-t border-[#e2ddd3] text-[11px] font-sans text-[#8a6531] font-bold uppercase tracking-wider">
                  Phase 4 · Single-Point Handover
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="py-28 px-6 md:px-16 bg-[var(--chalk-raised)] border-b border-[#e2ddd3]">
          <div className="max-w-[1440px] mx-auto">
            <RevealSection className="text-center max-w-3xl mx-auto mb-20 space-y-3">
              <span className="s-label block">
                What defines our studio
              </span>
              <h2 className="font-serif font-normal text-[#1c211e] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
                Our Core <i className="font-serif italic">Pillars</i>
              </h2>
            </RevealSection>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-10" staggerDelay={0.15}>
              <StaggerItem className="bg-[#f3f0ea] p-8 md:p-10 border border-[#e2ddd3] flex flex-col justify-between hover:border-[#8a6531] transition-all duration-300 shadow-sm hover:shadow-xl group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-[#e2ddd3] flex items-center justify-center mb-6 group-hover:bg-[#8a6531] group-hover:text-white transition-colors">
                    <Compass className="w-6 h-6 text-[#8a6531] group-hover:text-white transition-colors" />
                  </div>
                  <span className="font-sans text-xs text-[#8a6531] font-bold tracking-widest block">01 / CAPABILITIES</span>
                  <h3 className="font-serif text-2xl font-normal text-[#1c211e]">OUR SERVICES</h3>
                  <p className="text-base text-[#2c2a26] leading-relaxed font-normal">
                    Spatial planning, interior fit-outs, 3D visualization, custom furniture, and turnkey execution managed under one roof.
                  </p>
                </div>
                <Link href="/services" className="mt-8 pt-4 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-[#1c211e] font-bold group-hover:text-[#8a6531] transition-colors">
                  Explore Services <ArrowUpRight className="w-4 h-4" />
                </Link>
              </StaggerItem>

              <StaggerItem className="bg-[#f3f0ea] p-8 md:p-10 border border-[#e2ddd3] flex flex-col justify-between hover:border-[#8a6531] transition-all duration-300 shadow-sm hover:shadow-xl group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-[#e2ddd3] flex items-center justify-center mb-6 group-hover:bg-[#8a6531] group-hover:text-white transition-colors">
                    <Award className="w-6 h-6 text-[#8a6531] group-hover:text-white transition-colors" />
                  </div>
                  <span className="font-sans text-xs text-[#8a6531] font-bold tracking-widest block">02 / CRAFTSMANSHIP</span>
                  <h3 className="font-serif text-2xl font-normal text-[#1c211e]">EXPERIENCE</h3>
                  <p className="text-base text-[#2c2a26] leading-relaxed font-normal">
                    Over 25 years of delivering architectural excellence across luxury residential villas, offices, and commercial interiors.
                  </p>
                </div>
                <Link href="/portfolio" className="mt-8 pt-4 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-[#1c211e] font-bold group-hover:text-[#8a6531] transition-colors">
                  View Portfolio <ArrowUpRight className="w-4 h-4" />
                </Link>
              </StaggerItem>

              <StaggerItem className="bg-[#f3f0ea] p-8 md:p-10 border border-[#e2ddd3] flex flex-col justify-between hover:border-[#8a6531] transition-all duration-300 shadow-sm hover:shadow-xl group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-[#e2ddd3] flex items-center justify-center mb-6 group-hover:bg-[#8a6531] group-hover:text-white transition-colors">
                    <ShieldCheck className="w-6 h-6 text-[#8a6531] group-hover:text-white transition-colors" />
                  </div>
                  <span className="font-sans text-xs text-[#8a6531] font-bold tracking-widest block">03 / INTEGRITY</span>
                  <h3 className="font-serif text-2xl font-normal text-[#1c211e]">ACCOUNTABILITY</h3>
                  <p className="text-base text-[#2c2a26] leading-relaxed font-normal">
                    Single-point ownership, transparent material specifications, strict timeline delivery, and white-glove key handover.
                  </p>
                </div>
                <Link href="/contact" className="mt-8 pt-4 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-[#1c211e] font-bold group-hover:text-[#8a6531] transition-colors">
                  Start A Conversation <ArrowUpRight className="w-4 h-4" />
                </Link>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* Studio Consultation CTA Banner */}
        <section className="py-24 px-6 md:px-16 bg-[#f3f0ea] border-t border-[#e2ddd3] text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <span className="s-label block">
              Collaborate with SAID
            </span>
            <h2 className="font-serif font-normal text-[#1c211e] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
              Let’s Shape Your <i className="font-serif italic">Sanctuary.</i>
            </h2>
            <p className="text-base text-[#4b4741] leading-relaxed font-light">
              We welcome prospective clients to our Hyderabad studio for an initial design consultation and spatial review.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                href="/contact"
                className="s-btn s-btn-dark"
              >
                <span>Schedule Studio Visit</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+919908001558"
                className="s-btn s-btn-ghost"
              >
                <span>Direct Line: +91 99080 01558</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      <ImageBreak
        src="/images/courtyard/tt-house-psa-architecture_12.jpg"
        alt="Courtyard residence by Satwika"
        label="Our philosophy"
        title="Light, material and *quiet* proportion."
        caption="Twenty-five years of homes and workplaces across Hyderabad, Vizag and Bengaluru — each one drawn around the people who live in it."
        cta={{ label: 'See our portfolio', href: '/portfolio' }}
      />

      <Footer />
    </main>
  )
}
