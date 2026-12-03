import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'
import { useState, useEffect } from 'react'

const heroImages = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80',
  'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1920&q=80',
]

export default function HeroSection() {
  const [currentImg, setCurrentImg] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImg(prev => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {heroImages.map((img, i) => (
        <motion.div
          key={img}
          initial={false}
          animate={{ opacity: i === currentImg ? 1 : 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img src={img} alt="Luxury architecture" className="w-full h-full object-cover" />
        </motion.div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-deep-green/90 via-deep-green/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-deep-green/80 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-champagne/15 border border-champagne/25 rounded-full px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
            <span className="text-sm text-champagne font-medium">AI-Powered Architecture Platform</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold text-ivory leading-tight mb-6"
          >
            Imagine It.
            <br />
            <span className="text-gradient">Design It.</span>
            <br />
            Live It.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl text-ivory/70 max-w-xl mb-10 leading-relaxed"
          >
            Transform your space with AI-powered architecture intelligence.
            From interior redesigns to full exterior transformations —
            visualize your dream home before you build it.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 bg-champagne text-deep-green font-semibold text-lg px-8 py-4 rounded-full hover:bg-champagne/90 transition-all shadow-lg shadow-champagne/20"
              >
                Start Designing
                <ArrowRight size={20} />
              </motion.button>
            </Link>
            <button onClick={() => document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' })}>
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 border border-ivory/30 text-ivory font-semibold text-lg px-8 py-4 rounded-full hover:bg-white/10 transition-all"
              >
                <Play size={18} className="fill-ivory" />
                Explore Spaces
              </motion.div>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-ivory/10"
          >
            {[
              { value: '10,000+', label: 'Spaces Transformed' },
              { value: '50+', label: 'Design Styles' },
              { value: '98%', label: 'Client Satisfaction' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-champagne">{stat.value}</div>
                <div className="text-sm text-ivory/50 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-ivory/40 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-champagne/60 to-transparent"
        />
      </motion.div>

      <div className="absolute bottom-8 right-8 md:right-16 flex gap-2">
        {heroImages.map((_, i) => (
          <button key={i} onClick={() => setCurrentImg(i)} aria-label={`Image ${i + 1}`}>
            <div className={`h-1 rounded-full transition-all duration-300 ${i === currentImg ? 'bg-champagne w-10' : 'bg-ivory/30 w-6'}`} />
          </button>
        ))}
      </div>
    </section>
  )
}
