import type { Metadata, Viewport } from 'next'
import { Geist, Instrument_Serif } from 'next/font/google'
import './globals.css'
import { ConceptTag } from '@/components/shared/ConceptTag'
import { SmoothScroll } from '@/components/shared/SmoothScroll'

const sans = Geist({ variable: '--font-geist', subsets: ['latin'] })
const serif = Instrument_Serif({ variable: '--font-instrument', subsets: ['latin'], weight: '400', style: ['normal', 'italic'] })

export const metadata: Metadata = {
  title: 'Orrery No.1 — Time, taken apart',
  description: 'A concept page for a made-up watch: scroll to open it up and look inside.',
}

export const viewport: Viewport = { themeColor: '#100d0c' }

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} antialiased`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <ConceptTag />
      </body>
    </html>
  )
}
