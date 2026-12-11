'use client'
import { useEffect, useState } from 'react'

const LINES = [
  'nodefield create --name skyblock --ram 6G',
  'allocating node in frankfurt-02 ...... ok',
  'installing server files .............. ok',
  'scheduling nightly backup ............ ok',
  'server online at skyblock.nodefield.example',
]
const FULL = LINES.join('\n')

const reducedQuery = '(prefers-reduced-motion: reduce)'

/* Types itself once. All text is there from the start for screen readers. */
export function Terminal() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const instant = window.matchMedia(reducedQuery).matches
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= FULL.length) clearInterval(id)
        return instant ? FULL.length : Math.min(FULL.length, c + 2)
      })
    }, 28)
    return () => clearInterval(id)
  }, [])

  return (
    <figure className="terminal">
      <figcaption><i /><i /><i /> nodefield — new server</figcaption>
      <p className="sr-only">{FULL}</p>
      <pre aria-hidden="true">
        {FULL.slice(0, count)}
        <b className="caret" />
      </pre>
    </figure>
  )
}
