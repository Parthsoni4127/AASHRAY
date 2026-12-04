import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Upload, Compass, Box, FileText } from 'lucide-react'

const disciplines = [
  {
    step: '01',
    icon: Upload,
    title: 'Site & Photo Brief',
    description:
      'Submit existing room photographs, site dimensions, and architectural references to establish context and natural light conditions.',
  },
  {
    step: '02',
    icon: Compass,
    title: 'Spatial Direction',
    description:
      'Define architectural character—from Minimalist and Japandi to Contemporary Indian—paired with Vastu directional alignment.',
  },
  {
    step: '03',
    icon: Box,
    title: 'Interactive 3D Study',
    description:
      'Inspect room flow through an openable 3D cutaway walkthrough, adjusting finishes, curtains, lighting, and custom cabinetry live.',
  },
  {
    step: '04',
    icon: FileText,
    title: 'Material Specification',
    description:
      'Export cohesive stone, timber, flooring, and lighting notes organized cleanly for review with your architect or contractor.',
  },
]

export default function HowItWorksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-deep-green border-t border-champagne/15" ref={ref}>
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="text-[11px] text-champagne font-semibold tracking-[0.28em] uppercase mb-3 block">
              [04] Methodology
            </span>
            <h2 className="leading-[0.95]">
              <span className="block font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-ivory uppercase tracking-tight">
                DESIGN PROCESS,
              </span>
              <span className="block font-editorial italic text-4xl sm:text-5xl lg:text-6xl text-champagne mt-1">
                four quiet stages.
              </span>
            </h2>
          </div>
          <p className="text-ivory/65 text-sm sm:text-base max-w-md leading-relaxed">
            A structured architectural workflow bridging initial site intuition, material exploration, and spatial verification.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-champagne/20 divide-y md:divide-y-0 md:divide-x divide-champagne/20">
          {disciplines.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="p-8 sm:p-9 bg-transparent hover:bg-forest-green/25 transition-colors duration-300 flex flex-col justify-between gap-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-champagne font-semibold">
                    [{item.step}]
                  </span>
                  <Icon size={19} className="text-champagne/80" />
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-ivory tracking-wide mb-3">
                    {item.title}
                  </h3>
                  <p className="text-ivory/60 leading-relaxed text-sm">{item.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
