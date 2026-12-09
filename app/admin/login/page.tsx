'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Lock, Mail, ArrowRight, ShieldCheck, Eye, EyeOff, ArrowLeft, Loader2 } from 'lucide-react'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [capsLock, setCapsLock] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (data.success) {
        try {
          sessionStorage.setItem('said_admin_session_active', '1')
        } catch {}
        router.push('/admin')
      } else {
        setErrorMsg(data.error || 'That email and password do not match.')
        setLoading(false)
      }
    } catch {
      setErrorMsg('Could not reach the server. Check your connection and try again.')
      setLoading(false)
    }
  }

  const inputCls =
    'w-full rounded-lg border border-[#ddd6c9] bg-white py-3 pl-11 pr-4 text-[15px] text-[#1c211e] placeholder:text-[#a39d92] transition focus:border-[#8a6531] focus:outline-none focus:ring-4 focus:ring-[#c8a165]/20'

  return (
    <main className="grid min-h-screen bg-[#f3f0ea] font-sans text-[#1c211e] lg:grid-cols-[1.1fr_1fr]">
      {/* Photo side */}
      <div className="relative hidden overflow-hidden bg-[#1c211e] lg:block">
        <motion.img
          src="/images/courtyard/tt-house-psa-architecture_2.jpg"
          alt="The Courtyard Residence by Satwika"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c211e] via-[#1c211e]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-12 text-[#f3f0ea]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#c8a165]">Studio desk</p>
          <p className="mt-3 max-w-md font-serif text-[40px] leading-[1.08]">
            Every enquiry, site visit and review, <em className="text-[#e6cf9e]">in one quiet place.</em>
          </p>
          <p className="mt-4 text-sm text-[#c8bfae]">The Courtyard Residence · Jubilee Hills</p>
        </div>
      </div>

      {/* Form side */}
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#615c54] hover:text-[#1c211e]">
            <ArrowLeft className="h-4 w-4" /> Back to website
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto my-auto w-full max-w-[400px] py-10"
        >
          <img src="/images/satwika-logo.png" alt="Satwika Architecture & Interior Design" className="mb-10 h-16 w-auto" />
          <h1 className="font-serif text-[40px] leading-[1.05]">Welcome back</h1>
          <p className="mt-2 text-sm text-[#615c54]">Sign in to manage enquiries, consultations, reviews and studio details.</p>

          {errorMsg && (
            <div role="alert" className="mt-6 rounded-lg border border-[#ebcdc8] bg-[#f9ebe8] px-4 py-3 text-sm text-[#8a3a30]">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#3a3833]">Email</span>
              <span className="relative block">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8d877d]" />
                <input type="email" autoComplete="username" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@satwika.com" className={inputCls} />
              </span>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-[#3a3833]">Password</span>
              <span className="relative block">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8d877d]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyUp={(e) => setCapsLock(e.getModifierState?.('CapsLock') ?? false)}
                  placeholder="Your admin password"
                  className={`${inputCls} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-[#8d877d] hover:bg-[#f3eee5] hover:text-[#1c211e] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
              {capsLock && <span className="mt-1.5 block text-xs text-[#8a6531]">Caps Lock is on</span>}
            </label>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1c211e] py-3.5 text-sm font-semibold text-[#f3f0ea] shadow-sm transition hover:bg-[#2c332e] disabled:opacity-70 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Signing in…
                </>
              ) : (
                <>
                  Sign in <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 flex items-center gap-2 text-xs text-[#7a746a]">
            <ShieldCheck className="h-4 w-4 text-[#2d5e34]" /> Private area. Sessions end when the browser closes or after 15 idle minutes.
          </p>
        </motion.div>

        <p className="text-center text-xs text-[#8d877d]">© {new Date().getFullYear()} Satwika Architecture & Interior Design</p>
      </div>
    </main>
  )
}
