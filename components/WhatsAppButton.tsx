'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

export type WhatsAppVariant = 'official' | 'brand' | 'minimal'

/** Official WhatsApp glyph (Simple Icons, CC0) */
export function WhatsAppGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

export default function WhatsAppButton({
  variant = 'official',
  preview = false,
}: {
  variant?: WhatsAppVariant
  /** Render in place (no fixed positioning), for the options preview page */
  preview?: boolean
}) {
  const pathname = usePathname()
  const [whatsappPhone, setWhatsappPhone] = useState('919908001558')

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const cached = localStorage.getItem('said_cached_settings')
        if (cached) {
          const parsed = JSON.parse(cached)
          if (parsed.whatsappPhone || parsed.contactPhone) {
            const raw = parsed.whatsappPhone || parsed.contactPhone
            const cleanDigits = raw.replace(/\D/g, '')
            if (cleanDigits) setWhatsappPhone(cleanDigits)
          }
        }

        const res = await fetch('/api/admin/settings')
        const data = await res.json()
        if (data.success && data.settings) {
          const raw = data.settings.whatsappPhone || data.settings.contactPhone
          if (raw) {
            const cleanDigits = raw.replace(/\D/g, '')
            if (cleanDigits) setWhatsappPhone(cleanDigits)
          }
        }
      } catch {}
    }
    loadSettings()
  }, [])

  // Hide WhatsApp button on all Admin panel routes (and on the options page, which renders its own)
  if (!preview && (pathname?.startsWith('/admin') || pathname?.startsWith('/whatsapp-options'))) {
    return null
  }

  const message = encodeURIComponent('Hello SAID Studio, I would like to inquire about interior architecture and design services.')
  const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${message}`

  const place = preview
    ? 'relative'
    : 'fixed z-[49] right-[max(1.5rem,env(safe-area-inset-right))] bottom-[calc(env(safe-area-inset-bottom)+1.5rem)]'

  // B — brand: chalk circle, brass border, green glyph, label on hover
  if (variant === 'brand') {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SAID Studio on WhatsApp"
        className={`group ${place} flex items-center h-14 rounded-full bg-[#faf8f4] text-[#1c211e] border border-[#c8a165] shadow-[0_16px_36px_-16px_rgba(28,33,30,0.55)] transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5`}
      >
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-[13px] font-semibold opacity-0 transition-[max-width,opacity,padding] duration-500 md:group-hover:max-w-[140px] md:group-hover:opacity-100 md:group-hover:pl-5">
          Chat with us
        </span>
        <span className="flex h-14 w-14 shrink-0 items-center justify-center text-[#25D366]">
          <WhatsAppGlyph className="w-7 h-7" />
        </span>
      </a>
    )
  }

  // C — minimal: small green circle, tooltip on hover
  if (variant === 'minimal') {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SAID Studio on WhatsApp"
        className={`group ${place} flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_-10px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105`}
      >
        <WhatsAppGlyph className="w-6 h-6" />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-[#1c211e] px-2.5 py-1.5 text-[12px] font-semibold text-white opacity-0 translate-x-1 transition-[opacity,transform] duration-300 group-hover:opacity-100 group-hover:translate-x-0">
          WhatsApp us
        </span>
      </a>
    )
  }

  // A — official WhatsApp style (default): round green icon only; "Chat with us" slides out on hover (desktop)
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SAID Studio on WhatsApp"
      className={`group ${place} isolate flex items-center h-14 rounded-full bg-[#25D366] text-white shadow-[0_14px_32px_-12px_rgba(18,140,74,0.7)] ring-1 ring-black/5 transition-[transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#1ebe5b] hover:shadow-[0_18px_38px_-12px_rgba(18,140,74,0.8)]`}
    >
      <span aria-hidden className="wa-pulse absolute inset-0 rounded-full bg-[#25D366] group-hover:opacity-0" />
      <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-semibold tracking-[0.01em] opacity-0 transition-[max-width,opacity,padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:max-w-[140px] md:group-hover:pl-6 md:group-hover:opacity-100 md:group-focus-visible:max-w-[140px] md:group-focus-visible:pl-6 md:group-focus-visible:opacity-100">
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center">
        <WhatsAppGlyph className="w-[30px] h-[30px]" />
      </span>
    </a>
  )
}
