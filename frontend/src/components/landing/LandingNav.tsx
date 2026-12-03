import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const navLinks = [
  { label: '01 Walkthrough', href: '#hero' },
  { label: '02 Philosophy', href: '#manifesto' },
  { label: '03 Gestures', href: '#gestures' },
  { label: '04 Spaces', href: '#showcase' },
  { label: '05 Vastu', href: '#vastu' },
]

export default function LandingNav() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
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
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled
            ? 'bg-glass-dark backdrop-blur-xl border-champagne/20 py-3.5'
            : 'force-dark bg-gradient-to-b from-black/55 to-transparent border-white/15 py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Left Wordmark */}
          <Link to="/" className="flex items-baseline gap-2.5 group">
            <span className="font-display text-lg sm:text-xl font-extrabold text-ivory tracking-[0.22em] group-hover:text-champagne transition-colors">
              AASHRAY
            </span>
            <span className="hidden xl:inline text-[10px] tracking-[0.25em] uppercase text-champagne/80 font-medium">
              AI Architecture
            </span>
          </Link>

          {/* Center Minimalist Index Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="text-[11px] uppercase tracking-[0.2em] text-ivory/75 hover:text-champagne transition-colors font-medium cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Auth & Pill CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full border border-ivory/25 text-ivory/85 hover:text-champagne hover:border-champagne transition-colors cursor-pointer"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <Link
              to="/signin"
              className="text-[11px] uppercase tracking-[0.2em] text-ivory/80 hover:text-ivory transition-colors font-medium"
            >
              Sign In
            </Link>
            <Link to="/signup">
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-1.5 bg-champagne text-deep-green text-[11px] uppercase tracking-[0.18em] font-bold px-5 py-2.5 rounded-full hover:bg-ivory transition-colors"
              >
                Start Designing
                <ArrowUpRight size={14} />
              </motion.span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full border border-ivory/25 text-ivory/85 hover:text-champagne transition-colors"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-ivory p-1"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[65px] left-0 right-0 z-40 bg-deep-green/95 backdrop-blur-xl border-b border-champagne/20 overflow-hidden md:hidden"
          >
            <div className="px-6 py-6 space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="block w-full text-left text-ivory/80 hover:text-champagne py-2 text-xs uppercase tracking-[0.2em] font-medium border-b border-white/5"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <Link
                  to="/signin"
                  onClick={() => setMenuOpen(false)}
                  className="text-center py-3 border border-champagne/30 rounded-full text-ivory/80 text-xs uppercase tracking-[0.2em]"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="text-center py-3 bg-champagne text-deep-green font-bold rounded-full text-xs uppercase tracking-[0.2em]"
                >
                  Start Designing
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
