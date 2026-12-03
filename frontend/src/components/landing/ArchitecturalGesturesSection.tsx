import { useState, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Box, Image as ImageIcon } from 'lucide-react'

const ThreeDViewer = lazy(() => import('../three/ThreeDViewer'))

interface Gesture {
  number: string
  title: string
  subtitle: string
  description: string
  specs: string
  image: string
  route: string
}

const GESTURES: Gesture[] = [
  {
    number: '01',
    title: 'THE THRESHOLD',
    subtitle: 'Exterior & Facade Architecture',
    description:
      'Cantilevered overhangs, warm stone cladding, and floor-to-ceiling glazing curated for your plot geometry and sunlight.',
    specs: 'Modern · Mediterranean · Traditional Indian',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1400&q=85',
    route: '/dashboard/exterior',
  },
  {
    number: '02',
    title: 'THE LIVING CORE',
    subtitle: 'AI Interior Transformation',
    description:
      'Upload a raw room photo and receive furniture layouts, bespoke lighting schemes, flooring pairings, and curated palettes.',
    specs: 'Japandi · Minimalist · Luxury Contemporary',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85',
    route: '/dashboard/interior',
  },
  {
    number: '03',
    title: 'THE SANCTUARY',
    subtitle: 'Balcony Gardens & Vastu Flow',
    description:
      'Integrate lush vertical greenery, serene water features, and traditional Vastu spatial guidance into one tranquil residence.',
    specs: 'Tropical · Zen Courtyard · Rooftop Terrace',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1400&q=85',
    route: '/dashboard/garden',
  },
]

export default function ArchitecturalGesturesSection() {
  const [active, setActive] = useState(0)
  const [viewMode, setViewMode] = useState<'photo' | '3d'>('photo')

  const current = GESTURES[active]

  return (
    <section id="gestures" className="bg-[#EFECE3] text-charcoal py-20 sm:py-28 lg:py-32 border-b border-charcoal/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Top Row Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-8 border-b border-charcoal/15">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-forest-green font-semibold block mb-3">
              [02] Design Pillars
            </span>
            <h2 className="leading-[0.95]">
              <span className="block font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tight text-charcoal">
                THREE GESTURES,
              </span>
              <span className="block font-editorial italic text-4xl sm:text-6xl text-forest-green mt-1">
                one sanctuary.
              </span>
            </h2>
          </div>

          {/* Photo vs Live 3D Model Toggle */}
          <div className="inline-flex items-center bg-charcoal/5 border border-charcoal/15 rounded-full p-1 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('photo')}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-all cursor-pointer ${
                viewMode === 'photo'
                  ? 'bg-deep-green text-ivory shadow-sm'
                  : 'text-charcoal/65 hover:text-charcoal'
              }`}
            >
              <ImageIcon size={14} />
              Editorial View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-all cursor-pointer ${
                viewMode === '3d'
                  ? 'bg-deep-green text-ivory shadow-sm'
                  : 'text-charcoal/65 hover:text-charcoal'
              }`}
            >
              <Box size={14} />
              Interactive 3D
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Oversized Numbered Chapters (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {GESTURES.map((g, idx) => {
              const isSelected = active === idx
              return (
                <button
                  key={g.number}
                  type="button"
                  onClick={() => {
                    setActive(idx)
                    setViewMode('photo')
                  }}
                  className={`text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-deep-green text-ivory border-deep-green shadow-xl'
                      : 'bg-ivory/75 hover:bg-ivory text-charcoal border-charcoal/12'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className={`font-display text-4xl sm:text-5xl font-extrabold tracking-tight block mb-2 ${
                          isSelected ? 'text-champagne' : 'text-charcoal/20'
                        }`}
                      >
                        {g.number}
                      </span>
                      <h3 className="font-display text-lg font-bold tracking-[0.12em] uppercase">
                        {g.title}
                      </h3>
                      <p
                        className={`font-editorial italic text-xl mt-0.5 ${
                          isSelected ? 'text-champagne/90' : 'text-forest-green'
                        }`}
                      >
                        {g.subtitle}
                      </p>
                    </div>
                    <ArrowRight
                      size={18}
                      className={`shrink-0 mt-2 transition-transform ${
                        isSelected ? 'text-champagne translate-x-1' : 'text-charcoal/35'
                      }`}
                    />
                  </div>
                  <p className={`text-sm mt-3 leading-relaxed ${isSelected ? 'text-ivory/75' : 'text-charcoal/65'}`}>
                    {g.description}
                  </p>
                  <div
                    className={`mt-4 pt-3 border-t text-[11px] uppercase tracking-[0.18em] font-medium ${
                      isSelected ? 'border-white/10 text-champagne' : 'border-charcoal/10 text-charcoal/50'
                    }`}
                  >
                    {g.specs}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right: Editorial Image OR Interactive Three.js 3D Viewer (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[480px] rounded-3xl overflow-hidden border border-charcoal/15 bg-deep-green shadow-2xl">
              {viewMode === '3d' ? (
                <Suspense
                  fallback={
                    <div className="h-full min-h-[460px] flex items-center justify-center text-ivory/60 text-sm">
                      Loading 3D Architectural Villa...
                    </div>
                  }
                >
                  <ThreeDViewer />
                </Suspense>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.number}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full h-full min-h-[380px] sm:min-h-[500px]"
                  >
                    <img
                      src={current.image}
                      alt={current.subtitle}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-green/90 via-deep-green/20 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-champagne">
                          Gesture {current.number}
                        </span>
                        <h4 className="font-editorial italic text-3xl text-ivory mt-1">
                          {current.subtitle}
                        </h4>
                      </div>
                      <Link
                        to={current.route}
                        className="inline-flex items-center gap-2 bg-champagne text-deep-green text-xs uppercase tracking-[0.18em] font-bold px-5 py-2.5 rounded-full hover:bg-ivory transition-colors self-start sm:self-auto"
                      >
                        Open Studio
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
