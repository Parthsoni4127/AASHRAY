import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const SILHOUETTES = [
  {
    code: '01',
    title: 'RESIDENCE',
    subtitle: 'Full Home Concepts',
    svg: (
      <svg viewBox="0 0 64 48" className="w-12 h-9 fill-current">
        <rect x="8" y="24" width="28" height="18" />
        <rect x="20" y="12" width="32" height="12" />
        <rect x="38" y="26" width="18" height="16" opacity="0.6" />
        <rect x="6" y="42" width="52" height="2" />
      </svg>
    ),
  },
  {
    code: '02',
    title: 'INTERIOR',
    subtitle: 'Living & Suites',
    svg: (
      <svg viewBox="0 0 64 48" className="w-12 h-9 fill-current">
        <rect x="10" y="10" width="44" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <rect x="16" y="28" width="22" height="8" />
        <line x1="44" y1="10" x2="44" y2="24" stroke="currentColor" strokeWidth="2" />
        <circle cx="44" cy="25" r="3" />
      </svg>
    ),
  },
  {
    code: '03',
    title: 'FACADE',
    subtitle: 'Stone & Timber',
    svg: (
      <svg viewBox="0 0 64 48" className="w-12 h-9 fill-current">
        <polygon points="10,20 32,8 54,20" />
        <rect x="14" y="20" width="36" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <rect x="20" y="25" width="10" height="17" />
        <rect x="35" y="25" width="9" height="10" opacity="0.55" />
      </svg>
    ),
  },
  {
    code: '04',
    title: 'COURTYARD',
    subtitle: 'Garden & Vastu',
    svg: (
      <svg viewBox="0 0 64 48" className="w-12 h-9 fill-current">
        <circle cx="22" cy="22" r="9" opacity="0.85" />
        <rect x="20.5" y="30" width="3" height="12" />
        <circle cx="42" cy="25" r="7" opacity="0.6" />
        <rect x="40.5" y="31" width="3" height="11" />
        <rect x="8" y="42" width="48" height="2" />
      </svg>
    ),
  },
]

const MARQUEE_ITEMS = [
  'AASHRAY',
  'AI ARCHITECTURE',
  'BESPOKE INTERIORS',
  'EXTERIOR FACADES',
  'INTERACTIVE 3D',
  'VASTU GUIDANCE',
  'GARDEN PAVILIONS',
]

export default function EditorialManifestoSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="manifesto" ref={ref} className="bg-ivory text-charcoal overflow-hidden">
      {/* Warm Ivory Editorial Statement */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-20 sm:py-28 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <span className="text-[11px] uppercase tracking-[0.28em] text-forest-green/80 font-semibold block mb-6">
            [01] The Architecture Platform
          </span>

          <h2 className="font-sans font-semibold text-2xl sm:text-4xl lg:text-[2.85rem] leading-[1.16] tracking-[-0.02em] text-charcoal">
            Aashray is an AI architecture and spatial design studio shaped around calm precision:
            upload any room or facade, compose custom interior and exterior transformations, align
            layouts with Vastu principles, and explore modern residences in real-time 3D.
          </h2>
        </motion.div>

        {/* Architectural Elevation Silhouettes (inspired by SOLCO floor icons) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mt-14 pt-10 border-t border-charcoal/15"
        >
          {SILHOUETTES.map((item) => (
            <div key={item.code} className="group flex flex-col justify-between gap-4">
              <div className="text-forest-green group-hover:text-champagne transition-colors duration-300">
                {item.svg}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-charcoal/45">{item.code}</span>
                  <span className="font-display text-xs font-bold tracking-[0.18em] text-charcoal">
                    {item.title}
                  </span>
                </div>
                <p className="text-xs text-charcoal/60 mt-1">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Continuous Architectural Marquee Strip */}
      <div className="bg-charcoal text-ivory border-y border-champagne/25 py-4 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee w-max">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="inline-flex items-center gap-6 px-4 font-display text-lg sm:text-2xl font-bold tracking-[0.12em] uppercase"
            >
              <span className={idx % 2 === 0 ? 'text-ivory' : 'text-champagne'}>{word}</span>
              <span className="w-2 h-2 rotate-45 bg-champagne/70 inline-block" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
