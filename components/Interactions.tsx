'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Site-wide micro-interactions:
 *  - magnetic pull on every .s-btn and [data-magnetic]
 * The custom cursor follower was removed: the site uses the normal system cursor.
 * Desktop pointer only; respects reduced motion.
 */
export default function Interactions() {
  const pathname = usePathname()
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(fine && !reduce && !pathname?.startsWith('/admin'))
  }, [pathname])

  useEffect(() => {
    if (!enabled) return

    // Magnetic buttons
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement)?.closest?.('.s-btn, [data-magnetic]') as HTMLElement | null
      document.querySelectorAll<HTMLElement>('[data-mag-active]').forEach((m) => {
        if (m !== el) {
          m.style.transform = ''
          m.removeAttribute('data-mag-active')
        }
      })
      if (!el) return
      const r = el.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.18
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.3
      el.style.transition = 'transform .4s cubic-bezier(0.16,1,0.3,1), color .5s, border-color .5s'
      el.style.transform = `translate(${dx}px, ${dy}px)`
      el.setAttribute('data-mag-active', '')
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
    }
  }, [enabled])

  return null
}
