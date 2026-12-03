import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera, Html } from '@react-three/drei'
import { RotateCcw, Sun, Eye } from 'lucide-react'
import * as THREE from 'three'

// Simple architectural model built with Three.js primitives
function ArchitecturalHouse() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_state, delta) => {
    // Subtle idle rotation
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05
    }
  })

  const wallMat = <meshStandardMaterial color="#F5F0E8" roughness={0.8} metalness={0.0} />
  const glassMat = <meshStandardMaterial color="#A8C5D8" roughness={0.1} metalness={0.3} transparent opacity={0.6} />
  const roofMat = <meshStandardMaterial color="#2C2F2D" roughness={0.9} metalness={0.0} />
  const woodMat = <meshStandardMaterial color="#8B6914" roughness={0.7} metalness={0.0} />
  const groundMat = <meshStandardMaterial color="#173D32" roughness={1.0} />

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        {groundMat}
      </mesh>

      {/* Main House Body */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[5, 2, 3.5]} />
        {wallMat}
      </mesh>

      {/* Upper Floor */}
      <mesh position={[0, 2.8, 0.3]}>
        <boxGeometry args={[4, 1.6, 2.8]} />
        {wallMat}
      </mesh>

      {/* Flat Roof */}
      <mesh position={[0, 3.65, 0.3]}>
        <boxGeometry args={[4.4, 0.15, 3.2]} />
        {roofMat}
      </mesh>

      {/* Main Roof overhang */}
      <mesh position={[0, 2.1, 0]}>
        <boxGeometry args={[5.6, 0.12, 4.1]} />
        {roofMat}
      </mesh>

      {/* Large window - Living room */}
      <mesh position={[1.5, 1, 1.76]}>
        <boxGeometry args={[1.8, 1.4, 0.05]} />
        {glassMat}
      </mesh>

      {/* Door */}
      <mesh position={[-0.5, 0.75, 1.76]}>
        <boxGeometry args={[0.9, 1.5, 0.08]} />
        <meshStandardMaterial color="#8B6914" roughness={0.6} />
      </mesh>

      {/* Upper window */}
      <mesh position={[0.8, 2.8, 1.76]}>
        <boxGeometry args={[1.4, 0.8, 0.05]} />
        {glassMat}
      </mesh>

      {/* Side window */}
      <mesh position={[2.51, 1, 0]}>
        <boxGeometry args={[0.05, 1.0, 1.2]} />
        {glassMat}
      </mesh>

      {/* Garage */}
      <mesh position={[-3.5, 0.9, 0]}>
        <boxGeometry args={[2.8, 1.8, 3.5]} />
        {wallMat}
      </mesh>
      <mesh position={[-3.5, 1.86, 0]}>
        <boxGeometry args={[3.2, 0.12, 4.0]} />
        {roofMat}
      </mesh>
      <mesh position={[-3.5, 0.9, 1.76]}>
        <boxGeometry args={[2.4, 1.6, 0.06]} />
        {glassMat}
      </mesh>

      {/* Columns / Pillars */}
      {[-1, 1].map((x) => (
        <mesh key={x} position={[x * 1.8, 1.05, 2.1]}>
          <cylinderGeometry args={[0.08, 0.08, 2.1, 8]} />
          {wallMat}
        </mesh>
      ))}

      {/* Walkway */}
      <mesh position={[-0.5, 0.01, 3.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.2, 2.5]} />
        <meshStandardMaterial color="#D4B896" roughness={0.9} />
      </mesh>

      {/* Trees (simple) */}
      {[[-4, 0, -4], [4, 0, -4], [4.5, 0, 2]].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.08, 0.1, 1.0, 6]} />
            {woodMat}
          </mesh>
          <mesh position={[0, 1.4, 0]}>
            <sphereGeometry args={[0.6, 8, 8]} />
            <meshStandardMaterial color="#2D5A27" roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Fence/boundary */}
      {[-5.5, 5.5].map((x) => (
        <mesh key={x} position={[x, 0.3, 0]}>
          <boxGeometry args={[0.08, 0.6, 12]} />
          <meshStandardMaterial color="#C5A46D" roughness={0.7} />
        </mesh>
      ))}
    </group>
  )
}

function LoadingPlaceholder() {
  return (
    <Html center>
      <div className="text-center text-ivory">
        <div className="w-8 h-8 border-2 border-champagne border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <p className="text-sm text-ivory/60">Loading 3D scene...</p>
      </div>
    </Html>
  )
}

interface Props {
  compact?: boolean
}

export default function ThreeDViewer({ compact = false }: Props) {
  const [autoRotate, setAutoRotate] = useState(true)
  const [envPreset, setEnvPreset] = useState<'sunset' | 'dawn' | 'city'>('sunset')

  return (
    <div className={`relative bg-deep-green rounded-2xl overflow-hidden border border-champagne/10 ${compact ? 'h-64' : 'h-96 lg:h-[520px]'}`}>
      {/* Controls overlay */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`p-2.5 rounded-xl backdrop-blur-sm border transition-all text-xs font-medium ${autoRotate ? 'bg-champagne/20 border-champagne/40 text-champagne' : 'bg-black/30 border-white/10 text-ivory/60 hover:text-ivory'}`}
          title="Toggle auto-rotate"
        >
          <RotateCcw size={14} />
        </button>
        <button
          onClick={() => setEnvPreset(e => e === 'sunset' ? 'dawn' : e === 'dawn' ? 'city' : 'sunset')}
          className="p-2.5 rounded-xl backdrop-blur-sm border bg-black/30 border-white/10 text-ivory/60 hover:text-ivory transition-all"
          title="Change lighting"
        >
          <Sun size={14} />
        </button>
      </div>

      <div className="absolute top-4 left-4 z-10">
        <span className="bg-glass text-champagne text-xs px-3 py-1.5 rounded-full border border-champagne/20 font-medium flex items-center gap-1.5">
          <Eye size={10} />
          3D Architecture Viewer · Drag to rotate
        </span>
      </div>

      <div className="absolute bottom-4 left-4 z-10 text-xs text-ivory/30">
        Built with Three.js + React Three Fiber
      </div>

      <Canvas shadows>
        <Suspense fallback={<LoadingPlaceholder />}>
          <PerspectiveCamera makeDefault position={[7, 5, 8]} fov={45} />
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1.5}
            castShadow
            shadow-mapSize={[2048, 2048]}
          />
          <pointLight position={[-5, 5, -5]} intensity={0.5} color="#C5A46D" />
          <Environment preset={envPreset} />
          <ArchitecturalHouse />
          <OrbitControls
            autoRotate={autoRotate}
            autoRotateSpeed={0.8}
            enablePan
            enableZoom
            minPolarAngle={Math.PI / 8}
            maxPolarAngle={Math.PI / 2.2}
            minDistance={5}
            maxDistance={20}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
