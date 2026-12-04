import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import { ProceduralEnvironment, CanvasErrorBoundary } from '../three/ProceduralEnvironment'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { useScroll, useSpring, useMotionValueEvent } from 'framer-motion'
import { Truck, Play, Pause, Camera, Sparkles } from 'lucide-react'
import * as THREE from 'three'

type CamMode = 'cinematic' | 'follow' | 'overview'

const STAGES = [
  {
    code: '01',
    label: 'Arriving & Pouring Concrete',
    desc: 'Heavy mixer truck delivers ready-mix concrete into the villa foundation & pool deck.',
  },
  {
    code: '02',
    label: 'Framing Limestone & Glazing',
    desc: 'Load-bearing columns, travertine walls, and floor-to-ceiling windows rise cleanly.',
  },
  {
    code: '03',
    label: 'Upper Suite & Interior Glow',
    desc: 'Cantilevered bedroom suite, balcony glass, and warm interior lights illuminate.',
  },
  {
    code: '04',
    label: 'Luxury Villa & Pool Complete',
    desc: 'Roof pergola, palms, pathway bollards, and reflecting pool complete the residence.',
  },
]

interface SceneProps {
  progressRef: React.MutableRefObject<number>
  camMode: CamMode
  autoDrive: boolean
  onAutoProgress: (p: number) => void
}

function DetailedConcreteTruck3D({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const truckRef = useRef<THREE.Group>(null)
  const drumRef = useRef<THREE.Group>(null)
  const pourStreamRef = useRef<THREE.Group>(null)
  const chuteRef = useRef<THREE.Group>(null)
  const wheelRefs = useRef<(THREE.Group | null)[]>([])

  useFrame((state, delta) => {
    const p = progressRef.current
    if (truckRef.current) {
      const targetX = -9.0 + p * 18.0
      truckRef.current.position.x = THREE.MathUtils.lerp(truckRef.current.position.x, targetX, 0.14)
      // Subtle realistic suspension bounce while driving
      const speedFactor = p > 0.01 && p < 0.99 ? 1 : 0.15
      truckRef.current.position.y = Math.sin(state.clock.elapsedTime * 11) * 0.018 * speedFactor
    }
    if (drumRef.current) {
      drumRef.current.rotation.y += delta * 2.6
    }
    const targetWheelRot = -p * Math.PI * 14
    wheelRefs.current.forEach((w) => {
      if (w) {
        w.rotation.z = THREE.MathUtils.lerp(w.rotation.z, targetWheelRot, 0.18)
      }
    })

    // Concrete pouring chute & falling wet cement stream active between 10% and 52%
    const isPouring = p > 0.1 && p < 0.52
    if (chuteRef.current) {
      const targetAngle = isPouring ? 0.55 : 0.15
      chuteRef.current.rotation.z = THREE.MathUtils.lerp(chuteRef.current.rotation.z, targetAngle, 0.1)
    }
    if (pourStreamRef.current) {
      pourStreamRef.current.visible = isPouring
      if (isPouring) {
        pourStreamRef.current.position.y = -0.35 + Math.sin(state.clock.elapsedTime * 18) * 0.05
      }
    }
  })

  const wheelPositions: [number, number, number][] = [
    [-1.65, 0.44, 0.84],
    [-1.65, 0.44, -0.84],
    [-0.65, 0.44, 0.84],
    [-0.65, 0.44, -0.84],
    [1.62, 0.44, 0.84],
    [1.62, 0.44, -0.84],
  ]

  // Helical stripe dots wrapped cleanly around the drum
  const spiralBands = Array.from({ length: 14 }, (_, i) => {
    const t = i / 13
    const y = -0.95 + t * 1.9
    const r = t < 0.3 ? 0.55 + (t / 0.3) * 0.42 : t > 0.72 ? 0.97 - ((t - 0.72) / 0.28) * 0.48 : 0.97
    const angle = t * Math.PI * 3.4
    return { y, x: Math.cos(angle) * r, z: Math.sin(angle) * r, rotY: -angle }
  })

  return (
    <group ref={truckRef} position={[-9.0, 0, 2.75]}>
      {/* Ground Contact Shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <planeGeometry args={[5.0, 2.0]} />
        <meshBasicMaterial color="#040A08" transparent opacity={0.45} />
      </mesh>

      {/* Heavy Steel Chassis Frame */}
      <mesh position={[0, 0.56, 0]} castShadow>
        <boxGeometry args={[4.6, 0.22, 1.38]} />
        <meshStandardMaterial color="#181D1B" roughness={0.55} metalness={0.6} />
      </mesh>
      {/* Front & Rear Chrome/Gold Bumpers */}
      <mesh position={[2.4, 0.5, 0]} castShadow>
        <boxGeometry args={[0.2, 0.26, 1.56]} />
        <meshStandardMaterial color="#C5A46D" roughness={0.25} metalness={0.8} />
      </mesh>
      {/* Wheel Mudguard Fenders */}
      {[-1.15, 1.62].map((x, idx) => (
        <group key={idx} position={[x, 0.82, 0]}>
          <mesh position={[0, 0, 0.84]}>
            <boxGeometry args={[idx === 0 ? 1.85 : 0.95, 0.08, 0.32]} />
            <meshStandardMaterial color="#252C29" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0, -0.84]}>
            <boxGeometry args={[idx === 0 ? 1.85 : 0.95, 0.08, 0.32]} />
            <meshStandardMaterial color="#252C29" roughness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Sculpted Truck Cab (Forest Green + Hood + Visor) */}
      <mesh position={[1.42, 1.32, 0]} castShadow>
        <boxGeometry args={[1.22, 1.28, 1.44]} />
        <meshStandardMaterial color="#173D32" roughness={0.35} metalness={0.25} />
      </mesh>
      {/* Sloped Front Engine Hood */}
      <mesh position={[2.12, 1.02, 0]} rotation={[0, 0, -0.14]} castShadow>
        <boxGeometry args={[0.68, 0.68, 1.38]} />
        <meshStandardMaterial color="#173D32" roughness={0.35} metalness={0.25} />
      </mesh>
      {/* Gold Grille & Visor */}
      <mesh position={[2.46, 0.96, 0]}>
        <boxGeometry args={[0.04, 0.45, 0.95]} />
        <meshStandardMaterial color="#C5A46D" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[1.45, 0.94, 0]}>
        <boxGeometry args={[1.25, 0.1, 1.46]} />
        <meshStandardMaterial color="#C5A46D" metalness={0.75} roughness={0.3} />
      </mesh>
      {/* Windshield & Sun Visor */}
      <mesh position={[2.04, 1.56, 0]} rotation={[0, 0, -0.22]}>
        <boxGeometry args={[0.06, 0.56, 1.24]} />
        <meshStandardMaterial color="#A3D5EA" roughness={0.08} metalness={0.55} />
      </mesh>
      <mesh position={[2.04, 1.88, 0]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[0.24, 0.06, 1.44]} />
        <meshStandardMaterial color="#102A23" roughness={0.4} />
      </mesh>
      {/* Side Windows & Mirrors */}
      {[0.73, -0.73].map((z, i) => (
        <group key={i}>
          <mesh position={[1.48, 1.52, z]}>
            <boxGeometry args={[0.72, 0.44, 0.04]} />
            <meshStandardMaterial color="#A3D5EA" roughness={0.12} metalness={0.45} />
          </mesh>
          <mesh position={[1.9, 1.42, z * 1.15]}>
            <boxGeometry args={[0.08, 0.24, 0.12]} />
            <meshStandardMaterial color="#C5A46D" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      ))}
      {/* Twin Vertical Exhaust Stacks */}
      {[0.66, -0.66].map((z, i) => (
        <mesh key={`ex-${i}`} position={[0.78, 1.65, z]} castShadow>
          <cylinderGeometry args={[0.055, 0.06, 1.45, 10]} />
          <meshStandardMaterial color="#C5A46D" metalness={0.85} roughness={0.2} />
        </mesh>
      ))}
      {/* Glowing Headlights + Light Cones */}
      {[0.5, -0.5].map((z, i) => (
        <group key={`hl-${i}`} position={[2.46, 0.78, z]}>
          <mesh>
            <boxGeometry args={[0.06, 0.16, 0.24]} />
            <meshStandardMaterial color="#FFF0B8" emissive="#FFD56B" emissiveIntensity={2.0} />
          </mesh>
          <mesh position={[1.6, -0.25, 0]} rotation={[0, 0, -Math.PI / 2 - 0.14]}>
            <coneGeometry args={[0.65, 3.2, 14, 1, true]} />
            <meshBasicMaterial color="#FFE49E" transparent opacity={0.1} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
      {/* Roof Amber Beacon */}
      <mesh position={[1.42, 2.04, 0]}>
        <cylinderGeometry args={[0.1, 0.13, 0.16, 12]} />
        <meshStandardMaterial color="#FFD066" emissive="#FFA822" emissiveIntensity={1.6} />
      </mesh>

      {/* Drum Pedestals */}
      <mesh position={[0.45, 0.96, 0]} castShadow>
        <boxGeometry args={[0.26, 0.78, 0.92]} />
        <meshStandardMaterial color="#252E2A" roughness={0.6} />
      </mesh>
      <mesh position={[-1.9, 1.15, 0]} castShadow>
        <boxGeometry args={[0.26, 1.05, 0.92]} />
        <meshStandardMaterial color="#252E2A" roughness={0.6} />
      </mesh>

      {/* Tapered Rotating Cement Mixer Drum with Helical Blades */}
      <group position={[-0.78, 1.66, 0]} rotation={[0, 0, -Math.PI / 2 + 0.22]}>
        <group ref={drumRef}>
          {/* Front Cone */}
          <mesh position={[0, -0.92, 0]} castShadow>
            <cylinderGeometry args={[0.94, 0.44, 0.85, 24]} />
            <meshStandardMaterial color="#F4EFE4" roughness={0.38} metalness={0.18} />
          </mesh>
          {/* Main Center Drum */}
          <mesh position={[0, -0.05, 0]} castShadow>
            <cylinderGeometry args={[0.94, 0.94, 0.96, 24]} />
            <meshStandardMaterial color="#173D32" roughness={0.4} metalness={0.22} />
          </mesh>
          {/* Gold Center Trim Ring */}
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.965, 0.965, 0.2, 24]} />
            <meshStandardMaterial color="#C5A46D" roughness={0.25} metalness={0.8} />
          </mesh>
          {/* Rear Discharge Cone */}
          <mesh position={[0, 0.88, 0]} castShadow>
            <cylinderGeometry args={[0.46, 0.94, 0.95, 24]} />
            <meshStandardMaterial color="#F4EFE4" roughness={0.38} metalness={0.18} />
          </mesh>
          {/* Helical Spiral Mixing Bands */}
          {spiralBands.map((b, idx) => (
            <mesh key={idx} position={[b.x, b.y, b.z]} rotation={[0.35, b.rotY, 0]}>
              <boxGeometry args={[0.1, 0.26, 0.12]} />
              <meshStandardMaterial color="#C5A46D" roughness={0.3} metalness={0.75} />
            </mesh>
          ))}
          {/* Wet Cement Fill Visible inside Rear Mouth */}
          <mesh position={[0, 1.32, 0]}>
            <cylinderGeometry args={[0.36, 0.36, 0.14, 16]} />
            <meshStandardMaterial color="#8E897E" roughness={0.95} />
          </mesh>
        </group>
      </group>

      {/* Rear Articulated Pour Chute & Falling Wet Concrete Stream */}
      <group ref={chuteRef} position={[-2.18, 1.35, 0]} rotation={[0, 0, 0.45]}>
        <mesh position={[-0.45, -0.1, -0.3]} rotation={[0.35, 0, 0.2]} castShadow>
          <boxGeometry args={[1.05, 0.08, 0.44]} />
          <meshStandardMaterial color="#C5A46D" metalness={0.65} roughness={0.35} />
        </mesh>
        <group ref={pourStreamRef} position={[-0.9, -0.35, -0.5]}>
          <mesh position={[0, -0.3, 0]}>
            <cylinderGeometry args={[0.09, 0.14, 0.85, 10]} />
            <meshStandardMaterial color="#ABA69B" roughness={0.9} />
          </mesh>
          <mesh position={[0, -0.72, 0]}>
            <cylinderGeometry args={[0.28, 0.36, 0.1, 12]} />
            <meshStandardMaterial color="#969186" roughness={0.95} />
          </mesh>
        </group>
      </group>

      {/* 6 Spinning Heavy Wheels */}
      {wheelPositions.map((pos, idx) => (
        <group
          key={idx}
          position={pos}
          ref={(el) => {
            wheelRefs.current[idx] = el
          }}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.44, 0.44, 0.3, 20]} />
            <meshStandardMaterial color="#151817" roughness={0.85} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.24, 0.24, 0.32, 14]} />
            <meshStandardMaterial color="#C5A46D" roughness={0.25} metalness={0.8} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.34, 0.07, 0.34]} />
            <meshStandardMaterial color="#181D1B" />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function ArchitecturalVillaBuild3D({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const slabRef = useRef<THREE.Group>(null)
  const groundWallsRef = useRef<THREE.Group>(null)
  const upperSuiteRef = useRef<THREE.Group>(null)
  const roofGardenRef = useRef<THREE.Group>(null)

  useFrame(() => {
    const p = progressRef.current
    if (slabRef.current) {
      const s = THREE.MathUtils.clamp(p / 0.28, 0.02, 1)
      slabRef.current.scale.x = THREE.MathUtils.lerp(slabRef.current.scale.x, s, 0.12)
    }
    if (groundWallsRef.current) {
      const s = THREE.MathUtils.clamp((p - 0.24) / 0.3, 0.001, 1)
      groundWallsRef.current.scale.y = THREE.MathUtils.lerp(groundWallsRef.current.scale.y, s, 0.12)
      groundWallsRef.current.visible = p > 0.22
    }
    if (upperSuiteRef.current) {
      const s = THREE.MathUtils.clamp((p - 0.48) / 0.28, 0.001, 1)
      upperSuiteRef.current.position.y = THREE.MathUtils.lerp(upperSuiteRef.current.position.y, 2.35 + (1 - s) * 1.8, 0.12)
      upperSuiteRef.current.scale.setScalar(THREE.MathUtils.lerp(upperSuiteRef.current.scale.x, s, 0.12))
      upperSuiteRef.current.visible = p > 0.46
    }
    if (roofGardenRef.current) {
      const s = THREE.MathUtils.clamp((p - 0.72) / 0.24, 0.001, 1)
      roofGardenRef.current.scale.setScalar(THREE.MathUtils.lerp(roofGardenRef.current.scale.x, s, 0.12))
      roofGardenRef.current.visible = p > 0.7
    }
  })

  return (
    <group position={[0.2, 0, -2.4]}>
      {/* Phase 1: Concrete Foundation Plinth & Infinity Pool */}
      <group ref={slabRef}>
        <mesh position={[0, 0.16, 0]} receiveShadow castShadow>
          <boxGeometry args={[7.8, 0.32, 4.6]} />
          <meshStandardMaterial color="#BCB5A6" roughness={0.85} />
        </mesh>
        {/* Reflecting Pool beside Patio */}
        <mesh position={[2.6, 0.2, 1.55]}>
          <boxGeometry args={[2.2, 0.26, 1.3]} />
          <meshStandardMaterial color="#2A7A8C" emissive="#18515E" emissiveIntensity={0.45} roughness={0.1} metalness={0.3} />
        </mesh>
      </group>

      {/* Phase 2: Travertine Walls, Glass Facade & Warm Living Interior */}
      <group ref={groundWallsRef} position={[0, 0.32, 0]}>
        <mesh position={[-0.6, 1.0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.8, 2.0, 3.6]} />
          <meshStandardMaterial color="#F8F6EF" roughness={0.72} />
        </mesh>
        {/* Stone Cladding Accent Pillar */}
        <mesh position={[-2.9, 1.0, 1.82]} castShadow>
          <boxGeometry args={[1.1, 2.0, 0.12]} />
          <meshStandardMaterial color="#D4CBB8" roughness={0.85} />
        </mesh>
        {/* Glowing Living Room Glazing */}
        <mesh position={[0.5, 1.0, 1.82]}>
          <boxGeometry args={[3.1, 1.58, 0.06]} />
          <meshStandardMaterial color="#FFE6A8" emissive="#D69434" emissiveIntensity={0.75} roughness={0.2} />
        </mesh>
        {/* Double Oak Entrance Door */}
        <mesh position={[-1.65, 0.85, 1.82]}>
          <boxGeometry args={[1.0, 1.7, 0.08]} />
          <meshStandardMaterial color="#7C4E26" roughness={0.5} />
        </mesh>
        {/* Mid Slab Overhang */}
        <mesh position={[-0.4, 2.06, 0.1]} castShadow>
          <boxGeometry args={[6.6, 0.14, 4.2]} />
          <meshStandardMaterial color="#202522" roughness={0.7} />
        </mesh>
      </group>

      {/* Phase 3: Cantilevered Upper Floor Suite & Glass Balcony */}
      <group ref={upperSuiteRef} position={[-0.7, 2.35, -0.15]}>
        <mesh position={[0, 0.72, 0]} castShadow>
          <boxGeometry args={[4.4, 1.38, 3.0]} />
          <meshStandardMaterial color="#F3EEE3" roughness={0.75} />
        </mesh>
        <mesh position={[0.45, 0.72, 1.52]}>
          <boxGeometry args={[2.7, 0.92, 0.06]} />
          <meshStandardMaterial color="#FFE6A8" emissive="#D69434" emissiveIntensity={0.68} />
        </mesh>
        {/* Glass Terrace Railing */}
        <mesh position={[2.8, 0.28, 0.65]}>
          <boxGeometry args={[1.5, 0.48, 2.5]} />
          <meshStandardMaterial color="#A8C5D8" transparent opacity={0.4} roughness={0.1} />
        </mesh>
      </group>

      {/* Phase 4: Luxury Roof Pergola, Palms & Bollard Lights */}
      <group ref={roofGardenRef}>
        <mesh position={[-0.7, 3.85, -0.15]} castShadow>
          <boxGeometry args={[4.9, 0.18, 3.5]} />
          <meshStandardMaterial color="#202522" roughness={0.8} />
        </mesh>
        <mesh position={[-0.7, 3.96, -0.15]}>
          <boxGeometry args={[5.0, 0.07, 3.6]} />
          <meshStandardMaterial color="#C5A46D" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Garden Palms */}
        {[[-4.7, 0, 1.2], [4.5, 0, 1.0], [4.4, 0, -1.6]].map(([x, y, z], i) => (
          <group key={i} position={[x, y, z]}>
            <mesh position={[0, 0.65, 0]} castShadow>
              <cylinderGeometry args={[0.1, 0.13, 1.3, 8]} />
              <meshStandardMaterial color="#7C5229" roughness={0.9} />
            </mesh>
            <mesh position={[0, 1.65, 0]} castShadow>
              <sphereGeometry args={[0.75, 12, 12]} />
              <meshStandardMaterial color="#2D6A4F" roughness={0.85} />
            </mesh>
          </group>
        ))}

        {/* Warm Garden Lights */}
        {[-3.2, -1.0, 1.2, 3.4].map((x, i) => (
          <mesh key={`lamp-${i}`} position={[x, 0.42, 2.45]}>
            <cylinderGeometry args={[0.06, 0.08, 0.35, 8]} />
            <meshStandardMaterial color="#FFE4A3" emissive="#FFB84D" emissiveIntensity={1.5} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function TruckSceneRig({ progressRef, camMode, autoDrive, onAutoProgress }: SceneProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const autoElapsed = useRef(0)
  const desiredCam = useRef(new THREE.Vector3(-4, 3.6, 9.5))
  const desiredTarget = useRef(new THREE.Vector3(0, 1.2, 0))

  useFrame((state, delta) => {
    if (autoDrive) {
      autoElapsed.current = (autoElapsed.current + delta * 0.12) % 1
      progressRef.current = autoElapsed.current
      onAutoProgress(autoElapsed.current)
    }

    const p = progressRef.current
    const truckX = -9.0 + p * 18.0
    const controls = controlsRef.current
    if (!controls) return

    if (camMode === 'cinematic') {
      // Sweeping three-quarter cinematic camera around truck & rising villa
      const camX = -4.5 + p * 9.5
      const camY = 2.6 + Math.sin(p * Math.PI) * 2.4 + p * 1.4
      const camZ = 9.2 - Math.sin(p * Math.PI) * 1.4
      desiredCam.current.set(camX, camY, camZ)
      desiredTarget.current.set(truckX * 0.35, 1.2 + p * 0.6, 0.2)

      state.camera.position.lerp(desiredCam.current, Math.min(1, delta * 3.5))
      controls.target.lerp(desiredTarget.current, Math.min(1, delta * 3.5))
      controls.update()
    } else if (camMode === 'follow') {
      desiredCam.current.set(truckX - 4.2, 2.9, 8.0)
      desiredTarget.current.set(truckX + 0.5, 1.1, 2.2)

      state.camera.position.lerp(desiredCam.current, Math.min(1, delta * 4.5))
      controls.target.lerp(desiredTarget.current, Math.min(1, delta * 4.5))
      controls.update()
    }
  })

  return (
    <>
      <PerspectiveCamera makeDefault position={[-4.5, 3.2, 9.5]} fov={42} />
      <ambientLight intensity={0.42} />
      <directionalLight position={[10, 14, 8]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-6, 4, 4]} intensity={0.65} color="#C5A46D" />
      <ProceduralEnvironment preset="sunset" />

      {/* Ground Plot & Boulevard Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[36, 18]} />
        <meshStandardMaterial color="#122C24" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 2.75]} receiveShadow>
        <planeGeometry args={[36, 3.2]} />
        <meshStandardMaterial color="#1A201E" roughness={0.9} />
      </mesh>
      {/* Curbs */}
      <mesh position={[0, 0.06, 1.12]}>
        <boxGeometry args={[36, 0.1, 0.14]} />
        <meshStandardMaterial color="#C5A46D" roughness={0.5} />
      </mesh>
      {/* Dashed Road Centerline */}
      {Array.from({ length: 13 }, (_, i) => -12 + i * 2.0).map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.03, 2.75]}>
          <planeGeometry args={[1.05, 0.09]} />
          <meshStandardMaterial color="#C5A46D" />
        </mesh>
      ))}

      <DetailedConcreteTruck3D progressRef={progressRef} />
      <ArchitecturalVillaBuild3D progressRef={progressRef} />

      <OrbitControls
        ref={controlsRef}
        enableZoom={camMode === 'overview'}
        enablePan={camMode === 'overview'}
        enableRotate={camMode === 'overview'}
        minPolarAngle={Math.PI / 10}
        maxPolarAngle={Math.PI / 2.1}
        minDistance={6}
        maxDistance={22}
      />
    </>
  )
}

export default function Scroll3DTruckSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef(0)
  const [stageIdx, setStageIdx] = useState(0)
  const [percent, setPercent] = useState(0)
  const [autoDrive, setAutoDrive] = useState(false)
  const [camMode, setCamMode] = useState<CamMode>('cinematic')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  })

  const updateStageFromProgress = (val: number) => {
    const clamped = Math.max(0, Math.min(1, val))
    setPercent(Math.round(clamped * 100))
    if (clamped < 0.25) setStageIdx(0)
    else if (clamped < 0.52) setStageIdx(1)
    else if (clamped < 0.78) setStageIdx(2)
    else setStageIdx(3)
  }

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (autoDrive) return
    const clamped = Math.max(0, Math.min(1, latest))
    progressRef.current = clamped
    updateStageFromProgress(clamped)
  })

  return (
    <section
      id="scroll-3d-truck"
      ref={sectionRef}
      className="relative h-[230vh] bg-gradient-to-b from-deep-green via-forest-green/35 to-deep-green border-y border-champagne/15"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] flex flex-col justify-center py-4 sm:py-6">
        <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16 space-y-4">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-champagne font-semibold mb-2">
                <Truck size={14} />
                [01.5] Live 3D Concrete-to-Villa Site
              </span>
              <h2 className="leading-[0.96]">
                <span className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-ivory uppercase tracking-tight">
                  3D CONCRETE TO HOME,{' '}
                </span>
                <span className="font-editorial italic text-2xl sm:text-4xl lg:text-5xl text-champagne">
                  as you scroll.
                </span>
              </h2>
            </div>

            {/* Interactive Controls + Stage Badge */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAutoDrive((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  autoDrive
                    ? 'bg-champagne text-deep-green border-champagne'
                    : 'bg-white/5 border-champagne/25 text-ivory hover:border-champagne'
                }`}
              >
                {autoDrive ? <Pause size={13} /> : <Play size={13} />}
                {autoDrive ? 'Pause Auto-Drive' : 'Auto-Drive 3D'}
              </button>

              <div className="inline-flex items-center bg-white/5 border border-champagne/20 rounded-full p-1">
                {(['cinematic', 'follow', 'overview'] as CamMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setCamMode(mode)}
                    className={`flex items-center gap-1 px-3 py-1 rounded-full text-[11px] uppercase tracking-wider font-medium transition-colors cursor-pointer ${
                      camMode === mode
                        ? 'bg-champagne text-deep-green font-bold'
                        : 'text-ivory/70 hover:text-ivory'
                    }`}
                  >
                    <Camera size={11} />
                    {mode === 'cinematic' ? 'Cinematic' : mode === 'follow' ? 'Follow Truck' : '3D Orbit'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Real 3D Canvas */}
          <div className="force-dark relative h-[52vh] min-h-[340px] max-h-[540px] rounded-3xl overflow-hidden border border-champagne/25 bg-[#0B1714] shadow-2xl">
            {/* Top HUD */}
            <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="bg-black/60 backdrop-blur-md border border-champagne/25 rounded-2xl px-4 py-2 flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-champagne">[{STAGES[stageIdx].code}]</span>
                <div>
                  <div className="text-xs font-semibold text-ivory">{STAGES[stageIdx].label}</div>
                  <div className="text-[11px] text-ivory/60 hidden sm:block">{STAGES[stageIdx].desc}</div>
                </div>
              </div>

              <div className="bg-black/60 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5 flex items-center gap-2">
                <Sparkles size={12} className="text-champagne" />
                <span className="font-mono text-xs font-bold text-ivory">{percent}% Built</span>
              </div>
            </div>

            {/* Bottom Progress Strip inside 3D Viewport */}
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center gap-3 pointer-events-none">
              <div className="flex-1 h-1.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#A8A295] via-champagne to-emerald-400 transition-all duration-150"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-ivory/60 bg-black/55 px-2.5 py-1 rounded-full">
                {camMode === 'overview' ? 'Drag to Orbit' : 'Scroll to Drive'}
              </span>
            </div>

            <CanvasErrorBoundary>
              <Canvas shadows>
                <Suspense fallback={null}>
                  <TruckSceneRig
                    progressRef={progressRef}
                    camMode={camMode}
                    autoDrive={autoDrive}
                    onAutoProgress={updateStageFromProgress}
                  />
                </Suspense>
              </Canvas>
            </CanvasErrorBoundary>
          </div>
        </div>
      </div>
    </section>
  )
}
