'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

type Building = {
  x: number
  z: number
  w: number
  d: number
  h: number
  delay: number
  shape: 'box' | 'cylinder' | 'podium'
  accent: boolean
}

const MODEL_WHITE = '#efebe5'
const BRAND_RED = '#9f1d22'
const GROUND = '#191716'

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function useMasterplan() {
  return useMemo(() => {
    const rand = mulberry32(7)
    const buildings: Building[] = []
    const step = 1.7
    for (let gx = -6; gx <= 6; gx++) {
      for (let gz = -6; gz <= 6; gz++) {
        if (gx % 3 === 0 || gz % 4 === 0) continue
        const dist = Math.hypot(gx, gz)
        if (dist < 1.6) continue
        if (rand() < 0.22) continue
        const falloff = Math.max(0.15, 1 - dist / 8.5)
        const tall = rand() < 0.18 * falloff * 2
        const h = tall ? 2.5 + rand() * 4.5 * falloff : 0.35 + rand() * 1.8 * falloff
        const shapeRoll = rand()
        buildings.push({
          x: gx * step + (rand() - 0.5) * 0.3,
          z: gz * step + (rand() - 0.5) * 0.3,
          w: 0.7 + rand() * 0.6,
          d: 0.7 + rand() * 0.6,
          h,
          delay: dist * 0.09 + rand() * 0.25,
          shape: shapeRoll < 0.12 ? 'cylinder' : shapeRoll < 0.3 ? 'podium' : 'box',
          accent: false,
        })
      }
    }
    // One highlighted plot: "the project"
    const candidates = buildings.filter((b) => b.h > 2.2)
    if (candidates.length) candidates[Math.floor(candidates.length / 2)].accent = true
    return buildings
  }, [])
}

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

function City({ reduceMotion, startDelay }: { reduceMotion: boolean; startDelay: number }) {
  const buildings = useMasterplan()
  const refs = useRef<(THREE.Group | null)[]>([])
  const towerRef = useRef<THREE.Group>(null)
  const startRef = useRef<number | null>(null)

  useFrame((state) => {
    if (startRef.current === null) startRef.current = state.clock.elapsedTime
    const t = state.clock.elapsedTime - startRef.current - startDelay
    buildings.forEach((b, i) => {
      const g = refs.current[i]
      if (!g) return
      const p = reduceMotion ? 1 : easeOutExpo(Math.max(0, Math.min(1, (t - b.delay) / 1.4)))
      g.scale.y = Math.max(0.0001, p)
    })
    if (towerRef.current) {
      const p = reduceMotion ? 1 : easeOutExpo(Math.max(0, Math.min(1, (t - 0.1) / 2.2)))
      towerRef.current.scale.y = Math.max(0.0001, p)
    }
  })

  const tiers = [
    { s: 1.3, h: 3.2 },
    { s: 1.0, h: 2.6 },
    { s: 0.74, h: 2.2 },
    { s: 0.5, h: 1.6 },
    { s: 0.3, h: 1.2 },
    { s: 0.12, h: 1.6 },
  ]
  let acc = 0
  const towerTiers = tiers.map((tier) => {
    const y = acc + tier.h / 2
    acc += tier.h
    return { ...tier, y }
  })

  return (
    <group>
      {buildings.map((b, i) => (
        <group key={i} position={[b.x, 0, b.z]} ref={(el) => (refs.current[i] = el)}>
          {b.shape === 'cylinder' ? (
            <mesh position-y={b.h / 2} castShadow receiveShadow>
              <cylinderGeometry args={[b.w / 2, b.w / 2, b.h, 28]} />
              <meshStandardMaterial color={MODEL_WHITE} roughness={0.85} />
            </mesh>
          ) : b.shape === 'podium' ? (
            <>
              <mesh position-y={0.2} castShadow receiveShadow>
                <boxGeometry args={[b.w * 1.25, 0.4, b.d * 1.25]} />
                <meshStandardMaterial color={MODEL_WHITE} roughness={0.85} />
              </mesh>
              <mesh position-y={0.4 + b.h / 2} castShadow receiveShadow>
                <boxGeometry args={[b.w * 0.6, b.h, b.d * 0.6]} />
                <meshStandardMaterial color={MODEL_WHITE} roughness={0.85} />
              </mesh>
            </>
          ) : (
            <mesh position-y={b.h / 2} castShadow receiveShadow>
              <boxGeometry args={[b.w, b.h, b.d]} />
              <meshStandardMaterial
                color={b.accent ? BRAND_RED : MODEL_WHITE}
                roughness={b.accent ? 0.55 : 0.85}
              />
            </mesh>
          )}
        </group>
      ))}

      <group ref={towerRef}>
        {towerTiers.map((tier, i) => (
          <mesh key={i} position-y={tier.y} castShadow receiveShadow>
            {i === towerTiers.length - 1 ? (
              <cylinderGeometry args={[0.02, tier.s / 2, tier.h, 12]} />
            ) : (
              <cylinderGeometry args={[tier.s / 2, (tier.s / 2) * 1.08, tier.h, 6]} />
            )}
            <meshStandardMaterial color={MODEL_WHITE} roughness={0.6} metalness={0.05} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function CameraRig({ reduceMotion }: { reduceMotion: boolean }) {
  const { camera, size } = useThree()
  const target = useMemo(() => new THREE.Vector3(), [])
  const look = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const wide = size.width >= 1024
    const intro = reduceMotion ? 1 : easeOutExpo(Math.min(1, t / 4))
    const radius = THREE.MathUtils.lerp(34, wide ? 21 : 26, intro)
    const angle = 0.75 + (reduceMotion ? 0 : t * 0.025)
    const px = reduceMotion ? 0 : state.pointer.x * 1.6
    const py = reduceMotion ? 0 : state.pointer.y * 1.0
    target.set(Math.sin(angle) * radius + px, THREE.MathUtils.lerp(16, 9.5, intro) + py, Math.cos(angle) * radius)
    camera.position.lerp(target, 1 - Math.pow(0.001, delta))
    look.set(wide ? -4.5 : 0, wide ? 3.2 : 4.5, 0)
    camera.lookAt(look)
  })
  return null
}

export default function HeroScene({
  reduceMotion,
  active,
  startDelay,
}: {
  reduceMotion: boolean
  active: boolean
  startDelay: number
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [24, 16, 24], fov: 34, near: 0.1, far: 120 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <color attach="background" args={[GROUND]} />
      <fog attach="fog" args={[GROUND, 18, 52]} />
      <hemisphereLight args={['#ffffff', '#2a1716', 0.45]} />
      <directionalLight
        position={[10, 16, 6]}
        intensity={2.4}
        color="#fff4e8"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-bias={-0.0004}
      />
      <pointLight position={[-9, 4, -6]} intensity={60} distance={30} color="#c4282e" />
      <pointLight position={[6, 2, 10]} intensity={14} distance={20} color="#d8c7ad" />

      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[140, 140]} />
        <meshStandardMaterial color={GROUND} roughness={1} />
      </mesh>
      <gridHelper args={[60, 36, '#3b3432', '#262220']} position-y={0.005} />

      <City reduceMotion={reduceMotion} startDelay={startDelay} />
      <CameraRig reduceMotion={reduceMotion} />
    </Canvas>
  )
}
