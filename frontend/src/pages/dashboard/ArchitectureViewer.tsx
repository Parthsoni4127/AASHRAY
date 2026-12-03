import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { RotateCcw, Sparkles, Maximize2, Minimize2 } from 'lucide-react'
import ThreeDViewer from '../../components/three/ThreeDViewer'
import {
  loadGeneratedHome3D,
  saveGeneratedHome3D,
  clearGeneratedHome3D,
  DEFAULT_HOME_3D_CONFIG,
  type Home3DCustomization,
} from '../../services/home3dService'

export default function ArchitectureViewerPage() {
  const [config, setConfig] = useState<Home3DCustomization>(DEFAULT_HOME_3D_CONFIG)
  const [fullscreen, setFullscreen] = useState(false)

  useEffect(() => {
    const saved = loadGeneratedHome3D()
    if (saved) setConfig(saved)
  }, [])

  const handleConfigChange = (next: Home3DCustomization) => {
    setConfig(next)
    saveGeneratedHome3D(next)
  }

  const resetToDefault = () => {
    clearGeneratedHome3D()
    setConfig(DEFAULT_HOME_3D_CONFIG)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-ivory">3D Home Walkthrough &amp; Customizer</h1>
          <p className="text-ivory/60 mt-1">
            Open the main door for a video-style home tour, press Bedroom or Kitchen for room animations, and customize curtains, bedsheets, or TV panels.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {config.sourcePhotoName && (
            <button
              type="button"
              onClick={resetToDefault}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-white/5 border border-champagne/20 text-ivory/75 hover:text-ivory transition-colors cursor-pointer"
            >
              <RotateCcw size={13} />
              Reset Default
            </button>
          )}
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-champagne/15 border border-champagne/30 text-champagne hover:bg-champagne/25 transition-colors cursor-pointer"
          >
            {fullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            {fullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          </button>
        </div>
      </motion.div>

      {/* Photo-analyzed banner if generated from AI Studio */}
      {config.sourcePhotoName && (
        <div className="bg-champagne/10 border border-champagne/25 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Sparkles size={18} className="text-champagne shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-champagne">
                AI 3D Concept Loaded from &ldquo;{config.sourcePhotoName}&rdquo;
              </p>
              <p className="text-xs text-ivory/65 mt-0.5">{config.photoSummary}</p>
            </div>
          </div>
          <span className="text-xs font-mono text-ivory/70 bg-white/5 px-3 py-1 rounded-full self-start sm:self-auto">
            {config.dimensionsLabel || 'Custom Layout'}
          </span>
        </div>
      )}

      {/* Interactive 3D Home Viewer + Live Customizer */}
      <div className={fullscreen ? 'fixed inset-4 z-50 bg-deep-green rounded-2xl p-4 overflow-y-auto shadow-2xl border border-champagne/30' : ''}>
        {fullscreen && (
          <div className="flex justify-end mb-3">
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-champagne text-deep-green cursor-pointer"
            >
              <Minimize2 size={13} />
              Exit Fullscreen
            </button>
          </div>
        )}
        <ThreeDViewer initialConfig={config} showCustomizer onConfigChange={handleConfigChange} />
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            title: 'Main Door Video Tour',
            desc: 'Click "Open Main Door · Video Tour" to glide from the entrance porch through Living, Bedroom, and Kitchen.',
          },
          {
            title: 'Room Animations',
            desc: 'Press "Bedroom" to swing open doors & part curtains, or "Kitchen" to open sliding doors, cabinets & pendant lights.',
          },
          {
            title: 'Parametric 3D Note',
            desc: 'Interactive Three.js geometry model adapted from your uploaded photo palette and room brief (not raw LiDAR photogrammetry).',
          },
        ].map((card) => (
          <div key={card.title} className="bg-glass border border-champagne/10 rounded-2xl p-5">
            <div className="text-sm font-semibold text-champagne mb-1.5">{card.title}</div>
            <p className="text-xs text-ivory/60 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
