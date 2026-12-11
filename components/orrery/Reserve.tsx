'use client'
import { useState } from 'react'
import { Magnetic } from '@/components/shared/Magnetic'

export function Reserve() {
  const [clicked, setClicked] = useState(false)
  return (
    <div className="mt-10">
      <Magnetic>
        <button type="button" className="cta" onClick={() => setClicked(true)}>Book a viewing</button>
      </Magnetic>
      <p className="mt-4 min-h-6 text-sm text-muted" role="status">
        {clicked ? 'This is a demo, so nothing was sent.' : ''}
      </p>
    </div>
  )
}
