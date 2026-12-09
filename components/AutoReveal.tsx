'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Gives every page a consistent scroll choreography without touching each file:
 * headings rise, images lift out of a curtain. Only content that starts below
 * the fold is hidden, and anything already animated by framer-motion is skipped.
 */
const SELECTOR = 'main section h2, main section h3, main section img, main section blockquote, main section p'

function animatedAncestor(el: Element) {
  let n: Element | null = el
  while (n && n.tagName !== 'MAIN') {
    if (n.matches('header, nav, footer, [data-no-ar], .s-marquee, .animate-marquee, .animate-marquee-reverse, .s-line, [role="dialog"]')) return true
    const st = (n as HTMLElement).style
    if (st && (st.opacity || st.transform || st.clipPath)) return true
    n = n.parentElement
  }
  return false
}

export default function AutoReveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Hidden headings are clipped to nothing (clip-path: inset(0 0 100% 0)), and a
    // fully clipped target never reports as intersecting. Watch their parent instead.
    const proxied = new Map<Element, HTMLElement[]>()
    const reveal = (el: HTMLElement) => {
      const delay = Number(el.dataset.arDelay || 0)
      window.setTimeout(() => el.classList.add('ar-in'), delay)
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const watched = proxied.get(e.target)
            if (watched) {
              watched.forEach(reveal)
              proxied.delete(e.target)
            } else {
              reveal(e.target as HTMLElement)
            }
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 }
    )
    const observe = (el: HTMLElement) => {
      const clipped = el.dataset.ar === 'text' && (el.tagName === 'H2' || el.tagName === 'H3') && el.parentElement
      if (!clipped) return io.observe(el)
      const parent = el.parentElement as Element
      const list = proxied.get(parent)
      if (list) list.push(el)
      else {
        proxied.set(parent, [el])
        io.observe(parent)
      }
    }

    const scan = () => {
      const vh = window.innerHeight
      const groups = new Map<Element, number>()
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if ((el as HTMLElement).dataset.ar !== undefined || el.closest('[data-ar-done]')) return
        if (animatedAncestor(el)) return
        const r = el.getBoundingClientRect()
        if (r.width === 0 && r.height === 0) return
        if (r.top < vh * 0.92) return // already on screen: leave it alone
        const h = el as HTMLElement
        h.dataset.ar = el.tagName === 'IMG' ? 'img' : 'text'
        // stagger siblings that share a parent grid
        const parent = el.parentElement?.parentElement || el.parentElement
        if (parent) {
          const i = groups.get(parent) || 0
          groups.set(parent, i + 1)
          h.dataset.arDelay = String(Math.min(i, 5) * 90)
        }
        observe(h)
      })
    }

    const t = window.setTimeout(scan, 700)
    let pending = 0
    const mo = new MutationObserver(() => {
      window.clearTimeout(pending)
      pending = window.setTimeout(scan, 250)
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.clearTimeout(t)
      window.clearTimeout(pending)
      mo.disconnect()
      io.disconnect()
    }
  }, [pathname])

  return null
}
