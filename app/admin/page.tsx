'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Inbox,
  CalendarDays,
  Star,
  Settings,
  LogOut,
  Plus,
  Trash2,
  MapPin,
  Mail,
  Phone,
  RefreshCw,
  ExternalLink,
  Pencil,
  Eye,
  EyeOff,
  Search,
  Download,
  MessageCircle,
  CheckCircle2,
  Clock,
  X,
  Copy,
  CalendarPlus,
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  Users,
  Bell,
  Globe,
  LocateFixed,
  ShieldCheck,
  List,
  CalendarRange,
  Quote,
  Save,
} from 'lucide-react'

import type { ScheduledCall, ReviewItem, InquiryItem, StudioSettings, LeadStatus } from '@/lib/adminStore'
import {
  cx,
  localISODate,
  addDays,
  fmtDate,
  relativeTime,
  dayLabel,
  waLink,
  googleCalendarLink,
  downloadFile,
  toCSV,
  LEAD_STYLE,
  CALL_STYLE,
  Pill,
  Card,
  SectionTitle,
  inputCls,
  Field,
  Button,
  LinkButton,
  Chip,
  EmptyState,
  Stars,
  StarPicker,
  Modal,
  Drawer,
  ConfirmDialog,
  DailyBars,
  MonthCalendar,
} from '@/components/admin/AdminUI'

const LEAD_STATUSES: LeadStatus[] = ['New', 'Contacted', 'Site visit', 'Quoted', 'Won', 'Lost']
const CALL_STATUSES: ScheduledCall['status'][] = ['Pending', 'Confirmed', 'Completed', 'Cancelled']
const TIME_SLOTS = ['10:00 AM', '11:30 AM', '02:00 PM', '04:00 PM', '06:00 PM', '07:30 PM']
const SERVICES = ['Interior Architecture', 'Turnkey Interiors', 'Residential Interiors', 'Commercial Interiors', 'Modular Kitchen & Wardrobes', '3D Visualization & VR', 'Custom Furniture & Kitchens']

type Tab = 'overview' | 'leads' | 'calls' | 'reviews' | 'settings'
type LeadMeta = Pick<InquiryItem, 'status' | 'adminNotes' | 'followUpDate'>

const DEFAULT_SETTINGS: StudioSettings = {
  contactEmail: 'satwikaarchitects@gmail.com',
  contactPhone: '+91 99080 01558',
  whatsappPhone: '+91 99080 01558',
  locationAddress: 'Block 21, F-1, Vignanpuri Colony, Vidya Nagar, Hyderabad - 44',
  latitude: 17.489842,
  longitude: 78.400996,
  rates2BHK: 'Bespoke Urban Residence (Custom Estimate)',
  rates3BHK: 'Bespoke Luxury Flat (Custom Estimate)',
  rates4BHKVilla: 'Bespoke Villa & Estate (Custom Estimate)',
}

/* ------------------------------------------------------------------ */
/* Local cache helpers (data never "vanishes" between server restarts) */
/* ------------------------------------------------------------------ */

function readLS<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}
function writeLS(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

function dedupeInquiries(items: InquiryItem[]): InquiryItem[] {
  const seenIds = new Set<string>()
  const seenContent = new Set<string>()
  const out: InquiryItem[] = []
  for (const item of items) {
    if (!item) continue
    const key = `${(item.phone || '').replace(/\D/g, '')}_${(item.name || '').toLowerCase().trim()}_${(item.message || '').toLowerCase().trim().slice(0, 30)}`
    if (!seenIds.has(item.id) && !seenContent.has(key)) {
      seenIds.add(item.id)
      seenContent.add(key)
      out.push(item)
    }
  }
  return out
}

function mergeById<T extends { id: string }>(primary: T[], secondary: T[]): T[] {
  const ids = new Set(primary.map((x) => x.id))
  return [...primary, ...secondary.filter((x) => !ids.has(x.id))]
}

/** Apply lead status / notes saved in this browser when the server has none (e.g. after a restart). */
function applyLeadMeta(items: InquiryItem[]): InquiryItem[] {
  const meta = readLS<Record<string, LeadMeta>>('said_inquiry_meta', {})
  return items.map((i) => {
    const m = meta[i.id]
    if (!m) return { ...i, status: i.status || 'New' }
    return {
      ...i,
      status: i.status && i.status !== 'New' ? i.status : m.status || i.status || 'New',
      adminNotes: i.adminNotes || m.adminNotes,
      followUpDate: i.followUpDate || m.followUpDate,
    }
  })
}

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

/* ================================================================== */

export default function AdminDashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<Tab>('overview')
  const [search, setSearch] = useState('')
  const [syncing, setSyncing] = useState(false)
  const [lastSync, setLastSync] = useState<Date | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  const [calls, setCalls] = useState<ScheduledCall[]>([])
  const [inquiries, setInquiries] = useState<InquiryItem[]>([])
  const [reviews, setReviews] = useState<ReviewItem[]>([])
  const [settings, setSettings] = useState<StudioSettings>(DEFAULT_SETTINGS)
  const [savedSettings, setSavedSettings] = useState<StudioSettings>(DEFAULT_SETTINGS)

  // Filters
  const [leadFilter, setLeadFilter] = useState<'All' | LeadStatus>('All')
  const [leadSort, setLeadSort] = useState<'newest' | 'oldest'>('newest')
  const [callFilter, setCallFilter] = useState<'Upcoming' | 'All' | ScheduledCall['status']>('Upcoming')
  const [callView, setCallView] = useState<'list' | 'calendar'>('list')
  const [calendarDay, setCalendarDay] = useState('')
  const [reviewFilter, setReviewFilter] = useState<'All' | 'Published' | 'Hidden'>('All')

  // Overlays
  const [openLeadId, setOpenLeadId] = useState<string | null>(null)
  const [confirm, setConfirm] = useState<{ title: string; text: string; onConfirm: () => void } | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  // Call modal
  const emptyCall = () => ({
    clientName: '',
    clientPhone: '',
    clientEmail: '',
    location: '',
    serviceRequired: 'Interior Architecture',
    estimatedBudget: '',
    scheduledDate: addDays(localISODate(), 1),
    scheduledTime: '11:30 AM',
    notes: '',
  })
  const [callModal, setCallModal] = useState(false)
  const [callForm, setCallForm] = useState(emptyCall)

  // Review modal
  const emptyReview = { author: '', role: 'Client', location: 'Hyderabad', project: 'Residential Interiors', quote: '', rating: 5, published: true }
  const [reviewModal, setReviewModal] = useState(false)
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null)
  const [reviewForm, setReviewForm] = useState(emptyReview)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 3200)
  }, [])

  /* ---------------------------- data ------------------------------ */

  const fetchAllData = useCallback(async () => {
    // 1. Instant paint from the browser cache
    const cachedCalls = mergeById(readLS<ScheduledCall[]>('said_custom_calls', []), readLS<ScheduledCall[]>('said_cached_calls', []))
    if (cachedCalls.length) setCalls(cachedCalls)
    const cachedInq = dedupeInquiries([...readLS<InquiryItem[]>('said_custom_inquiries', []), ...readLS<InquiryItem[]>('said_cached_inquiries', [])])
    if (cachedInq.length) setInquiries(applyLeadMeta(cachedInq))
    const cachedRev = mergeById(readLS<ReviewItem[]>('said_custom_reviews', []), readLS<ReviewItem[]>('said_cached_reviews', []))
    if (cachedRev.length) setReviews(cachedRev)
    const cachedSettings = readLS<StudioSettings | null>('said_cached_settings', null)
    if (cachedSettings) {
      setSettings(cachedSettings)
      setSavedSettings(cachedSettings)
    }

    // 2. Live data from the server, merged with the local cache
    setSyncing(true)
    try {
      const [callsRes, inqRes, revRes, setRes] = await Promise.all([
        fetch('/api/admin/schedule-call', { cache: 'no-store' }),
        fetch('/api/admin/inquiries', { cache: 'no-store' }),
        fetch('/api/admin/reviews', { cache: 'no-store' }),
        fetch('/api/admin/settings', { cache: 'no-store' }),
      ])
      if (callsRes.status === 401 || inqRes.status === 401) {
        router.push('/admin/login')
        return
      }
      const [callsData, inqData, revData, setData] = await Promise.all([callsRes.json(), inqRes.json(), revRes.json(), setRes.json()])

      if (callsData.success && Array.isArray(callsData.calls)) {
        const merged = mergeById(readLS<ScheduledCall[]>('said_custom_calls', []), callsData.calls)
        setCalls(merged)
        writeLS('said_cached_calls', merged)
      }
      if (inqData.success && Array.isArray(inqData.inquiries)) {
        const merged = applyLeadMeta(dedupeInquiries([...readLS<InquiryItem[]>('said_custom_inquiries', []), ...inqData.inquiries]))
        setInquiries(merged)
        writeLS('said_cached_inquiries', merged)
      }
      if (revData.success && Array.isArray(revData.reviews)) {
        const merged = mergeById(readLS<ReviewItem[]>('said_custom_reviews', []), revData.reviews)
        setReviews(merged)
        writeLS('said_cached_reviews', merged)
      }
      if (setData.success && setData.settings) {
        setSettings(setData.settings)
        setSavedSettings(setData.settings)
        writeLS('said_cached_settings', setData.settings)
      }
      setLastSync(new Date())
    } catch (err) {
      console.warn('Admin data sync warning:', err)
    } finally {
      setSyncing(false)
    }
  }, [router])

  // Auth guard + first load
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const active = sessionStorage.getItem('said_admin_session_active') === '1'
        const authRes = await fetch('/api/admin/check-auth', { cache: 'no-store' })
        if (!authRes.ok || !active) {
          await fetch('/api/admin/logout', { method: 'POST' }).catch(() => {})
          try {
            sessionStorage.removeItem('said_admin_session_active')
          } catch {}
          router.push('/admin/login')
          return
        }
        await fetchAllData()
      } catch {
        router.push('/admin/login')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [router, fetchAllData])

  // Refresh on focus + every 60s
  useEffect(() => {
    const onFocus = () => fetchAllData()
    window.addEventListener('focus', onFocus)
    const t = setInterval(() => document.visibilityState === 'visible' && fetchAllData(), 60_000)
    return () => {
      window.removeEventListener('focus', onFocus)
      clearInterval(t)
    }
  }, [fetchAllData])

  // Auto-logout after 15 minutes idle
  useEffect(() => {
    let idle: ReturnType<typeof setTimeout>
    const reset = () => {
      clearTimeout(idle)
      idle = setTimeout(async () => {
        try {
          sessionStorage.removeItem('said_admin_session_active')
        } catch {}
        await fetch('/api/admin/logout', { method: 'POST' }).catch(() => {})
        showToast('Signed out after 15 minutes of inactivity')
        setTimeout(() => router.push('/admin/login'), 1200)
      }, 15 * 60 * 1000)
    }
    const evts = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart']
    evts.forEach((e) => window.addEventListener(e, reset))
    reset()
    return () => {
      clearTimeout(idle)
      evts.forEach((e) => window.removeEventListener(e, reset))
    }
  }, [router, showToast])

  // "/" focuses search
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)) {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  const handleLogout = async () => {
    try {
      sessionStorage.removeItem('said_admin_session_active')
    } catch {}
    await fetch('/api/admin/logout', { method: 'POST' }).catch(() => {})
    router.push('/admin/login')
  }

  /* --------------------------- leads ------------------------------ */

  const updateLead = async (id: string, patch: LeadMeta, message?: string) => {
    setInquiries((prev) => {
      const next = prev.map((i) => (i.id === id ? { ...i, ...patch } : i))
      writeLS('said_cached_inquiries', next)
      return next
    })
    const meta = readLS<Record<string, LeadMeta>>('said_inquiry_meta', {})
    meta[id] = { ...(meta[id] || {}), ...patch }
    writeLS('said_inquiry_meta', meta)
    if (message) showToast(message)
    try {
      await fetch('/api/admin/inquiries', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, ...patch }) })
    } catch (err) {
      console.warn('Lead update sync warning:', err)
    }
  }

  const deleteLead = async (id: string) => {
    setInquiries((prev) => {
      const next = prev.filter((i) => i.id !== id)
      writeLS('said_cached_inquiries', next)
      writeLS('said_custom_inquiries', readLS<InquiryItem[]>('said_custom_inquiries', []).filter((c) => c.id !== id))
      return next
    })
    setOpenLeadId(null)
    showToast('Enquiry removed')
    try {
      await fetch(`/api/admin/inquiries?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
    } catch {}
  }

  const exportLeads = () => {
    if (!inquiries.length) return showToast('No enquiries to export')
    const csv = toCSV(
      ['Received', 'Name', 'Phone', 'Email', 'Location', 'Service', 'Budget', 'Status', 'Follow-up', 'Notes', 'Message', 'Map'],
      inquiries.map((i) => [new Date(i.submittedAt).toLocaleString('en-IN'), i.name, i.phone, i.email, i.location, i.service, i.budget, i.status || 'New', i.followUpDate, i.adminNotes, i.message, i.googleMapsUrl])
    )
    downloadFile(`said-enquiries-${localISODate()}.csv`, csv)
    showToast('Enquiries exported')
  }

  /* --------------------------- calls ------------------------------ */

  const openCallModal = (prefill?: Partial<ReturnType<typeof emptyCall>>) => {
    setCallForm({ ...emptyCall(), ...prefill })
    setCallModal(true)
  }

  const saveCall = async (e: React.FormEvent) => {
    e.preventDefault()
    const f = callForm
    if (!f.clientName.trim() || !f.clientPhone.trim()) return
    const newCall: ScheduledCall = {
      id: `call-${Date.now()}`,
      clientName: f.clientName.trim(),
      clientPhone: f.clientPhone.trim(),
      clientEmail: f.clientEmail.trim(),
      location: f.location.trim() || 'Hyderabad',
      serviceRequired: f.serviceRequired,
      estimatedBudget: f.estimatedBudget.trim() || 'To be discussed',
      scheduledDate: f.scheduledDate,
      scheduledTime: f.scheduledTime,
      notes: f.notes.trim(),
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    }
    setCalls((prev) => {
      const next = [newCall, ...prev]
      writeLS('said_cached_calls', next)
      writeLS('said_custom_calls', [newCall, ...readLS<ScheduledCall[]>('said_custom_calls', [])])
      return next
    })
    setCallModal(false)
    showToast(`Consultation booked for ${dayLabel(newCall.scheduledDate)}, ${newCall.scheduledTime}`)
    try {
      const res = await fetch('/api/admin/schedule-call', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newCall) })
      const data = await res.json()
      // The API always creates as Pending: store the server id and confirm it
      if (data?.call?.id) {
        const serverId = data.call.id as string
        setCalls((prev) => {
          const next = prev.map((c) => (c.id === newCall.id ? { ...c, id: serverId } : c))
          writeLS('said_cached_calls', next)
          writeLS('said_custom_calls', readLS<ScheduledCall[]>('said_custom_calls', []).map((c) => (c.id === newCall.id ? { ...c, id: serverId } : c)))
          return next
        })
        await fetch('/api/admin/schedule-call', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: serverId, status: 'Confirmed' }) })
      }
    } catch {}
  }

  const setCallStatus = async (id: string, status: ScheduledCall['status']) => {
    setCalls((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, status } : c))
      writeLS('said_cached_calls', next)
      writeLS('said_custom_calls', readLS<ScheduledCall[]>('said_custom_calls', []).map((c) => (c.id === id ? { ...c, status } : c)))
      return next
    })
    showToast(`Marked as ${status.toLowerCase()}`)
    try {
      await fetch('/api/admin/schedule-call', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status }) })
    } catch {}
  }

  const deleteCall = async (id: string) => {
    setCalls((prev) => {
      const next = prev.filter((c) => c.id !== id)
      writeLS('said_cached_calls', next)
      writeLS('said_custom_calls', readLS<ScheduledCall[]>('said_custom_calls', []).filter((c) => c.id !== id))
      return next
    })
    showToast('Consultation deleted')
    try {
      await fetch(`/api/admin/schedule-call?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
    } catch {}
  }

  const exportCalls = () => {
    if (!calls.length) return showToast('No consultations to export')
    const csv = toCSV(
      ['Date', 'Time', 'Status', 'Client', 'Phone', 'Email', 'Location', 'Service', 'Budget', 'Notes'],
      calls.map((c) => [c.scheduledDate, c.scheduledTime, c.status, c.clientName, c.clientPhone, c.clientEmail, c.location, c.serviceRequired, c.estimatedBudget, c.notes])
    )
    downloadFile(`said-consultations-${localISODate()}.csv`, csv)
    showToast('Consultations exported')
  }

  /* -------------------------- reviews ----------------------------- */

  const openReview = (r?: ReviewItem) => {
    if (r) {
      setEditingReviewId(r.id)
      setReviewForm({ author: r.author, role: r.role, location: r.location, project: r.project, quote: r.quote, rating: r.rating, published: r.published })
    } else {
      setEditingReviewId(null)
      setReviewForm(emptyReview)
    }
    setReviewModal(true)
  }

  const persistReviews = (next: ReviewItem[], changed?: ReviewItem, removedId?: string) => {
    writeLS('said_cached_reviews', next)
    let custom = readLS<ReviewItem[]>('said_custom_reviews', [])
    if (removedId) custom = custom.filter((c) => c.id !== removedId)
    if (changed) custom = custom.some((c) => c.id === changed.id) ? custom.map((c) => (c.id === changed.id ? changed : c)) : custom
    writeLS('said_custom_reviews', custom)
    window.dispatchEvent(new Event('storage'))
  }

  const saveReview = async (e: React.FormEvent) => {
    e.preventDefault()
    const f = reviewForm
    if (!f.author.trim() || !f.quote.trim()) return
    if (editingReviewId) {
      const existing = reviews.find((r) => r.id === editingReviewId)
      const updated: ReviewItem = { ...(existing as ReviewItem), ...f, author: f.author.trim(), quote: f.quote.trim() }
      setReviews((prev) => {
        const next = prev.map((r) => (r.id === editingReviewId ? updated : r))
        persistReviews(next, updated)
        return next
      })
      setReviewModal(false)
      showToast('Review updated')
      try {
        await fetch('/api/admin/reviews', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) })
      } catch {}
    } else {
      setReviewModal(false)
      try {
        const res = await fetch('/api/admin/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
        const data = await res.json()
        const created: ReviewItem = data?.review || { ...f, id: `rev-${Date.now()}`, createdAt: localISODate() }
        setReviews((prev) => {
          const next = [created, ...prev.filter((r) => r.id !== created.id)]
          writeLS('said_cached_reviews', next)
          writeLS('said_custom_reviews', [created, ...readLS<ReviewItem[]>('said_custom_reviews', [])])
          window.dispatchEvent(new Event('storage'))
          return next
        })
        showToast(f.published ? 'Review added and live on the website' : 'Review saved as hidden')
      } catch {
        showToast('Could not save the review')
      }
    }
  }

  const toggleReview = async (r: ReviewItem) => {
    const updated = { ...r, published: !r.published }
    setReviews((prev) => {
      const next = prev.map((x) => (x.id === r.id ? updated : x))
      persistReviews(next, updated)
      return next
    })
    showToast(updated.published ? 'Review is now live on the website' : 'Review hidden from the website')
    try {
      await fetch('/api/admin/reviews', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: r.id, published: updated.published }) })
    } catch {}
  }

  const deleteReview = async (id: string) => {
    setReviews((prev) => {
      const next = prev.filter((r) => r.id !== id)
      persistReviews(next, undefined, id)
      return next
    })
    showToast('Review deleted')
    try {
      await fetch(`/api/admin/reviews?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
    } catch {}
  }

  /* -------------------------- settings ---------------------------- */

  const settingsDirty = JSON.stringify(settings) !== JSON.stringify(savedSettings)

  const saveSettings = async (e?: React.FormEvent) => {
    e?.preventDefault()
    try {
      const res = await fetch('/api/admin/settings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(settings) })
      const data = await res.json()
      if (data.success) {
        setSavedSettings(data.settings || settings)
        writeLS('said_cached_settings', data.settings || settings)
        showToast('Studio settings saved, the website uses them now')
      } else showToast(data.error || 'Could not save settings')
    } catch {
      showToast('Could not save settings')
    }
  }

  const useMyLocation = () => {
    if (!navigator.geolocation) return showToast('Location is not available in this browser')
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setSettings((s) => ({ ...s, latitude: Number(p.coords.latitude.toFixed(6)), longitude: Number(p.coords.longitude.toFixed(6)) }))
        showToast('Location filled in. Save to apply it.')
      },
      () => showToast('Location permission was denied')
    )
  }

  const backupAll = () => {
    downloadFile(
      `said-admin-backup-${localISODate()}.json`,
      JSON.stringify({ exportedAt: new Date().toISOString(), inquiries, calls, reviews, settings: savedSettings }, null, 2),
      'application/json'
    )
    showToast('Backup downloaded')
  }

  /* -------------------------- derived ----------------------------- */

  const today = localISODate()
  const q = search.toLowerCase().trim()
  const match = (fields: (string | undefined)[]) => !q || fields.some((f) => (f || '').toLowerCase().includes(q))

  const leadCounts = useMemo(() => {
    const m: Record<string, number> = { All: inquiries.length }
    LEAD_STATUSES.forEach((s) => (m[s] = inquiries.filter((i) => (i.status || 'New') === s).length))
    return m
  }, [inquiries])

  const filteredLeads = useMemo(() => {
    const list = inquiries.filter(
      (i) => (leadFilter === 'All' || (i.status || 'New') === leadFilter) && match([i.name, i.phone, i.email, i.location, i.service, i.budget, i.message, i.adminNotes])
    )
    return list.sort((a, b) => {
      const d = new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      return leadSort === 'newest' ? d : -d
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inquiries, leadFilter, leadSort, q])

  const sortedCalls = useMemo(() => [...calls].sort((a, b) => (a.scheduledDate + a.scheduledTime).localeCompare(b.scheduledDate + b.scheduledTime)), [calls])
  const upcomingCalls = sortedCalls.filter((c) => c.scheduledDate >= today && (c.status === 'Pending' || c.status === 'Confirmed'))

  const filteredCalls = useMemo(() => {
    let list = sortedCalls
    if (calendarDay) list = list.filter((c) => c.scheduledDate === calendarDay)
    else if (callFilter === 'Upcoming') list = list.filter((c) => c.scheduledDate >= today && c.status !== 'Cancelled' && c.status !== 'Completed')
    else if (callFilter !== 'All') list = list.filter((c) => c.status === callFilter)
    if (callFilter === 'All' && !calendarDay) list = [...list].reverse()
    return list.filter((c) => match([c.clientName, c.clientPhone, c.clientEmail, c.location, c.serviceRequired, c.notes]))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortedCalls, callFilter, calendarDay, q, today])

  const filteredReviews = reviews.filter(
    (r) => (reviewFilter === 'All' || (reviewFilter === 'Published' ? r.published : !r.published)) && match([r.author, r.role, r.location, r.project, r.quote])
  )

  // KPIs
  const last7 = inquiries.filter((i) => localISODate(new Date(i.submittedAt)) > addDays(today, -7)).length
  const prev7 = inquiries.filter((i) => {
    const d = localISODate(new Date(i.submittedAt))
    return d > addDays(today, -14) && d <= addDays(today, -7)
  }).length
  const openPipeline = inquiries.filter((i) => !['Won', 'Lost'].includes(i.status || 'New')).length
  const newLeads = leadCounts['New'] || 0
  const callsThisWeek = upcomingCalls.filter((c) => c.scheduledDate <= addDays(today, 7)).length
  const pendingCalls = calls.filter((c) => c.status === 'Pending').length
  const published = reviews.filter((r) => r.published)
  const avgRating = published.length ? published.reduce((s, r) => s + (r.rating || 0), 0) / published.length : 0
  const won = leadCounts['Won'] || 0
  const closed = won + (leadCounts['Lost'] || 0)

  const daily = useMemo(() => {
    const days = Array.from({ length: 30 }, (_, i) => addDays(today, i - 29))
    const counts = new Map<string, number>()
    inquiries.forEach((i) => {
      const d = localISODate(new Date(i.submittedAt))
      counts.set(d, (counts.get(d) || 0) + 1)
    })
    return days.map((date) => ({ date, count: counts.get(date) || 0 }))
  }, [inquiries, today])

  const followUps = inquiries
    .filter((i) => i.followUpDate && i.followUpDate <= today && !['Won', 'Lost'].includes(i.status || 'New'))
    .sort((a, b) => (a.followUpDate || '').localeCompare(b.followUpDate || ''))

  const openLead = inquiries.find((i) => i.id === openLeadId) || null

  /* --------------------------- render ----------------------------- */

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f3f0ea]">
        <img src="/images/satwika-logo.png" alt="SAID" className="h-14 w-auto animate-pulse" />
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8a6531]">Opening your studio desk…</p>
      </div>
    )
  }

  const NAV: { id: Tab; label: string; icon: typeof Inbox; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'leads', label: 'Enquiries', icon: Inbox, badge: newLeads },
    { id: 'calls', label: 'Consultations', icon: CalendarDays, badge: pendingCalls },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'settings', label: 'Studio settings', icon: Settings },
  ]

  const TITLES: Record<Tab, [string, string]> = {
    overview: [`${greeting()}, Satwika`, new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })],
    leads: ['Enquiries', 'Every contact form and consultation request, tracked from first call to handover'],
    calls: ['Consultations', 'Site visits and calls booked with clients'],
    reviews: ['Client reviews', 'What appears on the Testimonials page'],
    settings: ['Studio settings', 'Contact details and location used across the website'],
  }

  const goLeads = (f: 'All' | LeadStatus = 'All') => {
    setLeadFilter(f)
    setTab('leads')
  }

  return (
    <div className="min-h-screen bg-[#f3f0ea] font-sans text-[#1c211e] lining-nums selection:bg-[#c8a165]/40">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-[130] flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-[#1c211e] px-5 py-3 text-sm text-[#f3f0ea] shadow-2xl"
          >
            <CheckCircle2 className="h-4 w-4 text-[#c8a165]" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[256px] flex-col bg-[#1c211e] text-[#e9e4da] lg:flex">
        <Link href="/" className="m-4 flex items-center justify-center rounded-xl bg-[#f3f0ea] px-4 py-4" title="Open the website">
          <img src="/images/satwika-logo.png" alt="Satwika Architecture & Interior Design" className="h-12 w-auto object-contain" />
        </Link>
        <p className="px-6 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8f877a]">Studio desk</p>
        <nav className="flex-1 space-y-1 px-3">
          {NAV.map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={cx(
                'group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition cursor-pointer',
                tab === id ? 'bg-white/[0.08] text-white' : 'text-[#bdb5a8] hover:bg-white/[0.04] hover:text-white'
              )}
            >
              {tab === id && <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-[#c8a165]" />}
              <Icon className={cx('h-[18px] w-[18px]', tab === id ? 'text-[#c8a165]' : 'text-[#8f877a] group-hover:text-[#c8a165]')} />
              <span className="flex-1 text-left">{label}</span>
              {!!badge && <span className="rounded-full bg-[#c8a165] px-2 py-0.5 text-[10px] font-bold text-[#1c211e] tabular-nums lining-nums">{badge}</span>}
            </button>
          ))}
        </nav>
        <div className="space-y-1 border-t border-white/10 p-3">
          <Link href="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#bdb5a8] hover:bg-white/[0.04] hover:text-white">
            <Globe className="h-[18px] w-[18px] text-[#8f877a]" /> View website <ArrowUpRight className="ml-auto h-3.5 w-3.5" />
          </Link>
          <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#bdb5a8] hover:bg-white/[0.04] hover:text-white cursor-pointer">
            <LogOut className="h-[18px] w-[18px] text-[#8f877a]" /> Sign out
          </button>
          <div className="mt-2 flex items-center gap-3 rounded-lg bg-white/[0.04] px-3 py-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c8a165] font-serif text-sm font-semibold text-[#1c211e]">S</div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">Satwika Architects</p>
              <p className="truncate text-[11px] text-[#8f877a]">{savedSettings.contactEmail}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 border-b border-[#e2ddd3] bg-[#f3f0ea]/90 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/">
            <img src="/images/satwika-logo.png" alt="SAID" className="h-9 w-auto" />
          </Link>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-2">
          {NAV.map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={cx('flex flex-none items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold cursor-pointer', tab === id ? 'bg-[#1c211e] text-white' : 'text-[#4d4943]')}
            >
              <Icon className="h-3.5 w-3.5" /> {label}
              {!!badge && <span className="rounded-full bg-[#c8a165] px-1.5 text-[10px] text-[#1c211e]">{badge}</span>}
            </button>
          ))}
        </nav>
      </header>

      <div className="lg:pl-[256px]">
        <main className="mx-auto max-w-[1280px] px-4 pb-24 pt-6 sm:px-8 lg:pt-10">
          {/* Page header */}
          <div className="mb-8 flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8a6531]">Satwika · Admin</p>
              <h1 className="font-serif text-[34px] leading-[1.05] text-[#1c211e] sm:text-[42px]">{TITLES[tab][0]}</h1>
              <p className="mt-1.5 text-sm text-[#615c54]">{TITLES[tab][1]}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {tab !== 'settings' && tab !== 'overview' && (
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8d877d]" />
                  <input ref={searchRef} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, phone, area…" className={cx(inputCls, 'pl-10 pr-9')} />
                  {search ? (
                    <button onClick={() => setSearch('')} aria-label="Clear search" className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#8d877d] hover:text-[#1c211e] cursor-pointer">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-[#ddd6c9] px-1.5 text-[10px] text-[#8d877d] sm:block">/</kbd>
                  )}
                </div>
              )}
              <Button onClick={() => fetchAllData()} title={lastSync ? `Last synced ${lastSync.toLocaleTimeString('en-IN')}` : 'Sync'}>
                <RefreshCw className={cx('h-4 w-4', syncing && 'animate-spin')} />
                <span className="hidden sm:inline">{syncing ? 'Syncing' : lastSync ? `Synced ${lastSync.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}` : 'Sync'}</span>
              </Button>
              {tab === 'leads' && (
                <Button onClick={exportLeads}>
                  <Download className="h-4 w-4" /> Export
                </Button>
              )}
              {tab === 'calls' && (
                <>
                  <Button onClick={exportCalls}>
                    <Download className="h-4 w-4" /> Export
                  </Button>
                  <Button variant="primary" onClick={() => openCallModal()}>
                    <Plus className="h-4 w-4" /> Book consultation
                  </Button>
                </>
              )}
              {tab === 'reviews' && (
                <Button variant="primary" onClick={() => openReview()}>
                  <Plus className="h-4 w-4" /> Add review
                </Button>
              )}
              {tab === 'overview' && (
                <Button variant="primary" onClick={() => openCallModal()}>
                  <CalendarPlus className="h-4 w-4" /> Book consultation
                </Button>
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}>
              {/* ============================ OVERVIEW ============================ */}
              {tab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
                    <Kpi
                      label="New enquiries · 7 days"
                      value={last7}
                      icon={<Inbox className="h-4 w-4" />}
                      foot={
                        last7 === prev7 ? (
                          <span>Same as the week before</span>
                        ) : (
                          <span className={cx('inline-flex items-center gap-1', last7 > prev7 ? 'text-[#2d5e34]' : 'text-[#8a3a30]')}>
                            {last7 > prev7 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                            {Math.abs(last7 - prev7)} {last7 > prev7 ? 'more' : 'fewer'} than last week
                          </span>
                        )
                      }
                      onClick={() => goLeads('All')}
                    />
                    <Kpi label="Open leads" value={openPipeline} icon={<Users className="h-4 w-4" />} foot={<span>{newLeads} still need a first call</span>} onClick={() => goLeads('New')} />
                    <Kpi label="Consultations · next 7 days" value={callsThisWeek} icon={<CalendarDays className="h-4 w-4" />} foot={<span>{pendingCalls} waiting for confirmation</span>} onClick={() => setTab('calls')} />
                    <Kpi
                      label="Average rating"
                      value={avgRating ? avgRating.toFixed(1) : '–'}
                      icon={<Star className="h-4 w-4" />}
                      foot={<span>{published.length} reviews live on the site</span>}
                      onClick={() => setTab('reviews')}
                    />
                  </div>

                  <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
                    <Card>
                      <SectionTitle title="Enquiries, last 30 days" hint={`${daily.reduce((s, d) => s + d.count, 0)} in total · hover a bar for the day`} />
                      <DailyBars data={daily} />
                    </Card>

                    <Card>
                      <SectionTitle title="Lead pipeline" hint={closed ? `${Math.round((won / closed) * 100)}% of closed leads won` : 'Move leads along as you talk to clients'} />
                      <div className="space-y-2.5">
                        {LEAD_STATUSES.map((s) => {
                          const n = leadCounts[s] || 0
                          const pct = inquiries.length ? (n / inquiries.length) * 100 : 0
                          return (
                            <button key={s} onClick={() => goLeads(s)} className="group flex w-full items-center gap-3 text-left cursor-pointer">
                              <span className="w-[84px] flex-none">
                                <Pill label={s} style={LEAD_STYLE[s]} />
                              </span>
                              <span className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-[#ece7de]">
                                <span className="absolute inset-y-0 left-0 rounded-full bg-[#a87a3d] transition-all group-hover:bg-[#1c211e]" style={{ width: `${pct}%` }} />
                              </span>
                              <span className="w-6 text-right text-sm font-semibold tabular-nums lining-nums">{n}</span>
                            </button>
                          )
                        })}
                      </div>
                    </Card>
                  </div>

                  <div className="grid gap-6 xl:grid-cols-3">
                    <Card className="xl:col-span-1">
                      <SectionTitle
                        title="Coming up"
                        hint="Next consultations"
                        action={
                          <button onClick={() => setTab('calls')} className="text-xs font-semibold text-[#8a6531] hover:underline cursor-pointer">
                            See all
                          </button>
                        }
                      />
                      {upcomingCalls.length === 0 ? (
                        <p className="py-6 text-center text-sm text-[#615c54]">Nothing booked yet.</p>
                      ) : (
                        <ul className="divide-y divide-[#ebe6dc]">
                          {upcomingCalls.slice(0, 5).map((c) => (
                            <li key={c.id} className="flex items-center gap-3 py-3">
                              <div className="flex h-11 w-11 flex-none flex-col items-center justify-center rounded-lg bg-[#f1e7d6] leading-none text-[#6b4c24]">
                                <span className="text-[9px] font-bold uppercase">{fmtDate(c.scheduledDate, { month: 'short' })}</span>
                                <span className="font-serif text-lg">{Number(c.scheduledDate.slice(8))}</span>
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold">{c.clientName}</p>
                                <p className="truncate text-xs text-[#615c54]">
                                  {dayLabel(c.scheduledDate)} · {c.scheduledTime}
                                </p>
                              </div>
                              <Pill label={c.status} style={CALL_STYLE[c.status]} />
                            </li>
                          ))}
                        </ul>
                      )}
                    </Card>

                    <Card className="xl:col-span-1">
                      <SectionTitle title="Follow-ups due" hint="Leads you planned to call back" action={<Bell className="h-4 w-4 text-[#8a6531]" />} />
                      {followUps.length === 0 ? (
                        <p className="py-6 text-center text-sm text-[#615c54]">You are all caught up. Set a follow-up date on any enquiry to see it here.</p>
                      ) : (
                        <ul className="divide-y divide-[#ebe6dc]">
                          {followUps.slice(0, 5).map((i) => (
                            <li key={i.id}>
                              <button onClick={() => setOpenLeadId(i.id)} className="flex w-full items-center gap-3 py-3 text-left cursor-pointer">
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-semibold">{i.name}</p>
                                  <p className={cx('text-xs', (i.followUpDate || '') < today ? 'text-[#8a3a30]' : 'text-[#615c54]')}>
                                    {(i.followUpDate || '') < today ? 'Overdue since ' : 'Due '}
                                    {dayLabel(i.followUpDate || '')}
                                  </p>
                                </div>
                                <Pill label={i.status || 'New'} style={LEAD_STYLE[i.status || 'New']} />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </Card>

                    <Card className="xl:col-span-1">
                      <SectionTitle
                        title="Latest enquiries"
                        action={
                          <button onClick={() => goLeads('All')} className="text-xs font-semibold text-[#8a6531] hover:underline cursor-pointer">
                            See all
                          </button>
                        }
                      />
                      {inquiries.length === 0 ? (
                        <p className="py-6 text-center text-sm text-[#615c54]">No enquiries yet.</p>
                      ) : (
                        <ul className="divide-y divide-[#ebe6dc]">
                          {[...inquiries]
                            .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
                            .slice(0, 5)
                            .map((i) => (
                              <li key={i.id}>
                                <button onClick={() => setOpenLeadId(i.id)} className="flex w-full items-center gap-3 py-3 text-left cursor-pointer">
                                  <Avatar name={i.name} />
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold">{i.name}</p>
                                    <p className="truncate text-xs text-[#615c54]">
                                      {i.service || 'General enquiry'} · {relativeTime(i.submittedAt)}
                                    </p>
                                  </div>
                                  {(i.status || 'New') === 'New' && <span className="h-2 w-2 rounded-full bg-[#b8873f]" aria-label="New" />}
                                </button>
                              </li>
                            ))}
                        </ul>
                      )}
                    </Card>
                  </div>
                </div>
              )}

              {/* ============================ LEADS ============================ */}
              {tab === 'leads' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {(['All', ...LEAD_STATUSES] as const).map((s) => (
                        <Chip key={s} active={leadFilter === s} onClick={() => setLeadFilter(s)} count={leadCounts[s] || 0}>
                          {s}
                        </Chip>
                      ))}
                    </div>
                    <select value={leadSort} onChange={(e) => setLeadSort(e.target.value as 'newest' | 'oldest')} className={cx(inputCls, '!w-auto !py-2 !text-xs')}>
                      <option value="newest">Newest first</option>
                      <option value="oldest">Oldest first</option>
                    </select>
                  </div>

                  {filteredLeads.length === 0 ? (
                    <EmptyState
                      icon={<Inbox className="h-5 w-5" />}
                      title={inquiries.length ? 'No enquiries match' : 'No enquiries yet'}
                      text={inquiries.length ? 'Try another status or clear the search.' : 'When someone fills the contact form or books a consultation on the website, it shows up here.'}
                    />
                  ) : (
                    <Card padded={false} className="overflow-hidden">
                      {/* desktop table */}
                      <table className="hidden w-full text-left text-sm md:table">
                        <thead className="border-b border-[#e8e2d7] bg-[#f6f2ea] text-[11px] font-semibold uppercase tracking-wider text-[#7a746a]">
                          <tr>
                            <th className="px-5 py-3">Client</th>
                            <th className="px-4 py-3">Project</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Received</th>
                            <th className="px-4 py-3 text-right">Quick actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#ebe6dc]">
                          {filteredLeads.map((i) => (
                            <tr key={i.id} onClick={() => setOpenLeadId(i.id)} className="cursor-pointer transition hover:bg-[#f6f2ea]">
                              <td className="px-5 py-3.5">
                                <div className="flex items-center gap-3">
                                  <Avatar name={i.name} />
                                  <div className="min-w-0">
                                    <p className="truncate font-semibold">{i.name}</p>
                                    <p className="truncate text-xs text-[#615c54]">{i.phone}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="max-w-[260px] px-4 py-3.5">
                                <p className="truncate">{i.service || 'General enquiry'}</p>
                                <p className="truncate text-xs text-[#615c54]">{[i.location, i.budget].filter(Boolean).join(' · ') || '—'}</p>
                              </td>
                              <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                                <StatusSelect value={i.status || 'New'} onChange={(s) => updateLead(i.id, { status: s }, `${i.name} moved to ${s}`)} />
                                {i.followUpDate && (
                                  <p className={cx('mt-1 flex items-center gap-1 text-[11px]', i.followUpDate < today ? 'text-[#8a3a30]' : 'text-[#615c54]')}>
                                    <Bell className="h-3 w-3" /> {dayLabel(i.followUpDate)}
                                  </p>
                                )}
                              </td>
                              <td className="whitespace-nowrap px-4 py-3.5 text-xs text-[#615c54]">{relativeTime(i.submittedAt)}</td>
                              <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                                <div className="flex justify-end gap-1.5">
                                  <LinkButton size="sm" variant="whatsapp" href={waLink(i.phone, `Hello ${i.name}, thank you for contacting Satwika Architecture & Interior Design. `)} target="_blank" rel="noreferrer" title="WhatsApp">
                                    <MessageCircle className="h-3.5 w-3.5" />
                                  </LinkButton>
                                  <LinkButton size="sm" href={`tel:${i.phone}`} title="Call">
                                    <Phone className="h-3.5 w-3.5" />
                                  </LinkButton>
                                  <Button size="sm" onClick={() => setOpenLeadId(i.id)}>
                                    Open
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      {/* mobile cards */}
                      <ul className="divide-y divide-[#ebe6dc] md:hidden">
                        {filteredLeads.map((i) => (
                          <li key={i.id} className="p-4" onClick={() => setOpenLeadId(i.id)}>
                            <div className="flex items-start gap-3">
                              <Avatar name={i.name} />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="truncate font-semibold">{i.name}</p>
                                  <Pill label={i.status || 'New'} style={LEAD_STYLE[i.status || 'New']} />
                                </div>
                                <p className="truncate text-xs text-[#615c54]">
                                  {i.service || 'General enquiry'} · {relativeTime(i.submittedAt)}
                                </p>
                                {i.message && <p className="mt-1.5 line-clamp-2 text-sm text-[#4d4943]">{i.message}</p>}
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  )}
                </div>
              )}

              {/* ========================= CONSULTATIONS ========================= */}
              {tab === 'calls' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {(['Upcoming', 'All', ...CALL_STATUSES] as const).map((s) => (
                        <Chip
                          key={s}
                          active={!calendarDay && callFilter === s}
                          onClick={() => {
                            setCalendarDay('')
                            setCallFilter(s)
                          }}
                          count={s === 'Upcoming' ? upcomingCalls.length : s === 'All' ? calls.length : calls.filter((c) => c.status === s).length}
                        >
                          {s}
                        </Chip>
                      ))}
                    </div>
                    <div className="flex rounded-lg bg-white p-1 ring-1 ring-inset ring-[#e2ddd3]">
                      <button onClick={() => setCallView('list')} className={cx('flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer', callView === 'list' ? 'bg-[#1c211e] text-white' : 'text-[#4d4943]')}>
                        <List className="h-3.5 w-3.5" /> List
                      </button>
                      <button onClick={() => setCallView('calendar')} className={cx('flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer', callView === 'calendar' ? 'bg-[#1c211e] text-white' : 'text-[#4d4943]')}>
                        <CalendarRange className="h-3.5 w-3.5" /> Calendar
                      </button>
                    </div>
                  </div>

                  <div className={cx('grid gap-6', callView === 'calendar' && 'xl:grid-cols-[360px_1fr]')}>
                    {callView === 'calendar' && (
                      <Card className="h-fit xl:sticky xl:top-6">
                        <MonthCalendar calls={calls} selected={calendarDay} onSelect={setCalendarDay} />
                        <p className="mt-3 text-xs text-[#615c54]">{calendarDay ? `Showing ${dayLabel(calendarDay)}. Tap the day again to clear.` : 'Tap a day to see its consultations.'}</p>
                      </Card>
                    )}

                    <div className="space-y-3">
                      {filteredCalls.length === 0 ? (
                        <EmptyState
                          icon={<CalendarDays className="h-5 w-5" />}
                          title={calendarDay ? `Nothing on ${dayLabel(calendarDay)}` : 'No consultations here'}
                          text="Book a site visit or call and it will appear in this list and on the calendar."
                          action={
                            <Button variant="primary" onClick={() => openCallModal(calendarDay ? { scheduledDate: calendarDay } : undefined)}>
                              <Plus className="h-4 w-4" /> Book consultation
                            </Button>
                          }
                        />
                      ) : (
                        filteredCalls.map((c) => (
                          <Card key={c.id} padded={false} className="p-4 sm:p-5">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                              <div className={cx('flex w-full flex-none items-center gap-3 rounded-lg px-3 py-2 sm:w-[112px] sm:flex-col sm:items-start sm:gap-0', c.scheduledDate === today ? 'bg-[#1c211e] text-[#f3f0ea]' : 'bg-[#f1e7d6] text-[#4a3418]')}>
                                <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">{dayLabel(c.scheduledDate)}</span>
                                <span className="font-serif text-xl leading-tight">{c.scheduledTime}</span>
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="font-serif text-xl leading-tight">{c.clientName}</p>
                                  <Pill label={c.status} style={CALL_STYLE[c.status]} />
                                </div>
                                <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#615c54]">
                                  <span className="flex items-center gap-1">
                                    <Phone className="h-3 w-3" /> {c.clientPhone}
                                  </span>
                                  {c.location && (
                                    <span className="flex items-center gap-1">
                                      <MapPin className="h-3 w-3" /> {c.location}
                                    </span>
                                  )}
                                  <span>{c.serviceRequired}</span>
                                  {c.estimatedBudget && <span>Budget {c.estimatedBudget}</span>}
                                </div>
                                {c.notes && <p className="mt-2 rounded-lg bg-[#f6f2ea] px-3 py-2 text-sm text-[#4d4943]">{c.notes}</p>}
                                <div className="mt-3 flex flex-wrap gap-1.5">
                                  {c.status === 'Pending' && (
                                    <Button size="sm" variant="primary" onClick={() => setCallStatus(c.id, 'Confirmed')}>
                                      <CheckCircle2 className="h-3.5 w-3.5" /> Confirm
                                    </Button>
                                  )}
                                  {(c.status === 'Confirmed' || c.status === 'Pending') && (
                                    <Button size="sm" onClick={() => setCallStatus(c.id, 'Completed')}>
                                      Mark done
                                    </Button>
                                  )}
                                  <LinkButton
                                    size="sm"
                                    variant="whatsapp"
                                    target="_blank"
                                    rel="noreferrer"
                                    href={waLink(c.clientPhone, `Hello ${c.clientName}, this is Satwika Architecture & Interior Design confirming your consultation on ${fmtDate(c.scheduledDate, { weekday: 'long', day: 'numeric', month: 'long' })} at ${c.scheduledTime}.`)}
                                  >
                                    <MessageCircle className="h-3.5 w-3.5" /> Remind
                                  </LinkButton>
                                  <LinkButton size="sm" href={googleCalendarLink(c)} target="_blank" rel="noreferrer">
                                    <CalendarPlus className="h-3.5 w-3.5" /> Google Calendar
                                  </LinkButton>
                                  {c.status !== 'Cancelled' && c.status !== 'Completed' && (
                                    <Button size="sm" variant="ghost" onClick={() => setCallStatus(c.id, 'Cancelled')}>
                                      Cancel
                                    </Button>
                                  )}
                                  {(c.status === 'Cancelled' || c.status === 'Completed') && (
                                    <Button size="sm" variant="ghost" onClick={() => setCallStatus(c.id, 'Pending')}>
                                      Reopen
                                    </Button>
                                  )}
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="ml-auto text-[#9a3b2f]"
                                    aria-label="Delete consultation"
                                    onClick={() => setConfirm({ title: 'Delete this consultation?', text: `The booking for ${c.clientName} on ${dayLabel(c.scheduledDate)} will be removed for good.`, onConfirm: () => deleteCall(c.id) })}
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </Card>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ============================ REVIEWS ============================ */}
              {tab === 'reviews' && (
                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <Card className="flex items-center gap-4">
                      <p className="font-serif text-5xl leading-none">{avgRating ? avgRating.toFixed(1) : '–'}</p>
                      <div>
                        <Stars value={Math.round(avgRating)} />
                        <p className="mt-1 text-xs text-[#615c54]">Average of live reviews</p>
                      </div>
                    </Card>
                    <Card className="flex items-center gap-4">
                      <Eye className="h-6 w-6 text-[#2d5e34]" />
                      <div>
                        <p className="font-serif text-3xl leading-none">{published.length}</p>
                        <p className="text-xs text-[#615c54]">Live on the website</p>
                      </div>
                    </Card>
                    <Card className="flex items-center gap-4">
                      <EyeOff className="h-6 w-6 text-[#8d877d]" />
                      <div>
                        <p className="font-serif text-3xl leading-none">{reviews.length - published.length}</p>
                        <p className="text-xs text-[#615c54]">Hidden</p>
                      </div>
                    </Card>
                  </div>

                  <div className="flex gap-2">
                    {(['All', 'Published', 'Hidden'] as const).map((s) => (
                      <Chip key={s} active={reviewFilter === s} onClick={() => setReviewFilter(s)} count={s === 'All' ? reviews.length : s === 'Published' ? published.length : reviews.length - published.length}>
                        {s === 'Published' ? 'Live' : s}
                      </Chip>
                    ))}
                  </div>

                  {filteredReviews.length === 0 ? (
                    <EmptyState icon={<Star className="h-5 w-5" />} title="No reviews here" text="Add a review from a happy client and choose whether it shows on the website." />
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                      {filteredReviews.map((r) => (
                        <Card key={r.id} className={cx('flex flex-col', !r.published && 'opacity-75')}>
                          <div className="flex items-start justify-between gap-3">
                            <Stars value={r.rating} />
                            <label className="flex items-center gap-2 text-xs font-semibold text-[#4d4943] cursor-pointer">
                              {r.published ? 'Live' : 'Hidden'}
                              <Toggle checked={r.published} onChange={() => toggleReview(r)} label={`Show ${r.author}'s review on the website`} />
                            </label>
                          </div>
                          <Quote className="mt-4 h-5 w-5 text-[#c8a165]" />
                          <p className="mt-2 flex-1 font-serif text-lg leading-snug text-[#2a2d28]">{r.quote}</p>
                          <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#ebe6dc] pt-4">
                            <div className="min-w-0">
                              <p className="truncate font-semibold">{r.author}</p>
                              <p className="truncate text-xs text-[#615c54]">
                                {r.role} · {r.project}
                              </p>
                              <p className="truncate text-xs text-[#8d877d]">{r.location}</p>
                            </div>
                            <div className="flex flex-none gap-1">
                              <Button size="sm" onClick={() => openReview(r)}>
                                <Pencil className="h-3.5 w-3.5" /> Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-[#9a3b2f]"
                                aria-label="Delete review"
                                onClick={() => setConfirm({ title: 'Delete this review?', text: `${r.author}'s review will be removed from the website and from this list.`, onConfirm: () => deleteReview(r.id) })}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ============================ SETTINGS ============================ */}
              {tab === 'settings' && (
                <form onSubmit={saveSettings} className="grid gap-6 xl:grid-cols-[1fr_340px]">
                  <div className="space-y-6">
                    <Card>
                      <SectionTitle title="Contact details" hint="Shown in the footer, contact page and the WhatsApp button" />
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Email" required>
                          <input type="email" required value={settings.contactEmail} onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })} className={inputCls} />
                        </Field>
                        <Field label="Phone" required>
                          <input required value={settings.contactPhone} onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })} className={inputCls} />
                        </Field>
                        <Field label="WhatsApp number" required hint="With country code, e.g. +91 99080 01558">
                          <div className="flex gap-2">
                            <input required value={settings.whatsappPhone || ''} onChange={(e) => setSettings({ ...settings, whatsappPhone: e.target.value })} className={inputCls} />
                            <LinkButton href={waLink(settings.whatsappPhone || settings.contactPhone, 'Test message from the SAID admin panel')} target="_blank" rel="noreferrer" title="Open this number in WhatsApp">
                              Test
                            </LinkButton>
                          </div>
                        </Field>
                      </div>
                    </Card>

                    <Card>
                      <SectionTitle title="Studio location" hint="Used for directions on the contact page" />
                      <div className="space-y-4">
                        <Field label="Address" required>
                          <textarea rows={2} required value={settings.locationAddress} onChange={(e) => setSettings({ ...settings, locationAddress: e.target.value })} className={inputCls} />
                        </Field>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <Field label="Latitude">
                            <input type="number" step="any" value={settings.latitude} onChange={(e) => setSettings({ ...settings, latitude: parseFloat(e.target.value) })} className={inputCls} />
                          </Field>
                          <Field label="Longitude">
                            <input type="number" step="any" value={settings.longitude} onChange={(e) => setSettings({ ...settings, longitude: parseFloat(e.target.value) })} className={inputCls} />
                          </Field>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <LinkButton href={`https://www.google.com/maps?q=${settings.latitude},${settings.longitude}`} target="_blank" rel="noreferrer">
                            <MapPin className="h-4 w-4" /> Check pin on Google Maps <ExternalLink className="h-3.5 w-3.5" />
                          </LinkButton>
                          <Button type="button" variant="ghost" onClick={useMyLocation}>
                            <LocateFixed className="h-4 w-4" /> Use my current location
                          </Button>
                        </div>
                      </div>
                    </Card>

                    <Card>
                      <SectionTitle title="Estimate guidelines" hint="Wording shown for each project size" />
                      <div className="space-y-4">
                        <Field label="Apartment / urban residence">
                          <input value={settings.rates2BHK} onChange={(e) => setSettings({ ...settings, rates2BHK: e.target.value })} className={inputCls} />
                        </Field>
                        <Field label="Full residence / luxury flat">
                          <input value={settings.rates3BHK} onChange={(e) => setSettings({ ...settings, rates3BHK: e.target.value })} className={inputCls} />
                        </Field>
                        <Field label="Villa & estate fit-out">
                          <input value={settings.rates4BHKVilla} onChange={(e) => setSettings({ ...settings, rates4BHKVilla: e.target.value })} className={inputCls} />
                        </Field>
                      </div>
                    </Card>
                  </div>

                  <div className="space-y-6">
                    <Card className="xl:sticky xl:top-6">
                      <SectionTitle title="Save changes" />
                      <p className="text-sm text-[#615c54]">{settingsDirty ? 'You have unsaved changes.' : 'Everything is saved.'}</p>
                      <div className="mt-4 flex gap-2">
                        <Button type="submit" variant="primary" disabled={!settingsDirty} className="flex-1">
                          <Save className="h-4 w-4" /> Save settings
                        </Button>
                        {settingsDirty && (
                          <Button type="button" onClick={() => setSettings(savedSettings)}>
                            Undo
                          </Button>
                        )}
                      </div>
                    </Card>
                    <Card>
                      <SectionTitle title="Your data" hint="Keep a copy of everything in the admin" />
                      <div className="flex flex-col gap-2">
                        <Button type="button" onClick={exportLeads}>
                          <Download className="h-4 w-4" /> Enquiries (Excel CSV)
                        </Button>
                        <Button type="button" onClick={exportCalls}>
                          <Download className="h-4 w-4" /> Consultations (Excel CSV)
                        </Button>
                        <Button type="button" onClick={backupAll}>
                          <Download className="h-4 w-4" /> Full backup (JSON)
                        </Button>
                      </div>
                    </Card>
                    <Card>
                      <SectionTitle title="Security" />
                      <ul className="space-y-2 text-sm text-[#4d4943]">
                        <li className="flex gap-2">
                          <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-[#2d5e34]" /> Signed session that expires after 12 hours
                        </li>
                        <li className="flex gap-2">
                          <Clock className="mt-0.5 h-4 w-4 flex-none text-[#2d5e34]" /> Signs out after 15 minutes without activity
                        </li>
                        <li className="flex gap-2">
                          <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-[#2d5e34]" /> Locks for 15 minutes after 5 wrong passwords
                        </li>
                      </ul>
                      <Button type="button" variant="danger" className="mt-4 w-full" onClick={handleLogout}>
                        <LogOut className="h-4 w-4" /> Sign out now
                      </Button>
                    </Card>
                  </div>
                </form>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* ======================== Lead drawer ======================== */}
      <Drawer open={!!openLead} onClose={() => setOpenLeadId(null)} label="Enquiry details">
        {openLead && (
          <LeadDetail
            key={openLead.id}
            lead={openLead}
            onClose={() => setOpenLeadId(null)}
            onUpdate={(patch, msg) => updateLead(openLead.id, patch, msg)}
            onBook={() => {
              openCallModal({
                clientName: openLead.name,
                clientPhone: openLead.phone,
                clientEmail: openLead.email,
                location: openLead.location,
                estimatedBudget: openLead.budget,
                serviceRequired: SERVICES.includes(openLead.service) ? openLead.service : 'Interior Architecture',
                notes: openLead.message?.slice(0, 300) || '',
              })
              if ((openLead.status || 'New') === 'New' || openLead.status === 'Contacted') updateLead(openLead.id, { status: 'Site visit' })
              setOpenLeadId(null)
            }}
            onDelete={() => setConfirm({ title: 'Delete this enquiry?', text: `${openLead.name}'s enquiry and your notes on it will be removed for good.`, onConfirm: () => deleteLead(openLead.id) })}
            copy={(text, what) => {
              navigator.clipboard?.writeText(text).then(() => showToast(`${what} copied`))
            }}
          />
        )}
      </Drawer>

      {/* ======================== Call modal ======================== */}
      <Modal open={callModal} onClose={() => setCallModal(false)} title="Book a consultation" subtitle="It is saved as confirmed. Send the client a WhatsApp reminder from the list.">
        <form onSubmit={saveCall} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Client name" required>
              <input required autoFocus value={callForm.clientName} onChange={(e) => setCallForm({ ...callForm, clientName: e.target.value })} className={inputCls} placeholder="e.g. Ramesh Goud" />
            </Field>
            <Field label="Phone" required>
              <input required value={callForm.clientPhone} onChange={(e) => setCallForm({ ...callForm, clientPhone: e.target.value })} className={inputCls} placeholder="+91 …" />
            </Field>
            <Field label="Email">
              <input type="email" value={callForm.clientEmail} onChange={(e) => setCallForm({ ...callForm, clientEmail: e.target.value })} className={inputCls} />
            </Field>
            <Field label="Site location">
              <input value={callForm.location} onChange={(e) => setCallForm({ ...callForm, location: e.target.value })} className={inputCls} placeholder="e.g. Jubilee Hills" />
            </Field>
            <Field label="Date" required>
              <input type="date" required min={today} value={callForm.scheduledDate} onChange={(e) => setCallForm({ ...callForm, scheduledDate: e.target.value })} className={inputCls} />
            </Field>
            <Field label="Time" required>
              <select value={callForm.scheduledTime} onChange={(e) => setCallForm({ ...callForm, scheduledTime: e.target.value })} className={inputCls}>
                {TIME_SLOTS.map((t) => {
                  const taken = calls.some((c) => c.scheduledDate === callForm.scheduledDate && c.scheduledTime === t && c.status !== 'Cancelled')
                  return (
                    <option key={t} value={t}>
                      {t}
                      {taken ? ' · already booked' : ''}
                    </option>
                  )
                })}
              </select>
            </Field>
            <Field label="Service">
              <select value={callForm.serviceRequired} onChange={(e) => setCallForm({ ...callForm, serviceRequired: e.target.value })} className={inputCls}>
                {SERVICES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field label="Budget">
              <input value={callForm.estimatedBudget} onChange={(e) => setCallForm({ ...callForm, estimatedBudget: e.target.value })} className={inputCls} placeholder="e.g. ₹25 lakh" />
            </Field>
          </div>
          <Field label="Notes">
            <textarea rows={3} value={callForm.notes} onChange={(e) => setCallForm({ ...callForm, notes: e.target.value })} className={inputCls} placeholder="What the client wants, site access, family members joining…" />
          </Field>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" onClick={() => setCallModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              <CalendarPlus className="h-4 w-4" /> Book it
            </Button>
          </div>
        </form>
      </Modal>

      {/* ======================== Review modal ======================== */}
      <Modal open={reviewModal} onClose={() => setReviewModal(false)} title={editingReviewId ? 'Edit review' : 'Add a review'} width="max-w-3xl">
        <form onSubmit={saveReview} className="grid gap-6 md:grid-cols-[1fr_280px]">
          <div className="space-y-4">
            <Field label="Client name" required>
              <input required value={reviewForm.author} onChange={(e) => setReviewForm({ ...reviewForm, author: e.target.value })} className={inputCls} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Role">
                <input value={reviewForm.role} onChange={(e) => setReviewForm({ ...reviewForm, role: e.target.value })} className={inputCls} placeholder="Villa owner" />
              </Field>
              <Field label="Location">
                <input value={reviewForm.location} onChange={(e) => setReviewForm({ ...reviewForm, location: e.target.value })} className={inputCls} />
              </Field>
            </div>
            <Field label="Project">
              <input value={reviewForm.project} onChange={(e) => setReviewForm({ ...reviewForm, project: e.target.value })} className={inputCls} />
            </Field>
            <Field label="What they said" required hint={`${reviewForm.quote.length} characters`}>
              <textarea required rows={4} value={reviewForm.quote} onChange={(e) => setReviewForm({ ...reviewForm, quote: e.target.value })} className={inputCls} />
            </Field>
            <Field label="Rating">
              <StarPicker value={reviewForm.rating} onChange={(v) => setReviewForm({ ...reviewForm, rating: v })} />
            </Field>
            <label className="flex items-center gap-3 text-sm font-semibold cursor-pointer">
              <Toggle checked={reviewForm.published} onChange={() => setReviewForm({ ...reviewForm, published: !reviewForm.published })} label="Show on website" />
              Show on the website
            </label>
          </div>
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#8d877d]">Preview</p>
            <div className="rounded-xl bg-[#1c211e] p-5 text-[#f3f0ea]">
              <Stars value={reviewForm.rating} />
              <p className="mt-3 font-serif text-lg italic leading-snug">“{reviewForm.quote || 'The client’s words will appear here.'}”</p>
              <p className="mt-4 text-sm font-semibold">{reviewForm.author || 'Client name'}</p>
              <p className="text-xs text-[#c8bfae]">{[reviewForm.role, reviewForm.location].filter(Boolean).join(' · ')}</p>
            </div>
            <div className="mt-5 flex gap-2">
              <Button type="button" className="flex-1" onClick={() => setReviewModal(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" className="flex-1">
                Save
              </Button>
            </div>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!confirm} title={confirm?.title || ''} text={confirm?.text || ''} onConfirm={() => confirm?.onConfirm()} onClose={() => setConfirm(null)} />
    </div>
  )
}

/* ================================================================== */
/* Pieces                                                              */
/* ================================================================== */

function Kpi({ label, value, icon, foot, onClick }: { label: string; value: number | string; icon: React.ReactNode; foot: React.ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="group rounded-xl border border-[#e2ddd3] bg-[#fbf9f5] p-4 text-left transition hover:border-[#c8a165] hover:shadow-[0_18px_40px_-28px_rgba(28,33,30,0.45)] sm:p-5 cursor-pointer">
      <div className="flex items-center justify-between text-[#615c54]">
        <span className="text-[11px] font-semibold uppercase tracking-wider">{label}</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f1e7d6] text-[#8a6531]">{icon}</span>
      </div>
      <p className="mt-3 font-serif text-[44px] leading-none tabular-nums lining-nums text-[#1c211e]">{value}</p>
      <p className="mt-2 text-xs text-[#615c54]">{foot}</p>
    </button>
  )
}

function Avatar({ name }: { name: string }) {
  const initials = (name || '?')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('')
  return <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#e9dfcd] text-xs font-bold text-[#6b4c24]">{initials || '?'}</span>
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cx('relative h-6 w-11 flex-none rounded-full transition cursor-pointer', checked ? 'bg-[#2d5e34]' : 'bg-[#cfc8bb]')}
    >
      <span className={cx('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all', checked ? 'left-[22px]' : 'left-0.5')} />
    </button>
  )
}

function StatusSelect({ value, onChange }: { value: LeadStatus; onChange: (s: LeadStatus) => void }) {
  const st = LEAD_STYLE[value]
  return (
    <span className={cx('relative inline-flex items-center rounded-full ring-1 ring-inset', st.pill)}>
      <span className={cx('pointer-events-none absolute left-2.5 h-1.5 w-1.5 rounded-full', st.dot)} />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as LeadStatus)}
        aria-label="Lead status"
        className="cursor-pointer appearance-none rounded-full bg-transparent py-1 pl-6 pr-6 text-[11px] font-semibold focus:outline-none"
      >
        {LEAD_STATUSES.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-2 text-[9px]">▾</span>
    </span>
  )
}

function LeadDetail({
  lead,
  onClose,
  onUpdate,
  onBook,
  onDelete,
  copy,
}: {
  lead: InquiryItem
  onClose: () => void
  onUpdate: (patch: LeadMeta, msg?: string) => void
  onBook: () => void
  onDelete: () => void
  copy: (text: string, what: string) => void
}) {
  const [notes, setNotes] = useState(lead.adminNotes || '')
  const status = lead.status || 'New'
  const notesDirty = notes !== (lead.adminNotes || '')
  const first = (lead.name || '').split(' ')[0]
  const templates = [
    { label: 'Thank you', text: `Hello ${first}, thank you for contacting Satwika Architecture & Interior Design. We have received your enquiry${lead.service ? ` for ${lead.service}` : ''} and will call you shortly.` },
    { label: 'Ask for site visit', text: `Hello ${first}, this is Satwika Architecture & Interior Design. We would love to visit your site${lead.location ? ` in ${lead.location}` : ''}. Which day and time suits you this week?` },
    { label: 'Quote follow-up', text: `Hello ${first}, just checking whether you had a chance to go through our design proposal. Happy to walk you through it or adjust anything.` },
  ]

  return (
    <>
      <div className="flex items-start justify-between gap-4 border-b border-[#e8e2d7] px-6 py-5">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a6531]">Enquiry · {relativeTime(lead.submittedAt)}</p>
          <h2 className="mt-1 truncate font-serif text-3xl leading-tight">{lead.name}</h2>
          <p className="text-sm text-[#615c54]">{lead.service || 'General enquiry'}</p>
        </div>
        <button onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-[#615c54] hover:bg-[#efeae1] cursor-pointer">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
        {/* Status stepper */}
        <div>
          <p className="mb-2 text-[12px] font-semibold text-[#3a3833]">Stage</p>
          <div className="flex flex-wrap gap-1.5">
            {LEAD_STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => onUpdate({ status: s }, `Moved to ${s}`)}
                className={cx('rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer', s === status ? 'bg-[#1c211e] text-white' : 'bg-white text-[#4d4943] ring-1 ring-inset ring-[#e2ddd3] hover:ring-[#c9bfae]')}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="divide-y divide-[#ebe6dc] rounded-xl border border-[#e2ddd3] bg-white">
          {[
            { icon: Phone, value: lead.phone, label: 'Phone', href: `tel:${lead.phone}` },
            { icon: Mail, value: lead.email, label: 'Email', href: `mailto:${lead.email}` },
            { icon: MapPin, value: lead.location, label: 'Location', href: lead.googleMapsUrl || (lead.location ? `https://www.google.com/maps/search/${encodeURIComponent(lead.location)}` : '') },
          ]
            .filter((r) => r.value)
            .map(({ icon: Icon, value, label, href }) => (
              <div key={label} className="flex items-center gap-3 px-4 py-3">
                <Icon className="h-4 w-4 flex-none text-[#8a6531]" />
                <a href={href} target={label === 'Location' ? '_blank' : undefined} rel="noreferrer" className="min-w-0 flex-1 truncate text-sm hover:underline">
                  {value}
                </a>
                <button onClick={() => copy(value, label)} aria-label={`Copy ${label}`} className="rounded p-1 text-[#8d877d] hover:bg-[#f3eee5] hover:text-[#1c211e] cursor-pointer">
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          {lead.budget && (
            <div className="flex items-center gap-3 px-4 py-3 text-sm">
              <span className="w-4 text-center font-semibold text-[#8a6531]">₹</span> Budget: {lead.budget}
            </div>
          )}
          {lead.coordinates && lead.googleMapsUrl && (
            <a href={lead.googleMapsUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 px-4 py-3 text-sm text-[#8a6531] hover:underline">
              <LocateFixed className="h-4 w-4" /> Open shared GPS location <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>

        {lead.message && (
          <div>
            <p className="mb-2 text-[12px] font-semibold text-[#3a3833]">Their message</p>
            <p className="whitespace-pre-line rounded-xl bg-[#f1ece3] px-4 py-3 font-serif text-lg leading-snug text-[#2a2d28]">{lead.message}</p>
          </div>
        )}

        {/* WhatsApp templates */}
        <div>
          <p className="mb-2 text-[12px] font-semibold text-[#3a3833]">Reply on WhatsApp</p>
          <div className="flex flex-wrap gap-1.5">
            {templates.map((t) => (
              <LinkButton key={t.label} size="sm" variant="whatsapp" href={waLink(lead.phone, t.text)} target="_blank" rel="noreferrer" onClick={() => status === 'New' && onUpdate({ status: 'Contacted' })}>
                <MessageCircle className="h-3.5 w-3.5" /> {t.label}
              </LinkButton>
            ))}
          </div>
        </div>

        {/* Follow-up */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Follow-up date" hint="Shows on the Overview when it is due">
            <input type="date" value={lead.followUpDate || ''} onChange={(e) => onUpdate({ followUpDate: e.target.value }, e.target.value ? `Follow-up set for ${dayLabel(e.target.value)}` : 'Follow-up cleared')} className={inputCls} />
          </Field>
          <div className="flex items-end gap-1.5">
            {[1, 3, 7].map((d) => (
              <Button key={d} size="sm" onClick={() => onUpdate({ followUpDate: addDays(localISODate(), d) }, `Follow-up set for ${dayLabel(addDays(localISODate(), d))}`)}>
                +{d}d
              </Button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <Field label="Private notes" hint="Only visible here in the admin">
          <textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Call summary, family needs, materials they liked…" className={inputCls} />
        </Field>
        {notesDirty && (
          <div className="-mt-3 flex justify-end gap-2">
            <Button size="sm" variant="ghost" onClick={() => setNotes(lead.adminNotes || '')}>
              Discard
            </Button>
            <Button size="sm" variant="primary" onClick={() => onUpdate({ adminNotes: notes }, 'Notes saved')}>
              <Save className="h-3.5 w-3.5" /> Save notes
            </Button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 border-t border-[#e8e2d7] bg-[#f6f2ea] px-6 py-4">
        <Button variant="ghost" className="text-[#9a3b2f]" onClick={onDelete}>
          <Trash2 className="h-4 w-4" /> Delete
        </Button>
        <div className="ml-auto flex gap-2">
          <LinkButton href={`tel:${lead.phone}`}>
            <Phone className="h-4 w-4" /> Call
          </LinkButton>
          <Button variant="primary" onClick={onBook}>
            <CalendarPlus className="h-4 w-4" /> Book consultation
          </Button>
        </div>
      </div>
    </>
  )
}
