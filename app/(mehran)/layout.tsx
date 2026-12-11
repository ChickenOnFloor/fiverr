import type { Metadata, Viewport } from 'next'
import { Big_Shoulders, Instrument_Serif, Manrope, Noto_Nastaliq_Urdu } from 'next/font/google'
import './globals.css'
import { SmoothScroll } from '@/components/shared/SmoothScroll'

const sans = Manrope({ variable: '--font-manrope', subsets: ['latin'] })
const display = Big_Shoulders({ variable: '--font-shoulders', subsets: ['latin'], adjustFontFallback: false })
const serif = Instrument_Serif({ variable: '--font-instrument', subsets: ['latin'], weight: '400', style: 'italic' })
const urdu = Noto_Nastaliq_Urdu({ variable: '--font-nastaliq', subsets: ['arabic'], weight: '500' })

export const metadata: Metadata = {
  title: 'Redesign concept (not the official site) — Mehran Ice Cream',
  description: 'Falooda, kulfi, gelato and ice cream cakes from Nagan Chowrangi, North Karachi.',
  robots: { index: false, follow: false }, // a concept must not compete with the real site in search
}

export const viewport: Viewport = { themeColor: '#2e2e80' }

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${serif.variable} ${urdu.variable} antialiased`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <aside className="notice">
          <p><strong>Redesign concept.</strong> Not Mehran Ice Cream’s official site, and not affiliated with them. Ordering is switched off.</p>
          {/* A full page load on purpose: this preview has its own root layout. */}
          <a href="/work/mehran">Back</a>
        </aside>
      </body>
    </html>
  )
}
