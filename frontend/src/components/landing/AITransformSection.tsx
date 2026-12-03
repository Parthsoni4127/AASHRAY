import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

const features = [
  { title: 'Vision Analysis', desc: 'AI analyzes your existing space and identifies transformation opportunities.', emoji: '🔍' },
  { title: 'Style Matching', desc: 'Match your personality to 50+ curated design styles from Modern to Japandi.', emoji: '✨' },
  { title: 'Material Intelligence', desc: 'Smart recommendations for flooring, walls, fabrics, and finishes.', emoji: '🎨' },
  { title: 'Space Optimization', desc: 'Maximize your square footage with AI-powered layout and furniture planning.', emoji: '📐' },
  { title: 'Lighting Design', desc: 'Create perfect ambiance with layered natural and artificial lighting plans.', emoji: '💡' },
  { title: 'Budget Guidance', desc: 'Transparent cost breakdowns and smart alternatives for every budget.', emoji: '💰' },
]

export default function AITransformSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="ai-transform" className="py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80"
                alt="AI Interior Design"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-green/50 to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-glass-dark border border-champagne/20 rounded-2xl p-5 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-champagne/20 flex items-center justify-center">
                  <Sparkles size={18} className="text-champagne" />
                </div>
                <div>
                  <div className="text-xs text-ivory/50">AI Generated</div>
                  <div className="text-sm font-semibold text-ivory">Design Ready</div>
                </div>
              </div>
              <div className="mt-3 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: '100%' } : {}}
                  transition={{ delay: 1, duration: 2 }}
                  className="h-full bg-champagne rounded-full"
                />
              </div>
              <div className="text-xs text-champagne mt-1">Generating concepts...</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-sm text-champagne font-semibold tracking-widest uppercase mb-4 block">AI Transformation</span>
            <h2 className="text-4xl md:text-5xl font-bold text-ivory mb-6 leading-tight">
              Your Home, Reimagined by AI
            </h2>
            <p className="text-ivory/60 text-lg mb-10 leading-relaxed">
              Upload a photo of your space and watch as our AI architect analyzes every detail — dimensions, natural light, existing elements — then creates stunning design concepts tailored to your style and budget.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="text-xl">{feature.emoji}</span>
                  <div>
                    <div className="text-sm font-semibold text-ivory">{feature.title}</div>
                    <div className="text-xs text-ivory/50 mt-0.5">{feature.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 bg-champagne text-deep-green font-semibold px-8 py-4 rounded-full hover:bg-champagne/90 transition-colors"
              >
                Try AI Design Studio
                <ArrowRight size={18} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
