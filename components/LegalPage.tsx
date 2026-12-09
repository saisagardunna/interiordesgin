import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

/** Shared layout for the Privacy and Terms pages: same navbar, footer and type as the rest of the site. */
export default function LegalPage({
  title,
  italic,
  children,
  other,
}: {
  title: string
  italic: string
  children: React.ReactNode
  other: { label: string; href: string }
}) {
  return (
    <main className="min-h-screen bg-[var(--chalk)] text-[var(--kadappa)] overflow-x-hidden">
      <Navbar />

      <section className="px-6 md:px-12 lg:px-16 pt-36 md:pt-44 pb-20 md:pb-28">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="s-label mb-6 flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-current" />
              Legal
            </p>
            <h1 className="font-serif font-normal text-[clamp(2.6rem,5vw,4.6rem)] leading-[1] tracking-[-0.035em]">
              {title} <i className="italic text-[var(--brass-deep)]">{italic}</i>
            </h1>
            <div className="mt-10 space-y-6 text-[16px] md:text-[17px] leading-[1.75] text-[#4b4741] max-w-2xl [&_a]:text-[var(--kadappa)] [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-[var(--brass)] [&_h2]:!text-[var(--kadappa)] [&_h2]:font-serif [&_h2]:!text-[1.6rem] [&_h2]:!leading-tight [&_h2]:pt-4">
              {children}
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#e2ddd3] pt-8 text-sm font-semibold">
              <Link href="/" className="s-link">
                <ArrowLeft className="w-4 h-4" /> Back home
              </Link>
              <Link href={other.href} className="s-link">
                {other.label} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-32 rounded-[6px] border border-[#e2ddd3] bg-[var(--chalk-raised)] p-8">
              <p className="s-label mb-4">Questions?</p>
              <p className="font-serif text-2xl leading-snug">Talk to the SAID studio directly.</p>
              <dl className="mt-6 space-y-4 text-[15px]">
                <div>
                  <dt className="text-[12px] font-semibold text-[var(--brass-deep)]">Email</dt>
                  <dd>
                    <a href="mailto:satwikaarchitects@gmail.com" className="s-link">satwikaarchitects@gmail.com</a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-[var(--brass-deep)]">Phone</dt>
                  <dd>
                    <a href="tel:+919908001558" className="s-link">+91 99080 01558</a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-[var(--brass-deep)]">Studio</dt>
                  <dd className="text-[#4b4741]">Block 21, F-1, Vignanpuri Colony, Vidya Nagar, Hyderabad 500044</dd>
                </div>
              </dl>
              <Link href="/contact" className="s-btn s-btn-dark mt-8">
                Contact us <ArrowUpRight />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  )
}
