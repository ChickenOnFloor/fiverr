import type { Metadata } from 'next'
import { Anton, Barlow } from 'next/font/google'
import './globals.css'
import { ConceptTag } from '@/components/shared/ConceptTag'
import { SmoothScroll } from '@/components/shared/SmoothScroll'

const sans = Barlow({ variable: '--font-barlow', subsets: ['latin'], weight: ['400', '600', '700'] })
const display = Anton({ variable: '--font-anton', subsets: ['latin'], weight: '400' })

export const metadata: Metadata = {
  title: 'Northpace — Strength studio (concept)',
  description: 'A concept site for a made-up fitness studio, with a filterable timetable and booking.',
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
