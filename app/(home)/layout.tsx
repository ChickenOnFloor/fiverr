import type { Metadata } from 'next'
import { Instrument_Sans, Instrument_Serif } from 'next/font/google'
import './globals.css'
import { SmoothScroll } from '@/components/shared/SmoothScroll'
import { ME } from '@/lib/me'

const sans = Instrument_Sans({ variable: '--font-sans-i', subsets: ['latin'] })
const serif = Instrument_Serif({ variable: '--font-serif-i', subsets: ['latin'], weight: '400', style: ['normal', 'italic'] })

export const metadata: Metadata = {
  title: `${ME.name} — ${ME.role}`,
  description: 'Fast, animated websites for products, shops and local businesses.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} antialiased`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
