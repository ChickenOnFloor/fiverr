/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mehran Ice Cream — unsolicited redesign concept',
  robots: { index: false, follow: false }, // must not show up in searches for the real business
}

const SHOTS = [
  ['mehran-1', 'Opening screen built around late-night delivery hours'],
  ['mehran-2', 'One flavour at a time takes over the screen'],
  ['mehran-3', 'The full menu laid out as a menu board'],
]

/* The linked preview is view-only: no ordering and none of the shop's contact details. */
export default function MehranCase() {
  return (
    <main className="block">
      <a href="/#work" className="back">← Back to work</a>
      <p className="eyebrow case-eyebrow">Unsolicited redesign concept</p>
      <h1 className="h2">Mehran Ice Cream</h1>
      <p className="note">
        My own redesign exercise for an ice cream shop in Karachi. Mehran Ice Cream did not commission or approve it,
        and I am not affiliated with them. Their name, logo and photos belong to them.
      </p>
      <a href="/work/mehran/preview" className="btn case-open">Scroll the design preview</a>
      <ul className="case">
        {SHOTS.map(([file, caption]) => (
          <li key={file}>
            <figure>
              <div className="shot-frame"><img src={`/shots/${file}.jpg`} alt={caption} width={1280} height={769} /></div>
              <figcaption>{caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </main>
  )
}
