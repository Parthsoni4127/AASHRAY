import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Homeowner, Bangalore',
    avatar: 'PS',
    rating: 5,
    text: 'AASHRAY transformed our 2BHK apartment beyond recognition. The AI suggestions were incredibly specific — right down to the exact shade of sage green for our living room. Truly remarkable technology.',
  },
  {
    name: 'Rahul Mehta',
    role: 'Interior Designer, Mumbai',
    avatar: 'RM',
    rating: 5,
    text: "As a professional designer, I was skeptical. But AASHRAY's AI understands nuance. It's become an essential part of my workflow for quick concept visualization with clients.",
  },
  {
    name: 'Ananya Krishnan',
    role: 'Architect, Chennai',
    avatar: 'AK',
    rating: 5,
    text: "The Vastu integration is thoughtful and accurate. My clients love being able to see how traditional principles can be incorporated into modern design. A game-changer for Indian architecture.",
  },
]

export default function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 lg:py-32 bg-forest-green/15" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm text-champagne font-semibold tracking-widest uppercase mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-ivory mb-4">What Our Clients Say</h2>
          <p className="text-ivory/40 text-sm italic">(Sample testimonials for demonstration purposes)</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className="bg-glass border border-champagne/10 rounded-2xl p-8 relative"
            >
              <Quote size={32} className="text-champagne/20 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={14} className="fill-champagne text-champagne" />
                ))}
              </div>
              <p className="text-ivory/70 text-sm leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-champagne/20 flex items-center justify-center text-champagne font-semibold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-ivory">{t.name}</div>
                  <div className="text-xs text-ivory/50">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
