'use client'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { stage } from '@/lib/orrery'

const TAU = Math.PI * 2

/* Assembled depth of each layer, and how far it travels when taken apart. */
const LAYERS = {
  crystal: [0.36, 3.0],
  hands: [0.22, 2.45],
  dial: [0.12, 1.85],
  movement: [-0.08, 1.05],
  back: [-0.36, -1.2],
} as const

function caseGeometry() {
  const profile = [
    [1.32, -0.34], [1.46, -0.4], [1.56, -0.3], [1.61, 0], [1.58, 0.22],
    [1.5, 0.36], [1.4, 0.42], [1.34, 0.4], [1.32, 0.3], [1.32, -0.34],
  ].map(([r, y]) => new THREE.Vector2(r, y))
  return new THREE.LatheGeometry(profile, 128).rotateX(Math.PI / 2)
}

function ringGeometry(outer: number, inner: number, depth: number) {
  const shape = new THREE.Shape().absarc(0, 0, outer, 0, TAU, false)
  shape.holes.push(new THREE.Path().absarc(0, 0, inner, 0, TAU, true))
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 64 })
}

function gearGeometry(radius: number, teeth: number) {
  const shape = new THREE.Shape()
  const steps = teeth * 4
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * TAU
    const r = i % 4 < 2 ? radius : radius * 0.88
    const x = Math.cos(a) * r
    const y = Math.sin(a) * r
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU
    shape.holes.push(
      new THREE.Path().absarc(Math.cos(a) * radius * 0.48, Math.sin(a) * radius * 0.48, radius * 0.17, 0, TAU, true),
    )
  }
  return new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false })
}

function strapGeometry(direction: 1 | -1) {
  const g = new THREE.BoxGeometry(1.12, 2.3, 0.14, 2, 32, 1)
  g.translate(0, direction * 2.85, -0.1)
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const d = Math.abs(p.getY(i)) - 1.7
    p.setZ(i, p.getZ(i) - 0.2 * d * d)
    p.setX(i, p.getX(i) * (1 - 0.07 * d))
  }
  g.computeVertexNormals()
  return g
}

const GEARS = [
  { r: 0.55, teeth: 36, x: -0.42, y: 0.3, speed: 0.35 },
  { r: 0.4, teeth: 28, x: 0.46, y: 0.42, speed: -0.5 },
  { r: 0.3, teeth: 20, x: 0.05, y: -0.12, speed: 0.9 },
]

export function Watch() {
  const layers = useRef<Record<keyof typeof LAYERS, THREE.Group | null>>({
    crystal: null, hands: null, dial: null, movement: null, back: null,
  })
  const gears = useRef<(THREE.Mesh | null)[]>([])
  const balance = useRef<THREE.Group>(null)
  const hour = useRef<THREE.Group>(null)
  const minute = useRef<THREE.Group>(null)
  const second = useRef<THREE.Group>(null)
  const straps = useRef<THREE.Group>(null)
  const ticks = useRef<THREE.InstancedMesh>(null)
  const explode = useRef(0)
  const body = useRef<THREE.Group>(null)
  const target = useMemo(() => new THREE.Color(), [])

  const m = useMemo(() => ({
    metal: new THREE.MeshStandardMaterial({ color: stage.finish, metalness: 1, roughness: 0.24 }),
    brass: new THREE.MeshStandardMaterial({ color: '#b99a5b', metalness: 1, roughness: 0.34 }),
    plate: new THREE.MeshStandardMaterial({ color: '#9a9284', metalness: 0.85, roughness: 0.42 }),
    dial: new THREE.MeshStandardMaterial({ color: '#16181d', metalness: 0.6, roughness: 0.42 }),
    ink: new THREE.MeshStandardMaterial({ color: '#efe9dc', metalness: 0.2, roughness: 0.4 }),
    accent: new THREE.MeshStandardMaterial({ color: '#ff7a3d', roughness: 0.4 }),
    ruby: new THREE.MeshStandardMaterial({ color: '#b3123f', metalness: 0.3, roughness: 0.15 }),
    leather: new THREE.MeshStandardMaterial({ color: '#1d1714', roughness: 0.72 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: '#ffffff', transparent: true, opacity: 0.07, roughness: 0.03,
      clearcoat: 1, depthWrite: false,
    }),
  }), [])

  const g = useMemo(() => ({
    case: caseGeometry(),
    backRing: ringGeometry(1.36, 1.05, 0.08),
    chapter: ringGeometry(1.31, 1.22, 0.04),
    sub: ringGeometry(0.33, 0.31, 0.012),
    gears: GEARS.map((x) => gearGeometry(x.r, x.teeth)),
    straps: [strapGeometry(1), strapGeometry(-1)],
  }), [])

  // Everything made by hand is disposed by hand.
  useEffect(() => () => {
    Object.values(m).forEach((x) => x.dispose())
    ;[g.case, g.backRing, g.chapter, g.sub, ...g.gears, ...g.straps].forEach((x) => x.dispose())
  }, [m, g])

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D()
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * TAU
      dummy.position.set(Math.sin(a) * 1.16, Math.cos(a) * 1.16, 0)
      dummy.rotation.z = -a
      dummy.updateMatrix()
      ticks.current!.setMatrixAt(i, dummy.matrix)
    }
    ticks.current!.instanceMatrix.needsUpdate = true
  }, [])

  useFrame(({ clock }, delta) => {
    const s = stage.story * 3
    // Apart during the second chapter, together before and after.
    const wanted = THREE.MathUtils.smoothstep(s, 1.1, 1.9) * (1 - THREE.MathUtils.smoothstep(s, 2.15, 2.8))
    explode.current = THREE.MathUtils.damp(explode.current, wanted, 5, delta)
    for (const key of Object.keys(LAYERS) as (keyof typeof LAYERS)[]) {
      const [home, travel] = LAYERS[key]
      layers.current[key]!.position.z = home + travel * explode.current
    }
    body.current!.position.z = -0.9 * explode.current // keep the open stack centred
    straps.current!.scale.y = Math.max(0.001, 1 - explode.current * 1.2)
    straps.current!.visible = explode.current < 0.8

    m.metal.color.lerp(target.set(stage.finish), 1 - Math.exp(-6 * delta))

    gears.current.forEach((gear, i) => { if (gear) gear.rotation.z += GEARS[i % GEARS.length].speed * delta })
    balance.current!.rotation.z = Math.sin(clock.elapsedTime * 7) * 1.4

    const now = new Date()
    const sec = now.getSeconds() + now.getMilliseconds() / 1000
    const min = now.getMinutes() + sec / 60
    const hr = (now.getHours() % 12) + min / 60
    second.current!.rotation.z = -(sec / 60) * TAU
    minute.current!.rotation.z = -(min / 60) * TAU
    hour.current!.rotation.z = -(hr / 12) * TAU
  })

  return (
    <group ref={body}>
      <mesh geometry={g.case} material={m.metal} />
      {[-1, 1].flatMap((x) => [-1, 1].map((y) => (
        <RoundedBox key={`${x}${y}`} args={[0.26, 0.62, 0.34]} radius={0.1} smoothness={4}
          position={[x * 0.72, y * 1.6, -0.1]} material={m.metal} />
      )))}
      <mesh position={[1.72, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={m.metal}>
        <cylinderGeometry args={[0.21, 0.21, 0.26, 28]} />
      </mesh>

      <group ref={straps}>
        <mesh geometry={g.straps[0]} material={m.leather} />
        <mesh geometry={g.straps[1]} material={m.leather} />
      </group>

      <group ref={(n) => { layers.current.crystal = n }}>
        <mesh material={m.glass}><circleGeometry args={[1.31, 96]} /></mesh>
        <mesh material={m.metal}><torusGeometry args={[1.315, 0.012, 12, 128]} /></mesh>
      </group>

      <group ref={(n) => { layers.current.hands = n }}>
        <group ref={hour}>
          <mesh position={[0, 0.3, 0]} material={m.ink}><boxGeometry args={[0.085, 0.72, 0.025]} /></mesh>
        </group>
        <group ref={minute} position-z={0.035}>
          <mesh position={[0, 0.46, 0]} material={m.ink}><boxGeometry args={[0.055, 1.08, 0.022]} /></mesh>
        </group>
        <group ref={second} position-z={0.07}>
          <mesh position={[0, 0.38, 0]} material={m.accent}><boxGeometry args={[0.018, 1.45, 0.014]} /></mesh>
        </group>
        <mesh position-z={0.09} rotation={[Math.PI / 2, 0, 0]} material={m.metal}>
          <cylinderGeometry args={[0.08, 0.08, 0.05, 32]} />
        </mesh>
      </group>

      <group ref={(n) => { layers.current.dial = n }}>
        <mesh material={m.dial}><circleGeometry args={[1.31, 96]} /></mesh>
        <mesh geometry={g.chapter} material={m.metal} />
        <mesh geometry={g.sub} material={m.metal} position={[0, -0.55, 0]} />
        <instancedMesh ref={ticks} args={[undefined, undefined, 60]} position-z={0.045} material={m.ink}>
          <boxGeometry args={[0.012, 0.07, 0.008]} />
        </instancedMesh>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * TAU
          return (
            <mesh key={i} position={[Math.sin(a) * 0.96, Math.cos(a) * 0.96, 0.035]} rotation={[0, 0, -a]} material={m.metal}>
              <boxGeometry args={[i % 3 === 0 ? 0.09 : 0.045, 0.22, 0.05]} />
            </mesh>
          )
        })}
      </group>

      <group ref={(n) => { layers.current.movement = n }}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={m.plate}>
          <cylinderGeometry args={[1.27, 1.27, 0.08, 96]} />
        </mesh>
        {/* Wheels on both faces: seen through the back, and from the front once the dial lifts. */}
        {[-1, 1].flatMap((face, f) => GEARS.map((x, i) => (
          <mesh key={`${f}${i}`} ref={(n) => { gears.current[f * GEARS.length + i] = n }} geometry={g.gears[i]}
            material={m.brass} position={[x.x, x.y, face < 0 ? -0.13 - i * 0.012 : 0.04 + i * 0.004]} />
        )))}
        <group ref={balance} position={[0.42, -0.55, -0.14]}>
          <mesh material={m.brass}><torusGeometry args={[0.36, 0.028, 12, 64]} /></mesh>
          <mesh material={m.brass}><boxGeometry args={[0.7, 0.035, 0.02]} /></mesh>
        </group>
        <mesh position={[-0.5, -0.55, -0.11]} rotation={[0, 0, -0.5]} material={m.metal}>
          <boxGeometry args={[0.8, 0.24, 0.06]} />
        </mesh>
        {[[-0.42, 0.3], [0.46, 0.42], [0.05, -0.12], [0.42, -0.55], [-0.68, -0.45]].map(([x, y]) => (
          <mesh key={`${x}${y}`} position={[x, y, -0.19]} material={m.ruby}>
            <sphereGeometry args={[0.055, 24, 16]} />
          </mesh>
        ))}
      </group>

      <group ref={(n) => { layers.current.back = n }}>
        <mesh geometry={g.backRing} material={m.metal} position-z={-0.06} />
        <mesh rotation={[0, Math.PI, 0]} position-z={-0.04} material={m.glass}>
          <circleGeometry args={[1.05, 96]} />
        </mesh>
      </group>
    </group>
  )
}
