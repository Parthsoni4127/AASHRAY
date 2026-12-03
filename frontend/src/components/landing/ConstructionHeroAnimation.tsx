import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'

interface StageInfo {
  label: string
  detail: string
}

const BUILD_STAGES: StageInfo[] = [
  { label: 'Preparing Site & Foundation', detail: 'Pouring reinforced concrete plinth' },
  { label: 'Lifting Ground Structure', detail: 'Assembling walls, doorway & glazing' },
  { label: 'Adding Upper Suite', detail: 'Setting cantilevered floor & terrace' },
  { label: 'Crowning Roof & Garden', detail: 'Finishing skylight, palms & lighting' },
  { label: 'Dream Home Ready', detail: 'Designed with AASHRAY Intelligence' },
]

export default function ConstructionHeroAnimation() {
  const [buildKey, setBuildKey] = useState(0)
  const [stageIndex, setStageIndex] = useState(0)

  useEffect(() => {
    setStageIndex(0)
    const timers = [
      setTimeout(() => setStageIndex(1), 950),
      setTimeout(() => setStageIndex(2), 1950),
      setTimeout(() => setStageIndex(3), 2950),
      setTimeout(() => setStageIndex(4), 4000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [buildKey])

  const replayBuild = () => {
    setBuildKey((k) => k + 1)
  }

  return (
    <div className="relative w-full max-w-xl mx-auto">
      {/* Main architectural illustration stage */}
      <div className="relative rounded-3xl bg-gradient-to-b from-forest-green/70 via-deep-green/90 to-deep-green border border-champagne/25 shadow-2xl shadow-black/50 overflow-hidden backdrop-blur-xl p-4 sm:p-6">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5 bg-deep-green/80 border border-champagne/20 rounded-full px-3.5 py-1.5">
            <span
              className={`w-2 h-2 rounded-full ${
                stageIndex === 4 ? 'bg-emerald-400' : 'bg-champagne animate-ping'
              }`}
            />
            <span className="text-xs font-medium text-ivory/90 tracking-wide">
              {BUILD_STAGES[stageIndex].label}
            </span>
          </div>

          <button
            type="button"
            onClick={replayBuild}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-champagne hover:text-ivory bg-champagne/10 hover:bg-champagne/20 border border-champagne/25 rounded-full px-3 py-1.5 transition-colors cursor-pointer"
            title="Replay construction animation"
          >
            <RotateCcw size={13} />
            Replay
          </button>
        </div>

        {/* SVG Scene */}
        <div key={buildKey} className="relative w-full aspect-[4/3] rounded-2xl bg-[#0D221C] border border-champagne/15 overflow-hidden">
          <svg
            viewBox="0 0 600 450"
            className="w-full h-full"
            role="img"
            aria-label="Animated construction crane building an illustrated modern home"
          >
            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0E2620" />
                <stop offset="65%" stopColor="#16392F" />
                <stop offset="100%" stopColor="#1B4639" />
              </linearGradient>
              <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E4C993" />
                <stop offset="100%" stopColor="#B88E4A" />
              </linearGradient>
              <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFDF7" />
                <stop offset="100%" stopColor="#EAE3D2" />
              </linearGradient>
              <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D7ECF7" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#7FB0C9" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient id="warmGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFE4A3" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#E5A94C" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#234F40" />
                <stop offset="100%" stopColor="#102A23" />
              </linearGradient>
              <pattern id="blueprintGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#C5A46D"
                  strokeOpacity="0.08"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            {/* Sky + Blueprint Grid */}
            <rect width="600" height="450" fill="url(#skyGrad)" />
            <rect width="600" height="365" fill="url(#blueprintGrid)" />

            {/* Soft architectural moon / sun glow */}
            <motion.circle
              cx="495"
              cy="78"
              r="32"
              fill="#C5A46D"
              fillOpacity="0.16"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [0.95, 1.05, 0.95], opacity: 1 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="495" cy="78" r="18" fill="#F3DEB3" fillOpacity="0.85" />

            {/* Floating stylized clouds */}
            <motion.g
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: [0, 18, 0], opacity: 0.35 }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="65" y="64" width="68" height="18" rx="9" fill="#F8F6EF" />
              <circle cx="85" cy="64" r="12" fill="#F8F6EF" />
              <circle cx="106" cy="61" r="15" fill="#F8F6EF" />
            </motion.g>
            <motion.g
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: [0, -16, 0], opacity: 0.25 }}
              transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="360" y="48" width="58" height="14" rx="7" fill="#F8F6EF" />
              <circle cx="382" cy="48" r="10" fill="#F8F6EF" />
              <circle cx="400" cy="46" r="12" fill="#F8F6EF" />
            </motion.g>

            {/* Ground / Plot */}
            <rect x="0" y="362" width="600" height="88" fill="url(#groundGrad)" />
            <line x1="0" y1="362" x2="600" y2="362" stroke="#C5A46D" strokeOpacity="0.4" strokeWidth="2" />

            {/* ================= TOWER CRANE (Left Side) ================= */}
            <g>
              {/* Crane concrete base */}
              <rect x="44" y="346" width="54" height="18" rx="4" fill="#323B37" stroke="#C5A46D" strokeWidth="1.5" />
              <rect x="55" y="334" width="32" height="14" rx="3" fill="#46524D" />

              {/* Lattice vertical mast */}
              <g stroke="#C5A46D" strokeWidth="2.5">
                <line x1="62" y1="88" x2="62" y2="334" />
                <line x1="80" y1="88" x2="80" y2="334" />
                {[108, 138, 168, 198, 228, 258, 288, 318].map((y) => (
                  <g key={y} strokeWidth="1.6" strokeOpacity="0.8">
                    <line x1="62" y1={y - 24} x2="80" y2={y} />
                    <line x1="80" y1={y - 24} x2="62" y2={y} />
                    <line x1="62" y1={y} x2="80" y2={y} />
                  </g>
                ))}
              </g>

              {/* Operator cabin */}
              <rect x="78" y="92" width="22" height="20" rx="4" fill="#202522" stroke="#C5A46D" strokeWidth="2" />
              <rect x="83" y="96" width="12" height="9" rx="2" fill="#9FD3E8" />

              {/* Rotating / oscillating upper jib */}
              <motion.g
                initial={{ rotate: -2 }}
                animate={{ rotate: [0, 1.2, -0.8, 0] }}
                transition={{ duration: 4.5, ease: 'easeInOut' }}
                style={{ originX: '71px', originY: '88px' }}
              >
                {/* Top A-frame peak */}
                <polygon points="71,52 58,86 84,86" fill="none" stroke="#C5A46D" strokeWidth="2.5" />
                {/* Counter-jib + main jib boom */}
                <rect x="22" y="76" width="415" height="12" rx="3" fill="none" stroke="#E0BE7D" strokeWidth="2.5" />
                {[45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345, 375, 405].map((x) => (
                  <line key={x} x1={x} y1="76" x2={x + 15} y2="88" stroke="#C5A46D" strokeWidth="1.4" strokeOpacity="0.75" />
                ))}
                {/* Guy tension cables */}
                <line x1="71" y1="52" x2="26" y2="76" stroke="#F8F6EF" strokeOpacity="0.55" strokeWidth="1.5" />
                <line x1="71" y1="52" x2="310" y2="76" stroke="#F8F6EF" strokeOpacity="0.55" strokeWidth="1.5" />
                <line x1="71" y1="52" x2="425" y2="76" stroke="#F8F6EF" strokeOpacity="0.45" strokeWidth="1.5" />

                {/* Counterweight */}
                <rect x="24" y="88" width="26" height="22" rx="3" fill="#2A322E" stroke="#C5A46D" strokeWidth="1.5" />
                <line x1="28" y1="95" x2="46" y2="95" stroke="#C5A46D" strokeOpacity="0.5" strokeWidth="1.5" />
                <line x1="28" y1="102" x2="46" y2="102" stroke="#C5A46D" strokeOpacity="0.5" strokeWidth="1.5" />

                {/* Gliding Trolley + Cable + Hook */}
                <motion.g
                  initial={{ x: 185 }}
                  animate={{ x: [175, 260, 210, 290, 145] }}
                  transition={{
                    duration: 4.3,
                    times: [0, 0.25, 0.5, 0.78, 1],
                    ease: 'easeInOut',
                  }}
                >
                  {/* Trolley carriage */}
                  <rect x="0" y="85" width="24" height="10" rx="3" fill="#F8F6EF" stroke="#202522" strokeWidth="1.5" />
                  <circle cx="5" cy="90" r="2.2" fill="#C5A46D" />
                  <circle cx="19" cy="90" r="2.2" fill="#C5A46D" />

                  {/* Extending/retracting hoist cable */}
                  <motion.line
                    x1="12"
                    y1="95"
                    x2="12"
                    initial={{ y2: 145 }}
                    animate={{ y2: [145, 235, 165, 195, 140, 165, 118] }}
                    transition={{
                      duration: 4.3,
                      times: [0, 0.18, 0.35, 0.55, 0.72, 0.86, 1],
                      ease: 'easeInOut',
                    }}
                    stroke="#F8F6EF"
                    strokeWidth="2"
                  />

                  {/* Pulley + Hook */}
                  <motion.g
                    initial={{ y: 145 }}
                    animate={{ y: [145, 235, 165, 195, 140, 165, 118] }}
                    transition={{
                      duration: 4.3,
                      times: [0, 0.18, 0.35, 0.55, 0.72, 0.86, 1],
                      ease: 'easeInOut',
                    }}
                  >
                    <rect x="5" y="-4" width="14" height="11" rx="3" fill="#C5A46D" stroke="#202522" strokeWidth="1.5" />
                    <path
                      d="M 12 7 L 12 14 C 12 19, 18 19, 17 13"
                      fill="none"
                      stroke="#F8F6EF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </motion.g>
                </motion.g>
              </motion.g>
            </g>

            {/* ================= CARTOON ARCHITECTURAL VILLA ================= */}
            {/* Stage 1: Foundation Slab & Driveway (0.15s - 0.9s) */}
            <motion.g
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.7, ease: 'easeOut' }}
              style={{ originX: '345px' }}
            >
              {/* Concrete plinth */}
              <rect x="175" y="344" width="335" height="20" rx="4" fill="#CFC8B8" stroke="#202522" strokeWidth="2.2" />
              <rect x="175" y="344" width="335" height="6" rx="2" fill="#E8E2D5" />
              {/* Front walkway steps */}
              <rect x="275" y="362" width="54" height="8" rx="2" fill="#D9D1C0" stroke="#202522" strokeWidth="1.5" />
              <rect x="268" y="370" width="68" height="9" rx="2" fill="#C5A46D" stroke="#202522" strokeWidth="1.5" />
            </motion.g>

            {/* Stage 2: Ground Floor Structure & Garage Wing (0.95s - 1.85s) */}
            <motion.g
              initial={{ y: -150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.95, duration: 0.85, type: 'spring', bounce: 0.22 }}
            >
              {/* Main ground floor box */}
              <rect x="190" y="246" width="215" height="98" rx="4" fill="url(#wallGrad)" stroke="#202522" strokeWidth="2.5" />
              {/* Accent stone cladding column */}
              <rect x="190" y="246" width="44" height="98" rx="2" fill="#D5CCB8" stroke="#202522" strokeWidth="2" />
              {[264, 284, 304, 324].map((y) => (
                <line key={y} x1="194" y1={y} x2="230" y2={y} stroke="#A89F8D" strokeWidth="1.5" />
              ))}

              {/* Warm Wooden Entrance Door */}
              <rect x="282" y="274" width="40" height="70" rx="3" fill="#8E6234" stroke="#202522" strokeWidth="2.2" />
              <line x1="302" y1="274" x2="302" y2="344" stroke="#5A3C1D" strokeWidth="1.5" />
              <circle cx="315" cy="312" r="3" fill="#E8C684" />

              {/* Large Living Room Window with Warm Interior Glow */}
              <rect x="336" y="264" width="56" height="62" rx="4" fill="url(#warmGlow)" stroke="#202522" strokeWidth="2.2" />
              {/* Silhouette cartoon sofa inside window */}
              <rect x="344" y="308" width="38" height="12" rx="3" fill="#173D32" />
              <rect x="347" y="302" width="32" height="8" rx="2" fill="#235748" />
              <line x1="364" y1="264" x2="364" y2="326" stroke="#202522" strokeWidth="2" />
              {/* Diagonal glass shine */}
              <line x1="342" y1="272" x2="356" y2="288" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />

              {/* Right Side Patio / Garage Extension */}
              <rect x="405" y="262" width="90" height="82" rx="4" fill="#EDE6D6" stroke="#202522" strokeWidth="2.5" />
              <rect x="417" y="276" width="66" height="68" rx="3" fill="#30413B" stroke="#202522" strokeWidth="2" />
              {[292, 308, 324].map((y) => (
                <line key={y} x1="421" y1={y} x2="479" y2={y} stroke="#4C645B" strokeWidth="2" />
              ))}
              {/* Patio overhang */}
              <rect x="400" y="254" width="102" height="10" rx="3" fill="#202522" stroke="#C5A46D" strokeWidth="1.5" />
            </motion.g>

            {/* Stage 3: Upper Floor Cantilevered Master Suite + Balcony (1.9s - 2.85s) */}
            <motion.g
              initial={{ y: -170, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.9, duration: 0.85, type: 'spring', bounce: 0.24 }}
            >
              {/* Ground floor / mid slab overhang */}
              <rect x="178" y="238" width="238" height="12" rx="3" fill="#202522" stroke="#C5A46D" strokeWidth="1.5" />

              {/* Upper suite */}
              <rect x="206" y="160" width="196" height="78" rx="4" fill="url(#wallGrad)" stroke="#202522" strokeWidth="2.5" />
              {/* Wood slat architectural feature */}
              <rect x="212" y="166" width="44" height="66" rx="2" fill="#A67442" stroke="#202522" strokeWidth="1.8" />
              {[220, 228, 236, 244].map((x) => (
                <line key={x} x1={x} y1="168" x2={x} y2="230" stroke="#6E4A26" strokeWidth="1.6" />
              ))}

              {/* Panoramic upper bedroom window */}
              <rect x="268" y="172" width="118" height="52" rx="4" fill="url(#warmGlow)" stroke="#202522" strokeWidth="2.2" />
              <line x1="327" y1="172" x2="327" y2="224" stroke="#202522" strokeWidth="2" />
              {/* Warm pendant lamp inside upper window */}
              <line x1="296" y1="172" x2="296" y2="188" stroke="#202522" strokeWidth="1.5" />
              <polygon points="289,193 303,193 299,187 293,187" fill="#C5A46D" stroke="#202522" strokeWidth="1.2" />
              <line x1="340" y1="180" x2="356" y2="198" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />

              {/* Right Terrace Glass Railing */}
              <rect x="404" y="220" width="90" height="34" rx="2" fill="url(#glassGrad)" stroke="#C5A46D" strokeWidth="2" />
              <line x1="434" y1="220" x2="434" y2="254" stroke="#C5A46D" strokeWidth="1.5" />
              <line x1="464" y1="220" x2="464" y2="254" stroke="#C5A46D" strokeWidth="1.5" />
            </motion.g>

            {/* Stage 4: Modern Roof, Skylight & Pergola (2.85s - 3.7s) */}
            <motion.g
              initial={{ y: -140, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 2.85, duration: 0.8, type: 'spring', bounce: 0.25 }}
            >
              {/* Main sloped luxury roof cap */}
              <polygon
                points="188,162 298,118 418,162"
                fill="#202522"
                stroke="#C5A46D"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Roof soffit gold trim */}
              <rect x="190" y="154" width="224" height="10" rx="3" fill="#2A322E" stroke="#C5A46D" strokeWidth="1.8" />
              {/* Architectural skylight */}
              <polygon
                points="272,146 300,132 328,146"
                fill="url(#glassGrad)"
                stroke="#C5A46D"
                strokeWidth="1.8"
              />
              {/* Chimney / Solar feature */}
              <rect x="358" y="122" width="18" height="22" rx="2" fill="#D5CCB8" stroke="#202522" strokeWidth="1.8" />
            </motion.g>

            {/* Stage 5: Landscaping Trees, Balcony Plants & Warm Lights (3.5s+) */}
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 3.55, duration: 0.65, type: 'spring', bounce: 0.4 }}
              style={{ originY: '362px' }}
            >
              {/* Left tree */}
              <rect x="142" y="318" width="8" height="44" rx="3" fill="#7D542B" stroke="#202522" strokeWidth="1.6" />
              <circle cx="146" cy="306" r="22" fill="#2D6A4F" stroke="#202522" strokeWidth="2" />
              <circle cx="134" cy="316" r="14" fill="#3B8261" stroke="#202522" strokeWidth="1.8" />
              <circle cx="158" cy="316" r="14" fill="#22553F" stroke="#202522" strokeWidth="1.8" />

              {/* Right garden tree + bushes */}
              <rect x="524" y="310" width="9" height="52" rx="3" fill="#7D542B" stroke="#202522" strokeWidth="1.6" />
              <circle cx="528" cy="295" r="24" fill="#2D6A4F" stroke="#202522" strokeWidth="2" />
              <circle cx="514" cy="307" r="14" fill="#3B8261" stroke="#202522" strokeWidth="1.8" />
              <circle cx="542" cy="308" r="13" fill="#1F4D39" stroke="#202522" strokeWidth="1.8" />

              {/* Balcony planter */}
              <rect x="428" y="210" width="38" height="10" rx="2" fill="#8E6234" stroke="#202522" strokeWidth="1.5" />
              <circle cx="437" cy="206" r="7" fill="#3B8261" stroke="#202522" strokeWidth="1.4" />
              <circle cx="447" cy="204" r="8" fill="#2D6A4F" stroke="#202522" strokeWidth="1.4" />
              <circle cx="457" cy="206" r="7" fill="#3B8261" stroke="#202522" strokeWidth="1.4" />

              {/* Front entrance garden lamps */}
              <circle cx="268" cy="336" r="4" fill="#FFE4A3" />
              <circle cx="336" cy="336" r="4" fill="#FFE4A3" />
            </motion.g>
          </svg>

          {/* Sparkle badge when build finishes */}
          <AnimatePresence>
            {stageIndex === 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:bottom-4 bg-deep-green/90 backdrop-blur-md border border-champagne/40 rounded-2xl px-4 py-2.5 flex items-center gap-2.5 shadow-lg"
              >
                <Sparkles size={16} className="text-champagne shrink-0" />
                <div>
                  <div className="text-xs font-semibold text-ivory">Architectural Concept Built</div>
                  <div className="text-[11px] text-ivory/60">Scroll down to see concrete mixer &amp; design flow</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom stage progress pills */}
        <div className="mt-4 grid grid-cols-5 gap-1.5">
          {BUILD_STAGES.map((stage, i) => (
            <div key={stage.label} className="space-y-1">
              <div
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i <= stageIndex ? 'bg-champagne' : 'bg-ivory/15'
                }`}
              />
              <p
                className={`text-[10px] truncate transition-colors hidden sm:block ${
                  i === stageIndex ? 'text-champagne font-semibold' : 'text-ivory/40'
                }`}
              >
                {stage.label.split(' ')[0]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
