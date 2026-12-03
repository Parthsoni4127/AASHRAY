import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

interface SpaceItem {
  code: string
  name: string
  category: string
  materials: string
  dimensions: string
  image: string
  route: string
}

const SPACES: SpaceItem[] = [
  {
    code: '01',
    name: 'LIVING PAVILION',
    category: 'Open-Plan Interior',
    materials: 'Travertine · Warm Oak · Linen',
    dimensions: '24 × 18 ft · Double-Height Daylight',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85',
    route: '/dashboard/interior',
  },
  {
    code: '02',
    name: 'CORNER RESIDENCE',
    category: 'Modern Villa Facade',
    materials: 'Fluted Timber · Limestone · Bronze Glass',
    dimensions: '3,800 sq ft · Cantilevered Terrace',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=85',
    route: '/dashboard/exterior',
  },
  {
    code: '03',
    name: 'PENTHOUSE SUITE',
    category: 'Master Bedroom & Study',
    materials: 'Dark Walnut · Brushed Brass · Indirect Cove',
    dimensions: '18 × 16 ft · Skyline Balcony',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&q=85',
    route: '/dashboard/interior',
  },
  {
    code: '04',
    name: 'COURTYARD GARDEN',
    category: 'Balcony & Landscape',
    materials: 'Basalt Pavers · Tropical Palms · Warm Bollards',
    dimensions: 'Outdoor Retreat · Sustainable Greenery',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1200&q=85',
    route: '/dashboard/garden',
  },
  {
    code: '05',
    name: 'AI FULL TRANSFORMATION',
    category: 'Upload Any Photo or Video',
    materials: '9 Curated Architectural Styles · Instant Concept',
    dimensions: 'Custom Dimensions · Full Design Brief',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=85',
    route: '/dashboard/ai-studio',
  },
]

export default function InteractiveSpacesSection() {
  const [selected, setSelected] = useState(0)
  const current = SPACES[selected]

  return (
    <section id="showcase" className="bg-ivory text-charcoal">
      {/* Upper Editorial Light Grid: EVERY PLAN BEGINS with your space */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-7">
            <span className="text-[11px] uppercase tracking-[0.28em] text-forest-green font-semibold block mb-3">
              [03] Spatial Typologies
            </span>
            <h2 className="leading-[0.94]">
              <span className="block font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight">
                EVERY PLAN BEGINS
              </span>
              <span className="block font-editorial italic text-4xl sm:text-6xl lg:text-7xl text-forest-green mt-1">
                with your space.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-charcoal/70 max-w-md lg:ml-auto leading-relaxed">
              Select a spatial typology to inspect curated material pairings, dimensions, and launch directly inside Aashray&apos;s design studio.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Interactive List Rows */}
          <div className="lg:col-span-7 divide-y divide-charcoal/15 border-y border-charcoal/15">
            {SPACES.map((space, i) => {
              const isActive = i === selected
              return (
                <div
                  key={space.code}
                  onMouseEnter={() => setSelected(i)}
                  onClick={() => setSelected(i)}
                  className={`group py-5 sm:py-6 px-3 sm:px-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isActive ? 'bg-forest-green/8' : 'hover:bg-charcoal/4'
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs text-forest-green font-semibold">
                      {space.code}
                    </span>
                    <div>
                      <h3
                        className={`font-display text-xl sm:text-3xl font-extrabold tracking-tight transition-colors ${
                          isActive ? 'text-deep-green' : 'text-charcoal/70 group-hover:text-charcoal'
                        }`}
                      >
                        {space.name}
                      </h3>
                      <p className="text-xs text-charcoal/55 mt-0.5 tracking-wide">
                        {space.category} · {space.materials}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={space.route}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                      isActive
                        ? 'bg-deep-green border-deep-green text-champagne'
                        : 'border-charcoal/20 text-charcoal/50 group-hover:border-charcoal group-hover:text-charcoal'
                    }`}
                    aria-label={`Open ${space.name}`}
                  >
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              )
            })}
          </div>

          {/* Floating Preview Frame */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden bg-deep-green border border-charcoal/15 shadow-2xl">
              <div className="relative h-72 sm:h-80 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.name}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-deep-green via-transparent to-transparent" />
                <div className="absolute top-4 left-4 bg-deep-green/85 backdrop-blur-md text-champagne text-[10px] font-mono uppercase tracking-[0.22em] px-3 py-1.5 rounded-full border border-champagne/25">
                  [{current.code}] {current.category}
                </div>
              </div>
              <div className="p-6 text-ivory">
                <div className="font-display text-xl font-bold tracking-wide">{current.name}</div>
                <p className="text-xs text-champagne uppercase tracking-[0.2em] mt-1.5">{current.materials}</p>
                <p className="text-xs text-ivory/60 mt-2">{current.dimensions}</p>
                <Link
                  to={current.route}
                  className="mt-5 inline-flex items-center gap-2 bg-champagne text-deep-green text-xs font-bold uppercase tracking-[0.18em] px-5 py-2.5 rounded-full hover:bg-ivory transition-colors"
                >
                  Design This Space
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Dark Dusk Showcase Band (inspired by PENTHOUSE / DARK WOOD, PALE STONE frame) */}
      <div className="force-dark relative min-h-[540px] flex items-end overflow-hidden bg-[#0E1714]">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=85"
          alt="Dark wood pale stone interior"
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1714] via-[#0B1714]/40 to-[#0B1714]/55" />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16 py-16 sm:py-24 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-champagne font-semibold block mb-3">
              Signature Material Palette
            </span>
            <h3 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-ivory uppercase leading-[0.96] tracking-tight">
              DARK WOOD, PALE STONE
              <br />
              <span className="font-editorial italic font-normal lowercase text-champagne">
                &amp; warm architectural light.
              </span>
            </h3>
          </div>

          <div className="flex flex-wrap gap-2.5 max-w-md lg:justify-end">
            {['Modern', 'Minimalist', 'Japandi', 'Luxury', 'Traditional Indian', 'Mediterranean'].map((style) => (
              <Link
                key={style}
                to="/dashboard/ai-studio"
                className="text-[11px] uppercase tracking-[0.18em] text-ivory/85 hover:text-deep-green bg-white/10 hover:bg-champagne backdrop-blur-md border border-white/20 hover:border-champagne px-4 py-2 rounded-full transition-all"
              >
                {style}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
