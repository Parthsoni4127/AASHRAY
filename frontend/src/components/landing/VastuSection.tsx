import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Info, DoorOpen, Flame, BedDouble, Sofa, Sun, Droplets, ArrowUpRight } from 'lucide-react'

const vastuRooms = [
  { room: 'Main Entrance', direction: 'North / East', icon: DoorOpen, note: 'Welcoming daylight axis' },
  { room: 'Kitchen', direction: 'South-East', icon: Flame, note: 'Traditional fire element zone' },
  { room: 'Master Bedroom', direction: 'South-West', icon: BedDouble, note: 'Acoustic calm & stability' },
  { room: 'Living Lounge', direction: 'North / East', icon: Sofa, note: 'Social gathering & ventilation' },
  { room: 'Prayer Niche', direction: 'North-East', icon: Sun, note: 'Morning light corner' },
  { room: 'Bath & Utility', direction: 'West / North-West', icon: Droplets, note: 'Service & drainage placement' },
]

export default function VastuSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="vastu" className="py-24 lg:py-32 bg-deep-green border-t border-champagne/15" ref={ref}>
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 order-1 lg:order-2"
          >
            <span className="text-[11px] text-champagne font-semibold tracking-[0.28em] uppercase mb-3 block">
              [05] Orientation &amp; Alignment
            </span>
            <h2 className="leading-[0.95] mb-6">
              <span className="block font-display font-extrabold text-4xl sm:text-5xl text-ivory uppercase tracking-tight">
                VASTU SHASTRA,
              </span>
              <span className="block font-editorial italic text-4xl sm:text-5xl text-champagne mt-1">
                aligned with architecture.
              </span>
            </h2>
            <p className="text-ivory/65 text-base mb-6 leading-relaxed">
              Consult room-by-room directional principles alongside daylighting and cross-ventilation strategies tailored to your plot orientation.
            </p>
            <div className="border-l-2 border-champagne pl-4 py-1 mb-8 flex gap-3">
              <Info size={16} className="text-champagne shrink-0 mt-0.5" />
              <p className="text-xs text-ivory/65 leading-relaxed">
                <strong className="text-champagne">Traditional Advisory:</strong> Vastu principles are presented as cultural architectural heritage rather than scientific certification.
              </p>
            </div>
            <Link to="/dashboard/vastu">
              <button
                type="button"
                className="inline-flex items-center gap-2 bg-champagne text-deep-green text-xs uppercase tracking-[0.2em] font-bold px-7 py-3.5 rounded-full hover:bg-ivory transition-colors cursor-pointer"
              >
                Open Vastu Studio
                <ArrowUpRight size={15} />
              </button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 order-2 lg:order-1"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-champagne/20">
              {vastuRooms.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.room}
                    className="p-6 border-b sm:border-r border-champagne/15 hover:bg-forest-green/25 transition-colors"
                  >
                    <Icon size={19} className="text-champagne mb-4" />
                    <div className="font-display text-sm font-bold text-ivory tracking-wide">{item.room}</div>
                    <div className="font-mono text-xs text-champagne mt-1">{item.direction}</div>
                    <div className="text-xs text-ivory/50 mt-1.5">{item.note}</div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
