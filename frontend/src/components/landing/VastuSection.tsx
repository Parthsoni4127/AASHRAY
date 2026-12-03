import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Info } from 'lucide-react'

const vastuRooms = [
  { room: 'Main Entrance', direction: 'North / East', icon: '🚪', note: 'Attracts positive energy' },
  { room: 'Kitchen', direction: 'South-East', icon: '🍳', note: 'Fire element zone' },
  { room: 'Master Bedroom', direction: 'South-West', icon: '🛏️', note: 'Stability and grounding' },
  { room: 'Living Room', direction: 'North / East', icon: '🛋️', note: 'Social and welcoming' },
  { room: 'Prayer Room', direction: 'North-East', icon: '🪔', note: 'Highest spiritual energy' },
  { room: 'Bathroom', direction: 'West / North-West', icon: '🚿', note: 'Away from main areas' },
]

export default function VastuSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="vastu" className="py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <span className="text-sm text-champagne font-semibold tracking-widest uppercase mb-4 block">Traditional Wisdom</span>
            <h2 className="text-4xl md:text-5xl font-bold text-ivory mb-6 leading-tight">Vastu Intelligence</h2>
            <p className="text-ivory/60 text-lg mb-6 leading-relaxed">
              Integrate the ancient wisdom of Vastu Shastra with modern architecture. Our AI guide offers room-by-room Vastu recommendations based on your property layout and direction.
            </p>
            <div className="bg-champagne/10 border border-champagne/20 rounded-xl p-4 mb-8 flex gap-3">
              <Info size={16} className="text-champagne shrink-0 mt-0.5" />
              <p className="text-sm text-ivory/70">
                <strong className="text-champagne">Traditional Guidance:</strong> Vastu recommendations are presented as traditional Indian architectural wisdom, not scientifically proven claims.
              </p>
            </div>
            <Link to="/dashboard/vastu">
              <button className="bg-champagne text-deep-green font-semibold px-8 py-3 rounded-full hover:bg-champagne/90 transition-colors">
                Explore Vastu Guide
              </button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="grid grid-cols-2 gap-3">
              {vastuRooms.map((item, i) => (
                <motion.div
                  key={item.room}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.1 }}
                  className="bg-glass border border-champagne/10 rounded-xl p-4 hover:border-champagne/25 transition-colors"
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-sm font-semibold text-ivory">{item.room}</div>
                  <div className="text-xs text-champagne mt-1">{item.direction}</div>
                  <div className="text-xs text-ivory/50 mt-1">{item.note}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
