'use client'
/* eslint-disable @next/next/no-img-element */
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { find, IMG, SHOP } from '@/lib/mehran'
import { Magnetic } from '@/components/shared/Magnetic'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const SHOTS = [
  { id: 'specials:Special Falooda', cls: 'shot-main', depth: -12 },
  { id: 'specials:Crunch Kulfi', cls: 'shot-a', depth: -45 },
  { id: 'classic:Mango Tango', cls: 'shot-b', depth: -28 },
]

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const scroll = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.utils.toArray<HTMLElement>('[data-depth]').forEach((el) => {
        gsap.to(el, { yPercent: Number(el.dataset.depth), ease: 'none', scrollTrigger: scroll })
      })
      gsap.to('.mast-1', { xPercent: -14, ease: 'none', scrollTrigger: scroll })
      gsap.to('.mast-2', { xPercent: 14, ease: 'none', scrollTrigger: scroll })
    })
  }, { scope: root })

  return (
    <section ref={root} className="hero">
      <p className="urdu hero-urdu" lang="ur" dir="rtl">رات دو بجے تک</p>

      <h1 className="mast">
        <span className="mast-1"><span>Open till</span></span>
        <span className="mast-2"><span>2 AM</span></span>
      </h1>

      <div className="shots" aria-hidden="true">
        {SHOTS.map((s) => (
          <div key={s.id} className={`shot ${s.cls}`} data-depth={s.depth}>
            <img src={`${IMG}${find(s.id).img}?q=80`} alt="" width={800} height={800} fetchPriority="high" />
          </div>
        ))}
      </div>

      <div className="hero-foot">
        <div>
          <p className="status">
            <span className="dot" />
            Delivery {SHOP.hours}
          </p>
          <p className="lede">
            Falooda, kulfi and gelato for Karachi’s <em>late cravings</em>, from Nagan Chowrangi.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Magnetic><a href="#menu" className="btn btn-hot">See the menu</a></Magnetic>
        </div>
      </div>
    </section>
  )
}
