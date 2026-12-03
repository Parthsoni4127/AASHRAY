import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Explore Designs', href: '#showcase' },
  { label: 'AI Studio', href: '#ai-transform' },
  { label: 'About', href: '#how-it-works' },
]

export default function LandingNav() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (href: string) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'bg-glass-dark py-3' : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <Link to="/">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-champagne tracking-widest"
            >
              AASHRAY
            </motion.span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-sm text-ivory/70 hover:text-ivory transition-colors font-medium tracking-wide"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/signin" className="text-sm text-ivory/70 hover:text-ivory transition-colors font-medium">
              Sign In
            </Link>
            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-champagne text-deep-green text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-champagne/90 transition-colors"
              >
                Get Started
              </motion.button>
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-ivory"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-16 left-0 right-0 z-40 bg-glass-dark border-b border-champagne/10 overflow-hidden md:hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <button key={link.label} onClick={() => scrollTo(link.href)} className="block w-full text-left text-ivory/70 hover:text-ivory py-2 text-sm font-medium">
                  {link.label}
                </button>
              ))}
              <div className="pt-4 border-t border-champagne/10 flex flex-col gap-3">
                <Link to="/signin" onClick={() => setMenuOpen(false)} className="text-center py-3 border border-champagne/20 rounded-full text-ivory/70 text-sm">Sign In</Link>
                <Link to="/signup" onClick={() => setMenuOpen(false)} className="text-center py-3 bg-champagne text-deep-green font-semibold rounded-full text-sm">Get Started</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
