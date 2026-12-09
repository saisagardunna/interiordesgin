'use client'

import { useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
  Clock,
  ExternalLink,
} from 'lucide-react'
import { ContactHero, ContactPhotoStrip } from '@/components/ContactHero'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ImageBreak from '@/components/ImageBreak'
import { RevealSection } from '@/components/ScrollAnimation'
import { motion } from 'framer-motion'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    budget: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const submitWeb3FormsNative = async (fields: Record<string, string>) => {
    try {
      const fd = new FormData()
      Object.entries(fields).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') fd.append(k, String(v))
      })
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: fd,
      })
    } catch (e) {
      console.error('Web3Forms submit error:', e)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const fullMessage = [
        `Client Name: ${formData.name}`,
        `Phone Number: ${formData.phone}`,
        `Email Address: ${formData.email}`,
        `Project Location/Address: ${formData.location}`,
        `Estimated Budget: ${formData.budget}`,
        '',
        `Project Details:`,
        formData.message || 'No additional project details provided.',
      ].join('\n')

      // 1. Submit to Web3Forms
      submitWeb3FormsNative({
        access_key: '2e493c0c-8a06-48cd-a31d-9d1d8725a9a7',
        subject: `New SAID Studio Project Consultation - ${formData.name || 'Client'}`,
        from_name: 'SAID Studio Client Portal',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        location: formData.location,
        budget: formData.budget,
        message: fullMessage,
      })

      // 2. Save Inquiry to Admin Terminal
      const inqPayload = {
        id: `inq-${Date.now()}`,
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        location: formData.location,
        service: 'Project Consultation',
        budget: formData.budget,
        message: formData.message,
        coordinates: '',
        googleMapsUrl: '',
        submittedAt: new Date().toISOString(),
      }

      await fetch('/api/admin/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inqPayload),
      })

      try {
        const localInq = JSON.parse(localStorage.getItem('said_custom_inquiries') || '[]')
        const updatedInq = [inqPayload, ...localInq.filter((i: any) => i.id !== inqPayload.id)]
        localStorage.setItem('said_custom_inquiries', JSON.stringify(updatedInq))

        const cachedInq = JSON.parse(localStorage.getItem('said_cached_inquiries') || '[]')
        const updatedCachedInq = [inqPayload, ...cachedInq.filter((i: any) => i.id !== inqPayload.id)]
        localStorage.setItem('said_cached_inquiries', JSON.stringify(updatedCachedInq))
      } catch {}

      setSubmitted(true)
    } catch (err) {
      console.error('Contact submit error:', err)
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  const mapDirectionsUrl = "https://www.google.com/maps/search/?api=1&query=Vidya+Nagar+Hyderabad+Vignanpuri+Colony"

  return (
    <main className="contact-page min-h-screen w-full bg-[#f3f0ea] text-[#1c211e] selection:bg-[#1c211e] selection:text-[#f3f0ea] flex flex-col justify-between overflow-x-hidden">
      <Navbar />

      <div>
        <ContactHero />

        {/* Live Studio Location & Map Banner */}
        <section className="py-20 md:py-28 px-6 md:px-16 bg-[var(--chalk)] border-t border-[#e2ddd3]">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Location Details Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-800 text-xs font-sans font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Live Studio Status: Open Today (10:00 AM – 7:00 PM)</span>
              </div>

              <div>
                <span className="s-label block mb-2">
                  Our studio address
                </span>
                <h2 className="font-serif font-normal text-[#1c211e] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
                  Vidya Nagar, Hyderabad
                </h2>
                <p className="text-sm text-[#4b4741] leading-relaxed mt-2">
                  Block 21, F-1, Vignanpuri Colony, Vidya Nagar, Hyderabad - 44, Telangana, India
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-sans border-t border-b border-[#e2ddd3] py-4">
                <div>
                  <span className="text-[#8a6531] font-bold block mb-1">STUDIO GPS FORMAT</span>
                  <a
                    href="https://www.google.com/maps?q=17.399500,78.504200"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1c211e] font-mono hover:text-[#8a6531] hover:underline inline-flex items-center gap-1 font-semibold"
                  >
                    Lat: 17.399500, Long: 78.504200 <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div>
                  <span className="text-[#8a6531] font-bold block mb-1">REGION COVERAGE</span>
                  <span className="text-[#1c211e]">Hyderabad, Vizag, Bengaluru</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="s-btn s-btn-dark"
                >
                  <Navigation className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                  <span>Google Maps Directions</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919908001558?text=Hello%20SAID%20Studio%2C%20I%20would%20like%20to%20schedule%20a%20project%20consultation."
                  target="_blank"
                  rel="noreferrer"
                  className="s-btn bg-[#1f9d55] text-white before:!bg-[#17201b]"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Embedded Live Google Map Frame */}
            <div className="lg:col-span-7 relative w-full h-[320px] sm:h-[400px] lg:h-[450px] overflow-hidden rounded-[10px] border border-[#e2ddd3] bg-[#faf8f4] shadow-[0_30px_60px_-40px_rgba(28,33,30,0.45)]">
              <iframe
                title="SAID Studio Hyderabad Location Map"
                src="https://maps.google.com/maps?q=17.3995,78.5042&z=16&hl=en&output=embed"
                className="absolute inset-0 h-full w-full"
                style={{ border: 0, filter: 'grayscale(0.15) contrast(1.05)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-white/95 backdrop-blur-md px-3 py-1.5 border border-[#e2ddd3] text-[11px] font-sans font-bold text-[#1c211e] shadow-md flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#8a6531]" /> SAID Studio Location Pin
              </div>
            </div>
          </div>
        </section>

        <ContactPhotoStrip />

        {/* Clean Project Consultation Form + Studio Directory */}
        <section className="py-24 px-6 md:px-16 max-w-[1440px] mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Clean Project Consultation Form */}
            <div className="lg:col-span-7 bg-[var(--chalk-raised)] p-8 md:p-14 rounded-[2px]">
              {submitted ? (
                <div className="py-8 space-y-6">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#8a6531]/10 text-[#8a6531] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h2 className="font-serif font-normal text-[#1c211e] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
                      Consultation Request <i className="font-serif italic">Submitted!</i>
                    </h2>
                    <p className="text-sm text-[#4b4741] max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-[#1c211e]">{formData.name}</strong>. Our architectural design team has received your project details.
                    </p>
                  </div>

                  {/* Sent Data Summary Card */}
                  <div className="bg-[#f3f0ea] border border-[#e2ddd3] p-6 rounded-xs space-y-3 font-sans text-xs text-[#1c211e]">
                    <div className="font-bold text-[#8a6531] uppercase tracking-widest text-[11px] pb-2 border-b border-[#e2ddd3]">
                      Submitted Consultation Summary
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div><strong className="text-[#8a6531]">Full Name:</strong> {formData.name}</div>
                      <div><strong className="text-[#8a6531]">Phone Number:</strong> {formData.phone}</div>
                      <div><strong className="text-[#8a6531]">Email Address:</strong> {formData.email}</div>
                      <div><strong className="text-[#8a6531]">Project Location:</strong> {formData.location}</div>
                      <div className="sm:col-span-2"><strong className="text-[#8a6531]">Estimated Budget:</strong> {formData.budget || 'Not specified'}</div>
                    </div>
                    {formData.message && (
                      <div className="pt-2 border-t border-[#e2ddd3]">
                        <strong className="text-[#8a6531]">Project Details:</strong>
                        <p className="mt-1 text-[#4b4741] italic leading-relaxed font-serif text-sm bg-white p-3 border border-[#e2ddd3]">
                          "{formData.message}"
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="text-center pt-2">
                    <button
                      onClick={() => {
                        setFormData({ name: '', email: '', phone: '', location: '', budget: '', message: '' })
                        setSubmitted(false)
                      }}
                      className="font-sans text-xs uppercase tracking-widest text-[#8a6531] font-bold underline hover:text-[#6b4c24]"
                    >
                      Submit another consultation request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <span className="s-label block mb-3">
                      Direct architectural consultation
                    </span>
                    <h2 className="font-serif font-normal text-[#1c211e] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
                      Project Consultation Form
                    </h2>
                  </div>

                  {/* 1. Full Name & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[13px] font-medium text-[#615c54] mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Goud"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="s-field"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-[#615c54] mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="s-field"
                      />
                    </div>
                  </div>

                  {/* 2. Email Address & Project Location/Address */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[13px] font-medium text-[#615c54] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="s-field"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-[#615c54] mb-1">
                        Project Location / Address *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Jubilee Hills, Hyderabad"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="s-field"
                      />
                    </div>
                  </div>

                  {/* 3. Estimated Budget */}
                  <div>
                    <label className="block text-[13px] font-medium text-[#615c54] mb-1">
                      Estimated Budget *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ₹25 Lakhs or ₹30L - ₹50L"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="s-field"
                    />
                  </div>

                  {/* 4. Tell Us About Your Project */}
                  <div>
                    <label className="block text-[13px] font-medium text-[#615c54] mb-1">
                      Tell Us About Your Project *
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Share details about plot size, timelines, or architectural preferences..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="s-field"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.012, boxShadow: '0 10px 25px -5px rgba(143,101,48,0.4)' }}
                    whileTap={{ scale: 0.985 }}
                    className="s-btn s-btn-dark w-full justify-center"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <span>{loading ? 'Submitting Consultation...' : 'Submit Project Consultation'}</span>
                      <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                    {/* Subtle sweeping light effect */}
                    <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out" />
                  </motion.button>
                </form>
              )}
            </div>

            {/* Right Studio Information Directory */}
            <div className="lg:col-span-5">
              <div className="bg-white p-8 md:p-10 border border-[#e2ddd3] rounded-xs shadow-sm space-y-7 hover:shadow-md transition-shadow duration-300">
                {/* Header */}
                <div className="border-b border-[#e2ddd3] pb-5">
                  <span className="s-label block mb-1">
                    Studio directory &amp; contacts
                  </span>
                  <h3 className="font-serif text-2xl text-[#1c211e] font-normal tracking-tight">
                    Direct Studio Access
                  </h3>
                  <p className="text-xs text-[#4b4741] font-sans mt-1 leading-relaxed">
                    Reach out directly to our design atelier or visit our studio in Hyderabad.
                  </p>
                </div>

                {/* 1. Studio Address */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 pb-6 border-b border-[#ebe7df] transition-all group"
                >
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.3 }}
                    className="w-11 h-11 rounded-xs bg-[#f3f0ea] border border-[#e2ddd3] text-[#8a6531] flex items-center justify-center shrink-0 shadow-2xs group-hover:border-[#8a6531] transition-colors"
                  >
                    <MapPin className="w-5 h-5 text-[#8a6531]" />
                  </motion.div>
                  <div className="space-y-1">
                    <span className="s-label block">
                      Studio address
                    </span>
                    <p style={{ color: '#1c211e' }} className="font-sans text-sm font-medium leading-relaxed">
                      Block 21, F-1, Vignanpuri Colony,<br />
                      Vidya Nagar, Hyderabad - 44, Telangana, India
                    </p>
                    <span className="text-xs text-[#615c54] font-sans block pt-0.5">
                      Open for architectural consultations &amp; client meetings
                    </span>
                  </div>
                </motion.div>

                {/* 2. Direct Phone */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 pb-6 border-b border-[#ebe7df] transition-all group"
                >
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: [0, -8, 8, 0] }}
                    transition={{ duration: 0.3 }}
                    className="w-11 h-11 rounded-xs bg-[#f3f0ea] border border-[#e2ddd3] text-[#8a6531] flex items-center justify-center shrink-0 shadow-2xs group-hover:border-[#8a6531] transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#8a6531]" />
                  </motion.div>
                  <div className="space-y-1">
                    <span className="s-label block">
                      Direct phone
                    </span>
                    <a
                      href="tel:+919908001558"
                      style={{ color: '#1c211e' }}
                      className="font-sans text-lg sm:text-xl font-bold tracking-tight text-[#1c211e] hover:text-[#8a6531] transition-colors block"
                    >
                      +91 99080 01558
                    </a>
                    <span className="text-xs text-[#615c54] font-sans block pt-0.5">
                      Tap to call our studio directly · Mon — Sat, 10 AM to 7 PM IST
                    </span>
                  </div>
                </motion.div>

                {/* 3. Direct Email */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.19 }}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 pb-6 border-b border-[#ebe7df] transition-all group"
                >
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: [0, -6, 6, 0] }}
                    transition={{ duration: 0.3 }}
                    className="w-11 h-11 rounded-xs bg-[#f3f0ea] border border-[#e2ddd3] text-[#8a6531] flex items-center justify-center shrink-0 shadow-2xs group-hover:border-[#8a6531] transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[#8a6531]" />
                  </motion.div>
                  <div className="space-y-1">
                    <span className="s-label block">
                      Direct email
                    </span>
                    <a
                      href="mailto:satwikaarchitects@gmail.com"
                      style={{ color: '#1c211e' }}
                      className="font-sans text-sm sm:text-base font-bold text-[#1c211e] hover:text-[#8a6531] transition-colors block break-all"
                    >
                      satwikaarchitects@gmail.com
                    </a>
                    <span className="text-xs text-[#615c54] font-sans block pt-0.5">
                      Tap to email our principal architect · Fast 24-hr reply
                    </span>
                  </div>
                </motion.div>

                {/* 4. Operating Hours */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.26 }}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 pt-1 transition-all group"
                >
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: [0, -6, 6, 0] }}
                    transition={{ duration: 0.3 }}
                    className="w-11 h-11 rounded-xs bg-[#f3f0ea] border border-[#e2ddd3] text-[#8a6531] flex items-center justify-center shrink-0 shadow-2xs group-hover:border-[#8a6531] transition-colors"
                  >
                    <Clock className="w-5 h-5 text-[#8a6531]" />
                  </motion.div>
                  <div className="space-y-1 w-full">
                    <span className="s-label block">
                      Studio working hours
                    </span>
                    <div style={{ color: '#1c211e' }} className="font-sans text-xs sm:text-sm font-medium leading-relaxed space-y-1 pt-0.5">
                      <div className="flex justify-between items-center pr-2">
                        <span>Monday — Saturday:</span>
                        <strong className="text-[#1c211e]">10:00 AM – 7:00 PM IST</strong>
                      </div>
                      <div className="flex justify-between items-center pr-2 text-[#615c54]">
                        <span>Sunday:</span>
                        <span>By Prior Appointment</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <ImageBreak
        src="/images/courtyard/tt-house-psa-architecture_20.jpg"
        alt="Open kitchen with teak joinery and terrazzo floor"
        label="Visit the studio"
        title="Come and *see* the materials in person."
        caption="Walk through finishes, samples and live projects at our Vidya Nagar studio — open every day, 10 AM to 7 PM."
      />

      <Footer />
    </main>
  )
}
