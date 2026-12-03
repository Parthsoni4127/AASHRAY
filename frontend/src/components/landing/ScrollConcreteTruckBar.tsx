import { useState } from 'react'
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'

const MILESTONES = [
  { threshold: 0, label: 'Pouring Concrete' },
  { threshold: 0.25, label: 'Building Structure' },
  { threshold: 0.5, label: 'Designing Interiors' },
  { threshold: 0.75, label: 'Vastu & Landscaping' },
  { threshold: 0.94, label: 'Dream Home Ready' },
]

export default function ScrollConcreteTruckBar() {
  const [minimized, setMinimized] = useState(false)
  const [percent, setPercent] = useState(0)
  const [visible, setVisible] = useState(false)

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setPercent(Math.round(latest * 100))
    setVisible(latest > 0.02)
  })

  const truckLeft = useTransform(smoothProgress, [0, 1], ['0%', 'calc(100% - 84px)'])
  const roadScaleX = useTransform(smoothProgress, [0, 1], [0, 1])
  const wheelRotate = useTransform(smoothProgress, [0, 1], [0, 2160])
  const drumRotate = useTransform(smoothProgress, [0, 1], [0, 1440])

  const currentStage =
    [...MILESTONES].reverse().find((m) => percent / 100 >= m.threshold)?.label || MILESTONES[0].label

  if (!visible) return null

  if (minimized) {
    return (
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => setMinimized(false)}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 bg-deep-green/90 backdrop-blur-md border border-champagne/30 text-ivory text-xs font-medium px-3.5 py-2 rounded-full shadow-xl hover:border-champagne/60 transition-colors cursor-pointer"
        aria-label="Show concrete mixer progress bar"
      >
        <span className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
        <span>{percent}% Built</span>
        <ChevronUp size={14} className="text-champagne" />
      </motion.button>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-4xl pointer-events-auto"
    >
      <div className="bg-[#0E2620]/90 backdrop-blur-xl border border-champagne/25 rounded-2xl px-4 pt-2.5 pb-2 shadow-2xl shadow-black/50">
        {/* Top status row */}
        <div className="flex items-center justify-between text-[11px] mb-1">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-champagne animate-pulse" />
            <span className="text-champagne font-semibold tracking-wide">{currentStage}</span>
            <span className="text-ivory/40 hidden sm:inline">· Concrete Mixer Route</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-ivory/80 font-mono font-semibold">{percent}%</span>
            <button
              type="button"
              onClick={() => setMinimized(true)}
              className="text-ivory/50 hover:text-champagne transition-colors cursor-pointer"
              title="Minimize"
              aria-label="Minimize progress bar"
            >
              <ChevronDown size={14} />
            </button>
          </div>
        </div>

        {/* Road & Driving Concrete Mixer Truck */}
        <div className="relative h-10 flex items-end overflow-hidden">
          {/* Base road */}
          <div className="absolute bottom-1 left-0 right-0 h-2.5 rounded-full bg-[#1C2723] border border-champagne/15 overflow-hidden">
            {/* Poured concrete + gold road trail behind the truck */}
            <motion.div
              style={{ scaleX: roadScaleX, originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-[#A8A396] via-[#D8D1C2] to-champagne"
            />
          </div>

          {/* Road milestone dots */}
          <div className="absolute bottom-1.5 left-0 right-0 flex justify-between px-2 pointer-events-none">
            {MILESTONES.map((m) => (
              <div
                key={m.label}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  percent / 100 >= m.threshold ? 'bg-deep-green' : 'bg-ivory/25'
                }`}
              />
            ))}
          </div>

          {/* Driving Concrete Cement Mixer Truck */}
          <motion.div
            style={{ left: truckLeft }}
            className="absolute bottom-1.5 w-[84px] h-[36px]"
          >
            <svg viewBox="0 0 110 48" className="w-full h-full overflow-visible" aria-hidden="true">
              <defs>
                <clipPath id="miniDrumClip">
                  <ellipse cx="0" cy="0" rx="22" ry="14" />
                </clipPath>
              </defs>

              {/* Rear cement pour chute */}
              <path d="M 12 24 L 2 32 L 6 35 L 15 27 Z" fill="#C5A46D" stroke="#102A23" strokeWidth="1.2" />
              <circle cx="3" cy="36" r="2.6" fill="#CFC9BA" />

              {/* Chassis */}
              <rect x="12" y="29" width="84" height="8" rx="3" fill="#202522" stroke="#C5A46D" strokeWidth="1.2" />

              {/* Rotating Cement Mixer Drum */}
              <g transform="translate(42, 16) rotate(-9)">
                <ellipse cx="0" cy="0" rx="22" ry="14" fill="#EFEAE0" stroke="#202522" strokeWidth="2" />
                <g clipPath="url(#miniDrumClip)">
                  <motion.g style={{ rotate: drumRotate, originX: '0px', originY: '0px' }}>
                    <path d="M -20 -13 L -8 14" stroke="#173D32" strokeWidth="4.5" />
                    <path d="M -3 -14 L 8 14" stroke="#C5A46D" strokeWidth="4.5" />
                    <path d="M 13 -13 L 23 14" stroke="#173D32" strokeWidth="4.5" />
                  </motion.g>
                </g>
                {/* Wet cement visible inside mouth */}
                <ellipse cx="-21" cy="0" rx="3.5" ry="7" fill="#8C877C" stroke="#202522" strokeWidth="1.4" />
              </g>

              {/* Truck Cab */}
              <path
                d="M 68 29 L 68 8 Q 68 4, 72 4 L 87 4 Q 91 4, 94 10 L 98 18 L 98 29 Z"
                fill="#173D32"
                stroke="#202522"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Windshield */}
              <path
                d="M 80 8 L 88 8 Q 91 8, 93 13 L 95 18 L 80 18 Z"
                fill="#9FD3E8"
                stroke="#202522"
                strokeWidth="1.4"
              />
              {/* Gold trim */}
              <rect x="70" y="22" width="26" height="3" rx="1" fill="#C5A46D" />
              {/* Headlight */}
              <rect x="96" y="23" width="4" height="4" rx="1" fill="#FFE4A3" />

              {/* Spinning Wheels */}
              {[24, 42, 84].map((wx) => (
                <motion.g
                  key={wx}
                  transform={`translate(${wx}, 38)`}
                  style={{ rotate: wheelRotate, originX: '0px', originY: '0px' }}
                >
                  <circle cx="0" cy="0" r="7.5" fill="#1E2421" stroke="#0C1411" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="3.6" fill="#C5A46D" />
                  <line x1="-3.2" y1="0" x2="3.2" y2="0" stroke="#1E2421" strokeWidth="1.2" />
                  <line x1="0" y1="-3.2" x2="0" y2="3.2" stroke="#1E2421" strokeWidth="1.2" />
                </motion.g>
              ))}
            </svg>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
