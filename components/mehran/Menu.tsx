'use client'
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ALL_ITEMS, IMG, MENU, rupees, type Item } from '@/lib/mehran'

export function Photo({ item, className }: { item: Item; className?: string }) {
  return <img className={className} src={`${IMG}${item.img}?q=75`} alt={item.name} width={800} height={800} loading="lazy" decoding="async" />
}

export function Price({ item }: { item: Item }) {
  const off = item.was ? Math.round((1 - item.price / item.was) * 100) : 0
  return (
    <p className="price">
      {item.from && <span className="price-from">from</span>}
      <span className="price-now">{rupees(item.price)}</span>
      {item.was && <s>{rupees(item.was)}</s>}
      {off > 0 && <span className="off">−{off}%</span>}
    </p>
  )
}

const groupOf = (item: Item) => MENU.find((c) => item.id.startsWith(`${c.id}:`))!.name

export function Menu() {
  const [current, setCurrent] = useState('specials')
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const category = MENU.find((c) => c.id === current)!
  const items = q ? ALL_ITEMS.filter((i) => `${i.name} ${groupOf(i)}`.toLowerCase().includes(q)) : category.items

  // The page height changes with the category, so scroll triggers need new positions.
  useEffect(() => { ScrollTrigger.refresh() }, [items.length])

  return (
    <div className="board">
      <div className="board-side">
        <label>
          <span className="sr-only">Search the menu</span>
          <input className="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the menu…" />
        </label>
        <div className="cats" role="group" aria-label="Menu categories" data-lenis-prevent-touch>
          {MENU.map((c) => (
            <button key={c.id} type="button" className="cat" aria-pressed={!q && c.id === current} onClick={() => { setQuery(''); setCurrent(c.id) }}>
              {c.name}
              <span aria-hidden="true">{c.items.length}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="board-head" role="status">{q ? `${items.length} found` : category.name}</p>
        <ul className="rows">
          {items.map((item) => (
            <li key={item.id} className="row">
              <div className="thumb"><Photo item={item} /></div>
              <div className="min-w-0 flex-1">
                <h3>{item.name}</h3>
                {(item.note || q) && <p className="note">{item.note ?? groupOf(item)}</p>}
                <Price item={item} />
              </div>
            </li>
          ))}
        </ul>
        {items.length === 0 && <p className="note mt-6">Nothing matches. Try a flavour name, or call us.</p>}
      </div>
    </div>
  )
}
