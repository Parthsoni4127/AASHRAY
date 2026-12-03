import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'

const footerLinks = [
  { label: 'AI Studio', href: '/dashboard/ai-studio' },
  { label: 'Interior Design', href: '/dashboard/interior' },
  { label: 'Exterior Architecture', href: '/dashboard/exterior' },
  { label: 'Vastu Assistant', href: '/dashboard/vastu' },
  { label: 'Garden Designer', href: '/dashboard/garden' },
  { label: '3D Viewer', href: '/dashboard/viewer' },
  { label: 'Sign In', href: '/signin' },
]

export default function LandingFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="force-dark bg-[#0B1411] text-ivory border-t border-champagne/15 pt-16 pb-10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Top Metadata + Links Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 border-b border-white/10">
          <div className="flex flex-wrap gap-x-7 gap-y-3">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-[11px] uppercase tracking-[0.2em] text-ivory/65 hover:text-champagne transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-champagne hover:text-ivory transition-colors self-start lg:self-auto cursor-pointer"
          >
            Back to Top
            <ArrowUp size={14} />
          </button>
        </div>

        {/* Disclaimer / Tagline */}
        <div className="py-6 flex flex-col sm:flex-row justify-between gap-4 text-xs text-ivory/45">
          <p>
            AASHRAY — Your Space. Your Style. Your Dream Home. Architectural concepts &amp; Vastu guidance are advisory tools.
          </p>
          <p className="shrink-0">© 2026 AASHRAY. All rights reserved.</p>
        </div>

        {/* Monumental Edge-to-Edge Wordmark (balanced scale) */}
        <div className="pt-4 sm:pt-8 select-none overflow-hidden">
          <div className="font-display font-extrabold uppercase text-center text-ivory/95 leading-[0.9] tracking-[0.08em] text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] whitespace-nowrap">
            AASHRAY
          </div>
        </div>
      </div>
    </footer>
  )
}
