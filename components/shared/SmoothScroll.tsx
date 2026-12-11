'use client'
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

const query = '(prefers-reduced-motion: reduce)'
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(query)
  m.addEventListener('change', cb)
  return () => m.removeEventListener('change', cb)
}

function Sync() {
  useLenis(() => ScrollTrigger.update())
  return null
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const ref = useRef<LenisRef>(null)
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)

  useEffect(() => {
    if (reduced) return
    const raf = (time: number) => ref.current?.lenis?.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(raf)
  }, [reduced])

  return (
    <>
      {!reduced && (
        <ReactLenis root ref={ref} options={{ autoRaf: false, lerp: 0.1, anchors: true }}>
          <Sync />
        </ReactLenis>
      )}
      {children}
    </>
  )
}
