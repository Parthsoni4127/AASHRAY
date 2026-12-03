import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Upload, Wand2, Eye, Download } from 'lucide-react'

const steps = [
  { step: '01', icon: Upload, title: 'Upload Your Space', description: 'Share photos or videos of your current home, room, or property. Our AI understands your existing space and identifies transformation opportunities.', color: 'text-champagne' },
  { step: '02', icon: Wand2, title: 'Describe Your Vision', description: 'Tell us your design preferences, style inspiration, and requirements. Our AI crafts a personalized design plan tailored to your taste.', color: 'text-blue-400' },
  { step: '03', icon: Eye, title: 'Visualize the Transformation', description: 'See stunning AI-generated concepts that reimagine your space. Explore different styles, layouts, and configurations instantly.', color: 'text-emerald-400' },
  { step: '04', icon: Download, title: 'Get Your Design Guide', description: 'Receive a comprehensive design package with material specs, color palettes, furniture recommendations, and contractor-ready notes.', color: 'text-purple-400' },
]

export default function HowItWorksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-forest-green/20" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm text-champagne font-semibold tracking-widest uppercase mb-4 block">The Process</span>
          <h2 className="text-4xl md:text-5xl font-bold text-ivory mb-6">How Aashray Works</h2>
          <p className="text-ivory/60 text-xl max-w-2xl mx-auto leading-relaxed">
            From upload to dream home in minutes. Our AI-powered platform makes professional architectural design accessible to everyone.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative group"
            >
              <div className="bg-glass border border-champagne/10 hover:border-champagne/25 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2">
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${step.color}`}>
                    <step.icon size={24} />
                  </div>
                  <span className="text-5xl font-bold text-ivory/5">{step.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-ivory mb-3">{step.title}</h3>
                <p className="text-ivory/50 leading-relaxed text-sm">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
