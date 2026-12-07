'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const RADIUS = 2

function latLon(lat: number, lon: number, r = RADIUS) {
  const phi = THREE.MathUtils.degToRad(90 - lat)
  const theta = THREE.MathUtils.degToRad(lon + 180)
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta))
}

const LOCATIONS = [
  { name: 'India', lat: 28.6, lon: 77.2 },
  { name: 'Mumbai', lat: 19.07, lon: 72.87 },
  { name: 'Dubai', lat: 25.2, lon: 55.27 },
  { name: 'Riyadh', lat: 24.71, lon: 46.67 },
  { name: 'Doha', lat: 25.28, lon: 51.53 },
]

function Arc({ from, to }: { from: THREE.Vector3; to: THREE.Vector3 }) {
  const ref = useRef<THREE.Line>(null)
  const { geometry, total } = useMemo(() => {
    const mid = from.clone().add(to).multiplyScalar(0.5).normalize().multiplyScalar(RADIUS * 1.35)
    const curve = new THREE.QuadraticBezierCurve3(from, mid, to)
    const pts = curve.getPoints(64)
    return { geometry: new THREE.BufferGeometry().setFromPoints(pts), total: pts.length }
  }, [from, to])
  useFrame((state) => {
    const p = (Math.sin(state.clock.elapsedTime * 0.8) * 0.5 + 0.5) * 0.85 + 0.15
    geometry.setDrawRange(0, Math.floor(total * p))
  })
  return (
    // @ts-expect-error R3F line element conflicts with SVG line typing
    <line ref={ref} geometry={geometry}>
      <lineBasicMaterial color="#c4282e" transparent opacity={0.95} />
    </line>
  )
}

function Globe({ reduceMotion }: { reduceMotion: boolean }) {
  const group = useRef<THREE.Group>(null)

  const dots = useMemo(() => {
    const count = 2600
    const positions = new Float32Array(count * 3)
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = golden * i
      positions.set([Math.cos(theta) * r * RADIUS, y * RADIUS, Math.sin(theta) * r * RADIUS], i * 3)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return g
  }, [])

  const points = useMemo(() => LOCATIONS.map((l) => latLon(l.lat, l.lon, RADIUS * 1.005)), [])

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    const sway = reduceMotion ? 0 : Math.sin(t * 0.25) * 0.25
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, -1.15 + sway + state.pointer.x * 0.2, 0.05)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, 0.35 - state.pointer.y * 0.1, 0.05)
  })

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[RADIUS * 0.985, 64, 64]} />
        <meshBasicMaterial color="#1f1c1b" />
      </mesh>
      <points geometry={dots}>
        <pointsMaterial color="#8d857c" size={0.018} sizeAttenuation transparent opacity={0.7} />
      </points>
      {points.map((p, i) => (
        <group key={LOCATIONS[i].name} position={p}>
          <mesh>
            <sphereGeometry args={[i === 0 || i === 2 ? 0.055 : 0.035, 16, 16]} />
            <meshBasicMaterial color={i === 0 || i === 2 ? '#e0353b' : '#d8c7ad'} />
          </mesh>
        </group>
      ))}
      <Arc from={points[0]} to={points[2]} />
      <Arc from={points[1]} to={points[4]} />
      <Arc from={points[2]} to={points[3]} />
    </group>
  )
}

export default function GlobeScene({ reduceMotion, active }: { reduceMotion: boolean; active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 6.2], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <Globe reduceMotion={reduceMotion} />
    </Canvas>
  )
}
