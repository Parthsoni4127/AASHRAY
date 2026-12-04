import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="force-dark relative py-24 sm:py-32 lg:py-40 overflow-hidden bg-[#0E1E19] border-t border-champagne/15">
      {/* Crisp Architectural Grid Framing */}
      <div className="absolute inset-x-6 sm:inset-x-12 lg:inset-x-16 inset-y-0 border-x border-white/8 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end"
        >
          <div className="lg:col-span-8">
            <span className="text-[11px] uppercase tracking-[0.28em] text-champagne font-semibold block mb-4">
              [06] Commission &amp; Studio
            </span>
            <h2 className="leading-[0.94]">
              <span className="block font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl text-ivory uppercase tracking-tight">
                ABOVE THE ORDINARY,
              </span>
              <span className="block font-editorial italic text-5xl sm:text-7xl lg:text-8xl text-champagne mt-1">
                within reach.
              </span>
            </h2>
            <p className="text-ivory/70 text-base sm:text-lg max-w-xl mt-6 leading-relaxed">
              Begin a new residential study, inspect spaces in real-time 3D, or consult directional planning inside the Aashray studio workspace.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
            <Link to="/signup" className="w-full sm:w-auto">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-champagne text-deep-green font-bold text-xs uppercase tracking-[0.2em] px-9 py-4 rounded-full hover:bg-ivory transition-colors cursor-pointer"
              >
                Enter Studio
                <ArrowRight size={16} />
              </motion.button>
            </Link>
            <Link to="/dashboard/viewer" className="w-full sm:w-auto">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-ivory/30 text-ivory font-semibold text-xs uppercase tracking-[0.2em] px-9 py-4 rounded-full hover:border-champagne hover:text-champagne transition-colors cursor-pointer"
              >
                Open 3D Residence
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
