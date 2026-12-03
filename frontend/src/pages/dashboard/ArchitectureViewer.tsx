import { Suspense, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera, Html, Grid } from '@react-three/drei'
import { RotateCcw, Sun, Eye, Maximize2, Minimize2, Camera, Move3D } from 'lucide-react'
import * as THREE from 'three'

function ArchitecturalHouse() {
  const groupRef = useRef<THREE.Group>(null)
  const [rotating, setRotating] = useState(true)

  useFrame((_state, delta) => {
    if (groupRef.current && rotating) {
      groupRef.current.rotation.y += delta * 0.04
    }
  })

  void setRotating

  const wallMat = <meshStandardMaterial color="#F5F0E8" roughness={0.8} metalness={0.0} />
  const glassMat = <meshStandardMaterial color="#A8C5D8" roughness={0.1} metalness={0.3} transparent opacity={0.6} />
  const roofMat = <meshStandardMaterial color="#2C2F2D" roughness={0.9} metalness={0.0} />
  const woodMat = <meshStandardMaterial color="#8B6914" roughness={0.7} metalness={0.0} />
  const groundMat = <meshStandardMaterial color="#173D32" roughness={1.0} />

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        {groundMat}
      </mesh>

      {/* Main House Body */}
      <mesh position={[0, 1, 0]} castShadow receiveShadow>
        <boxGeometry args={[5, 2, 3.5]} />
        {wallMat}
      </mesh>

      {/* Upper Floor */}
      <mesh position={[0, 2.8, 0.3]} castShadow receiveShadow>
        <boxGeometry args={[4, 1.6, 2.8]} />
        {wallMat}
      </mesh>

      {/* Flat Roof */}
      <mesh position={[0, 3.65, 0.3]} castShadow>
        <boxGeometry args={[4.4, 0.15, 3.2]} />
        {roofMat}
      </mesh>

      {/* Main Roof overhang */}
      <mesh position={[0, 2.1, 0]} castShadow>
        <boxGeometry args={[5.6, 0.12, 4.1]} />
        {roofMat}
      </mesh>

      {/* Rooftop railing */}
      {[-2.1, 2.1].map((x) => (
        <mesh key={x} position={[x, 3.9, 0.3]} castShadow>
          <boxGeometry args={[0.05, 0.5, 3.2]} />
          <meshStandardMaterial color="#C5A46D" roughness={0.5} metalness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, 3.9, 1.65]} castShadow>
        <boxGeometry args={[4.4, 0.5, 0.05]} />
        <meshStandardMaterial color="#C5A46D" roughness={0.5} metalness={0.4} />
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

      {/* Upper window right */}
      <mesh position={[-0.8, 2.8, 1.76]}>
        <boxGeometry args={[0.9, 0.8, 0.05]} />
        {glassMat}
      </mesh>

      {/* Side window */}
      <mesh position={[2.51, 1, 0]}>
        <boxGeometry args={[0.05, 1.0, 1.2]} />
        {glassMat}
      </mesh>

      {/* Back side window */}
      <mesh position={[-2.51, 1.2, 0]}>
        <boxGeometry args={[0.05, 0.8, 1.0]} />
        {glassMat}
      </mesh>

      {/* Garage */}
      <mesh position={[-3.5, 0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 1.8, 3.5]} />
        {wallMat}
      </mesh>
      <mesh position={[-3.5, 1.86, 0]} castShadow>
        <boxGeometry args={[3.2, 0.12, 4.0]} />
        {roofMat}
      </mesh>
      <mesh position={[-3.5, 0.9, 1.76]}>
        <boxGeometry args={[2.4, 1.6, 0.06]} />
        {glassMat}
      </mesh>

      {/* Columns / Pillars */}
      {[-1, 1].map((x) => (
        <mesh key={x} position={[x * 1.8, 1.05, 2.1]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 2.1, 8]} />
          {wallMat}
        </mesh>
      ))}

      {/* Walkway */}
      <mesh position={[-0.5, 0.01, 3.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.2, 2.5]} />
        <meshStandardMaterial color="#D4B896" roughness={0.9} />
      </mesh>

      {/* Driveway */}
      <mesh position={[-3.5, 0.01, 4.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.8, 3.0]} />
        <meshStandardMaterial color="#A09880" roughness={0.95} />
      </mesh>

      {/* Trees (simple) */}
      {[[-4.5, 0, -4], [4.2, 0, -4], [4.8, 0, 2], [-5, 0, 1.5]].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, 0.5, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.1, 1.0, 6]} />
            {woodMat}
          </mesh>
          <mesh position={[0, 1.4, 0]} castShadow>
            <sphereGeometry args={[0.6, 8, 8]} />
            <meshStandardMaterial color="#2D5A27" roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Shrubs */}
      {[[2, 0, 1.9], [-1.8, 0, 2.0]].map(([x, y, z], i) => (
        <mesh key={`shrub-${i}`} position={[x, y + 0.25, z]}>
          <sphereGeometry args={[0.3, 6, 6]} />
          <meshStandardMaterial color="#3A7A32" roughness={0.95} />
        </mesh>
      ))}

      {/* Fence/boundary */}
      {[-6, 6].map((x) => (
        <mesh key={x} position={[x, 0.3, 0]}>
          <boxGeometry args={[0.08, 0.6, 14]} />
          <meshStandardMaterial color="#C5A46D" roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[0, 0.3, -6.95]}>
        <boxGeometry args={[12.16, 0.6, 0.08]} />
        <meshStandardMaterial color="#C5A46D" roughness={0.7} />
      </mesh>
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

type EnvPreset = 'sunset' | 'dawn' | 'city' | 'apartment'
type CameraAngle = 'front' | 'top' | 'side' | 'cinematic'

const CAMERA_POSITIONS: Record<CameraAngle, [number, number, number]> = {
  front: [0, 3, 12],
  top: [0, 14, 2],
  side: [12, 4, 2],
  cinematic: [8, 5, 9],
}

export default function ArchitectureViewerPage() {
  const [autoRotate, setAutoRotate] = useState(true)
  const [envPreset, setEnvPreset] = useState<EnvPreset>('sunset')
  const [cameraAngle, setCameraAngle] = useState<CameraAngle>('cinematic')
  const [showGrid, setShowGrid] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)

  const envLabels: EnvPreset[] = ['sunset', 'dawn', 'city', 'apartment']

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-ivory">3D Architecture Viewer</h1>
        <p className="text-ivory/60 mt-1">Interactive 3D model — drag to rotate, scroll to zoom, right-click to pan</p>
      </motion.div>

      {/* Controls Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-glass border border-champagne/10 rounded-2xl p-4 flex flex-wrap gap-4 items-center"
      >
        {/* Camera angles */}
        <div className="flex items-center gap-2">
          <Camera size={15} className="text-ivory/40 shrink-0" />
          <span className="text-xs text-ivory/50 mr-1">View:</span>
          {(['front', 'top', 'side', 'cinematic'] as CameraAngle[]).map(angle => (
            <button
              key={angle}
              onClick={() => setCameraAngle(angle)}
              className={`px-3 py-1.5 text-xs rounded-lg transition-all capitalize ${
                cameraAngle === angle
                  ? 'bg-champagne text-deep-green font-semibold'
                  : 'bg-white/5 text-ivory/60 hover:text-ivory hover:bg-white/10'
              }`}
            >
              {angle}
            </button>
          ))}
        </div>

        <div className="h-5 w-px bg-champagne/10 hidden sm:block" />

        {/* Lighting */}
        <div className="flex items-center gap-2">
          <Sun size={15} className="text-ivory/40 shrink-0" />
          <span className="text-xs text-ivory/50 mr-1">Light:</span>
          {envLabels.map(preset => (
            <button
              key={preset}
              onClick={() => setEnvPreset(preset)}
              className={`px-3 py-1.5 text-xs rounded-lg transition-all capitalize ${
                envPreset === preset
                  ? 'bg-champagne text-deep-green font-semibold'
                  : 'bg-white/5 text-ivory/60 hover:text-ivory hover:bg-white/10'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>

        <div className="h-5 w-px bg-champagne/10 hidden sm:block" />

        {/* Toggles */}
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-all ${
              autoRotate ? 'bg-champagne/20 text-champagne border border-champagne/30' : 'bg-white/5 text-ivory/60 hover:text-ivory'
            }`}
          >
            <RotateCcw size={12} />
            Auto-Rotate
          </button>
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-all ${
              showGrid ? 'bg-champagne/20 text-champagne border border-champagne/30' : 'bg-white/5 text-ivory/60 hover:text-ivory'
            }`}
          >
            <Move3D size={12} />
            Grid
          </button>
          <button
            onClick={() => setFullscreen(!fullscreen)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-white/5 text-ivory/60 hover:text-ivory transition-all"
          >
            {fullscreen ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
            {fullscreen ? 'Exit' : 'Fullscreen'}
          </button>
        </div>
      </motion.div>

      {/* 3D Viewer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className={`relative bg-deep-green border border-champagne/10 rounded-2xl overflow-hidden transition-all duration-300 ${
          fullscreen ? 'fixed inset-4 z-50 rounded-2xl' : 'h-[520px] lg:h-[640px]'
        }`}
      >
        {/* Overlay Info */}
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-glass text-champagne text-xs px-3 py-1.5 rounded-full border border-champagne/20 font-medium flex items-center gap-1.5">
            <Eye size={10} />
            Modern Villa · Three.js + React Three Fiber
          </span>
        </div>

        <div className="absolute bottom-4 right-4 z-10 text-right">
          <p className="text-xs text-ivory/20">Scroll to zoom · Drag to rotate · Right-click to pan</p>
        </div>

        <Canvas shadows>
          <Suspense fallback={<LoadingPlaceholder />}>
            <PerspectiveCamera makeDefault position={CAMERA_POSITIONS[cameraAngle]} fov={45} />
            <ambientLight intensity={0.4} />
            <directionalLight
              position={[10, 10, 5]}
              intensity={1.5}
              castShadow
              shadow-mapSize={[2048, 2048]}
            />
            <pointLight position={[-5, 5, -5]} intensity={0.5} color="#C5A46D" />
            <Environment preset={envPreset} />
            {showGrid && <Grid args={[20, 20]} cellColor="#173D32" sectionColor="#C5A46D22" cellSize={1} sectionSize={5} fadeDistance={25} />}
            <ArchitecturalHouse />
            <OrbitControls
              autoRotate={autoRotate}
              autoRotateSpeed={0.6}
              enablePan
              enableZoom
              minPolarAngle={Math.PI / 10}
              maxPolarAngle={Math.PI / 2.1}
              minDistance={4}
              maxDistance={22}
            />
          </Suspense>
        </Canvas>
      </motion.div>

      {/* Info Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        {[
          { title: 'Model Type', value: 'Modern Villa', sub: 'Procedurally generated geometry', icon: '🏠' },
          { title: 'Technology', value: 'Three.js + R3F', sub: 'React Three Fiber with Drei', icon: '⚡' },
          { title: 'Interactions', value: '6-DOF Control', sub: 'Rotate · Zoom · Pan · Lighting', icon: '🎮' },
        ].map((card) => (
          <div key={card.title} className="bg-glass border border-champagne/10 rounded-2xl p-5">
            <div className="text-2xl mb-2">{card.icon}</div>
            <div className="text-xs text-champagne font-medium mb-1">{card.title}</div>
            <div className="text-ivory font-semibold">{card.value}</div>
            <div className="text-xs text-ivory/50 mt-0.5">{card.sub}</div>
          </div>
        ))}
      </motion.div>

      {/* Note */}
      <div className="bg-champagne/5 border border-champagne/10 rounded-xl p-4 text-sm text-ivory/50">
        <span className="text-champagne font-medium">Note: </span>
        This viewer uses procedurally generated Three.js geometry to demonstrate 3D capabilities. 
        Real architectural models (GLB/GLTF) can be loaded by configuring a 3D model provider. 
        Actual 3D reconstruction from photos requires specialist photogrammetry software.
      </div>
    </div>
  )
}
