import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const displayFont = localFont({
  src: [
    {
      path: '../public/fonts/cormorant-garamond-normal.woff2',
      weight: '300 700',
      style: 'normal',
    },
    {
      path: '../public/fonts/cormorant-garamond-italic.woff2',
      weight: '300 700',
      style: 'italic',
    },
  ],
  variable: '--font-serif',
  display: 'swap',
})

const bodyFont = localFont({
  src: [
    {
      path: '../public/fonts/manrope-normal.woff2',
      weight: '200 800',
      style: 'normal',
    },
  ],
  variable: '--font-sans',
  display: 'swap',
})

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : 'https://satwikaarchitects.com'

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: 'SAID — Satwika Architecture & Interior Design | Hyderabad',
  description: 'Satwika Architecture & Interior Design transforms residential and commercial spaces with thoughtful architecture, interior design and turnkey execution in Hyderabad.',
  keywords: ['interior design', 'interior architecture', 'fit-out', 'Satwika Architecture', 'Hyderabad', 'Bengaluru', 'turnkey execution'],
  openGraph: {
    title: 'SAID — Satwika Architecture & Interior Design',
    description: 'Satwika Architecture & Interior Design — Spaces made to be lived in, not simply looked at.',
    url: 'https://satwikaarchitects.com',
    siteName: 'SAID Studio',
    images: [
      {
        url: '/images/satwika-logo.png',
        width: 1200,
        height: 630,
        alt: 'Satwika Architecture & Interior Design Logo',
      },
    ],
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/images/satwika-logo.png' },
      { url: '/favicon.ico' }
    ],
    shortcut: '/images/satwika-logo.png',
    apple: '/images/satwika-logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1c211e',
}

import SmoothScroll from '@/components/SmoothScroll'
import AutoReveal from '@/components/AutoReveal'
import Interactions from '@/components/Interactions'
import WhatsAppButton from '@/components/WhatsAppButton'
import ScrollProgressBar from '@/components/ScrollProgressBar'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable} antialiased relative s-grain`}>
        <ScrollProgressBar />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <AutoReveal />
        <Interactions />
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

