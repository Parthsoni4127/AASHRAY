import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion'
import { Truck, Layers, Sofa, Trees } from 'lucide-react'

const JOURNEY_STEPS = [
  {
    id: 0,
    icon: Truck,
    title: '01 · Concrete Foundation',
    desc: 'Ready-mix concrete pours smoothly to cast a precision-engineered base for your home.',
    range: [0, 0.28],
  },
  {
    id: 1,
    icon: Layers,
    title: '02 · Architectural Structure',
    desc: 'Load-bearing walls, natural-light windows, and cantilevered balconies rise into place.',
    range: [0.28, 0.55],
  },
  {
    id: 2,
    icon: Sofa,
    title: '03 · Home Interior Design',
    desc: 'AI curates furniture placement, pendant lighting, wall finishes, and warm textures.',
    range: [0.55, 0.8],
  },
  {
    id: 3,
    icon: Trees,
    title: '04 · Exterior & Garden Finish',
    desc: 'Landscaping, rooftop pergola, and facade lighting bring your complete dream home to life.',
    range: [0.8, 1.01],
  },
]

export default function HomeDesignJourneySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.35'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  })

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (latest < 0.28) setActiveStep(0)
    else if (latest < 0.55) setActiveStep(1)
    else if (latest < 0.8) setActiveStep(2)
    else setActiveStep(3)
  })

  // Concrete mixer truck drives from left (-70) to right (460) along the road as user scrolls
  const truckX = useTransform(smoothProgress, [0, 1], [-55, 455])
  const wheelSpin = useTransform(smoothProgress, [0, 1], [0, 1080])
  const drumSpin = useTransform(smoothProgress, [0, 1], [0, 720])

  // Cement pour stream visibility while pouring early-to-mid scroll
  const cementPourOpacity = useTransform(smoothProgress, [0.04, 0.16, 0.38, 0.48], [0, 1, 1, 0])

  // Home assembly transforms tied directly to scroll
  const foundationScaleX = useTransform(smoothProgress, [0.05, 0.28], [0.1, 1])
  const wallsScaleY = useTransform(smoothProgress, [0.22, 0.48], [0, 1])
  const wallsOpacity = useTransform(smoothProgress, [0.2, 0.32], [0, 1])
  const interiorY = useTransform(smoothProgress, [0.46, 0.68], [26, 0])
  const interiorOpacity = useTransform(smoothProgress, [0.46, 0.64], [0, 1])
  const roofY = useTransform(smoothProgress, [0.64, 0.86], [-65, 0])
  const roofOpacity = useTransform(smoothProgress, [0.62, 0.78], [0, 1])
  const gardenScale = useTransform(smoothProgress, [0.76, 0.96], [0, 1])

  return (
    <section
      id="design-journey"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-gradient-to-b from-deep-green via-[#123128] to-deep-green border-y border-champagne/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs sm:text-sm text-champagne font-semibold tracking-widest uppercase block mb-3">
            Scroll-Driven Build Experience
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ivory mb-4">
            From Wet Concrete to <span className="text-gradient">Designed Dream Home</span>
          </h2>
          <p className="text-ivory/60 text-base sm:text-lg leading-relaxed">
            Keep scrolling to watch the concrete mixer truck deliver fresh cement and transform a blank plot into a styled modern residence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Interactive Scroll Stage SVG (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl bg-[#0D231D] border border-champagne/20 shadow-2xl overflow-hidden p-4 sm:p-6">
              <svg
                viewBox="0 0 680 390"
                className="w-full h-auto"
                role="img"
                aria-label="Scroll-animated concrete mixer truck and architectural home transformation"
              >
                <defs>
                  <linearGradient id="journeySky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0C211C" />
                    <stop offset="100%" stopColor="#163B30" />
                  </linearGradient>
                  <linearGradient id="cementDrumGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F5F1E6" />
                    <stop offset="60%" stopColor="#CFC6B4" />
                    <stop offset="100%" stopColor="#A69C88" />
                  </linearGradient>
                  <linearGradient id="wetCement" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B8B3A6" />
                    <stop offset="100%" stopColor="#858176" />
                  </linearGradient>
                  <linearGradient id="interiorGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFE8B0" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#DF9F45" stopOpacity="0.82" />
                  </linearGradient>
                  <clipPath id="drumClip">
                    <ellipse cx="0" cy="0" rx="34" ry="22" />
                  </clipPath>
                </defs>

                {/* Sky */}
                <rect width="680" height="390" fill="url(#journeySky)" />

                {/* Subtle architectural blueprint lines */}
                <g stroke="#C5A46D" strokeOpacity="0.09" strokeWidth="1">
                  {[60, 120, 180, 240, 300].map((y) => (
                    <line key={y} x1="0" y1={y} x2="680" y2={y} />
                  ))}
                  {[100, 200, 300, 400, 500, 600].map((x) => (
                    <line key={x} x1={x} y1="0" x2={x} y2="330" />
                  ))}
                </g>

                {/* Plot Soil & Road Surface */}
                <rect x="0" y="325" width="680" height="65" fill="#173D32" />
                {/* Asphalt Road */}
                <rect x="0" y="338" width="680" height="36" fill="#1F2623" />
                <line
                  x1="0"
                  y1="356"
                  x2="680"
                  y2="356"
                  stroke="#C5A46D"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  strokeDasharray="18 14"
                />
                <line x1="0" y1="338" x2="680" y2="338" stroke="#C5A46D" strokeOpacity="0.3" strokeWidth="1.5" />

                {/* ================= HOME BEING BUILT (Center-Right Plot) ================= */}
                <g transform="translate(235, 0)">
                  {/* Phase 1: Foundation Slab filled with wet cement */}
                  <motion.g style={{ scaleX: foundationScaleX, originX: '150px' }}>
                    <rect
                      x="25"
                      y="309"
                      width="265"
                      height="18"
                      rx="4"
                      fill="url(#wetCement)"
                      stroke="#202522"
                      strokeWidth="2.2"
                    />
                    <rect x="28" y="309" width="259" height="5" rx="2" fill="#DDD7C8" />
                  </motion.g>

                  {/* Phase 2: Main Walls & Architectural Cutaway Frame */}
                  <motion.g
                    style={{
                      scaleY: wallsScaleY,
                      opacity: wallsOpacity,
                      originY: '309px',
                    }}
                  >
                    {/* Ground Floor Wall */}
                    <rect
                      x="38"
                      y="214"
                      width="238"
                      height="95"
                      rx="4"
                      fill="#F8F6EF"
                      stroke="#202522"
                      strokeWidth="2.5"
                    />
                    {/* Cutaway Living Room Interior Backdrop */}
                    <rect
                      x="50"
                      y="224"
                      width="136"
                      height="76"
                      rx="4"
                      fill="url(#interiorGlow)"
                      stroke="#202522"
                      strokeWidth="2"
                    />
                    {/* Wooden Front Entry */}
                    <rect x="198" y="242" width="38" height="67" rx="3" fill="#8C5F32" stroke="#202522" strokeWidth="2.2" />
                    <circle cx="228" cy="276" r="2.8" fill="#E8C684" />
                    {/* Accent Vertical Glass Window */}
                    <rect x="245" y="232" width="20" height="54" rx="3" fill="#A6D0E4" stroke="#202522" strokeWidth="2" />

                    {/* Mid Slab */}
                    <rect x="30" y="204" width="254" height="12" rx="3" fill="#202522" stroke="#C5A46D" strokeWidth="1.5" />

                    {/* Upper Floor Bedroom Wing */}
                    <rect
                      x="54"
                      y="130"
                      width="174"
                      height="74"
                      rx="4"
                      fill="#F8F6EF"
                      stroke="#202522"
                      strokeWidth="2.5"
                    />
                    {/* Upper Cutaway Window */}
                    <rect
                      x="68"
                      y="140"
                      width="116"
                      height="54"
                      rx="4"
                      fill="url(#interiorGlow)"
                      stroke="#202522"
                      strokeWidth="2"
                    />
                    {/* Balcony Glass Railing */}
                    <rect x="228" y="180" width="52" height="24" rx="2" fill="#A6D0E4" fillOpacity="0.65" stroke="#C5A46D" strokeWidth="1.8" />
                  </motion.g>

                  {/* Phase 3: Interior Design Styling (Sofa, Chandelier, Plant, Bed) */}
                  <motion.g style={{ y: interiorY, opacity: interiorOpacity }}>
                    {/* Ground Floor Designer Sofa + Coffee Table + Floor Lamp */}
                    <rect x="66" y="276" width="62" height="15" rx="4" fill="#173D32" stroke="#202522" strokeWidth="1.6" />
                    <rect x="70" y="266" width="54" height="12" rx="3" fill="#255C4C" stroke="#202522" strokeWidth="1.4" />
                    <rect x="63" y="272" width="8" height="19" rx="2" fill="#102A23" />
                    <rect x="123" y="272" width="8" height="19" rx="2" fill="#102A23" />
                    {/* Cushions */}
                    <rect x="77" y="268" width="12" height="8" rx="2" fill="#C5A46D" />
                    <rect x="103" y="268" width="12" height="8" rx="2" fill="#C5A46D" />
                    {/* Wall Frame Painting */}
                    <rect x="86" y="236" width="28" height="18" rx="2" fill="#FFFDF7" stroke="#C5A46D" strokeWidth="1.6" />
                    <circle cx="96" cy="245" r="4" fill="#173D32" />
                    {/* Standing Warm Lamp */}
                    <line x1="156" y1="248" x2="156" y2="294" stroke="#202522" strokeWidth="2" />
                    <polygon points="146,250 166,250 161,238 151,238" fill="#C5A46D" stroke="#202522" strokeWidth="1.5" />
                    <rect x="148" y="294" width="16" height="4" rx="2" fill="#202522" />

                    {/* Upper Suite Minimalist Bed + Hanging Pendant */}
                    <rect x="82" y="176" width="58" height="13" rx="3" fill="#173D32" stroke="#202522" strokeWidth="1.5" />
                    <rect x="84" y="168" width="16" height="8" rx="2" fill="#FFFDF7" stroke="#202522" strokeWidth="1.2" />
                    <line x1="154" y1="140" x2="154" y2="156" stroke="#202522" strokeWidth="1.5" />
                    <circle cx="154" cy="159" r="5" fill="#C5A46D" stroke="#202522" strokeWidth="1.2" />
                  </motion.g>

                  {/* Phase 4: Sloped Luxury Roof + Skylight */}
                  <motion.g style={{ y: roofY, opacity: roofOpacity }}>
                    <polygon
                      points="40,132 142,84 244,132"
                      fill="#202522"
                      stroke="#C5A46D"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    <rect x="44" y="124" width="194" height="9" rx="3" fill="#2B3430" stroke="#C5A46D" strokeWidth="1.6" />
                    <polygon points="116,115 142,100 168,115" fill="#9FD3E8" stroke="#C5A46D" strokeWidth="1.6" />
                  </motion.g>

                  {/* Phase 4b: Garden Palms & Landscaping */}
                  <motion.g style={{ scale: gardenScale, originY: '325px' }}>
                    <rect x="-4" y="274" width="8" height="52" rx="3" fill="#8C5F32" stroke="#202522" strokeWidth="1.6" />
                    <circle cx="0" cy="264" r="20" fill="#2D6A4F" stroke="#202522" strokeWidth="2" />
                    <circle cx="-12" cy="274" r="13" fill="#3B8261" stroke="#202522" strokeWidth="1.6" />
                    <circle cx="12" cy="274" r="13" fill="#1F4D39" stroke="#202522" strokeWidth="1.6" />

                    <rect x="308" y="280" width="7" height="46" rx="3" fill="#8C5F32" stroke="#202522" strokeWidth="1.6" />
                    <circle cx="311" cy="272" r="18" fill="#2D6A4F" stroke="#202522" strokeWidth="2" />
                    <circle cx="300" cy="282" r="11" fill="#3B8261" stroke="#202522" strokeWidth="1.5" />
                  </motion.g>
                </g>

                {/* ================= CONCRETE CEMENT MIXER TRUCK ================= */}
                <motion.g style={{ x: truckX }} transform="translate(0, 272)">
                  {/* Subtle truck shadow */}
                  <ellipse cx="95" cy="70" rx="76" ry="7" fill="#000000" fillOpacity="0.45" />

                  {/* Concrete Pour Stream from rear chute */}
                  <motion.g style={{ opacity: cementPourOpacity }}>
                    {/* Rear angled chute */}
                    <path
                      d="M 24 34 L 2 48 L 8 52 L 28 38 Z"
                      fill="#C5A46D"
                      stroke="#202522"
                      strokeWidth="1.5"
                    />
                    {/* Wet cement stream */}
                    <path
                      d="M 4 50 Q -4 62, 6 70"
                      fill="none"
                      stroke="#CFC9BA"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <circle cx="6" cy="70" r="5" fill="#B5B0A2" />
                  </motion.g>

                  {/* Truck Chassis Frame */}
                  <rect x="24" y="42" width="136" height="14" rx="4" fill="#202522" stroke="#C5A46D" strokeWidth="1.6" />
                  {/* Front bumper */}
                  <rect x="155" y="45" width="10" height="10" rx="2" fill="#C5A46D" stroke="#202522" strokeWidth="1.5" />

                  {/* Mixing Drum Support Frame */}
                  <polygon points="34,42 48,20 56,20 48,42" fill="#36413C" stroke="#202522" strokeWidth="1.5" />
                  <polygon points="104,42 98,18 106,18 112,42" fill="#36413C" stroke="#202522" strokeWidth="1.5" />

                  {/* Rotating Concrete Mixer Drum filled with cement */}
                  <g transform="translate(74, 22) rotate(-10)">
                    {/* Drum Outer Body */}
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="36"
                      ry="23"
                      fill="url(#cementDrumGrad)"
                      stroke="#202522"
                      strokeWidth="2.4"
                    />
                    {/* Rotating Cement Stripes inside drum */}
                    <g clipPath="url(#drumClip)">
                      <motion.g style={{ rotate: drumSpin, originX: '0px', originY: '0px' }}>
                        <rect x="-40" y="-26" width="80" height="52" fill="none" />
                        <path d="M -32 -20 L -14 22" stroke="#173D32" strokeWidth="7" strokeOpacity="0.82" />
                        <path d="M -8 -22 L 10 22" stroke="#C5A46D" strokeWidth="7" />
                        <path d="M 16 -22 L 34 22" stroke="#173D32" strokeWidth="7" strokeOpacity="0.82" />
                      </motion.g>
                    </g>
                    {/* Wet concrete visible at rear drum mouth */}
                    <ellipse cx="-34" cy="0" rx="6" ry="11" fill="#8E897E" stroke="#202522" strokeWidth="1.8" />
                    <ellipse cx="-33" cy="1" rx="3" ry="6" fill="#BDB7AA" />
                  </g>

                  {/* Truck Cab (Forest Green + Champagne Accent) */}
                  <path
                    d="M 116 42 L 116 10 Q 116 4, 122 4 L 144 4 Q 150 4, 154 12 L 161 24 L 161 42 Z"
                    fill="#173D32"
                    stroke="#202522"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  {/* Cab Windshield */}
                  <path
                    d="M 134 10 L 145 10 Q 149 10, 152 16 L 155 24 L 134 24 Z"
                    fill="#9FD3E8"
                    stroke="#202522"
                    strokeWidth="1.8"
                  />
                  {/* Cab gold stripe */}
                  <rect x="118" y="31" width="41" height="4" rx="1" fill="#C5A46D" />
                  {/* Headlight + warm light beam */}
                  <rect x="157" y="33" width="5" height="6" rx="1.5" fill="#FFE4A3" />
                  <polygon points="162,33 198,24 198,46 162,39" fill="#FFE4A3" fillOpacity="0.16" />
                  {/* Roof beacon */}
                  <rect x="128" y="-1" width="8" height="5" rx="2" fill="#C5A46D" stroke="#202522" strokeWidth="1.2" />

                  {/* Rotating Wheels */}
                  {[42, 68, 138].map((wx) => (
                    <motion.g
                      key={wx}
                      transform={`translate(${wx}, 57)`}
                      style={{ rotate: wheelSpin, originX: '0px', originY: '0px' }}
                    >
                      <circle cx="0" cy="0" r="12" fill="#202522" stroke="#0C1411" strokeWidth="2" />
                      <circle cx="0" cy="0" r="6" fill="#C5A46D" />
                      <line x1="-5" y1="0" x2="5" y2="0" stroke="#202522" strokeWidth="1.8" />
                      <line x1="0" y1="-5" x2="0" y2="5" stroke="#202522" strokeWidth="1.8" />
                    </motion.g>
                  ))}
                </motion.g>
              </svg>
            </div>
          </div>

          {/* 4 Synced Design Journey Steps (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {JOURNEY_STEPS.map((item) => {
              const Icon = item.icon
              const isActive = activeStep === item.id
              const isCompleted = activeStep > item.id
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl p-5 border transition-all duration-300 ${
                    isActive
                      ? 'bg-champagne/15 border-champagne/45 shadow-lg shadow-champagne/10 translate-x-1'
                      : isCompleted
                      ? 'bg-forest-green/40 border-champagne/25 opacity-90'
                      : 'bg-glass border-champagne/10 opacity-60'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive || isCompleted
                          ? 'bg-champagne text-deep-green'
                          : 'bg-white/5 text-champagne'
                      }`}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-ivory">{item.title}</h3>
                      <p className="text-sm text-ivory/65 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
