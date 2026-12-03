import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-forest-green to-deep-green border border-champagne/20 rounded-3xl p-12 md:p-20 text-center overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-champagne rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-champagne rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <Sparkles size={40} className="text-champagne mx-auto mb-6" />
            <h2 className="text-4xl md:text-6xl font-bold text-ivory mb-6 leading-tight">
              Your Dream Home
              <br />
              <span className="text-gradient">Starts Here</span>
            </h2>
            <p className="text-ivory/70 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Join thousands of homeowners and designers who use AASHRAY to bring their architectural visions to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 bg-champagne text-deep-green font-bold text-lg px-10 py-4 rounded-full shadow-lg shadow-champagne/20"
                >
                  Start Designing Free
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link to="/signin">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-3 border-2 border-ivory/30 text-ivory font-semibold text-lg px-10 py-4 rounded-full hover:bg-white/5 transition-colors"
                >
                  Sign In
                </motion.button>
              </Link>
            </div>
            <p className="text-ivory/40 text-sm mt-6">No credit card required · Free to start · Premium features available</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
