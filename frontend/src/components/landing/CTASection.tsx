import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="force-dark relative py-24 sm:py-32 lg:py-40 overflow-hidden bg-gradient-to-b from-deep-green via-[#16362D] to-[#0B1714] border-t border-champagne/15">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-24 left-1/4 w-[32rem] h-[32rem] bg-champagne rounded-full blur-[140px]" />
        <div className="absolute -bottom-24 right-1/4 w-[28rem] h-[28rem] bg-forest-green rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end"
        >
          <div className="lg:col-span-8">
            <span className="text-[11px] uppercase tracking-[0.28em] text-champagne font-semibold block mb-4">
              [06] Begin Your Project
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
              Launch Aashray&apos;s AI Design Studio, explore 3D architecture, consult Vastu guidance, and transform every corner of your home.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
            <Link to="/signup" className="w-full sm:w-auto">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-champagne text-deep-green font-bold text-xs uppercase tracking-[0.2em] px-9 py-4 rounded-full shadow-2xl shadow-champagne/20 hover:bg-ivory transition-colors cursor-pointer"
              >
                Start Designing Free
                <ArrowRight size={16} />
              </motion.button>
            </Link>
            <Link to="/dashboard/viewer" className="w-full sm:w-auto">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-ivory/30 text-ivory font-semibold text-xs uppercase tracking-[0.2em] px-9 py-4 rounded-full hover:border-champagne hover:text-champagne transition-colors cursor-pointer"
              >
                Explore 3D Villa
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
