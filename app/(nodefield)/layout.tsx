import type { Metadata } from 'next'
import { Archivo, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ConceptTag } from '@/components/shared/ConceptTag'
import { SmoothScroll } from '@/components/shared/SmoothScroll'

const sans = Archivo({ variable: '--font-archivo', subsets: ['latin'], axes: ['wdth'] })
const mono = JetBrains_Mono({ variable: '--font-jet', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Nodefield — Game server hosting (concept)',
  description: 'A concept landing page for a made-up game server host, with a working control panel preview.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} antialiased`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <ConceptTag />
      </body>
    </html>
  )
}
