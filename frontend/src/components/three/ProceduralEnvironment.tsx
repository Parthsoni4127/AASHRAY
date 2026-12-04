import React from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import type { LightingPreset } from '../../services/home3dService'

const PRESET_COLORS: Record<LightingPreset, { sky: string; ground: string; key: string; fill: string }> = {
  sunset: { sky: '#FFB870', ground: '#173D32', key: '#FFE0B2', fill: '#C5A46D' },
  dawn: { sky: '#DDEEFF', ground: '#1E463A', key: '#FFF8E8', fill: '#9CC5D8' },
  city: { sky: '#B8D0E8', ground: '#202522', key: '#FFFFFF', fill: '#D4B88C' },
  apartment: { sky: '#FFF2DC', ground: '#24302C', key: '#FFE6B8', fill: '#C5A46D' },
}

export function ProceduralEnvironment({ preset = 'sunset' }: { preset?: LightingPreset }) {
  const colors = PRESET_COLORS[preset] || PRESET_COLORS.sunset

  return (
    <>
      <hemisphereLight args={[colors.sky, colors.ground, 0.55]} />
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color={colors.key}
          scale={[12, 6, 1]}
          position={[0, 8, 4]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color={colors.fill}
          scale={[10, 4, 1]}
          position={[-8, 3, -4]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color={colors.sky}
          scale={5}
          position={[7, 5, -5]}
        />
      </Environment>
    </>
  )
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode; fallbackMessage?: string },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; fallbackMessage?: string }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-deep-green/90 text-ivory">
          <p className="text-sm font-semibold text-champagne mb-1">3D WebGL Preview Unavailable</p>
          <p className="text-xs text-ivory/60 max-w-sm">
            {this.props.fallbackMessage || 'Please enable hardware acceleration / WebGL in your browser to view the interactive 3D model.'}
          </p>
        </div>
      )
    }
    return this.props.children
  }
}
