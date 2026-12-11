'use client'
import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { stage } from '@/lib/orrery'
import { Watch } from './Watch'

type Pose = { x: number; y: number; rx: number; ry: number; s: number }

// One pose per section: hero, craft, anatomy, movement, then finishes.
const POSES: Pose[] = [
  { x: 2.35, y: 0, rx: -0.18, ry: -0.5, s: 1.08 },
  { x: 2.3, y: 0, rx: 0.12, ry: 0.55, s: 1.28 },
  { x: -1.8, y: 0, rx: -0.1, ry: 1.08, s: 0.92 },
  { x: 2.2, y: 0, rx: 0.1, ry: Math.PI + 0.35, s: 1.25 },
  { x: 2.2, y: 0, rx: -0.12, ry: Math.PI * 2 - 0.28, s: 1.12 },
]

function Rig() {
  const group = useRef<THREE.Group>(null)

  useFrame(({ size, pointer }, delta) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let p = stage.story * 3 + stage.finishes
    if (reduced) p = Math.round(p) // jump between poses, no travel
    const i = Math.min(POSES.length - 2, Math.floor(p))
    const t = THREE.MathUtils.smootherstep(p - i, 0, 1)
    const a = POSES[i]
    const b = POSES[i + 1]
    const mix = (k: keyof Pose) => THREE.MathUtils.lerp(a[k], b[k], t)

    // Narrow screens: centred, smaller, above the text.
    const narrow = size.width / size.height < 0.9
    const g = group.current!
    const ease = (from: number, to: number) => (reduced ? to : THREE.MathUtils.damp(from, to, 4.5, delta))
    g.position.x = ease(g.position.x, narrow ? 0 : mix('x'))
    g.position.y = ease(g.position.y, narrow ? 1.15 : mix('y'))
    g.rotation.x = ease(g.rotation.x, mix('rx') + (reduced ? 0 : -pointer.y * 0.08))
    g.rotation.y = ease(g.rotation.y, mix('ry') + (reduced ? 0 : pointer.x * 0.12))
    g.scale.setScalar(ease(g.scale.x, mix('s') * (narrow ? 0.54 : 1)))
  })

  return (
    <group ref={group} position={[2.35, 0, 0]} rotation={[-0.18, -0.5, 0]}>
      <Watch />
    </group>
  )
}

export default function Scene({ active }: { active: boolean }) {
  const [dpr, setDpr] = useState(1.5)

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={dpr}
      camera={{ fov: 30, position: [0, 0, 12] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      // The canvas sits behind the text, so pointer position comes from the page.
      eventSource={typeof document === 'undefined' ? undefined : document.documentElement}
      eventPrefix="client"
    >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(Math.min(2, window.devicePixelRatio))}
      />
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 5, 6]} intensity={1.6} />
      <directionalLight position={[-6, 1, -3]} intensity={1.2} color="#ffb48a" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 4]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[-5, 0, 2]} scale={[2, 8, 1]} color="#ffd9c2" />
        <Lightformer form="rect" intensity={1.2} position={[5, -1, 1]} scale={[2, 6, 1]} color="#bcd0ff" />
        <Lightformer form="ring" intensity={2} position={[2, 2, 6]} scale={2} />
        <Lightformer form="rect" intensity={1} position={[0, 0, -6]} scale={[10, 3, 1]} />
      </Environment>
      <Rig />
    </Canvas>
  )
}
