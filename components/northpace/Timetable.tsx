'use client'
import { useState } from 'react'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const TYPES = ['All', 'Strength', 'Conditioning', 'Mobility']
const PLAN: Record<string, string[]> = {
  Strength: ['Barbell Basics', 'Heavy Day', 'Pull & Press'],
  Conditioning: ['Engine Room', 'Sweat 45', 'Sled & Row'],
  Mobility: ['Unlock', 'Slow Flow'],
}
const TIMES = ['06:30', '09:00', '12:15', '18:00', '19:30']
const NAMES = Object.entries(PLAN).flatMap(([type, list]) => list.map((name) => ({ type, name })))

// A fixed, repeatable sample week.
const CLASSES = DAYS.flatMap((day, d) =>
  TIMES.map((time, t) => {
    const k = (d * 3 + t * 5) % NAMES.length
    return { id: `${day}-${time}`, day, time, ...NAMES[k], spots: (d * 7 + t * 4) % 11 }
  }),
)

export function Timetable() {
  const [day, setDay] = useState('Mon')
  const [type, setType] = useState('All')
  const [booked, setBooked] = useState<string[]>([])
  const shown = CLASSES.filter((c) => c.day === day && (type === 'All' || c.type === type))

  return (
    <>
      <div className="tabs" role="group" aria-label="Day">
        {DAYS.map((d) => <button key={d} type="button" aria-pressed={d === day} onClick={() => setDay(d)}>{d}</button>)}
      </div>
      <div className="filters" role="group" aria-label="Class type">
        {TYPES.map((t) => <button key={t} type="button" aria-pressed={t === type} onClick={() => setType(t)}>{t}</button>)}
      </div>

      <ul className="classes">
        {shown.map((c) => {
          const mine = booked.includes(c.id)
          const left = c.spots - (mine ? 1 : 0)
          return (
            <li key={c.id}>
              <time>{c.time}</time>
              <div>
                <h3>{c.name}</h3>
                <p>{c.type} · 45 min</p>
              </div>
              <p className="spots" data-low={left <= 2 || undefined}>{c.spots === 0 ? 'Full' : `${left} left`}</p>
              <button
                type="button"
                disabled={c.spots === 0}
                aria-pressed={mine}
                onClick={() => setBooked((b) => (mine ? b.filter((x) => x !== c.id) : [...b, c.id]))}
              >
                {c.spots === 0 ? 'Full' : mine ? 'Booked ✓' : 'Book'}
              </button>
            </li>
          )
        })}
      </ul>
      {shown.length === 0 && <p className="empty">No {type.toLowerCase()} class on {day}. Try another day.</p>}
      <p className="booked" role="status">{booked.length ? `${booked.length} class${booked.length > 1 ? 'es' : ''} held in this demo.` : ''}</p>
    </>
  )
}
