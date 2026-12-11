'use client'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { stage } from '@/lib/frosty'

const TAU = Math.PI * 2

/* A surface swept around the Y axis whose radius and height may vary with the angle. */
function sweep(rows: ((a: number) => [number, number])[], segments = 220) {
  const pos: number[] = []
  const index: number[] = []
  for (const row of rows) {
    for (let i = 0; i < segments; i++) {
      const a = (i / segments) * TAU
      const [r, y] = row(a)
      pos.push(Math.cos(a) * r, y, Math.sin(a) * r)
    }
  }
  for (let j = 0; j < rows.length - 1; j++) {
    for (let i = 0; i < segments; i++) {
      const a = j * segments + i
      const b = j * segments + ((i + 1) % segments)
      index.push(a, b, a + segments, b, b + segments, a + segments)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

const ring = (r: number, y: number) => (): [number, number] => [r, y]

/* Rounded cylinder from y = 0 to y = h. */
function slab(radius: number, h: number, bevel: number) {
  return sweep([
    ring(0, h), ring(radius - bevel, h), ring(radius - bevel * 0.3, h - bevel * 0.3), ring(radius, h - bevel),
    ring(radius, bevel), ring(radius - bevel * 0.3, bevel * 0.3), ring(radius - bevel, 0), ring(0, 0),
  ], 128)
}

const DRIPS = Array.from({ length: 19 }, (_, i) => ({
  at: (i / 19) * TAU + Math.sin(i * 7.3) * 0.09,
  length: 0.18 + Math.abs(Math.sin(i * 3.7)) * 0.42,
  width: 0.085 + Math.abs(Math.cos(i * 5.1)) * 0.035,
}))

function dripLength(a: number) {
  let longest = 0
  for (const d of DRIPS) {
    const off = Math.atan2(Math.sin(a - d.at), Math.cos(a - d.at)) / d.width
    if (Math.abs(off) < 1) longest = Math.max(longest, d.length * Math.sqrt(1 - off ** 4))
  }
  return 0.1 + longest
}

function frostingGeometry() {
  const R = 1.51
  const side = (t: number, r: number) => (a: number): [number, number] => [r, -dripLength(a) * t]
  return sweep([
    ring(0, 0.14), ring(R * 0.5, 0.15), ring(R - 0.12, 0.14), ring(R, 0.11), ring(R + 0.045, 0.05),
    side(0.25, R + 0.05), side(0.5, R + 0.048), side(0.75, R + 0.05), side(0.92, R + 0.062), side(1, R + 0.04),
    (a) => [R - 0.02, -dripLength(a) + 0.015],
  ])
}

/* A piped rosette: a cone with six soft ridges that twist toward the tip. */
function swirlGeometry() {
  const rows = Array.from({ length: 18 }, (_, j) => {
    const t = j / 17
    return (a: number): [number, number] => [
      0.25 * Math.pow(1 - t, 0.65) * (1 + 0.2 * Math.cos(6 * a + t * 7)),
      t * 0.34,
    ]
  })
  // Rows run bottom to top, so reverse them to keep the faces pointing outward.
  return sweep(rows.reverse(), 72)
}

function berryGeometry() {
  const profile = [[0, 0.025], [0.06, 0.01], [0.125, 0.04], [0.155, 0.1], [0.15, 0.18], [0.115, 0.27], [0.06, 0.325], [0, 0.34]]
  return new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 32)
}

function shadowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(128, 128, 20, 128, 128, 128)
  g.addColorStop(0, 'rgba(110,45,40,0.4)')
  g.addColorStop(1, 'rgba(110,45,40,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(c)
}

// How far each layer rises (or sinks) when the cake is opened up.
const LIFT = { stand: -0.5, base: -0.2, creamA: 0.15, middle: 0.5, creamB: 0.85, top: 1.2, frosting: 1.75, toppings: 2.35 }
type Layer = keyof typeof LIFT

const SPRINKLES = 110

export function Cake() {
  const layers = useRef<Partial<Record<Layer, THREE.Group | null>>>({})
  const body = useRef<THREE.Group>(null)
  const sprinkles = useRef<THREE.InstancedMesh>(null)
  const flame = useRef<THREE.Mesh>(null)
  const open = useRef(0)
  const color = useMemo(() => new THREE.Color(), [])

  const m = useMemo(() => ({
    sponge: new THREE.MeshStandardMaterial({ color: stage.flavor.sponge, roughness: 0.95 }),
    cream: new THREE.MeshStandardMaterial({ color: stage.flavor.cream, roughness: 0.6 }),
    frosting: new THREE.MeshPhysicalMaterial({ color: stage.flavor.frosting, roughness: 0.32, clearcoat: 0.5, clearcoatRoughness: 0.3, side: THREE.DoubleSide }),
    swirl: new THREE.MeshStandardMaterial({ color: '#fff6ea', roughness: 0.55, side: THREE.DoubleSide }),
    berry: new THREE.MeshPhysicalMaterial({ color: '#d81e3f', roughness: 0.3, clearcoat: 0.7 }),
    leaf: new THREE.MeshStandardMaterial({ color: '#4f8a3a', roughness: 0.7 }),
    stand: new THREE.MeshPhysicalMaterial({ color: '#fdfaf5', roughness: 0.18, clearcoat: 1, side: THREE.DoubleSide }),
    wax: new THREE.MeshStandardMaterial({ color: '#8fc7d9', roughness: 0.45 }),
    flame: new THREE.MeshBasicMaterial({ color: '#ffb52e' }),
    sprinkle: new THREE.MeshStandardMaterial({ roughness: 0.4 }),
    shadow: new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }),
  }), [])

  const g = useMemo(() => ({
    sponge: slab(1.5, 0.42, 0.07),
    cream: slab(1.54, 0.13, 0.062),
    frosting: frostingGeometry(),
    swirl: swirlGeometry(),
    berry: berryGeometry(),
    plate: slab(1.95, 0.09, 0.04),
    foot: new THREE.LatheGeometry([[0.75, 0], [0.7, 0.07], [0.3, 0.17], [0.28, 0.45], [0.5, 0.55]].map(([r, y]) => new THREE.Vector2(r, y)), 64),
  }), [])

  // Everything made by hand is disposed by hand.
  useEffect(() => () => {
    m.shadow.map?.dispose()
    Object.values(m).forEach((x) => x.dispose())
    Object.values(g).forEach((x) => x.dispose())
  }, [m, g])

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D()
    const palette = ['#ffffff', '#ffd166', '#8fd3c8', '#b79ced', '#ff8a5c']
    // Deterministic scatter, so the cake looks the same on every visit.
    const rand = (n: number) => { const x = Math.sin(n * 91.7) * 43758.5453; return x - Math.floor(x) }
    for (let i = 0; i < SPRINKLES; i++) {
      const r = Math.sqrt(rand(i + 1)) * 0.92
      const a = rand(i + 200) * TAU
      dummy.position.set(Math.cos(a) * r, 0.17, Math.sin(a) * r)
      dummy.rotation.set(Math.PI / 2, 0, rand(i + 400) * TAU)
      dummy.updateMatrix()
      sprinkles.current!.setMatrixAt(i, dummy.matrix)
      sprinkles.current!.setColorAt(i, color.set(palette[i % palette.length]))
    }
    sprinkles.current!.instanceMatrix.needsUpdate = true
  }, [color])

  useFrame(({ clock }, delta) => {
    const s = stage.story * 2
    // Opens for the "layers" chapter, closes again before the toppings.
    const wanted = THREE.MathUtils.smoothstep(s, 0.15, 0.9) * (1 - THREE.MathUtils.smoothstep(s, 1.15, 1.75))
    open.current = THREE.MathUtils.damp(open.current, wanted, 5, delta)
    for (const key of Object.keys(LIFT) as Layer[]) {
      const group = layers.current[key]
      if (group) group.position.y = LIFT[key] * open.current
    }
    body.current!.position.y = -0.8 * open.current // keep the open stack centred

    const k = 1 - Math.exp(-6 * delta)
    m.sponge.color.lerp(color.set(stage.flavor.sponge), k)
    m.cream.color.lerp(color.set(stage.flavor.cream), k)
    m.frosting.color.lerp(color.set(stage.flavor.frosting), k)

    const t = clock.elapsedTime
    flame.current!.scale.set(1, 1.7 + Math.sin(t * 13) * 0.14 + Math.sin(t * 7) * 0.1, 1)
  })

  return (
    <group ref={body}>
      <group ref={(n) => { layers.current.stand = n }}>
        <mesh geometry={g.plate} material={m.stand} position-y={-0.9} />
        <mesh geometry={g.foot} material={m.stand} position-y={-1.45} />
        <mesh rotation-x={-Math.PI / 2} position-y={-1.46} material={m.shadow}><planeGeometry args={[4.6, 4.6]} /></mesh>
      </group>
      <group ref={(n) => { layers.current.base = n }}><mesh geometry={g.sponge} material={m.sponge} position-y={-0.81} /></group>
      <group ref={(n) => { layers.current.creamA = n }}><mesh geometry={g.cream} material={m.cream} position-y={-0.4} /></group>
      <group ref={(n) => { layers.current.middle = n }}><mesh geometry={g.sponge} material={m.sponge} position-y={-0.28} /></group>
      <group ref={(n) => { layers.current.creamB = n }}><mesh geometry={g.cream} material={m.cream} position-y={0.13} /></group>
      <group ref={(n) => { layers.current.top = n }}><mesh geometry={g.sponge} material={m.sponge} position-y={0.25} /></group>
      <group ref={(n) => { layers.current.frosting = n }}><mesh geometry={g.frosting} material={m.frosting} position-y={0.62} /></group>

      <group ref={(n) => { layers.current.toppings = n }}>
        <group position-y={0.62}>
          <instancedMesh ref={sprinkles} args={[undefined, undefined, SPRINKLES]} material={m.sprinkle}>
            <capsuleGeometry args={[0.016, 0.07, 3, 8]} />
          </instancedMesh>
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * TAU
            const b = a + TAU / 16
            return (
              <group key={i}>
                <mesh geometry={g.swirl} material={m.swirl} position={[Math.cos(a) * 1.18, 0.14, Math.sin(a) * 1.18]} />
                <group position={[Math.cos(b) * 1.16, 0.13, Math.sin(b) * 1.16]} rotation={[Math.sin(b) * 0.25, 0, -Math.cos(b) * 0.25]}>
                  <mesh geometry={g.berry} material={m.berry} />
                  {[0, 1, 2, 3, 4].map((l) => (
                    <group key={l} position-y={0.325} rotation-y={(l / 5) * TAU}>
                      <mesh position-x={0.06} rotation-z={-Math.PI / 2} scale={[1, 1, 0.45]} material={m.leaf}>
                        <coneGeometry args={[0.035, 0.12, 6]} />
                      </mesh>
                    </group>
                  ))}
                </group>
              </group>
            )
          })}
          <mesh position-y={0.46} material={m.wax}><cylinderGeometry args={[0.055, 0.055, 0.62, 20]} /></mesh>
          <mesh ref={flame} position-y={0.9} material={m.flame}><sphereGeometry args={[0.055, 16, 12]} /></mesh>
        </group>
      </group>
    </group>
  )
}
