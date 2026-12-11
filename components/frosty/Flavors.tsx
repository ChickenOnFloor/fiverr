'use client'
import { useState } from 'react'
import { FLAVORS, stage } from '@/lib/frosty'

export function Flavors() {
  const [current, setCurrent] = useState(FLAVORS[0])

  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-3" role="group" aria-label="Cake flavor">
        {FLAVORS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={current.id === f.id}
            onClick={() => { stage.flavor = f; setCurrent(f) }}
            className="chip"
          >
            <span aria-hidden="true" className="size-4 rounded-full" style={{ background: f.frosting }} />
            {f.name}
          </button>
        ))}
      </div>
      <p className="mt-5 text-muted" aria-live="polite">{current.note}</p>
    </div>
  )
}
