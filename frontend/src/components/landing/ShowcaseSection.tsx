import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const showcaseItems = [
  { category: 'Interior', title: 'Scandinavian Living Room', style: 'Minimalist', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80' },
  { category: 'Exterior', title: 'Modern Villa Facade', style: 'Contemporary', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80' },
  { category: 'Interior', title: 'Luxury Master Suite', style: 'Luxury', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&q=80' },
  { category: 'Garden', title: 'Tropical Garden Design', style: 'Tropical', img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80' },
  { category: 'Interior', title: 'Japandi Kitchen', style: 'Japandi', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80' },
  { category: 'Exterior', title: 'Mediterranean Terrace', style: 'Mediterranean', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80' },
]

const filters = ['All', 'Interior', 'Exterior', 'Garden']

export default function ShowcaseSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = showcaseItems.filter(item => activeFilter === 'All' || item.category === activeFilter)

  return (
    <section id="showcase" className="py-24 lg:py-32 bg-forest-green/10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm text-champagne font-semibold tracking-widest uppercase mb-4 block">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold text-ivory mb-6">Design Showcase</h2>
          <p className="text-ivory/60 text-xl max-w-2xl mx-auto">
            Explore transformations across interior, exterior, and landscape design — each crafted with AI precision.
          </p>
        </motion.div>

        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-champagne text-deep-green'
                  : 'border border-champagne/20 text-ivory/60 hover:text-ivory hover:border-champagne/40'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
            >
              <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-green/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-xs text-champagne font-semibold uppercase tracking-widest">{item.category} • {item.style}</span>
                <h3 className="text-lg font-semibold text-ivory mt-1">{item.title}</h3>
              </div>
              <div className="absolute top-4 left-4">
                <span className="bg-glass text-xs text-champagne px-3 py-1.5 rounded-full border border-champagne/20">{item.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
