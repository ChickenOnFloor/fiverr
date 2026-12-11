'use client'
import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/* The dashboard starts leaning back and stands up as the page scrolls. */
export function Tilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        ref.current!.firstElementChild,
        { rotateX: 18, scale: 0.94 },
        { rotateX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 90%', end: 'top 20%', scrub: true } },
      )
    })
  }, { scope: ref })

  return <div ref={ref} style={{ perspective: '1400px' }}>{children}</div>
}
