import type { Metadata, Viewport } from 'next'
import { Fraunces, Nunito_Sans } from 'next/font/google'
import './globals.css'
import { ConceptTag } from '@/components/shared/ConceptTag'
import { SmoothScroll } from '@/components/shared/SmoothScroll'

const sans = Nunito_Sans({ variable: '--font-nunito', subsets: ['latin'] })
const display = Fraunces({ variable: '--font-fraunces', subsets: ['latin'], style: ['normal', 'italic'], axes: ['SOFT', 'opsz'] })

export const metadata: Metadata = {
  title: 'Frosty — Cakes, layer by layer',
  description: 'A sample cake shop: scroll to open the cake, pick a flavor and fill a box.',
}

export const viewport: Viewport = { themeColor: '#fff4ec' }

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} antialiased`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <ConceptTag />
      </body>
    </html>
  )
}
