'use client'
import dynamic from 'next/dynamic'
import { useRef, useState, useSyncExternalStore } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { stage } from '@/lib/orrery'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const Scene = dynamic(() => import('./Scene'), { ssr: false })

let webgl: boolean | undefined
const hasWebGL = () => (webgl ??= !!document.createElement('canvas').getContext('webgl2'))
const subscribe = () => () => {}

/* The one persistent canvas, fixed behind the content. */
export function Stage() {
  const wrap = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(true)
  const supported = useSyncExternalStore<boolean | null>(subscribe, hasWebGL, () => null)

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: '#story', start: 'top top', end: 'bottom bottom',
      onUpdate: (s) => { stage.story = s.progress },
      onRefresh: (s) => { stage.story = s.progress },
    })
    ScrollTrigger.create({
      trigger: '#finishes', start: 'top bottom', end: 'top top',
      onUpdate: (s) => { stage.finishes = s.progress },
      onRefresh: (s) => { stage.finishes = s.progress },
    })
    gsap.to(wrap.current, {
      autoAlpha: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '#specs', start: 'top 85%', end: 'top 35%', scrub: true,
        onLeave: () => setActive(false),
        onEnterBack: () => setActive(true),
      },
    })
  })

  return (
    <div ref={wrap} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh">
      {supported === true && <Scene active={active} />}
      {supported === false && <div className="poster" />}
    </div>
  )
}
