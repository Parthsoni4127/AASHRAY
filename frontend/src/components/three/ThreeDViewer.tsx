import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera, Html } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import {
  RotateCcw,
  Sun,
  Eye,
  Play,
  Pause,
  DoorOpen,
  BedDouble,
  UtensilsCrossed,
  Sofa,
  Home,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import * as THREE from 'three'
import {
  DEFAULT_HOME_3D_CONFIG,
  CURTAIN_SWATCHES,
  BEDSHEET_SWATCHES,
  TV_PANEL_STYLES,
  SOFA_SWATCHES,
  WALL_SWATCHES,
  type Home3DCustomization,
  type RoomFocus,
} from '../../services/home3dService'

interface TourState {
  active: boolean
  elapsed: number
}

const CAMERA_PRESETS: Record<RoomFocus, { pos: [number, number, number]; target: [number, number, number] }> = {
  exterior: { pos: [9.2, 5.6, 10.2], target: [0, 1.4, 0] },
  overview: { pos: [6.8, 8.6, 8.4], target: [0, 0.7, 0] },
  living: { pos: [0.8, 3.2, 5.2], target: [-2.6, 1.1, 1.7] },
  bedroom: { pos: [-0.2, 3.4, 2.3], target: [-2.2, 1.0, -2.0] },
  kitchen: { pos: [1.3, 3.5, 2.9], target: [2.3, 1.1, -2.0] },
}

const TOUR_CAPTIONS = [
  { max: 3.2, text: 'Step 1/5 · Opening the Main Entrance Door...' },
  { max: 6.6, text: 'Step 2/5 · Entering Living Lounge & TV Feature Wall' },
  { max: 10.6, text: 'Step 3/5 · Bedroom — Doors & Curtains Opening for Daylight' },
  { max: 14.2, text: 'Step 4/5 · Modern Kitchen — Sliding Door, Cabinets & Lighting' },
  { max: 99, text: 'Step 5/5 · Full 3D Cutaway Home Layout' },
]

interface SceneProps {
  config: Home3DCustomization
  roomFocus: RoomFocus
  focusTrigger: number
  autoRotate: boolean
  tourRef: React.MutableRefObject<TourState>
  onTourProgress: (elapsed: number, finished: boolean) => void
}

function InteractiveArchitecturalHome({ config }: { config: Home3DCustomization }) {
  const roofRef = useRef<THREE.Group>(null)
  const mainDoorRef = useRef<THREE.Group>(null)
  const bedroomDoorRef = useRef<THREE.Group>(null)
  const kitchenDoorRef = useRef<THREE.Group>(null)
  const leftCurtainRef = useRef<THREE.Mesh>(null)
  const rightCurtainRef = useRef<THREE.Mesh>(null)
  const cabinetDoorLeftRef = useRef<THREE.Group>(null)
  const cabinetDoorRightRef = useRef<THREE.Group>(null)
  const islandDrawerRef = useRef<THREE.Group>(null)

  const tvPalette = TV_PANEL_STYLES.find((t) => t.id === config.tvPanelStyle) || TV_PANEL_STYLES[0]

  useFrame((_state, delta) => {
    const step = Math.min(1, delta * 4.5)

    // Roof lift / close
    if (roofRef.current) {
      const targetY = config.roofOpen ? 4.8 : 2.65
      roofRef.current.position.y = THREE.MathUtils.lerp(roofRef.current.position.y, targetY, step * 0.85)
      roofRef.current.visible = roofRef.current.position.y < 4.55
    }

    // Main Entrance Door swing open
    if (mainDoorRef.current) {
      const targetRot = config.mainDoorOpen ? -Math.PI * 0.54 : 0
      mainDoorRef.current.rotation.y = THREE.MathUtils.lerp(mainDoorRef.current.rotation.y, targetRot, step)
    }

    // Bedroom Door swing open
    if (bedroomDoorRef.current) {
      const targetRot = config.bedroomDoorOpen ? -Math.PI * 0.52 : 0
      bedroomDoorRef.current.rotation.y = THREE.MathUtils.lerp(bedroomDoorRef.current.rotation.y, targetRot, step)
    }

    // Kitchen Pocket Door slide open
    if (kitchenDoorRef.current) {
      const targetZ = config.kitchenDoorOpen ? -2.22 : -0.98
      kitchenDoorRef.current.position.z = THREE.MathUtils.lerp(kitchenDoorRef.current.position.z, targetZ, step)
    }

    // Bedroom Curtains slide open left & right
    if (leftCurtainRef.current && rightCurtainRef.current) {
      const open = config.curtainsOpen
      const targetScaleX = open ? 0.34 : 1.0
      const targetLeftX = open ? -3.15 : -2.68
      const targetRightX = open ? -1.05 : -1.52

      leftCurtainRef.current.scale.x = THREE.MathUtils.lerp(leftCurtainRef.current.scale.x, targetScaleX, step * 0.8)
      rightCurtainRef.current.scale.x = THREE.MathUtils.lerp(rightCurtainRef.current.scale.x, targetScaleX, step * 0.8)
      leftCurtainRef.current.position.x = THREE.MathUtils.lerp(leftCurtainRef.current.position.x, targetLeftX, step * 0.8)
      rightCurtainRef.current.position.x = THREE.MathUtils.lerp(rightCurtainRef.current.position.x, targetRightX, step * 0.8)
    }

    // Kitchen Cabinet Doors & Island Drawers Animation
    if (cabinetDoorLeftRef.current && cabinetDoorRightRef.current) {
      const targetAngle = config.kitchenCabinetsOpen ? 0.85 : 0
      cabinetDoorLeftRef.current.rotation.y = THREE.MathUtils.lerp(cabinetDoorLeftRef.current.rotation.y, -targetAngle, step)
      cabinetDoorRightRef.current.rotation.y = THREE.MathUtils.lerp(cabinetDoorRightRef.current.rotation.y, targetAngle, step)
    }
    if (islandDrawerRef.current) {
      const targetDrawerZ = config.kitchenCabinetsOpen ? 0.28 : 0
      islandDrawerRef.current.position.z = THREE.MathUtils.lerp(islandDrawerRef.current.position.z, targetDrawerZ, step)
    }
  })

  return (
    <group position={[0, 0, 0]}>
      {/* Lawn Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[26, 22]} />
        <meshStandardMaterial color="#173D32" roughness={1} />
      </mesh>

      {/* Stone Walkway to Main Door */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 5.2]} receiveShadow>
        <planeGeometry args={[1.6, 3.4]} />
        <meshStandardMaterial color="#D4C5AC" roughness={0.88} />
      </mesh>

      {/* Plinth Base & Interior Hardwood Floor */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[9.4, 0.16, 7.4]} />
        <meshStandardMaterial color="#CFC6B5" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.17, 0]} receiveShadow>
        <boxGeometry args={[8.8, 0.04, 6.8]} />
        <meshStandardMaterial color="#C8A97E" roughness={0.65} />
      </mesh>

      {/* ================= EXTERIOR PERIMETER WALLS ================= */}
      {/* Back Wall */}
      <mesh position={[-3.95, 1.38, -3.42]} castShadow receiveShadow>
        <boxGeometry args={[1.0, 2.4, 0.16]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.8} />
      </mesh>
      <mesh position={[2.0, 1.38, -3.42]} castShadow receiveShadow>
        <boxGeometry args={[5.0, 2.4, 0.16]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.8} />
      </mesh>
      {/* Back wall below & above bedroom window */}
      <mesh position={[-2.1, 0.45, -3.42]} castShadow>
        <boxGeometry args={[2.7, 0.55, 0.16]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.8} />
      </mesh>
      <mesh position={[-2.1, 2.38, -3.42]} castShadow>
        <boxGeometry args={[2.7, 0.4, 0.16]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.8} />
      </mesh>
      {/* Bedroom Panoramic Glass Window */}
      <mesh position={[-2.1, 1.45, -3.42]}>
        <boxGeometry args={[2.6, 1.45, 0.05]} />
        <meshStandardMaterial
          color={config.curtainsOpen ? '#FFF0C2' : '#9DC2D6'}
          emissive={config.curtainsOpen ? '#E3B45A' : '#000000'}
          emissiveIntensity={config.curtainsOpen ? 0.5 : 0}
          transparent
          opacity={0.55}
          roughness={0.1}
        />
      </mesh>

      {/* Left Wall & Right Wall */}
      <mesh position={[-4.42, 1.38, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 2.4, 7.0]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.8} />
      </mesh>
      <mesh position={[4.42, 1.38, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 2.4, 7.0]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.8} />
      </mesh>

      {/* Front Wall (with Main Entrance Door Cutout at X [-0.65, 0.65]) */}
      <mesh position={[-2.55, 1.38, 3.42]} castShadow receiveShadow>
        <boxGeometry args={[3.8, 2.4, 0.16]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.8} />
      </mesh>
      <mesh position={[2.55, 1.38, 3.42]} castShadow receiveShadow>
        <boxGeometry args={[3.8, 2.4, 0.16]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.35, 3.42]}>
        <boxGeometry args={[1.3, 0.45, 0.16]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.8} />
      </mesh>
      {/* Front Glass Windows */}
      <mesh position={[-2.6, 1.35, 3.45]}>
        <boxGeometry args={[2.1, 1.4, 0.06]} />
        <meshStandardMaterial color="#A8C5D8" transparent opacity={0.5} roughness={0.1} />
      </mesh>
      <mesh position={[2.5, 1.35, 3.45]}>
        <boxGeometry args={[2.3, 1.5, 0.06]} />
        <meshStandardMaterial color="#A8C5D8" transparent opacity={0.5} roughness={0.1} />
      </mesh>

      {/* MAIN ENTRANCE DOOR (Hinged at left edge x=-0.65) */}
      <group ref={mainDoorRef} position={[-0.65, 0.19, 3.42]}>
        <mesh position={[0.65, 0.98, 0]} castShadow>
          <boxGeometry args={[1.26, 1.96, 0.08]} />
          <meshStandardMaterial color="#7C4E26" roughness={0.5} />
        </mesh>
        {/* Brass door handle */}
        <mesh position={[1.12, 0.95, 0.06]}>
          <boxGeometry args={[0.06, 0.24, 0.05]} />
          <meshStandardMaterial color="#C5A46D" metalness={0.8} roughness={0.25} />
        </mesh>
      </group>

      {/* ================= INTERIOR PARTITIONS ================= */}
      {/* Bedroom Front Wall (z = -0.1, doorway gap x [-1.5, -0.4]) */}
      <mesh position={[-2.95, 1.28, -0.1]} castShadow>
        <boxGeometry args={[2.9, 2.2, 0.14]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.85} />
      </mesh>
      <mesh position={[-0.15, 1.28, -0.1]} castShadow>
        <boxGeometry args={[0.5, 2.2, 0.14]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.85} />
      </mesh>
      <mesh position={[-0.95, 2.2, -0.1]}>
        <boxGeometry args={[1.1, 0.36, 0.14]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.85} />
      </mesh>

      {/* HINGED BEDROOM DOOR (pivots at x=-1.5) */}
      <group ref={bedroomDoorRef} position={[-1.5, 0.19, -0.1]}>
        <mesh position={[0.55, 0.92, 0]} castShadow>
          <boxGeometry args={[1.08, 1.84, 0.07]} />
          <meshStandardMaterial color="#8E5F32" roughness={0.55} />
        </mesh>
        <mesh position={[0.96, 0.9, 0.05]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#C5A46D" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Kitchen / Living Divider Wall (x = 0.2, doorway gap z [-1.55, -0.4]) */}
      <mesh position={[0.2, 1.28, -2.45]} castShadow>
        <boxGeometry args={[0.14, 2.2, 1.8]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.85} />
      </mesh>
      <mesh position={[0.2, 1.28, -0.1]} castShadow>
        <boxGeometry args={[0.14, 2.2, 0.6]} />
        <meshStandardMaterial color={config.wallColor} roughness={0.85} />
      </mesh>

      {/* SLIDING KITCHEN POCKET DOOR */}
      <group ref={kitchenDoorRef} position={[0.2, 0.19, -0.98]}>
        <mesh position={[0, 0.92, 0]} castShadow>
          <boxGeometry args={[0.07, 1.84, 1.12]} />
          <meshStandardMaterial color="#2A3833" roughness={0.45} />
        </mesh>
        <mesh position={[-0.05, 0.95, 0.38]}>
          <boxGeometry args={[0.04, 0.3, 0.04]} />
          <meshStandardMaterial color="#C5A46D" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* ================= LIVING ROOM (SOFA & TV PANEL) ================= */}
      {/* Area Rug */}
      <mesh position={[-2.3, 0.195, 1.75]} receiveShadow>
        <boxGeometry args={[2.5, 0.02, 2.0]} />
        <meshStandardMaterial color="#D5CEBF" roughness={0.95} />
      </mesh>

      {/* Designer Sectional Sofa (customizable sofaColor) */}
      <group position={[-1.95, 0.2, 1.75]}>
        <mesh position={[0.45, 0.2, 0]} castShadow>
          <boxGeometry args={[0.85, 0.36, 1.9]} />
          <meshStandardMaterial color={config.sofaColor} roughness={0.85} />
        </mesh>
        <mesh position={[0.82, 0.45, 0]} castShadow>
          <boxGeometry args={[0.18, 0.5, 1.9]} />
          <meshStandardMaterial color={config.sofaColor} roughness={0.85} />
        </mesh>
        {/* Gold accent cushions */}
        {[-0.45, 0.45].map((z, i) => (
          <mesh key={i} position={[0.62, 0.48, z]} rotation={[0, 0, 0.25]}>
            <boxGeometry args={[0.12, 0.26, 0.28]} />
            <meshStandardMaterial color="#C5A46D" roughness={0.7} />
          </mesh>
        ))}
        {/* Coffee Table */}
        <mesh position={[-0.55, 0.22, 0]} castShadow>
          <boxGeometry args={[0.65, 0.08, 1.1]} />
          <meshStandardMaterial color="#8E5F32" roughness={0.45} />
        </mesh>
        <mesh position={[-0.55, 0.1, 0]}>
          <boxGeometry args={[0.45, 0.18, 0.7]} />
          <meshStandardMaterial color="#202522" roughness={0.6} />
        </mesh>
      </group>

      {/* CUSTOMIZABLE TV PANEL & FEATURE WALL (x = -4.25, z = 1.75) */}
      <group position={[-4.24, 1.25, 1.75]}>
        {/* Backdrop Panel */}
        <mesh castShadow>
          <boxGeometry args={[0.08, 1.9, 2.4]} />
          <meshStandardMaterial color={tvPalette.color} roughness={0.5} />
        </mesh>
        {/* Vertical Wood / Stone Fluted Accents */}
        {[-0.95, -0.78, -0.61, 0.61, 0.78, 0.95].map((z, i) => (
          <mesh key={i} position={[0.05, 0, z]}>
            <boxGeometry args={[0.03, 1.85, 0.06]} />
            <meshStandardMaterial color={tvPalette.accent} roughness={0.4} metalness={0.3} />
          </mesh>
        ))}
        {/* Warm LED Backlight Glow */}
        <pointLight position={[0.35, 0.2, 0]} intensity={0.45} distance={3} color={tvPalette.accent} />
        {/* Sleek Flat-Screen TV */}
        <mesh position={[0.07, 0.12, 0]} castShadow>
          <boxGeometry args={[0.04, 0.85, 1.35]} />
          <meshStandardMaterial color="#121615" roughness={0.15} metalness={0.5} />
        </mesh>
        <mesh position={[0.095, 0.12, 0]}>
          <boxGeometry args={[0.01, 0.75, 1.25]} />
          <meshStandardMaterial color="#1F3C34" emissive="#C5A46D" emissiveIntensity={0.18} />
        </mesh>
        {/* Floating Console Shelf */}
        <mesh position={[0.2, -0.62, 0]} castShadow>
          <boxGeometry args={[0.36, 0.18, 1.85]} />
          <meshStandardMaterial color={tvPalette.color} roughness={0.45} />
        </mesh>
      </group>

      {/* ================= BEDROOM SUITE (BEDSHEET + ANIMATED CURTAINS) ================= */}
      <group position={[-2.1, 0.19, -1.9]}>
        {/* King Bed Frame + Headboard */}
        <mesh position={[0, 0.18, -0.35]} castShadow>
          <boxGeometry args={[1.85, 0.32, 2.15]} />
          <meshStandardMaterial color="#5E3D22" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.6, -1.35]} castShadow>
          <boxGeometry args={[1.95, 0.88, 0.12]} />
          <meshStandardMaterial color="#6E4726" roughness={0.55} />
        </mesh>
        {/* Mattress */}
        <mesh position={[0, 0.39, -0.35]} castShadow>
          <boxGeometry args={[1.76, 0.16, 2.02]} />
          <meshStandardMaterial color="#FAF8F2" roughness={0.9} />
        </mesh>
        {/* CUSTOMIZABLE BEDSHEET / DUVET */}
        <mesh position={[0, 0.44, -0.1]} castShadow>
          <boxGeometry args={[1.82, 0.12, 1.48]} />
          <meshStandardMaterial color={config.bedsheetColor} roughness={0.85} />
        </mesh>
        {/* Pillows */}
        {[-0.45, 0.45].map((x, i) => (
          <mesh key={i} position={[x, 0.52, -1.05]} rotation={[0.18, 0, 0]} castShadow>
            <boxGeometry args={[0.62, 0.14, 0.38]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.85} />
          </mesh>
        ))}

        {/* Nightstands & Warm Lamps */}
        {[-1.25, 1.25].map((x, i) => (
          <group key={i} position={[x, 0, -1.1]}>
            <mesh position={[0, 0.25, 0]} castShadow>
              <boxGeometry args={[0.42, 0.5, 0.42]} />
              <meshStandardMaterial color="#6E4726" roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.64, 0]}>
              <cylinderGeometry args={[0.11, 0.15, 0.2, 12]} />
              <meshStandardMaterial color="#FFE4A3" emissive="#E0A545" emissiveIntensity={0.9} />
            </mesh>
          </group>
        ))}

        {/* Warm sunlight pouring in when curtains open */}
        {config.curtainsOpen && (
          <pointLight position={[0, 1.6, -1.1]} intensity={1.4} distance={5} color="#FFE2A0" />
        )}
      </group>

      {/* ANIMATED BEDROOM CURTAINS (along window at z = -3.26) */}
      <group position={[0, 1.45, -3.24]}>
        {/* Curtain Rod */}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[-2.1, 0.85, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 2.85, 10]} />
          <meshStandardMaterial color="#C5A46D" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Left Curtain Panel */}
        <mesh ref={leftCurtainRef} position={[-2.68, 0, 0]} castShadow>
          <boxGeometry args={[1.35, 1.68, 0.08]} />
          <meshStandardMaterial color={config.curtainColor} roughness={0.9} />
        </mesh>
        {/* Right Curtain Panel */}
        <mesh ref={rightCurtainRef} position={[-1.52, 0, 0]} castShadow>
          <boxGeometry args={[1.35, 1.68, 0.08]} />
          <meshStandardMaterial color={config.curtainColor} roughness={0.9} />
        </mesh>
      </group>

      {/* ================= MODERN KITCHEN & ANIMATED CABINETS ================= */}
      <group position={[2.3, 0.19, 0]}>
        {/* Main Countertop + Base */}
        <mesh position={[0, 0.44, -2.9]} castShadow>
          <boxGeometry args={[3.7, 0.88, 0.72]} />
          <meshStandardMaterial color="#202825" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.9, -2.9]} castShadow>
          <boxGeometry args={[3.76, 0.07, 0.78]} />
          <meshStandardMaterial color="#F2EDE2" roughness={0.25} />
        </mesh>

        {/* Kitchen Stove + Range Hood */}
        <mesh position={[0.4, 0.95, -2.9]}>
          <boxGeometry args={[0.85, 0.03, 0.52]} />
          <meshStandardMaterial color="#141817" roughness={0.2} metalness={0.6} />
        </mesh>
        <mesh position={[0.4, 1.82, -3.02]} castShadow>
          <boxGeometry args={[0.92, 0.45, 0.48]} />
          <meshStandardMaterial color="#303835" metalness={0.65} roughness={0.3} />
        </mesh>

        {/* Animated Upper Cabinets */}
        <group position={[-0.95, 1.75, -2.98]}>
          <mesh castShadow>
            <boxGeometry args={[1.35, 0.7, 0.42]} />
            <meshStandardMaterial color="#173D32" roughness={0.45} />
          </mesh>
          <group ref={cabinetDoorLeftRef} position={[-0.66, 0, 0.22]}>
            <mesh position={[0.33, 0, 0]}>
              <boxGeometry args={[0.64, 0.68, 0.04]} />
              <meshStandardMaterial color="#C5A46D" roughness={0.35} metalness={0.4} />
            </mesh>
          </group>
          <group ref={cabinetDoorRightRef} position={[0.66, 0, 0.22]}>
            <mesh position={[-0.33, 0, 0]}>
              <boxGeometry args={[0.64, 0.68, 0.04]} />
              <meshStandardMaterial color="#C5A46D" roughness={0.35} metalness={0.4} />
            </mesh>
          </group>
        </group>

        {/* Kitchen Island + Animated Drawers */}
        <group position={[0, 0, -1.2]}>
          <mesh position={[0, 0.44, 0]} castShadow>
            <boxGeometry args={[2.3, 0.88, 0.9]} />
            <meshStandardMaterial color="#173D32" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.91, 0]} castShadow>
            <boxGeometry args={[2.45, 0.08, 1.04]} />
            <meshStandardMaterial color="#F7F3EA" roughness={0.2} />
          </mesh>
          <group ref={islandDrawerRef} position={[0, 0.55, 0]}>
            <mesh position={[-0.5, 0, 0.46]}>
              <boxGeometry args={[0.9, 0.24, 0.04]} />
              <meshStandardMaterial color="#C5A46D" roughness={0.35} />
            </mesh>
            <mesh position={[0.5, 0, 0.46]}>
              <boxGeometry args={[0.9, 0.24, 0.04]} />
              <meshStandardMaterial color="#C5A46D" roughness={0.35} />
            </mesh>
          </group>

          {/* Bar Stools */}
          {[-0.6, 0.6].map((x, i) => (
            <group key={i} position={[x, 0, 0.78]}>
              <mesh position={[0, 0.3, 0]}>
                <cylinderGeometry args={[0.04, 0.04, 0.6, 8]} />
                <meshStandardMaterial color="#202522" metalness={0.6} />
              </mesh>
              <mesh position={[0, 0.62, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 0.08, 12]} />
                <meshStandardMaterial color="#8E5F32" roughness={0.5} />
              </mesh>
            </group>
          ))}
        </group>

        {/* 3 Glowing Brass Kitchen Pendant Lights */}
        {[-0.7, 0, 0.7].map((x, i) => (
          <group key={i} position={[x, 2.05, -1.2]}>
            <mesh position={[0, 0.25, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.5, 6]} />
              <meshStandardMaterial color="#202522" />
            </mesh>
            <mesh>
              <coneGeometry args={[0.13, 0.16, 14]} />
              <meshStandardMaterial
                color="#C5A46D"
                emissive={config.kitchenCabinetsOpen || config.kitchenDoorOpen ? '#FFE29A' : '#C5A46D'}
                emissiveIntensity={config.kitchenCabinetsOpen || config.kitchenDoorOpen ? 1.1 : 0.25}
              />
            </mesh>
          </group>
        ))}

        {(config.kitchenCabinetsOpen || config.kitchenDoorOpen) && (
          <pointLight position={[0, 1.85, -1.4]} intensity={1.6} distance={5.5} color="#FFE4A3" />
        )}
      </group>

      {/* ================= LIFTABLE MODERN ARCHITECTURAL ROOF ================= */}
      <group ref={roofRef} position={[0, 2.65, 0]}>
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[9.5, 0.2, 7.5]} />
          <meshStandardMaterial color="#202522" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[9.6, 0.07, 7.6]} />
          <meshStandardMaterial color="#C5A46D" roughness={0.35} metalness={0.6} />
        </mesh>
      </group>

      {/* Outdoor Landscaping Palms */}
      {[[-5.5, 0, 2.5], [5.4, 0, 2.2], [-5.2, 0, -2.5], [5.3, 0, -2.6]].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, 0.65, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.13, 1.3, 8]} />
            <meshStandardMaterial color="#7C5229" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.6, 0]} castShadow>
            <sphereGeometry args={[0.72, 10, 10]} />
            <meshStandardMaterial color="#2D6A4F" roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function SceneRig({
  config,
  roomFocus,
  focusTrigger,
  autoRotate,
  tourRef,
  onTourProgress,
}: SceneProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_PRESETS[roomFocus].pos))
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS[roomFocus].target))
  const isAnimatingCamera = useRef(false)

  useEffect(() => {
    const preset = CAMERA_PRESETS[roomFocus]
    desiredPos.current.set(...preset.pos)
    desiredTarget.current.set(...preset.target)
    isAnimatingCamera.current = true
  }, [roomFocus, focusTrigger])

  useFrame((state, delta) => {
    const controls = controlsRef.current
    if (!controls) return

    if (tourRef.current.active) {
      tourRef.current.elapsed += delta
      const t = tourRef.current.elapsed

      if (t < 3.2) {
        const k = t / 3.2
        desiredPos.current.set(0.3 - k * 0.1, 2.1 - k * 0.25, 8.2 - k * 3.1)
        desiredTarget.current.set(0, 1.2, 2.5 - k * 1.0)
      } else if (t < 6.6) {
        const k = (t - 3.2) / 3.4
        desiredPos.current.set(0.2 - k * 0.3, 1.85 + k * 0.45, 5.1 - k * 2.2)
        desiredTarget.current.set(-k * 3.0, 1.15, 1.5 + k * 0.25)
      } else if (t < 10.6) {
        const k = (t - 6.6) / 4.0
        desiredPos.current.set(-0.1 - k * 0.3, 2.3 + k * 0.55, 2.9 - k * 1.1)
        desiredTarget.current.set(-2.4, 1.1, 1.2 - k * 3.2)
      } else if (t < 14.2) {
        const k = (t - 10.6) / 3.6
        desiredPos.current.set(-0.4 + k * 1.8, 2.85 + k * 0.4, 1.8 + k * 0.6)
        desiredTarget.current.set(-2.0 + k * 4.3, 1.1, -2.0)
      } else if (t < 16.5) {
        const k = (t - 14.2) / 2.3
        desiredPos.current.set(1.4 + k * 5.4, 3.25 + k * 5.35, 2.4 + k * 6.0)
        desiredTarget.current.set(2.3 - k * 2.3, 1.1 - k * 0.4, -2.0 + k * 2.0)
      } else {
        tourRef.current.active = false
        onTourProgress(t, true)
        return
      }

      state.camera.position.lerp(desiredPos.current, Math.min(1, delta * 3.2))
      controls.target.lerp(desiredTarget.current, Math.min(1, delta * 3.5))
      controls.update()
      onTourProgress(t, false)
      return
    }

    if (isAnimatingCamera.current) {
      state.camera.position.lerp(desiredPos.current, Math.min(1, delta * 4.0))
      controls.target.lerp(desiredTarget.current, Math.min(1, delta * 4.5))
      controls.update()
      if (state.camera.position.distanceTo(desiredPos.current) < 0.08) {
        isAnimatingCamera.current = false
      }
    }
  })

  return (
    <>
      <PerspectiveCamera makeDefault position={CAMERA_PRESETS[roomFocus].pos} fov={45} />
      <ambientLight intensity={0.48} />
      <directionalLight
        position={[10, 12, 6]}
        intensity={1.55}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-4, 4, -4]} intensity={0.45} color="#C5A46D" />
      <Environment preset={config.lightingPreset} />
      <InteractiveArchitecturalHome config={config} />
      <OrbitControls
        ref={controlsRef}
        autoRotate={autoRotate && !tourRef.current.active}
        autoRotateSpeed={0.65}
        enablePan
        enableZoom
        onStart={() => {
          isAnimatingCamera.current = false
        }}
        minPolarAngle={Math.PI / 12}
        maxPolarAngle={Math.PI / 2.08}
        minDistance={2.8}
        maxDistance={22}
      />
    </>
  )
}

function LoadingPlaceholder() {
  return (
    <Html center>
      <div className="text-center text-ivory">
        <div className="w-8 h-8 border-2 border-champagne border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <p className="text-sm text-ivory/60">Loading 3D Home...</p>
      </div>
    </Html>
  )
}

interface Props {
  compact?: boolean
  initialConfig?: Home3DCustomization
  showCustomizer?: boolean
  onConfigChange?: (config: Home3DCustomization) => void
}

export default function ThreeDViewer({
  compact = false,
  initialConfig,
  showCustomizer = false,
  onConfigChange,
}: Props) {
  const [config, setConfig] = useState<Home3DCustomization>(initialConfig || DEFAULT_HOME_3D_CONFIG)
  const [roomFocus, setRoomFocus] = useState<RoomFocus>('overview')
  const [focusTrigger, setFocusTrigger] = useState(0)
  const [autoRotate, setAutoRotate] = useState(compact)
  const [customizerOpen, setCustomizerOpen] = useState(showCustomizer)
  const [tourPlaying, setTourPlaying] = useState(false)
  const [tourCaption, setTourCaption] = useState('')
  const tourRef = useRef<TourState>({ active: false, elapsed: 0 })

  useEffect(() => {
    if (initialConfig) {
      setConfig(initialConfig)
    }
  }, [initialConfig])

  // Listen for voice assistant 3D commands
  useEffect(() => {
    if (compact) return
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{
        config: Home3DCustomization
        focusRoom?: RoomFocus
        startTour?: boolean
      }>).detail
      if (!detail) return
      setConfig(detail.config)
      if (detail.startTour) {
        setAutoRotate(false)
        tourRef.current = { active: true, elapsed: 0 }
        setTourPlaying(true)
        setTourCaption(TOUR_CAPTIONS[0].text)
      } else if (detail.focusRoom) {
        tourRef.current.active = false
        setTourPlaying(false)
        setAutoRotate(false)
        setRoomFocus(detail.focusRoom)
        setFocusTrigger((n) => n + 1)
      }
    }
    window.addEventListener('aashray:3d-update', handler)
    return () => window.removeEventListener('aashray:3d-update', handler)
  }, [compact])

  const updateConfig = (patch: Partial<Home3DCustomization>) => {
    setConfig((prev) => {
      const next = { ...prev, ...patch }
      onConfigChange?.(next)
      return next
    })
  }

  const focusRoom = (room: RoomFocus) => {
    tourRef.current.active = false
    setTourPlaying(false)
    setTourCaption('')
    setAutoRotate(false)
    setRoomFocus(room)
    setFocusTrigger((n) => n + 1)

    if (room === 'exterior') {
      updateConfig({ roofOpen: false, mainDoorOpen: false })
    } else if (room === 'overview') {
      updateConfig({ roofOpen: true })
    } else if (room === 'living') {
      updateConfig({ roofOpen: true, mainDoorOpen: true })
    } else if (room === 'bedroom') {
      // Pressing Bedroom opens Bedroom Door + opens Curtains!
      updateConfig({ roofOpen: true, bedroomDoorOpen: true, curtainsOpen: true })
    } else if (room === 'kitchen') {
      // Pressing Kitchen opens Kitchen Sliding Door + animates Cabinets & Lights!
      updateConfig({ roofOpen: true, kitchenDoorOpen: true, kitchenCabinetsOpen: true })
    }
  }

  const toggleVideoWalkthrough = () => {
    if (tourPlaying) {
      tourRef.current.active = false
      setTourPlaying(false)
      return
    }
    setAutoRotate(false)
    tourRef.current = { active: true, elapsed: 0 }
    setTourPlaying(true)
    setTourCaption(TOUR_CAPTIONS[0].text)
    updateConfig({
      roofOpen: true,
      mainDoorOpen: false,
      bedroomDoorOpen: false,
      curtainsOpen: false,
      kitchenDoorOpen: false,
      kitchenCabinetsOpen: false,
    })
  }

  const handleTourProgress = (elapsed: number, finished: boolean) => {
    if (finished) {
      setTourPlaying(false)
      setTourCaption('Home Walkthrough Complete — Orbit or customize any element')
      return
    }

    const caption = TOUR_CAPTIONS.find((c) => elapsed <= c.max)?.text || ''
    if (caption !== tourCaption) setTourCaption(caption)

    // Sync animations to walkthrough timestamps
    if (elapsed > 0.7 && !config.mainDoorOpen) {
      updateConfig({ mainDoorOpen: true })
    }
    if (elapsed > 6.7 && !config.bedroomDoorOpen) {
      updateConfig({ bedroomDoorOpen: true })
    }
    if (elapsed > 7.6 && !config.curtainsOpen) {
      updateConfig({ curtainsOpen: true })
    }
    if (elapsed > 10.7 && !config.kitchenDoorOpen) {
      updateConfig({ kitchenDoorOpen: true, kitchenCabinetsOpen: true })
    }
  }

  return (
    <div className="space-y-4">
      <div
        className={`force-dark relative bg-[#0B1714] rounded-2xl overflow-hidden border border-champagne/20 ${
          compact ? 'h-72' : 'h-[460px] lg:h-[580px]'
        }`}
      >
        {/* Top Left Status Pill */}
        <div className="absolute top-3.5 left-3.5 z-10 flex flex-wrap items-center gap-2">
          <span className="bg-black/55 backdrop-blur-md text-champagne text-xs px-3 py-1.5 rounded-full border border-champagne/25 font-medium flex items-center gap-1.5">
            <Eye size={12} />
            {config.sourcePhotoName ? `AI 3D Concept · ${config.detectedStyle || 'Custom'}` : 'Interactive 3D Home'}
          </span>
          {!compact && (
            <button
              type="button"
              onClick={toggleVideoWalkthrough}
              className={`flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                tourPlaying
                  ? 'bg-champagne text-deep-green border-champagne'
                  : 'bg-black/55 backdrop-blur-md text-ivory border-white/20 hover:border-champagne hover:text-champagne'
              }`}
            >
              {tourPlaying ? <Pause size={12} /> : <Play size={12} />}
              {tourPlaying ? 'Pause Video Tour' : 'Open Main Door · Video Tour'}
            </button>
          )}
        </div>

        {/* Top Right Controls */}
        <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate(!autoRotate)}
            className={`p-2 rounded-xl backdrop-blur-md border transition-all cursor-pointer ${
              autoRotate
                ? 'bg-champagne/25 border-champagne/40 text-champagne'
                : 'bg-black/45 border-white/15 text-ivory/70 hover:text-ivory'
            }`}
            title="Toggle auto-rotate"
          >
            <RotateCcw size={14} />
          </button>
          <button
            type="button"
            onClick={() =>
              updateConfig({
                lightingPreset:
                  config.lightingPreset === 'sunset'
                    ? 'dawn'
                    : config.lightingPreset === 'dawn'
                    ? 'city'
                    : 'sunset',
              })
            }
            className="p-2 rounded-xl backdrop-blur-md border bg-black/45 border-white/15 text-ivory/70 hover:text-ivory transition-all cursor-pointer"
            title="Cycle environment lighting"
          >
            <Sun size={14} />
          </button>
          {!compact && (
            <button
              type="button"
              onClick={() => setCustomizerOpen((o) => !o)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl backdrop-blur-md border text-xs font-medium transition-all cursor-pointer ${
                customizerOpen
                  ? 'bg-champagne text-deep-green border-champagne'
                  : 'bg-black/45 border-white/15 text-ivory/80 hover:text-ivory'
              }`}
            >
              <SlidersHorizontal size={13} />
              Customize
            </button>
          )}
        </div>

        {/* Live Walkthrough Caption */}
        {tourCaption && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-10 bg-black/70 backdrop-blur-md border border-champagne/30 text-ivory text-xs px-4 py-1.5 rounded-full flex items-center gap-2 whitespace-nowrap">
            <Sparkles size={12} className="text-champagne" />
            {tourCaption}
          </div>
        )}

        {/* Bottom Room Navigation Bar */}
        {!compact && (
          <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <div className="flex flex-wrap gap-1.5 bg-black/60 backdrop-blur-md p-1.5 rounded-2xl border border-white/15 pointer-events-auto">
              {[
                { id: 'overview' as RoomFocus, label: 'Cutaway', icon: Eye },
                { id: 'exterior' as RoomFocus, label: 'Exterior', icon: Home },
                { id: 'living' as RoomFocus, label: 'Living & TV', icon: Sofa },
                { id: 'bedroom' as RoomFocus, label: 'Bedroom', icon: BedDouble },
                { id: 'kitchen' as RoomFocus, label: 'Kitchen', icon: UtensilsCrossed },
              ].map((btn) => {
                const Icon = btn.icon
                const active = roomFocus === btn.id && !tourPlaying
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => focusRoom(btn.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-champagne text-deep-green font-semibold'
                        : 'text-ivory/75 hover:text-ivory hover:bg-white/10'
                    }`}
                  >
                    <Icon size={13} />
                    {btn.label}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => updateConfig({ mainDoorOpen: !config.mainDoorOpen })}
              className={`pointer-events-auto flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium backdrop-blur-md border transition-all cursor-pointer ${
                config.mainDoorOpen
                  ? 'bg-champagne/25 border-champagne text-champagne'
                  : 'bg-black/60 border-white/15 text-ivory/80 hover:text-ivory'
              }`}
            >
              <DoorOpen size={13} />
              Main Door: {config.mainDoorOpen ? 'Open' : 'Closed'}
            </button>
          </div>
        )}

        <Canvas shadows>
          <Suspense fallback={<LoadingPlaceholder />}>
            <SceneRig
              config={config}
              roomFocus={roomFocus}
              focusTrigger={focusTrigger}
              autoRotate={autoRotate}
              tourRef={tourRef}
              onTourProgress={handleTourProgress}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Live Interior Customizer Panel (Curtains, Bedsheets, TV Panel, Sofa, Walls) */}
      {!compact && customizerOpen && (
        <div className="bg-glass border border-champagne/15 rounded-2xl p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-champagne/10">
            <div>
              <h3 className="text-sm font-semibold text-ivory flex items-center gap-2">
                <SlidersHorizontal size={15} className="text-champagne" />
                Customize Your 3D Home Elements
              </h3>
              <p className="text-xs text-ivory/50 mt-0.5">
                Adjust curtains, bedsheets, TV feature panel, sofa, and doors in real time.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => updateConfig({ curtainsOpen: !config.curtainsOpen })}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                  config.curtainsOpen
                    ? 'bg-champagne/20 border-champagne text-champagne'
                    : 'bg-white/5 border-champagne/15 text-ivory/70'
                }`}
              >
                Curtains: {config.curtainsOpen ? 'Open' : 'Closed'}
              </button>
              <button
                type="button"
                onClick={() => updateConfig({ bedroomDoorOpen: !config.bedroomDoorOpen })}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                  config.bedroomDoorOpen
                    ? 'bg-champagne/20 border-champagne text-champagne'
                    : 'bg-white/5 border-champagne/15 text-ivory/70'
                }`}
              >
                Bedroom Door: {config.bedroomDoorOpen ? 'Open' : 'Closed'}
              </button>
              <button
                type="button"
                onClick={() =>
                  updateConfig({
                    kitchenDoorOpen: !config.kitchenDoorOpen,
                    kitchenCabinetsOpen: !config.kitchenCabinetsOpen,
                  })
                }
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                  config.kitchenCabinetsOpen
                    ? 'bg-champagne/20 border-champagne text-champagne'
                    : 'bg-white/5 border-champagne/15 text-ivory/70'
                }`}
              >
                Kitchen Animation: {config.kitchenCabinetsOpen ? 'Open' : 'Closed'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {/* Curtains */}
            <div>
              <label className="text-xs font-medium text-ivory/70 block mb-2">Curtain Fabric</label>
              <div className="flex flex-wrap gap-2">
                {CURTAIN_SWATCHES.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => updateConfig({ curtainColor: s.value })}
                    title={s.label}
                    className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer ${
                      config.curtainColor === s.value ? 'border-champagne scale-110' : 'border-white/20'
                    }`}
                    style={{ backgroundColor: s.value }}
                  />
                ))}
              </div>
            </div>

            {/* Bedsheets */}
            <div>
              <label className="text-xs font-medium text-ivory/70 block mb-2">Bedsheet &amp; Duvet</label>
              <div className="flex flex-wrap gap-2">
                {BEDSHEET_SWATCHES.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => updateConfig({ bedsheetColor: s.value })}
                    title={s.label}
                    className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer ${
                      config.bedsheetColor === s.value ? 'border-champagne scale-110' : 'border-white/20'
                    }`}
                    style={{ backgroundColor: s.value }}
                  />
                ))}
              </div>
            </div>

            {/* TV Panel */}
            <div>
              <label className="text-xs font-medium text-ivory/70 block mb-2">TV Panel Finish</label>
              <div className="grid grid-cols-2 gap-1.5">
                {TV_PANEL_STYLES.map((panel) => (
                  <button
                    key={panel.id}
                    type="button"
                    onClick={() => updateConfig({ tvPanelStyle: panel.id })}
                    className={`text-[11px] px-2.5 py-1.5 rounded-lg border text-left transition-all cursor-pointer truncate ${
                      config.tvPanelStyle === panel.id
                        ? 'bg-champagne/20 border-champagne text-champagne font-semibold'
                        : 'bg-white/5 border-champagne/10 text-ivory/65 hover:text-ivory'
                    }`}
                  >
                    {panel.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sofa & Walls */}
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-ivory/70 block mb-1.5">Sofa &amp; Walls</label>
                <div className="flex flex-wrap gap-2">
                  {SOFA_SWATCHES.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => updateConfig({ sofaColor: s.value })}
                      title={`Sofa: ${s.label}`}
                      className={`w-6 h-6 rounded-md border-2 cursor-pointer ${
                        config.sofaColor === s.value ? 'border-champagne scale-110' : 'border-white/20'
                      }`}
                      style={{ backgroundColor: s.value }}
                    />
                  ))}
                  <span className="w-px h-6 bg-champagne/20 mx-0.5" />
                  {WALL_SWATCHES.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => updateConfig({ wallColor: s.value })}
                      title={`Wall: ${s.label}`}
                      className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                        config.wallColor === s.value ? 'border-champagne scale-110' : 'border-white/20'
                      }`}
                      style={{ backgroundColor: s.value }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
