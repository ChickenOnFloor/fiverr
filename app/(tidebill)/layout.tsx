import type { Metadata } from 'next'
import { Manrope, Sora } from 'next/font/google'
import './globals.css'
import { ConceptTag } from '@/components/shared/ConceptTag'
import { SmoothScroll } from '@/components/shared/SmoothScroll'

const sans = Manrope({ variable: '--font-manrope', subsets: ['latin'] })
const display = Sora({ variable: '--font-sora', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Tidebill — Invoices that get paid (concept)',
  description: 'A concept landing page for a made-up invoicing app, with a working invoice builder.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} antialiased`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <ConceptTag />
      </body>
    </html>
  )
}
