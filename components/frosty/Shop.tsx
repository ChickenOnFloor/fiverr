'use client'
import { useState } from 'react'

type Item = { id: string; name: string; text: string; price: number; kind: 'slice' | 'cupcake' | 'cake'; top: string; body: string; bg: string }

const ITEMS: Item[] = [
  { id: 'cloud', name: 'Strawberry cloud slice', text: 'The one in the window.', price: 6.5, kind: 'slice', top: '#f27d9d', body: '#f6cf8e', bg: '#ffe3ea' },
  { id: 'cocoa', name: 'Cocoa cupcake', text: 'Dark, with a salted centre.', price: 4, kind: 'cupcake', top: '#5a2d1f', body: '#8a5138', bg: '#f3e1d4' },
  { id: 'pista', name: 'Pistachio slice', text: 'Nutty and not too sweet.', price: 7, kind: 'slice', top: '#a9c47c', body: '#e9d79a', bg: '#eaf1d9' },
  { id: 'vanilla', name: 'Vanilla cupcake', text: 'Plain on purpose.', price: 3.5, kind: 'cupcake', top: '#fff6ea', body: '#f2c477', bg: '#fdeecb' },
  { id: 'whole', name: 'Celebration cake', text: 'Serves ten to twelve.', price: 48, kind: 'cake', top: '#f27d9d', body: '#f6cf8e', bg: '#e4eef6' },
  { id: 'lemon', name: 'Lemon cupcake', text: 'Sharp curd, soft crumb.', price: 4, kind: 'cupcake', top: '#ffe066', body: '#f2c477', bg: '#fff6c9' },
]

const money = (n: number) => `$${n.toFixed(2)}`

function Art({ kind, top, body }: Pick<Item, 'kind' | 'top' | 'body'>) {
  return (
    <svg viewBox="0 0 200 160" className="art" aria-hidden="true">
      <ellipse cx="100" cy="143" rx="68" ry="8" fill="#0000001a" />
      {kind === 'slice' && (
        <>
          <path d="M40 66 L162 56 L162 126 L40 140 Z" fill={body} />
          <path d="M40 90 L162 79 L162 89 L40 101 Z M40 117 L162 104 L162 114 L40 128 Z" fill="#fff6ea" />
          <path d="M34 66 L104 34 L168 56 L162 66 q-6 22 -14 2 q-8 -4 -12 2 q-8 30 -17 3 q-9 -3 -14 3 q-7 18 -15 2 q-10 -3 -14 2 q-7 34 -16 2 l-20 4 Z" fill={top} />
          <path d="M104 22 c18 -4 22 14 2 28 c-20 -10 -20 -26 -2 -28 Z" fill="#d81e3f" />
        </>
      )}
      {kind === 'cupcake' && (
        <>
          <path d="M60 92 H140 L128 142 H72 Z" fill={body} />
          <path d="M76 96 l5 42 M92 96 l2 44 M108 96 l-2 44 M124 96 l-5 42" stroke="#00000022" strokeWidth="3" fill="none" />
          <path d="M52 96 q-6 -26 24 -28 q-8 -24 22 -30 q-2 -14 12 -18 q-4 14 10 22 q22 8 14 26 q28 4 18 28 q-50 14 -100 0 Z" fill={top} />
          <circle cx="104" cy="22" r="9" fill="#d81e3f" />
        </>
      )}
      {kind === 'cake' && (
        <>
          <rect x="40" y="62" width="120" height="76" rx="8" fill={body} />
          <path d="M40 90 H160 V99 H40 Z M40 115 H160 V124 H40 Z" fill="#fff6ea" />
          <path d="M36 68 q0 -16 16 -16 H148 q16 0 16 16 v6 q-8 22 -16 2 q-9 -4 -14 2 q-7 30 -16 2 q-10 -4 -15 1 q-7 18 -15 1 q-10 -3 -16 2 q-7 32 -16 1 q-9 -4 -14 1 q-8 18 -16 0 q-6 -4 -10 -6 Z" fill={top} />
          <rect x="97" y="26" width="6" height="26" rx="3" fill="#8fc7d9" />
          <path d="M100 8 q9 12 0 17 q-9 -5 0 -17 Z" fill="#ffb52e" />
        </>
      )}
    </svg>
  )
}

export function Shop() {
  const [basket, setBasket] = useState<Record<string, number>>({})
  const [note, setNote] = useState('')

  const lines = ITEMS.filter((i) => basket[i.id])
  const count = lines.reduce((n, i) => n + basket[i.id], 0)
  const total = lines.reduce((n, i) => n + basket[i.id] * i.price, 0)

  const change = (id: string, by: number) => {
    setNote('')
    setBasket((b) => ({ ...b, [id]: Math.max(0, (b[id] ?? 0) + by) }))
  }

  return (
    <>
      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((item) => (
          <li key={item.id} className="card">
            <div className="grid place-items-center rounded-2xl py-6" style={{ background: item.bg }}>
              <Art kind={item.kind} top={item.top} body={item.body} />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl">{item.name}</h3>
              <p className="tabular-nums">{money(item.price)}</p>
            </div>
            <p className="mt-1 text-muted">{item.text}</p>
            <button type="button" className="add" onClick={() => change(item.id, 1)} aria-label={`Add ${item.name} to box`}>
              Add to box{basket[item.id] ? ` · ${basket[item.id]}` : ''}
            </button>
          </li>
        ))}
      </ul>

      <section aria-labelledby="box-title" className="mt-12 rounded-3xl bg-ink p-8 text-bg">
        <h3 id="box-title" className="font-display text-3xl">Your box</h3>
        <p className="sr-only" role="status">{count} items, {money(total)}</p>
        {count === 0 ? (
          <p className="mt-3 opacity-75">Nothing in it yet. Add something sweet from above.</p>
        ) : (
          <>
            <ul className="mt-4">
              {lines.map((i) => (
                <li key={i.id} className="flex items-center justify-between gap-3 border-t border-white/15 py-3">
                  <span className="flex-1">{i.name}</span>
                  <span className="flex items-center gap-1">
                    <button type="button" className="step" onClick={() => change(i.id, -1)} aria-label={`Remove one ${i.name}`}>−</button>
                    <span className="w-6 text-center tabular-nums">{basket[i.id]}</span>
                    <button type="button" className="step" onClick={() => change(i.id, 1)} aria-label={`Add one ${i.name}`}>+</button>
                  </span>
                  <span className="w-16 text-right tabular-nums">{money(basket[i.id] * i.price)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
              <p className="text-xl">Total <span className="tabular-nums">{money(total)}</span></p>
              <button type="button" className="checkout" onClick={() => setNote('This is a sample shop, so no order was placed.')}>Checkout</button>
            </div>
          </>
        )}
        <p className="mt-3 min-h-6 text-sm opacity-80" role="status">{note}</p>
      </section>
    </>
  )
}
