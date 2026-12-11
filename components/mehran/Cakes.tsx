'use client'
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { MENU } from '@/lib/mehran'
import { Photo, Price } from './Menu'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const CAKES = MENU.find((c) => c.id === 'cakes')!.items

/* Desktop: the section pins and the cakes travel sideways. Elsewhere: a swipeable row. */
export function Cakes() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => track.current!.scrollWidth - track.current!.parentElement!.clientWidth
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
        },
      })
      trigger.current = tween.scrollTrigger ?? null
      return () => { trigger.current = null }
    })
  }, { scope: root })

  // Keyboard users: bring a focused card into view by scrolling the page to match.
  const reveal = (e: React.FocusEvent<HTMLLIElement>) => {
    const t = trigger.current
    if (!t || !e.target.matches(':focus-visible')) return
    const distance = track.current!.scrollWidth - track.current!.parentElement!.clientWidth
    window.scrollTo(0, t.start + Math.min(distance, e.currentTarget.offsetLeft))
  }

  return (
    <section ref={root} id="cakes" aria-labelledby="cakes-title" className="cakes">
      <div className="px-[var(--gutter)]">
        <p className="label">Ice cream cakes</p>
        <h2 id="cakes-title" className="title">Birthday? <em>Sorted.</em></h2>
      </div>
      <div className="rail" data-lenis-prevent-touch>
        <ul ref={track} className="track">
          {CAKES.map((cake) => (
            <li key={cake.id} className="cake" onFocus={reveal}>
              <div className="photo"><Photo item={cake} /></div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <h3>{cake.name}</h3>
                <Price item={cake} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
