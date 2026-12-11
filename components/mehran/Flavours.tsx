'use client'
/* eslint-disable @next/next/no-img-element */
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { find, IMG, rupees } from '@/lib/mehran'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const FLAVOURS = [
  { id: 'classic:Pistachio', word: 'Pista', range: 'Classic', line: 'Nutty and mellow.' },
  { id: 'classic:Mango Tango', word: 'Mango', range: 'Classic', line: 'Summer, whatever the month.' },
  { id: 'gelato:Strawberry Cheesecake', word: 'Berry', range: 'Gelato', line: 'Strawberry cheesecake, scooped.' },
  { id: 'gelato:Belgium Chocolate', word: 'Cocoa', range: 'Gelato', line: 'Belgian chocolate, dark and thick.' },
]

const PINNED = '(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)'

/* The signature moment: one flavour at a time takes over the screen. */
export function Flavours() {
  const root = useRef<HTMLElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(PINNED, () => {
      const slides = gsap.utils.toArray<HTMLElement>('.flavour')
      const tl = gsap.timeline({
        defaults: { duration: 1, ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: `+=${(slides.length - 1) * 90}%`,
          pin: true,
          scrub: 0.8,
          refreshPriority: 2,
        },
      })
      slides.forEach((slide, i) => {
        if (i === 0) return
        const prev = slides[i - 1]
        const at = i - 1
        tl.to(prev.querySelector('.cup'), { yPercent: -70, rotate: -14, autoAlpha: 0 }, at)
          .to(prev.querySelector('.word'), { xPercent: -40, autoAlpha: 0 }, at)
          .to(prev.querySelectorAll('.glow, .info'), { autoAlpha: 0 }, at)
          .fromTo(slide.querySelector('.cup'), { yPercent: 70, rotate: 14, autoAlpha: 0 }, { yPercent: 0, rotate: 0, autoAlpha: 1 }, at)
          .fromTo(slide.querySelector('.word'), { xPercent: 40, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1 }, at)
          .fromTo(slide.querySelectorAll('.glow, .info'), { autoAlpha: 0 }, { autoAlpha: 1 }, at)
          .set(prev, { pointerEvents: 'none' }, at + 0.5)
          .set(slide, { pointerEvents: 'auto' }, at + 0.5)
      })
      trigger.current = tl.scrollTrigger ?? null
      return () => { trigger.current = null }
    })
  }, { scope: root })

  // Keyboard users: bring the focused flavour on screen.
  const show = (i: number) => (e: React.FocusEvent) => {
    const t = trigger.current
    if (!t || !e.target.matches(':focus-visible')) return
    window.scrollTo(0, t.start + (i / (FLAVOURS.length - 1)) * (t.end - t.start))
  }

  return (
    <section ref={root} id="flavours" aria-labelledby="flavours-title" className="flavours">
      <h2 id="flavours-title" className="flavours-title">Pick your <em>scoop</em></h2>
      {FLAVOURS.map((f, i) => {
        const item = find(f.id)
        return (
          <article key={f.id} className="flavour" onFocus={show(i)}>
            <div className="glow" aria-hidden="true" />
            <p className="word" aria-hidden="true">{f.word}</p>
            <div className="cup"><img src={`${IMG}${item.img}?q=80`} alt={`${item.name} ice cream in a Mehran cup`} width={800} height={800} loading="lazy" /></div>
            <div className="info">
              <p className="range">{f.range} · {String(i + 1).padStart(2, '0')}/{String(FLAVOURS.length).padStart(2, '0')}</p>
              <h3>{item.name}</h3>
              <p className="line-copy">{f.line}</p>
              <p className="from">from {rupees(item.price)}</p>
            </div>
          </article>
        )
      })}
    </section>
  )
}
