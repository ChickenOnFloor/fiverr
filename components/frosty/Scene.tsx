'use client'
import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { stage } from '@/lib/frosty'
import { Cake } from './Cake'

type Pose = { x: number; y: number; rx: number; ry: number; s: number }

// One pose per section: hero, layers, toppings, flavors.
const POSES: Pose[] = [
  { x: 2.4, y: -0.05, rx: 0.34, ry: 0, s: 1.12 },
  { x: -2.4, y: -0.3, rx: 0.2, ry: 1.4, s: 0.8 },
  { x: 2.3, y: -0.55, rx: 0.7, ry: 3.3, s: 1.35 },
  { x: 2.3, y: -0.05, rx: 0.36, ry: Math.PI * 2, s: 1.12 },
]

function Rig() {
  const group = useRef<THREE.Group>(null)

  useFrame(({ size, pointer, clock }, delta) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let p = stage.story * 2 + stage.flavors
    if (reduced) p = Math.round(p) // jump between poses, no travel
    const i = Math.min(POSES.length - 2, Math.floor(p))
    const t = THREE.MathUtils.smootherstep(p - i, 0, 1)
    const mix = (k: keyof Pose) => THREE.MathUtils.lerp(POSES[i][k], POSES[i + 1][k], t)

    // Narrow screens: centred, smaller, above the text.
    const narrow = size.width / size.height < 0.9
    const g = group.current!
    const ease = (from: number, to: number) => (reduced ? to : THREE.MathUtils.damp(from, to, 4.5, delta))
    const sway = reduced ? 0 : Math.sin(clock.elapsedTime * 0.35) * 0.22 + pointer.x * 0.12
    g.position.x = ease(g.position.x, narrow ? 0 : mix('x'))
    g.position.y = ease(g.position.y, narrow ? 1.15 : mix('y'))
    g.rotation.x = ease(g.rotation.x, mix('rx') + (reduced ? 0 : -pointer.y * 0.06))
    g.rotation.y = ease(g.rotation.y, mix('ry') + sway)
    g.scale.setScalar(ease(g.scale.x, mix('s') * (narrow ? 0.56 : 1)))
  })

  return (
    <group ref={group} position={[2.4, 0, 0]} rotation={[0.34, 0, 0]}>
      <Cake />
    </group>
  )
}

export default function Scene({ active }: { active: boolean }) {
  const [dpr, setDpr] = useState(1.5)

  return (
    <Canvas
      flat // no filmic tone mapping, so the pastels stay true
      frameloop={active ? 'always' : 'never'}
      dpr={dpr}
      camera={{ fov: 30, position: [0, 0, 12] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      eventSource={typeof document === 'undefined' ? undefined : document.documentElement}
      eventPrefix="client"
    >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(Math.min(2, window.devicePixelRatio))}
      />
      <hemisphereLight args={['#fff7ee', '#d99a9a', 0.9]} />
      <directionalLight position={[4, 6, 6]} intensity={1.5} color="#fff2e0" />
      <directionalLight position={[-5, 2, -2]} intensity={0.7} color="#ffd0dc" />
      <Environment resolution={256} frames={1} environmentIntensity={0.45}>
        <Lightformer form="rect" intensity={2} position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1} position={[-5, 0, 2]} scale={[2, 8, 1]} color="#ffe0e8" />
        <Lightformer form="ring" intensity={1.5} position={[3, 2, 5]} scale={1.5} />
      </Environment>
      <Rig />
    </Canvas>
  )
}
