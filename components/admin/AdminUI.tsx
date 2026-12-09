'use client'

// Shared building blocks for the SAID admin panel (Deccan courtyard palette).
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Star, ChevronLeft, ChevronRight, AlertTriangle } from 'lucide-react'
import type { LeadStatus, ScheduledCall } from '@/lib/adminStore'

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/** Local calendar date as YYYY-MM-DD (not UTC, so IST mornings stay on the right day). */
export function localISODate(d: Date = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split('-').map(Number)
  return localISODate(new Date(y, m - 1, d + n))
}

export function fmtDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }): string {
  if (!iso) return ''
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', opts)
}

export function relativeTime(isoDateTime: string): string {
  const t = new Date(isoDateTime).getTime()
  if (!t) return ''
  const diff = Date.now() - t
  const min = Math.round(diff / 60000)
  if (min < 1) return 'just now'
  if (min < 60) return `${min} min ago`
  const h = Math.round(min / 60)
  if (h < 24) return `${h} h ago`
  const d = Math.round(h / 24)
  if (d < 7) return `${d} day${d > 1 ? 's' : ''} ago`
  return new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function dayLabel(iso: string): string {
  const today = localISODate()
  if (iso === today) return 'Today'
  if (iso === addDays(today, 1)) return 'Tomorrow'
  if (iso === addDays(today, -1)) return 'Yesterday'
  return fmtDate(iso, { weekday: 'short', day: 'numeric', month: 'short' })
}

export function phoneDigits(phone: string): string {
  const d = (phone || '').replace(/\D/g, '')
  return d.length === 10 ? `91${d}` : d
}

export function waLink(phone: string, text: string): string {
  return `https://wa.me/${phoneDigits(phone)}?text=${encodeURIComponent(text)}`
}

/** "11:30 AM" -> [11, 30] (24h) */
function parseTime(t: string): [number, number] {
  const m = /(\d{1,2}):(\d{2})\s*(AM|PM)?/i.exec(t || '')
  if (!m) return [10, 0]
  let h = Number(m[1]) % 12
  if ((m[3] || '').toUpperCase() === 'PM') h += 12
  if (!m[3] && Number(m[1]) === 12) h = 12
  return [h, Number(m[2])]
}

export function googleCalendarLink(c: ScheduledCall): string {
  const [h, min] = parseTime(c.scheduledTime)
  const ymd = c.scheduledDate.replace(/-/g, '')
  const start = `${ymd}T${String(h).padStart(2, '0')}${String(min).padStart(2, '0')}00`
  const endH = h + 1
  const end = `${ymd}T${String(endH).padStart(2, '0')}${String(min).padStart(2, '0')}00`
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `SAID consultation · ${c.clientName}`,
    dates: `${start}/${end}`,
    ctz: 'Asia/Kolkata',
    details: [`Phone: ${c.clientPhone}`, c.clientEmail && `Email: ${c.clientEmail}`, `Service: ${c.serviceRequired}`, `Budget: ${c.estimatedBudget}`, c.notes && `Notes: ${c.notes}`]
      .filter(Boolean)
      .join('\n'),
    location: c.location || '',
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export function downloadFile(name: string, content: string, type = 'text/csv;charset=utf-8') {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function toCSV(headers: string[], rows: (string | number | undefined)[][]): string {
  const esc = (v: string | number | undefined) => `"${String(v ?? '').replace(/"/g, '""')}"`
  // BOM so Excel reads ₹ and Telugu names correctly
  return '﻿' + [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n')
}

/* ------------------------------------------------------------------ */
/* Status pills                                                        */
/* ------------------------------------------------------------------ */

export const LEAD_STYLE: Record<LeadStatus, { dot: string; pill: string }> = {
  New: { dot: 'bg-[#b8873f]', pill: 'bg-[#f5ead6] text-[#7a5524] ring-[#e6d3ae]' },
  Contacted: { dot: 'bg-[#4a6a86]', pill: 'bg-[#e7eef4] text-[#35536d] ring-[#cfdce8]' },
  'Site visit': { dot: 'bg-[#2f7a6d]', pill: 'bg-[#e1f0ec] text-[#245f55] ring-[#c4e0d8]' },
  Quoted: { dot: 'bg-[#7a5585]', pill: 'bg-[#f1e8f3] text-[#5f4069] ring-[#e0d0e5]' },
  Won: { dot: 'bg-[#3d7a45]', pill: 'bg-[#e4f1e4] text-[#2d5e34] ring-[#c8e2c9]' },
  Lost: { dot: 'bg-[#8d877d]', pill: 'bg-[#ece8e1] text-[#5d584f] ring-[#ddd7cc]' },
}

export const CALL_STYLE: Record<ScheduledCall['status'], { dot: string; pill: string }> = {
  Pending: { dot: 'bg-[#c08a2e]', pill: 'bg-[#f7ecd6] text-[#7a5418] ring-[#ead6ae]' },
  Confirmed: { dot: 'bg-[#3d7a45]', pill: 'bg-[#e4f1e4] text-[#2d5e34] ring-[#c8e2c9]' },
  Completed: { dot: 'bg-[#4a6a86]', pill: 'bg-[#e7eef4] text-[#35536d] ring-[#cfdce8]' },
  Cancelled: { dot: 'bg-[#a4483c]', pill: 'bg-[#f6e4e1] text-[#8a3a30] ring-[#ebcdc8]' },
}

export function Pill({ label, style }: { label: string; style: { dot: string; pill: string } }) {
  return (
    <span className={cx('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset whitespace-nowrap', style.pill)}>
      <span className={cx('h-1.5 w-1.5 rounded-full', style.dot)} aria-hidden />
      {label}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Surfaces & form controls                                            */
/* ------------------------------------------------------------------ */

export function Card({ children, className, padded = true }: { children: ReactNode; className?: string; padded?: boolean }) {
  return (
    <div className={cx('rounded-xl border border-[#e2ddd3] bg-[#fbf9f5] shadow-[0_1px_0_rgba(28,33,30,0.03),0_12px_32px_-24px_rgba(28,33,30,0.35)]', padded && 'p-5 sm:p-6', className)}>
      {children}
    </div>
  )
}

export function SectionTitle({ title, hint, action }: { title: string; hint?: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <h3 className="font-serif text-[22px] leading-tight text-[#1c211e]">{title}</h3>
        {hint && <p className="mt-0.5 text-xs text-[#615c54]">{hint}</p>}
      </div>
      {action}
    </div>
  )
}

export const inputCls =
  'w-full rounded-lg border border-[#ddd6c9] bg-white px-3.5 py-2.5 text-sm text-[#1c211e] placeholder:text-[#a39d92] transition focus:border-[#8a6531] focus:outline-none focus:ring-4 focus:ring-[#c8a165]/20'

export function Field({ label, hint, children, required }: { label: string; hint?: string; children: ReactNode; required?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-semibold text-[#3a3833]">
        {label} {required && <span className="text-[#8a6531]">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-[#7a746a]">{hint}</span>}
    </label>
  )
}

type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'whatsapp'
const BTN: Record<BtnVariant, string> = {
  primary: 'bg-[#1c211e] text-[#f3f0ea] hover:bg-[#2c332e] shadow-sm',
  secondary: 'bg-white text-[#1c211e] ring-1 ring-inset ring-[#ddd6c9] hover:bg-[#f6f2ea] hover:ring-[#c9bfae]',
  ghost: 'text-[#4d4943] hover:bg-[#efeae1]',
  danger: 'bg-white text-[#9a3b2f] ring-1 ring-inset ring-[#ebcdc8] hover:bg-[#f9ebe8]',
  whatsapp: 'bg-[#1f7a4d] text-white hover:bg-[#196a42] shadow-sm',
}

export function Button({
  variant = 'secondary',
  size = 'md',
  className,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant; size?: 'sm' | 'md' }) {
  return (
    <button
      {...rest}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#c8a165]/30',
        size === 'sm' ? 'px-2.5 py-1.5 text-xs' : 'px-4 py-2.5 text-sm',
        BTN[variant],
        className
      )}
    >
      {children}
    </button>
  )
}

export function LinkButton({
  variant = 'secondary',
  size = 'md',
  className,
  children,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: BtnVariant; size?: 'sm' | 'md' }) {
  return (
    <a
      {...rest}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#c8a165]/30',
        size === 'sm' ? 'px-2.5 py-1.5 text-xs' : 'px-4 py-2.5 text-sm',
        BTN[variant],
        className
      )}
    >
      {children}
    </a>
  )
}

export function Chip({ active, onClick, children, count }: { active: boolean; onClick: () => void; children: ReactNode; count?: number }) {
  return (
    <button
      onClick={onClick}
      className={cx(
        'inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer',
        active ? 'bg-[#1c211e] text-[#f3f0ea]' : 'bg-white text-[#4d4943] ring-1 ring-inset ring-[#e2ddd3] hover:ring-[#c9bfae]'
      )}
    >
      {children}
      {count !== undefined && (
        <span className={cx('rounded-full px-1.5 text-[10px] tabular-nums lining-nums', active ? 'bg-white/15' : 'bg-[#f1ece3] text-[#615c54]')}>{count}</span>
      )}
    </button>
  )
}

export function EmptyState({ icon, title, text, action }: { icon: ReactNode; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#d8d1c4] bg-[#faf8f4] px-6 py-14 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#f1e7d6] text-[#8a6531]">{icon}</div>
      <p className="font-serif text-xl text-[#1c211e]">{title}</p>
      {text && <p className="mt-1 max-w-sm text-sm text-[#615c54]">{text}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Stars                                                               */
/* ------------------------------------------------------------------ */

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} style={{ width: size, height: size }} className={i <= value ? 'fill-[#c8a165] text-[#c8a165]' : 'text-[#d9d2c5]'} />
      ))}
    </span>
  )
}

export function StarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hover, setHover] = useState(0)
  return (
    <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)} role="radiogroup" aria-label="Star rating">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          role="radio"
          aria-checked={value === i}
          aria-label={`${i} star${i > 1 ? 's' : ''}`}
          onMouseEnter={() => setHover(i)}
          onClick={() => onChange(i)}
          className="p-0.5 cursor-pointer"
        >
          <Star className={cx('h-7 w-7 transition', i <= (hover || value) ? 'fill-[#c8a165] text-[#c8a165]' : 'text-[#d9d2c5]')} />
        </button>
      ))}
      <span className="ml-2 text-sm text-[#615c54]">{hover || value}/5</span>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Overlays                                                            */
/* ------------------------------------------------------------------ */

function useEscape(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])
}

export function Modal({ open, onClose, title, subtitle, children, width = 'max-w-xl' }: { open: boolean; onClose: () => void; title: string; subtitle?: string; children: ReactNode; width?: string }) {
  useEscape(open, onClose)
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-6" data-lenis-prevent>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-[#1c211e]/45 backdrop-blur-[3px]" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={cx('relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-2xl bg-[#fbf9f5] shadow-2xl sm:rounded-2xl', width)}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#e8e2d7] px-6 py-5">
              <div>
                <h3 className="font-serif text-2xl leading-tight text-[#1c211e]">{title}</h3>
                {subtitle && <p className="mt-0.5 text-xs text-[#615c54]">{subtitle}</p>}
              </div>
              <button onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-[#615c54] hover:bg-[#efeae1] cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-y-auto px-6 py-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export function Drawer({ open, onClose, children, label }: { open: boolean; onClose: () => void; children: ReactNode; label: string }) {
  useEscape(open, onClose)
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[110]" data-lenis-prevent>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-[#1c211e]/35 backdrop-blur-[2px]" />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[560px] flex-col bg-[#fbf9f5] shadow-2xl"
          >
            {children}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

export function ConfirmDialog({ open, title, text, confirmLabel = 'Delete', onConfirm, onClose }: { open: boolean; title: string; text: string; confirmLabel?: string; onConfirm: () => void; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title={title} width="max-w-md">
      <div className="flex gap-3">
        <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#f6e4e1] text-[#9a3b2f]">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <p className="text-sm leading-relaxed text-[#4d4943]">{text}</p>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <Button onClick={onClose}>Keep it</Button>
        <Button
          variant="danger"
          className="!bg-[#9a3b2f] !text-white hover:!bg-[#86322a]"
          onClick={() => {
            onConfirm()
            onClose()
          }}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}

/* ------------------------------------------------------------------ */
/* Charts                                                              */
/* ------------------------------------------------------------------ */

/** Single-series daily bar chart (enquiries per day). One hue, 4px rounded tops, hover tooltip. */
export function DailyBars({ data }: { data: { date: string; count: number }[] }) {
  const [hover, setHover] = useState<number | null>(null)
  const max = Math.max(1, ...data.map((d) => d.count))
  const ticks = max <= 4 ? Array.from({ length: max + 1 }, (_, i) => i) : [0, Math.round(max / 2), max]
  const H = 150
  const total = data.reduce((s, d) => s + d.count, 0)

  return (
    <div>
      <div className="relative flex gap-3" style={{ height: H + 24 }}>
        {/* y-axis */}
        <div className="relative w-5 flex-none text-right text-[10px] tabular-nums lining-nums text-[#8d877d]" style={{ height: H }}>
          {ticks.map((t) => (
            <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: H - (t / max) * H }}>
              {t}
            </span>
          ))}
        </div>
        <div className="relative flex-1">
          {/* gridlines */}
          {ticks.map((t) => (
            <div key={t} className={cx('absolute left-0 right-0 border-t', t === 0 ? 'border-[#cfc7b8]' : 'border-dashed border-[#ebe6dc]')} style={{ top: H - (t / max) * H }} />
          ))}
          <div className="absolute inset-x-0 top-0 flex items-end gap-[2px]" style={{ height: H }} onMouseLeave={() => setHover(null)}>
            {data.map((d, i) => {
              const h = d.count ? Math.max(4, (d.count / max) * H) : 0
              return (
                <div key={d.date} className="relative flex h-full flex-1 items-end" onMouseEnter={() => setHover(i)}>
                  <div
                    className={cx('w-full rounded-t-[4px] transition-colors', hover === i ? 'bg-[#1c211e]' : 'bg-[#a87a3d]')}
                    style={{ height: h }}
                  />
                  {hover === i && (
                    <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#1c211e] px-2.5 py-1.5 text-[11px] text-[#f3f0ea] shadow-lg">
                      <span className="font-semibold tabular-nums lining-nums">{d.count}</span> {d.count === 1 ? 'enquiry' : 'enquiries'}
                      <span className="block text-[10px] text-[#c8bfae]">{fmtDate(d.date, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          {/* x labels: first, middle, last */}
          <div className="absolute inset-x-0 flex justify-between text-[10px] text-[#8d877d]" style={{ top: H + 8 }}>
            <span>{fmtDate(data[0]?.date)}</span>
            <span>{fmtDate(data[Math.floor(data.length / 2)]?.date)}</span>
            <span>Today</span>
          </div>
        </div>
      </div>
      <table className="sr-only">
        <caption>Enquiries per day, last {data.length} days, total {total}</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.date}>
              <td>{d.date}</td>
              <td>{d.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Month calendar                                                      */
/* ------------------------------------------------------------------ */

export function MonthCalendar({
  calls,
  selected,
  onSelect,
}: {
  calls: ScheduledCall[]
  selected: string
  onSelect: (iso: string) => void
}) {
  const today = localISODate()
  const [cursor, setCursor] = useState(() => {
    const d = new Date()
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })

  const byDay = useMemo(() => {
    const m = new Map<string, ScheduledCall[]>()
    calls.forEach((c) => {
      if (c.status === 'Cancelled') return
      m.set(c.scheduledDate, [...(m.get(c.scheduledDate) || []), c])
    })
    return m
  }, [calls])

  const first = cursor
  const startOffset = (first.getDay() + 6) % 7 // Monday first
  const daysInMonth = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  const cells: (string | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => localISODate(new Date(first.getFullYear(), first.getMonth(), i + 1))),
  ]
  while (cells.length % 7) cells.push(null)

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="font-serif text-xl text-[#1c211e]">{first.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
        <div className="flex gap-1">
          <button aria-label="Previous month" onClick={() => setCursor(new Date(first.getFullYear(), first.getMonth() - 1, 1))} className="rounded-lg p-1.5 text-[#4d4943] hover:bg-[#efeae1] cursor-pointer">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button aria-label="Next month" onClick={() => setCursor(new Date(first.getFullYear(), first.getMonth() + 1, 1))} className="rounded-lg p-1.5 text-[#4d4943] hover:bg-[#efeae1] cursor-pointer">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase tracking-wider text-[#8d877d]">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
          <div key={d} className="py-1">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((iso, i) => {
          if (!iso) return <div key={i} />
          const n = byDay.get(iso)?.length || 0
          const isSel = iso === selected
          const isToday = iso === today
          return (
            <button
              key={iso}
              onClick={() => onSelect(isSel ? '' : iso)}
              aria-label={`${fmtDate(iso, { day: 'numeric', month: 'long' })}${n ? `, ${n} consultation${n > 1 ? 's' : ''}` : ''}`}
              className={cx(
                'relative flex aspect-square flex-col items-center justify-center rounded-lg text-sm tabular-nums lining-nums transition cursor-pointer',
                isSel ? 'bg-[#1c211e] text-[#f3f0ea]' : isToday ? 'bg-[#f1e7d6] text-[#1c211e] font-semibold' : 'text-[#3a3833] hover:bg-[#efeae1]'
              )}
            >
              {Number(iso.slice(8))}
              {n > 0 && (
                <span className="absolute bottom-1.5 flex gap-0.5">
                  {Array.from({ length: Math.min(n, 3) }).map((_, k) => (
                    <span key={k} className={cx('h-1 w-1 rounded-full', isSel ? 'bg-[#c8a165]' : 'bg-[#8a6531]')} />
                  ))}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
