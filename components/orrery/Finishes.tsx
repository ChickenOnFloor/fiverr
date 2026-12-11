'use client'
import { useState } from 'react'
import { stage } from '@/lib/orrery'

const FINISHES = [
  { name: 'Copper', color: '#c98a62', note: 'Warm, and it will darken with wear.' },
  { name: 'Steel', color: '#cfd2d6', note: 'Bright, brushed, hard to date.' },
  { name: 'Graphite', color: '#55575c', note: 'Dark coating that keeps reflections low.' },
]

export function Finishes() {
  const [current, setCurrent] = useState(FINISHES[0])

  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-3" role="group" aria-label="Case finish">
        {FINISHES.map((f) => (
          <button
            key={f.name}
            type="button"
            aria-pressed={current.name === f.name}
            onClick={() => { stage.finish = f.color; setCurrent(f) }}
            className="chip"
          >
            <span aria-hidden="true" className="size-4 rounded-full" style={{ background: f.color }} />
            {f.name}
          </button>
        ))}
      </div>
      <p className="mt-5 text-muted" aria-live="polite">{current.note}</p>
    </div>
  )
}
