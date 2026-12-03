import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, Environment } from '@react-three/drei'
import { useScroll, useSpring, useMotionValueEvent } from 'framer-motion'
import { Truck, Layers, Sparkles } from 'lucide-react'
import * as THREE from 'three'

const STAGES = [
  { label: '01 · Pouring Ready-Mix Concrete', desc: '3D mixer truck delivers fresh concrete onto the plotted foundation.' },
  { label: '02 · Rising Architectural Form', desc: 'Structural walls, glazing, and cantilevered decks lock into place.' },
  { label: '03 · Illuminating Interiors', desc: 'Bespoke furniture, warm pendant light, and curated materials activate.' },
  { label: '04 · Dream Home Ready', desc: 'Completed modern villa with landscaped garden & rooftop pergola.' },
]

interface SceneProps {
  progressRef: React.MutableRefObject<number>
}

function ConcreteMixerTruck3D({ progressRef }: SceneProps) {
  const truckRef = useRef<THREE.Group>(null)
  const drumRef = useRef<THREE.Group>(null)
  const wheelRefs = useRef<(THREE.Group | null)[]>([])

  useFrame((_state, delta) => {
    const p = progressRef.current
    if (truckRef.current) {
      const targetX = -7.2 + p * 14.4
      truckRef.current.position.x = THREE.MathUtils.lerp(truckRef.current.position.x, targetX, 0.14)
    }
    if (drumRef.current) {
      // Spin drum smoothly — faster while actively driving
      drumRef.current.rotation.x += delta * 2.2
    }
    const targetWheelRot = -p * Math.PI * 10
    wheelRefs.current.forEach((wheel) => {
      if (wheel) {
        wheel.rotation.z = THREE.MathUtils.lerp(wheel.rotation.z, targetWheelRot, 0.18)
      }
    })
  })

  const wheelPositions: [number, number, number][] = [
    [-1.45, 0.42, 0.78],
    [-1.45, 0.42, -0.78],
    [-0.45, 0.42, 0.78],
    [-0.45, 0.42, -0.78],
    [1.45, 0.42, 0.78],
    [1.45, 0.42, -0.78],
  ]

  return (
    <group ref={truckRef} position={[-7.2, 0, 2.3]}>
      {/* Main steel chassis */}
      <mesh position={[0, 0.56, 0]} castShadow>
        <boxGeometry args={[4.1, 0.24, 1.35]} />
        <meshStandardMaterial color="#202522" roughness={0.6} metalness={0.5} />
      </mesh>

      {/* Rear & Front Bumpers */}
      <mesh position={[2.12, 0.5, 0]} castShadow>
        <boxGeometry args={[0.18, 0.24, 1.48]} />
        <meshStandardMaterial color="#C5A46D" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Cab Body (Forest Green) */}
      <mesh position={[1.45, 1.25, 0]} castShadow>
        <boxGeometry args={[1.35, 1.15, 1.38]} />
        <meshStandardMaterial color="#173D32" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Cab Gold Accent Stripe */}
      <mesh position={[1.46, 0.92, 0]}>
        <boxGeometry args={[1.37, 0.12, 1.4]} />
        <meshStandardMaterial color="#C5A46D" roughness={0.3} metalness={0.7} />
      </mesh>
      {/* Cab Windshield */}
      <mesh position={[2.13, 1.4, 0]}>
        <boxGeometry args={[0.05, 0.55, 1.16]} />
        <meshStandardMaterial color="#9FD3E8" roughness={0.1} metalness={0.4} />
      </mesh>
      {/* Cab Side Windows */}
      {[0.7, -0.7].map((z, i) => (
        <mesh key={i} position={[1.6, 1.42, z]}>
          <boxGeometry args={[0.68, 0.44, 0.04]} />
          <meshStandardMaterial color="#9FD3E8" roughness={0.15} metalness={0.35} />
        </mesh>
      ))}
      {/* Glowing Headlights */}
      {[0.46, -0.46].map((z, i) => (
        <mesh key={`hl-${i}`} position={[2.15, 0.76, z]}>
          <boxGeometry args={[0.06, 0.16, 0.22]} />
          <meshStandardMaterial color="#FFE8A3" emissive="#FFE082" emissiveIntensity={1.6} />
        </mesh>
      ))}
      {/* Roof Amber Beacon */}
      <mesh position={[1.4, 1.9, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.16, 12]} />
        <meshStandardMaterial color="#C5A46D" emissive="#C5A46D" emissiveIntensity={1.1} />
      </mesh>

      {/* Drum Support Pedestals */}
      <mesh position={[0.45, 0.95, 0]} castShadow>
        <boxGeometry args={[0.25, 0.72, 0.95]} />
        <meshStandardMaterial color="#2C3531" roughness={0.7} />
      </mesh>
      <mesh position={[-1.65, 1.0, 0]} castShadow>
        <boxGeometry args={[0.25, 0.85, 0.95]} />
        <meshStandardMaterial color="#2C3531" roughness={0.7} />
      </mesh>

      {/* Angled Rotating Concrete Mixer Drum */}
      <group position={[-0.65, 1.55, 0]} rotation={[0, 0, -Math.PI / 2 + 0.18]}>
        <group ref={drumRef}>
          {/* Front Cone */}
          <mesh position={[0, -0.92, 0]} castShadow>
            <cylinderGeometry args={[0.88, 0.46, 0.75, 20]} />
            <meshStandardMaterial color="#EFEAE0" roughness={0.45} metalness={0.15} />
          </mesh>
          {/* Middle Barrel */}
          <mesh position={[0, -0.1, 0]} castShadow>
            <cylinderGeometry args={[0.88, 0.88, 0.92, 20]} />
            <meshStandardMaterial color="#173D32" roughness={0.45} metalness={0.2} />
          </mesh>
          {/* Gold Spiral Band Ring */}
          <mesh position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.9, 0.9, 0.22, 20]} />
            <meshStandardMaterial color="#C5A46D" roughness={0.3} metalness={0.75} />
          </mesh>
          {/* Longitudinal Ribs to make drum rotation clearly visible */}
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
            <mesh
              key={`rib-${i}`}
              position={[Math.cos(angle) * 0.88, -0.1, Math.sin(angle) * 0.88]}
              rotation={[0, -angle, 0]}
            >
              <boxGeometry args={[0.08, 1.15, 0.14]} />
              <meshStandardMaterial color="#C5A46D" roughness={0.35} metalness={0.6} />
            </mesh>
          ))}
          {/* Rear Discharge Cone */}
          <mesh position={[0, 0.78, 0]} castShadow>
            <cylinderGeometry args={[0.42, 0.88, 0.85, 20]} />
            <meshStandardMaterial color="#EFEAE0" roughness={0.45} metalness={0.15} />
          </mesh>
          {/* Wet Concrete Inside Drum Mouth */}
          <mesh position={[0, 1.15, 0]}>
            <cylinderGeometry args={[0.34, 0.34, 0.14, 16]} />
            <meshStandardMaterial color="#8F8A7E" roughness={0.95} />
          </mesh>
        </group>
      </group>

      {/* Rear Cement Pour Chute */}
      <mesh position={[-2.05, 1.12, 0]} rotation={[0, 0, 0.6]} castShadow>
        <boxGeometry args={[0.9, 0.08, 0.42]} />
        <meshStandardMaterial color="#C5A46D" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* 6 Spinning 3D Wheels */}
      {wheelPositions.map((pos, idx) => (
        <group
          key={idx}
          position={pos}
          ref={(el) => {
            wheelRefs.current[idx] = el
          }}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.28, 18]} />
            <meshStandardMaterial color="#181C1A" roughness={0.85} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.3, 12]} />
            <meshStandardMaterial color="#C5A46D" roughness={0.3} metalness={0.75} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.32, 0.06, 0.32]} />
            <meshStandardMaterial color="#202522" />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function ProgressiveHouse3D({ progressRef }: SceneProps) {
  const slabRef = useRef<THREE.Mesh>(null)
  const wallsRef = useRef<THREE.Group>(null)
  const roofRef = useRef<THREE.Group>(null)
  const gardenRef = useRef<THREE.Group>(null)

  useFrame(() => {
    const p = progressRef.current
    if (slabRef.current) {
      const s = THREE.MathUtils.clamp(p / 0.28, 0.02, 1)
      slabRef.current.scale.x = THREE.MathUtils.lerp(slabRef.current.scale.x, s, 0.12)
    }
    if (wallsRef.current) {
      const s = THREE.MathUtils.clamp((p - 0.22) / 0.32, 0.001, 1)
      wallsRef.current.scale.y = THREE.MathUtils.lerp(wallsRef.current.scale.y, s, 0.12)
      wallsRef.current.visible = p > 0.2
    }
    if (roofRef.current) {
      const s = THREE.MathUtils.clamp((p - 0.52) / 0.25, 0.001, 1)
      roofRef.current.position.y = THREE.MathUtils.lerp(roofRef.current.position.y, 2.9 + (1 - s) * 2.2, 0.12)
      roofRef.current.scale.setScalar(THREE.MathUtils.lerp(roofRef.current.scale.x, s, 0.12))
      roofRef.current.visible = p > 0.5
    }
    if (gardenRef.current) {
      const s = THREE.MathUtils.clamp((p - 0.72) / 0.22, 0.001, 1)
      gardenRef.current.scale.setScalar(THREE.MathUtils.lerp(gardenRef.current.scale.x, s, 0.12))
      gardenRef.current.visible = p > 0.7
    }
  })

  return (
    <group position={[0.4, 0, -2.0]}>
      {/* Concrete Foundation Slab */}
      <mesh ref={slabRef} position={[0, 0.15, 0]} receiveShadow castShadow>
        <boxGeometry args={[6.4, 0.3, 4.2]} />
        <meshStandardMaterial color="#B9B3A4" roughness={0.9} />
      </mesh>

      {/* Main Walls + Glowing Windows */}
      <group ref={wallsRef} position={[0, 0.3, 0]}>
        <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.4, 2.0, 3.4]} />
          <meshStandardMaterial color="#F8F6EF" roughness={0.75} />
        </mesh>
        {/* Warm Illuminated Panoramic Living Window */}
        <mesh position={[0.9, 1.0, 1.72]}>
          <boxGeometry args={[2.5, 1.4, 0.06]} />
          <meshStandardMaterial color="#FFE4A3" emissive="#D49A3E" emissiveIntensity={0.7} roughness={0.2} />
        </mesh>
        {/* Wooden Entrance Door */}
        <mesh position={[-1.4, 0.78, 1.72]}>
          <boxGeometry args={[0.95, 1.56, 0.08]} />
          <meshStandardMaterial color="#8E5F30" roughness={0.55} />
        </mesh>
        {/* Upper Floor Volume */}
        <mesh position={[-0.4, 2.55, -0.2]} castShadow>
          <boxGeometry args={[3.9, 1.1, 2.7]} />
          <meshStandardMaterial color="#F2EDE2" roughness={0.75} />
        </mesh>
        <mesh position={[-0.2, 2.55, 1.17]}>
          <boxGeometry args={[2.4, 0.75, 0.06]} />
          <meshStandardMaterial color="#FFE4A3" emissive="#D49A3E" emissiveIntensity={0.65} />
        </mesh>
      </group>

      {/* Roof & Gold Trim */}
      <group ref={roofRef} position={[0, 2.9, 0]}>
        <mesh position={[-0.4, 0.55, -0.2]} castShadow>
          <boxGeometry args={[4.4, 0.18, 3.2]} />
          <meshStandardMaterial color="#202522" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.5, 0]} castShadow>
          <boxGeometry args={[6.0, 0.14, 4.0]} />
          <meshStandardMaterial color="#C5A46D" roughness={0.35} metalness={0.65} />
        </mesh>
      </group>

      {/* Landscaped Garden Trees */}
      <group ref={gardenRef}>
        {[[-3.9, 0, 0.8], [3.8, 0, 0.9], [3.6, 0, -1.5]].map(([x, y, z], i) => (
          <group key={i} position={[x, y, z]}>
            <mesh position={[0, 0.55, 0]} castShadow>
              <cylinderGeometry args={[0.1, 0.13, 1.1, 8]} />
              <meshStandardMaterial color="#7C5229" roughness={0.9} />
            </mesh>
            <mesh position={[0, 1.45, 0]} castShadow>
              <sphereGeometry args={[0.68, 12, 12]} />
              <meshStandardMaterial color="#2D6A4F" roughness={0.85} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

export default function Scroll3DTruckSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef(0)
  const [stageIdx, setStageIdx] = useState(0)
  const [percent, setPercent] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.35'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  })

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest))
    progressRef.current = clamped
    setPercent(Math.round(clamped * 100))
    if (clamped < 0.25) setStageIdx(0)
    else if (clamped < 0.52) setStageIdx(1)
    else if (clamped < 0.78) setStageIdx(2)
    else setStageIdx(3)
  })

  return (
    <section
      id="scroll-3d-truck"
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-gradient-to-b from-deep-green via-forest-green/35 to-deep-green border-y border-champagne/15"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-champagne font-semibold mb-3">
              <Truck size={14} />
              [01.5] 3D Scroll Construction Site
            </span>
            <h2 className="leading-[0.96]">
              <span className="block font-display font-extrabold text-3xl sm:text-5xl text-ivory uppercase tracking-tight">
                3D CONCRETE TO HOME
              </span>
              <span className="block font-editorial italic text-3xl sm:text-5xl text-champagne mt-1">
                driven by your scroll.
              </span>
            </h2>
          </div>

          <div className="bg-glass border border-champagne/25 rounded-2xl px-5 py-3.5 max-w-md">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-champagne uppercase tracking-wider">
                {STAGES[stageIdx].label}
              </span>
              <span className="font-mono text-xs font-bold text-ivory bg-champagne/20 px-2.5 py-0.5 rounded-full">
                {percent}%
              </span>
            </div>
            <p className="text-xs text-ivory/65 mt-1">{STAGES[stageIdx].desc}</p>
          </div>
        </div>

        {/* Real 3D Canvas */}
        <div className="force-dark relative h-[360px] sm:h-[440px] lg:h-[500px] rounded-3xl overflow-hidden border border-champagne/25 bg-[#0B1714] shadow-2xl">
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-black/45 backdrop-blur-md border border-champagne/25 rounded-full px-3.5 py-1.5 text-[11px] text-champagne font-medium">
            <Layers size={12} />
            Live Three.js 3D Concrete Mixer · Scroll Page to Drive
          </div>

          <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 bg-black/45 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5 text-[11px] text-ivory/80">
            <Sparkles size={12} className="text-champagne" />
            3D Cement Drum &amp; Villa Assembly
          </div>

          <Canvas shadows>
            <Suspense fallback={null}>
              <PerspectiveCamera makeDefault position={[0, 4.8, 12.2]} fov={40} />
              <ambientLight intensity={0.45} />
              <directionalLight position={[8, 12, 8]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
              <pointLight position={[-6, 4, 4]} intensity={0.6} color="#C5A46D" />
              <Environment preset="sunset" />

              {/* Plot & 3D Asphalt Road */}
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
                <planeGeometry args={[28, 14]} />
                <meshStandardMaterial color="#143229" roughness={0.95} />
              </mesh>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 2.3]} receiveShadow>
                <planeGeometry args={[28, 2.8]} />
                <meshStandardMaterial color="#1F2422" roughness={0.9} />
              </mesh>
              {/* Road Dashed Lane Line */}
              {[-10, -7.5, -5, -2.5, 0, 2.5, 5, 7.5, 10].map((x) => (
                <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.03, 2.3]}>
                  <planeGeometry args={[1.2, 0.1]} />
                  <meshStandardMaterial color="#C5A46D" />
                </mesh>
              ))}

              <ConcreteMixerTruck3D progressRef={progressRef} />
              <ProgressiveHouse3D progressRef={progressRef} />
            </Suspense>
          </Canvas>
        </div>
      </div>
    </section>
  )
}
